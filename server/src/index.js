// The small server between the website and the AI. It runs on Cloudflare.
// It keeps the AI out of reach of strangers: only our site may call it, each visitor gets a few plans a day,
// and there is one limit for everybody, so the free allowance cannot be drained.
// It also serves the team's desk at /admin and keeps what the website sends (see desk.js).
import {classes} from './viator.js';
import {RULES} from './rules.js';
import {Counter, day, sha} from './desk.js';
import {google} from './google.js';
import PAGE from './admin.html';
import GIFT from './gift.html';
export {Counter};

// tried in this order; the second is used when the first is busy or answers with something we cannot read
const LINK = /^[a-z0-9]{10}$/;
const MODELS = ['@cf/google/gemma-4-26b-a4b-it', '@cf/openai/gpt-oss-20b'];
const cut = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
const sites = env => (env.SITES || '').split(',').map(x => x.trim()).filter(Boolean);

const cookie = req => (req.headers.get('Cookie') || '').match(/(?:^|; )__Host-desk=([0-9a-f]{64})(?:;|$)/)?.[1] || '';
const limits = env => ({person: Number(env.PER_PERSON || 12), total: Number(env.PER_DAY || 130)});
// a visitor's address is scrambled with the date, so it cannot be followed from day to day
const who = async req => (await sha(day() + '|' + (req.headers.get('CF-Connecting-IP') || 'unknown'))).slice(0, 24);
const KINDS = ['joined', 'trip', 'call', 'plan', 'course', 'letter', 'stuck', 'tester'];

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), path = url.pathname, from = req.headers.get('Origin') || '', ok = sites(env).includes(from) || from === url.origin, desk = env.COUNTER.get(env.COUNTER.idFromName('all'));
    if (url.hostname.startsWith('www.') && req.method === 'GET') return Response.redirect(req.url.replace('//www.', '//'), 301);
    const front = path === '/' || path === '/index.html';
    if (req.method === 'GET' && env.HOME && url.hostname.endsWith('.workers.dev') && (/^\/(for|gift)\//.test(path) || (env.MOVE === 'all' && (front || path === '/admin')))) return Response.redirect(env.HOME + path + url.search, 302);
    if (front) return env.ASSETS.fetch(req);
    const head = {'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin', 'X-Content-Type-Options': 'nosniff', ...(ok ? {'Access-Control-Allow-Origin': from} : {})};
    const say = (o, status = 200, more = {}) => new Response(JSON.stringify(o), {status, headers: {...head, ...more}});
    if (path === '/admin') return page();
    const to = path.match(/^\/(?:for|gift)\/([^/]*)\/?$/); if (to && req.method === 'GET') return gift(await desk.gift(to[1].toLowerCase()), url); // /gift/ is the older form
    if (path.startsWith('/api/admin/')) return admin(req, env, desk, path.slice(11), url, say);
    if (req.method === 'OPTIONS') return new Response(null, {status: ok ? 204 : 403, headers: {...head, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400'}});
    if (path === '/trip' && req.method === 'GET') return say({name: 'Studio Peripatos AI', ok: true});
    if (path === '/api/skills' && req.method === 'GET') return say(await desk.live(), 200, {'Cache-Control': 'public, max-age=300'});
    if (path === '/api/google' && req.method === 'GET') return say(await desk.gate(), 200, {'Cache-Control': 'public, max-age=30'});
    if (req.method !== 'POST' || !['/trip', '/api/enter', '/api/google', '/api/person', '/api/skill', '/api/count', '/api/forget', '/api/door', '/api/plan', '/api/mine', '/api/unplan', '/api/visit', '/api/link', '/api/gift', '/api/book'].includes(path)) return say({error: 'not_found'}, 404);
    if (!ok) return say({error: 'not_allowed'}, 403);

    const raw = await req.text();
    if (raw.length > (path === '/api/plan' ? 40000 : 16000)) return say({error: 'too_long'}, 413);
    let b; try { b = JSON.parse(raw) } catch { b = null } if (!b || typeof b !== 'object') return say({error: 'bad_request'}, 400);
    const me = await who(req), token = cookie(req), line = (v, n) => cut(v, n).replace(/\s+/g, ' ').trim();
    try {
      if (path === '/api/person') {
        const p = {kind: b.kind, name: line(b.name, 60), contact: line(b.contact, 120), country: line(b.country, 60), title: line(b.title, 160), body: cut(b.body, 4000).trim(), grade: /^[ABC]$/.test(b.grade) ? b.grade : '', score: Math.min(100, Math.max(0, Math.round(Number(b.score)) || 0)), device: line(b.device, 80), no: line(b.no, 30), trip: cut(b.trip, 8000).trim(), link: LINK.test(b.link) ? b.link : ''};
        if (!KINDS.includes(p.kind) || !/@|\d{5}/.test(p.contact.replace(/[ ()-]/g, ''))) return say({error: 'bad_request'}, 400);
        const r = await desk.person(me, token, p); if (r === 'new' && WROTE[p.kind]) later(ctx, tell(env, desk, token, `${p.name || 'Somebody'} ${WROTE[p.kind]}`, p.title));
        return r ? say(r === 'in' ? {ok: true, in: true} : {ok: true}) : say({error: 'limit'}, 429);
      }
      if (path === '/api/link' && b.look) return say({hint: LINK.test(b.code) ? await desk.hint(b.code) : ''});
      if (path === '/api/link') return say({ok: LINK.test(b.code) && await desk.opened(me, token, b.code, b.fresh === true)});
      // a gift page: first that it was opened, later what the person wishes for
      if (path === '/api/gift') {
        const slug = line(b.slug, 40), key = cut(b.key, 80); if (b.open) return say({ok: await desk.giftopen(me, token, slug)});
        // the gift also opens the website: a pass of their own, and later the ideas they built with it
        if (b.pass) { const r = await desk.giftpass(me, token, slug, key); return r.error ? say(r, r.error === 'gone' ? 404 : 429) : say(r) }
        if (b.look) return say({ideas: (await desk.ideas(key)).map(({id, title, place, saved}) => ({id, title, place, saved: !!saved}))});
        const email = line(b.email, 120), tel = line(b.phone, 30), digits = tel.replace(/\D/g, ''), phone = !digits ? '' : tel[0] === '+' ? '+' + digits : digits.length === 10 && /^[6-9]/.test(digits) ? '+91' + digits : '+' + digits.replace(/^00/, ''), name = line(b.name, 60);
        if (!name || !email && !phone || email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || phone && !/^\+\d{8,15}$/.test(phone)) return say({error: 'bad_request'}, 400);
        const list = (Array.isArray(b.answers) ? b.answers : []).slice(0, 14).filter(x => Array.isArray(x)).map(([q, a]) => [line(q, 60), cut(a, 900).trim()]).filter(([q, a]) => q && a);
        const r = await desk.giftsent(me, token, slug, {name, email, phone, key, device: line(b.device, 80), ideas: (Array.isArray(b.ideas) ? b.ideas : []).slice(0, 12).map(x => line(x, 60)), body: list.map(([q, a]) => q + ': ' + a).join('\n')}); if (!r) later(ctx, tell(env, desk, token, `${name} is ready to talk about the gift from ${(await desk.gift(slug))?.sender || 'somebody'}`, 'Their ideas are waiting for you.'));
        return r ? say({error: r}, r === 'limit' ? 429 : 404) : say({ok: true});
      }
      if (path === '/api/enter') return say({ok: await desk.enter(cut(b.key, 80))});
      if (path === '/api/google') {
        const g = await google(b.credential, await desk.client()), link = LINK.test(b.link) ? b.link : ''; if (!g) return say({error: 'google'}, 403);
        if (g.sure && await desk.isteam(g.email)) {
          await desk.agree(g.email, g.name); const key = await desk.pass(g.email); if (from !== url.origin) { await desk.log('in', g.email, g.name, link); return say({team: true, key}) }
          const r = await desk.known(g.email, g.name, link); return say({team: true, key}, 200, r.token ? {'Set-Cookie': `__Host-desk=${r.token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=2592000`} : {}) // on our own address the same login opens the desk
        }
        if ((await desk.gate()).closed && !(g.sure && await desk.allowed(g.email))) { await desk.away(me, g.email, g.name, link); return say({error: 'closed', name: g.name, email: g.email}, 403) }
        await desk.log('in', g.email, g.name, link);
        await desk.agree(g.email, g.name);
        await desk.person(me, token, {kind: 'joined', name: g.name, contact: g.email, country: line(b.country, 60), title: line(b.title, 160), body: '', grade: '', score: 0, device: line(b.device, 80), checked: true});
        return say({name: g.name, email: g.email, key: g.sure ? await desk.pass(g.email) : ''});
      }
      // real classes on Viator for a trip somebody built. Without a key it says off and the page shows nothing
      if (path === '/api/book') {
        const skill = line(b.skill, 60), place = line(b.place, 80), cur = ['USD', 'EUR', 'GBP', 'AUD', 'CAD'].includes(b.cur) ? b.cur : 'USD'; if (skill.length < 3 || !place) return say({error: 'bad_request'}, 400);
        if (!env.VIATOR_KEY) return say({off: true}); if (!await desk.bookroom(me)) return say({error: 'limit'}, 429);
        try { return say(await classes(env, skill, place, cur)) } catch (e) { console.error('viator', e?.message); return say({list: []}) }
      }
      if (path === '/api/door') return say({team: await desk.door(me, line(b.email, 120))});
      if (path === '/api/plan') {
        const t = b.trip, n = t?.now, id = line(b.id, 60); if (!/^[\w-]{8,60}$/.test(id) || !n || !Array.isArray(n.days) || !Array.isArray(t.said)) return say({error: 'bad_request'}, 400);
        const body = JSON.stringify({now: n, state: t.state, said: t.said, told: t.told}); if (body.length > 24000) return say({error: 'too_long'}, 413);
        const r = await desk.plan(me, token, cut(b.key, 80), {id, title: line(n.title, 90), place: line(n.place, 80), line: line(n.line, 100), asked: line(t.said[0], 300), changes: Math.min(99, t.said.length - 1), ai: n.ai ? 1 : 0, saved: b.saved === true ? 1 : 0, text: cut(b.text, 6000), body, no: line(b.no, 30)});
        return r ? say({error: r}, r === 'limit' ? 429 : 403) : say({ok: true});
      }
      if (path === '/api/mine') { const r = await desk.mine(cut(b.key, 80)); return r ? say({trips: r}) : say({error: 'login'}, 403) }
      if (path === '/api/unplan') return say({ok: await desk.unplan(cut(b.key, 80), line(b.id, 60))});
      if (path === '/api/forget') return await desk.forget(me, line(b.device, 80), cut(b.key, 80)) ? say({ok: true}) : say({error: 'limit'}, 429);
      if (path === '/api/skill') { const n = line(b.name, 60); if (n.length < 3 || /@|\d{4}|https?:/.test(n)) return say({error: 'bad_request'}, 400); return await desk.skill(me, n, line(b.place, 60), b.asked === true) ? say({ok: true}) : say({error: 'limit'}, 429) }
      if (path === '/api/count') { const n = line(b.skill, 60); if (!n) return say({error: 'bad_request'}, 400); if (b.what === undefined || b.what === 'built') await desk.trip(me, token, n, line(b.place, 60), b.ai === true);
        await desk.pick(me, token, {what: ['seen', 'built', 'got', 'saved', 'asked'].includes(b.what) ? b.what : 'built', cat: /^[a-z]{2,12}$/.test(b.cat) ? b.cat : '', skill: b.what === 'seen' ? '' : n, place: line(b.place, 60), country: line(b.country, 40), city: line(b.city, 40)}); return say({ok: true}) }
      if (path === '/api/visit') {
        const id = line(b.id, 40), n = (v, max) => Math.min(max, Math.max(0, Math.round(Number(v)) || 0)); if (!/^[a-f0-9]{16,40}$/.test(id)) return say({error: 'bad_request'}, 400);
        return await desk.visit(me, token, {id, country: line(b.country, 40) || 'Not known', source: line(b.source, 30) || 'Direct', phone: b.phone ? 1 : 0, gap: b.gap === undefined || Number(b.gap) < 0 ? -1 : n(b.gap, 3000), secs: n(b.secs, 14400), skills: n(b.skills, 200), trips: n(b.trips, 200), changes: n(b.changes, 200), got: n(b.got, 50), saved: n(b.saved, 50), shared: n(b.shared, 50), asked: n(b.asked, 20)}) ? say({ok: true}) : say({error: 'limit'}, 429);
      }
    } catch (e) { console.error(path, e?.message); return say({error: 'down'}, 503) }

    const said = (Array.isArray(b.said) ? b.said : []).slice(-8).map(x => typeof x === 'string' ? cut(x, 900) : {you_asked: cut(x?.you_asked, 200), they_answered: cut(x?.they_answered, 900)});
    if (!said.length) return say({error: 'bad_request'}, 400);
    // count first, so a failed count can never mean unlimited use
    try {
      const limit = await desk.use(me, token, limits(env), cut(b.key, 80));
      if (limit) return say({error: limit === 'off' || limit === 'closed' ? limit : 'limit', who: limit}, limit === 'closed' ? 403 : 429);
    } catch (e) { console.error('count', e?.message); return say({error: 'down'}, 503) }

    const told = (Array.isArray(b.told) ? b.told : []).slice(0, 14).map(x => cut(x, 200));
    const ask = ['What the visitor said, in order:\n' + JSON.stringify(said),
      told.length ? 'What they tapped when we asked. Follow these exactly:\n' + told.join('\n') : '',
      cut(b.facts, 3000),
      b.prev ? 'The current plan, change it because of their last answer and keep the rest:\n' + JSON.stringify(b.prev).slice(0, 7000) : '',
      'Return only the JSON.'].filter(Boolean).join('\n\n');
    const plan = await write(env, [{role: 'system', content: RULES}, {role: 'user', content: ask}]);
    return plan ? say({plan}) : say({error: 'down'}, 503);
  }
};

// ---- the team's page. Only our own address may talk to it, and only with the login cookie ----
function page() {
  const n = crypto.randomUUID().replace(/-/g, '');
  return new Response(PAGE.replaceAll('__NONCE__', n), {headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${n}' https://accounts.google.com/gsi/client; style-src 'self' 'unsafe-inline' https://accounts.google.com/gsi/style; frame-src https://accounts.google.com/gsi/; font-src 'self'; img-src 'self' data:; connect-src 'self' https://accounts.google.com/gsi/; form-action 'none'; base-uri 'none'; frame-ancestors 'none'`}});
}
// ---- a gift: a page for one person, opened with its own link. The names come from the desk, never from the code ----
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function gift(g, url) {
  const n = crypto.randomUUID().replace(/-/g, ''), head = {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${n}'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'`};
  const first = g ? g.first : '', meta = g ? `<title>${esc(`A little something for you, ${first}`)}</title><meta property="og:title" content="${esc(`A little something for you, ${first}`)}"><meta property="og:description" content="${esc(`${g.sender} has something special for you.`)}"><meta property="og:image" content="${url.origin}/gift-share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:type" content="website">` : '<title>Studio Peripatos</title>';
  // a function as the second argument, so a $ in a name stays a $
  return new Response(GIFT.replaceAll('__NONCE__', n).replace('<!--META-->', () => meta).replace('"__GIFT__"', () => JSON.stringify(g ? {slug: g.slug, full: g.name, first, from: g.sender, host: g.host, hello: g.hello} : null).replace(/[<>&\u2028\u2029]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))), {status: g ? 200 : 404, headers: head});
}
// An email to the team when somebody writes in: who and what about, never their number, email or message. Those stay at the desk.
// A failed alert never stops the person's message, which is already saved.
const WROTE = {trip: 'wants a trip', call: 'asked for a call', plan: 'asked for a full plan', course: 'wants the course', letter: 'wrote to you', stuck: 'is stuck and asked for help', tester: 'wants to come in as a tester'};
const later = (ctx, p) => ctx?.waitUntil ? ctx.waitUntil(p) : p;
async function tell(env, desk, token, subject, about, ask) {
  if (!env.EMAIL || !env.ALERT_TO) return 'off';
  try {
    if (!await desk.alertroom()) return 'limit';
    const test = !ask && await desk.team(token);
    await env.EMAIL.send({to: env.ALERT_TO, from: {email: env.ALERT_FROM, name: 'Studio Peripatos'}, subject: (test ? 'Test: ' : '') + subject.slice(0, 150), text: [subject + '.', about, `See it and reply: ${env.HOME || ''}/admin`].filter(Boolean).join('\n\n')});
    return '';
  } catch (e) { console.error('alert', e?.code, e?.message); return e?.code || cut(e?.message, 120) || 'failed' }
}
async function admin(req, env, desk, what, url, say) {
  const token = cookie(req), set = (t, age) => ({'Set-Cookie': `__Host-desk=${t}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${age}`});
  try {
    if (req.method === 'GET' && what === 'me') return say({team: await desk.team(token), ready: await desk.ready(), google: await desk.client()});
    if (req.method === 'GET' && what === 'all') { const r = await desk.see(token, limits(env)); return r ? say(r) : say({error: 'login'}, 401) }
    if (req.method === 'GET' && what === 'stats') { const r = await desk.stats(token, Math.min(400, Math.max(1, Math.round(Number(url.searchParams.get('days'))) || 30))); return r ? say(r) : say({error: 'login'}, 401) }
    if (req.method === 'GET' && what === 'plan') { const r = await desk.read(token, cut(url.searchParams.get('id'), 60)); return r ? say(r) : say({error: 'login'}, 401) }
    if (req.method !== 'POST') return say({error: 'not_found'}, 404);
    if (req.headers.get('Origin') !== url.origin) return say({error: 'not_allowed'}, 403);
    const raw = await req.text(); if (raw.length > 16000) return say({error: 'too_long'}, 413);
    let b; try { b = JSON.parse(raw) } catch { b = null } if (!b || typeof b !== 'object') return say({error: 'bad_request'}, 400);
    if (what === 'setup' || what === 'login') {
      const me = await who(req), pass = cut(b.pass, 200), r = what === 'setup' ? await desk.setup(me, cut(b.code, 80), pass) : await desk.login(me, pass, cut(b.email, 120).trim().toLowerCase());
      return r.token ? say({ok: true}, 200, set(r.token, 2592000)) : say(r, r.error === 'wait' ? 429 : 403);
    }
    if (what === 'google') { const g = await google(b.credential, await desk.client()), r = !g ? {error: 'google'} : g.sure ? await desk.known(g.email, g.name) : {error: 'notteam'}; return r.token ? say({ok: true}, 200, set(r.token, 2592000)) : say(r, 403) }
    if (what === 'logout') { if (await desk.team(token)) await desk.logout(token, b.everywhere === true); return say({ok: true}, 200, set('', 0)) }
    if (what === 'alert') { if (!await desk.team(token)) return say({error: 'login'}, 401); const r = await tell(env, desk, token, 'Your alerts work', 'You asked for this one in Settings.', true); return say(r ? {error: 'alert', why: r} : {ok: true}, r ? 502 : 200) }
    if (what === 'change') { const r = await desk.change(token, b); return !r ? say({error: 'login'}, 401) : say(r, r.error ? 400 : 200) }
    return say({error: 'not_found'}, 404);
  } catch (e) { console.error('admin', what, e?.message); return say({error: 'down'}, 503) }
}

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
