// The small server between the website and the AI. It runs on Cloudflare.
// It keeps the AI out of reach of strangers: only our site may call it, each visitor gets a few plans a day,
// and there is one limit for everybody, so the free allowance cannot be drained.
import {DurableObject} from 'cloudflare:workers';
import {RULES} from './rules.js';

// tried in this order; the second is used when the first is busy or answers with something we cannot read
const MODELS = ['@cf/google/gemma-4-26b-a4b-it', '@cf/openai/gpt-oss-20b'];
const cut = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
const sites = env => (env.SITES || '').split(',').map(x => x.trim()).filter(Boolean);

export default {
  async fetch(req, env) {
    const from = req.headers.get('Origin') || '', ok = sites(env).includes(from);
    const head = {'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin', ...(ok ? {'Access-Control-Allow-Origin': from} : {})};
    const say = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: head});
    const path = new URL(req.url).pathname;
    if (req.method === 'OPTIONS') return new Response(null, {status: ok ? 204 : 403, headers: {...head, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400'}});
    if (path === '/trip' && req.method === 'GET') return say({name: 'Studio Peripatos AI', ok: true});
    if (path !== '/trip' || req.method !== 'POST') return say({error: 'not_found'}, 404);
    if (!ok) return say({error: 'not_allowed'}, 403);

    const raw = await req.text();
    if (raw.length > 16000) return say({error: 'too_long'}, 413);
    let b; try { b = JSON.parse(raw) } catch { return say({error: 'bad_request'}, 400) }
    const said = (Array.isArray(b?.said) ? b.said : []).slice(-8).map(x => typeof x === 'string' ? cut(x, 900) : {you_asked: cut(x?.you_asked, 200), they_answered: cut(x?.they_answered, 900)});
    if (!said.length) return say({error: 'bad_request'}, 400);

    // count first, so a failed count can never mean unlimited use
    try {
      const limit = await count(env, req.headers.get('CF-Connecting-IP') || 'unknown');
      if (limit) return say({error: 'limit', who: limit}, 429);
    } catch (e) { console.error('count', e?.message); return say({error: 'down'}, 503) }

    const told = (Array.isArray(b.told) ? b.told : []).slice(0, 14).map(x => cut(x, 200));
    const ask = ['What the visitor said, in order:\n' + JSON.stringify(said),
      told.length ? 'What they tapped when we asked. Follow these exactly:\n' + told.join('\n') : '',
      cut(b.facts, 1500),
      b.prev ? 'The current plan, change it because of their last answer and keep the rest:\n' + JSON.stringify(b.prev).slice(0, 7000) : '',
      'Return only the JSON.'].filter(Boolean).join('\n\n');
    const plan = await write(env, [{role: 'system', content: RULES}, {role: 'user', content: ask}]);
    return plan ? say({plan}) : say({error: 'down'}, 503);
  }
};

async function write(env, messages) {
  const stop = Date.now() + 40000;
  for (const m of MODELS) {
    const left = stop - Date.now(); if (left < 4000) break;
    const size = m.includes('gpt-oss') ? {max_tokens: 3500} : {max_completion_tokens: 2600, chat_template_kwargs: {enable_thinking: false}};
    let clock;
    try {
      const r = await Promise.race([env.AI.run(m, {messages, temperature: .7, ...size}), new Promise((_, no) => { clock = setTimeout(() => no(Error('too slow')), Math.min(left, 28000)) })]);
      const plan = read(r); if (plan) return plan;
      console.error('unreadable answer', m);
    } catch (e) { console.error(m, e?.message) } finally { clearTimeout(clock) }
  }
  return null;
}

// models wrap their answer in different ways, so look for the words, then for the JSON inside them
export function read(r) {
  let t = r?.response ?? r?.choices?.[0]?.message?.content ?? r?.output?.flatMap(o => o.type === 'message' ? o.content || [] : []).map(c => c.text || '').join('') ?? r?.output_text;
  if (t && typeof t === 'object' && !Array.isArray(t)) return good(t);
  if (Array.isArray(t)) t = t.map(x => x?.text || '').join('');
  if (typeof t !== 'string') return null;
  t = t.replace(/<think>[\s\S]*?<\/think>/g, '');
  const a = t.indexOf('{'), z = t.lastIndexOf('}'); if (a < 0 || z <= a) return null;
  try { return good(JSON.parse(t.slice(a, z + 1))) } catch { try { return good(JSON.parse(t.slice(a, z + 1).replace(/,\s*([}\]])/g, '$1'))) } catch { return null } }
}
const good = o => o && (typeof o.no === 'string' && o.no || typeof o.title === 'string' && o.title && Array.isArray(o.days) && o.days.length > 2) ? o : null;

// Ask the counter below whether this visitor, or everybody together, has used up today's plans.
async function count(env, ip) {
  const day = new Date().toISOString().slice(0, 10), hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(day + '|' + ip)), who = [...new Uint8Array(hash)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('');
  return env.COUNTER.get(env.COUNTER.idFromName('all')).add(day, who, Number(env.PER_PERSON || 12), Number(env.PER_DAY || 130));
}

// One row per visitor per day. The address is scrambled, and older days are deleted.
export class Counter extends DurableObject {
  constructor(state, env) { super(state, env); this.sql = state.storage.sql; this.sql.exec('CREATE TABLE IF NOT EXISTS uses (day TEXT NOT NULL, who TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, who))') }
  add(day, who, mine, all) {
    const has = w => this.sql.exec('SELECT n FROM uses WHERE day = ? AND who = ?', day, w).toArray()[0]?.n || 0;
    if (has(who) >= mine) return 'you';
    if (has('everyone') >= all) return 'everyone';
    if (!has('everyone')) this.sql.exec('DELETE FROM uses WHERE day < ?', day);
    for (const w of [who, 'everyone']) this.sql.exec('INSERT INTO uses (day, who, n) VALUES (?, ?, 1) ON CONFLICT (day, who) DO UPDATE SET n = n + 1', day, w);
    return '';
  }
}
