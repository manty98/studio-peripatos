// The team's desk: one small database (a Cloudflare Durable Object) and everything that reads or writes it.
// It holds the people who write to us, skills waiting for review, counts, settings and the team login.
import {TERMS, NOW} from './terms.js';
import {DurableObject} from 'cloudflare:workers';
import {FOUND} from './found.js';

// The one-time code that lets the owner choose the password. Only its scrambled form is here, and it works once.
// Forgotten the password? Put the scrambled form of a new code here, push, and set a new password at /admin.
const SETUP = '8117c98dfad8f8a86d35b62a49a304c4d85436b4f9680cffd65f29a3d116f48f';

const enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
export const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
export const day = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 };
const slow = async (pass, salt) => hex(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000}, await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']), 256));
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const MONTH = 30 * 864e5, TRIES = 6, WAIT = 15 * 6e4;
export const FAMILIES = ['craft', 'art', 'food', 'drink', 'martial', 'sport', 'water', 'adventure', 'dance', 'music', 'stage', 'style', 'nature', 'mind', 'wellness', 'tech', 'cui', 'lang', 'cert', 'inspire'];
export const STATUS = ['new', 'talking', 'won', 'closed'];
// Typing one of these at the website's own login opens the desk's door. The password is still needed. Add more at the desk.
// The owner is whoever has the password, or logs in with this Google account. Admins see and do everything else, but only the owner adds or removes admins
const OWNER = 'studioperipatos@gmail.com';
// the pass a gift opens the website with belongs to gift:the-slug:a-random-number, which can never be an email
const GIFTED = /^gift:([a-z0-9-]{2,40}):[0-9a-f]{12}$/, US = '0'.repeat(12), PHONES = 6;
const tidy = s => String(s || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export class Counter extends DurableObject {
  constructor(state, env) {
    super(state, env); this.sql = state.storage.sql;
    for (const t of [
      'uses (day TEXT NOT NULL, who TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, who))',
      "people (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, kind TEXT NOT NULL, name TEXT, contact TEXT, country TEXT, title TEXT, body TEXT, grade TEXT, score INTEGER, status TEXT NOT NULL DEFAULT 'new', note TEXT NOT NULL DEFAULT '', device TEXT, test INTEGER NOT NULL DEFAULT 0)",
      "skills (key TEXT PRIMARY KEY, name TEXT NOT NULL, place TEXT, asked INTEGER NOT NULL DEFAULT 0, seen INTEGER NOT NULL DEFAULT 0, first INTEGER, last INTEGER, status TEXT NOT NULL DEFAULT 'new', family TEXT, home TEXT, abroad TEXT, words TEXT)",
      'trips (day TEXT NOT NULL, skill TEXT NOT NULL, place TEXT NOT NULL, ai INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, skill, place, ai))',
      'settings (key TEXT PRIMARY KEY, val TEXT NOT NULL)',
      'sessions (id TEXT PRIMARY KEY, until INTEGER NOT NULL)',
      // testers have their own passes, so a tester's pass can never open the desk
      'passes (id TEXT PRIMARY KEY, email TEXT NOT NULL, until INTEGER NOT NULL)',
      // who logged in and when. in: the website, desk: the admin page, away: not on the list, wrong: a wrong admin password
      'logins (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, what TEXT NOT NULL, email TEXT NOT NULL, name TEXT NOT NULL)',
      'visits (email TEXT PRIMARY KEY, at INTEGER NOT NULL)',
      // which version of the terms of use was in force when somebody first logged in, once for each person and version
      'agreed (email TEXT NOT NULL, v INTEGER NOT NULL, name TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (email, v))',
      // the trips people build while logged in: so they find them on another phone, and so the team can read them while testing
      'plans (id TEXT PRIMARY KEY, email TEXT NOT NULL, first INTEGER NOT NULL, at INTEGER NOT NULL, title TEXT NOT NULL, place TEXT NOT NULL, line TEXT NOT NULL, asked TEXT NOT NULL, changes INTEGER NOT NULL, ai INTEGER NOT NULL, saved INTEGER NOT NULL, test INTEGER NOT NULL, text TEXT NOT NULL, body TEXT NOT NULL, no TEXT NOT NULL)',
      // one invite link for each tester. devices: phones and laptops it was opened on
      'links (code TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, made INTEGER NOT NULL, opens INTEGER NOT NULL DEFAULT 0, devices INTEGER NOT NULL DEFAULT 0, last INTEGER NOT NULL DEFAULT 0)',
      // a consultation given as a gift: one page for one person, at /gift/ and the slug
      "gifts (slug TEXT PRIMARY KEY, name TEXT NOT NULL, first TEXT NOT NULL, sender TEXT NOT NULL, host TEXT NOT NULL, hello TEXT NOT NULL, made INTEGER NOT NULL, opens INTEGER NOT NULL DEFAULT 0, last INTEGER NOT NULL DEFAULT 0, sent INTEGER NOT NULL DEFAULT 0)",
      // numbers with nobody's name on them. picks: what happened to each skill. sittings: one line for each visit. gap: days since that device was last here, -1 for never
      'picks (day TEXT NOT NULL, what TEXT NOT NULL, cat TEXT NOT NULL, skill TEXT NOT NULL, place TEXT NOT NULL, country TEXT NOT NULL, city TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, what, cat, skill, place, country, city))',
      'sittings (id TEXT PRIMARY KEY, day TEXT NOT NULL, country TEXT NOT NULL, source TEXT NOT NULL, phone INTEGER NOT NULL, gap INTEGER NOT NULL, secs INTEGER NOT NULL, skills INTEGER NOT NULL, trips INTEGER NOT NULL, changes INTEGER NOT NULL, got INTEGER NOT NULL, saved INTEGER NOT NULL, shared INTEGER NOT NULL, asked INTEGER NOT NULL)'
    ]) this.sql.exec('CREATE TABLE IF NOT EXISTS ' + t);
    // added later, so a database made before them gets them too
    for (const c of ['source', 'why', 'note']) if (!this.one("SELECT name FROM pragma_table_info('skills') WHERE name = ?", c)) this.sql.exec(`ALTER TABLE skills ADD COLUMN ${c} TEXT NOT NULL DEFAULT ''`);
    if (!this.one("SELECT name FROM pragma_table_info('people') WHERE name = 'checked'")) this.sql.exec('ALTER TABLE people ADD COLUMN checked INTEGER NOT NULL DEFAULT 0');
    for (const c of ['no', 'trip']) if (!this.one("SELECT name FROM pragma_table_info('people') WHERE name = ?", c)) this.sql.exec(`ALTER TABLE people ADD COLUMN ${c} TEXT NOT NULL DEFAULT ''`);
    if (!this.one("SELECT name FROM pragma_table_info('sessions') WHERE name = 'email'")) this.sql.exec("ALTER TABLE sessions ADD COLUMN email TEXT NOT NULL DEFAULT ''");
    if (!this.one("SELECT name FROM pragma_table_info('sessions') WHERE name = 'who'")) this.sql.exec("ALTER TABLE sessions ADD COLUMN who TEXT NOT NULL DEFAULT ''");
    if (!this.one("SELECT name FROM pragma_table_info('sessions') WHERE name = 'seen'")) this.sql.exec('ALTER TABLE sessions ADD COLUMN seen INTEGER NOT NULL DEFAULT 0');
    if (!this.one("SELECT name FROM pragma_table_info('plans') WHERE name = 'no'")) this.sql.exec("ALTER TABLE plans ADD COLUMN no TEXT NOT NULL DEFAULT ''");
    if (!this.one("SELECT name FROM pragma_table_info('logins') WHERE name = 'link'")) this.sql.exec("ALTER TABLE logins ADD COLUMN link TEXT NOT NULL DEFAULT ''");
    if (this.get('door') !== '1') { this.put('closed', 'all'); this.put('door', '1') } // 1 January 2027: the whole site went behind the door
    if (this.get('found') !== '1') { const t = Date.now(); for (const [n, p, f, w] of FOUND) { const india = /, India$/.test(p); this.sql.exec("INSERT OR IGNORE INTO skills (key, name, place, first, last, family, home, abroad, source, why) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'found', ?)", tidy(n), n, p, t, t, f, india ? p : '', india ? '' : p, w) } this.put('found', '1') }
  }
  all(q, ...a) { return this.sql.exec(q, ...a).toArray() }
  one(q, ...a) { return this.all(q, ...a)[0] }
  get(k, or = '') { return this.one('SELECT val FROM settings WHERE key = ?', k)?.val ?? or }
  put(k, v) { this.sql.exec('INSERT INTO settings (key, val) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET val = excluded.val', k, String(v)) }

  // ---- counting ----
  has(d, w) { return this.one('SELECT n FROM uses WHERE day = ? AND who = ?', d, w)?.n || 0 }
  tick(d, w) {
    if (!this.one('SELECT n FROM uses WHERE day = ? LIMIT 1', d)) this.sql.exec('DELETE FROM uses WHERE day < ?', day(Date.now() - 864e5));
    this.sql.exec('INSERT INTO uses (day, who, n) VALUES (?, ?, 1) ON CONFLICT (day, who) DO UPDATE SET n = n + 1', d, w);
  }
  limits(d) { return {ai: this.get('ai', 'on') === 'on', person: Number(this.get('person', d.person)), total: Number(this.get('total', d.total))} }
  // may this visitor have an AI plan? The team, once logged in, always may
  // Who can use the site. It starts with testers only, until the team changes it at the desk
  // all: only testers see the site. on: anyone may look, only testers log in and use the AI. off: open to everyone
  level() { return this.get('closed', 'all') }
  closed() { return this.level() !== 'off' }
  testers() { return this.get('testers').split(',').filter(Boolean) }
  allowed(email) { const g = email.match(GIFTED)?.[1]; if (g) return !!this.gift(g); return this.testers().includes(email) || this.emails().includes(email) }
  gate() { return {id: this.client(), closed: this.closed(), door: this.level() === 'all'} }
  async enter(key) { const e = await this.tester(key); if (e) this.sql.exec('INSERT INTO visits (email, at) VALUES (?, ?) ON CONFLICT (email) DO UPDATE SET at = excluded.at', e, Date.now()); return !!e }
  // kept for ninety days, and never with an address of the device or the place
  agree(email, name) { this.sql.exec('INSERT OR IGNORE INTO agreed (email, v, name, at) VALUES (?, ?, ?, ?)', email, NOW, name || '', Date.now()) }
  log(what, email = '', name = '', link = '') {
    const l = link && this.one('SELECT code FROM links WHERE code = ?', link)?.code || '';
    const old = Date.now() - 90 * 864e5; this.sql.exec('DELETE FROM logins WHERE at < ?', old); this.sql.exec('DELETE FROM visits WHERE at < ?', old);
    this.sql.exec('INSERT INTO logins (at, what, email, name, link) VALUES (?, ?, ?, ?, ?)', Date.now(), what, email, name, l);
    this.sql.exec('DELETE FROM logins WHERE id <= (SELECT MAX(id) FROM logins) - 5000');
    if (what === 'in') this.sql.exec('INSERT INTO visits (email, at) VALUES (?, ?) ON CONFLICT (email) DO UPDATE SET at = excluded.at', email, Date.now());
  }
  away(who, email, name, link) { if (this.room(who, 'away', 10, 300)) this.log('away', email, name, link) }
  // a request to be let in is done once that person is on the list
  settle() { for (const p of this.all("SELECT id, contact FROM people WHERE kind = 'tester' AND status = 'new'")) if (this.allowed(String(p.contact).toLowerCase())) this.sql.exec("UPDATE people SET status = 'closed' WHERE id = ?", p.id) }
  // every tester has one link, and the link goes when the tester goes
  tie() {
    const t = this.testers(), A = 'abcdefghjkmnpqrstuvwxyz23456789', have = this.all('SELECT code, email FROM links');
    for (const l of have) if (!t.includes(l.email)) { this.sql.exec('DELETE FROM links WHERE code = ?', l.code); this.sql.exec("UPDATE logins SET link = 'gone' WHERE link = ?", l.code) }
    for (const e of t) if (!have.some(l => l.email === e)) this.sql.exec('INSERT INTO links (code, name, email, made) VALUES (?, ?, ?, ?)', [...crypto.getRandomValues(new Uint8Array(10))].map(x => A[x % A.length]).join(''), '', e, Date.now());
  }
  holder(code) { const l = this.one('SELECT name, email FROM links WHERE code = ?', code); return l ? l.name || l.email : '' }
  // what the door may say to somebody holding an invite link: enough of the email to recognise your own, not enough to learn somebody else's
  hint(code) { const e = this.one('SELECT email FROM links WHERE code = ?', code)?.email || '', [a, b] = e.split('@'); return b && this.allowed(e) ? a.slice(0, a.length > 4 ? 2 : 1) + '\u2022\u2022\u2022' + (a.length > 6 ? a.slice(-2) : '') + '@' + b : '' }
  async opened(who, token, code, fresh) {
    if (!this.holder(code) || await this.team(token) || !this.room(who, 'opened', 60, 3000)) return false;
    this.sql.exec('UPDATE links SET opens = opens + 1, devices = devices + ?, last = ? WHERE code = ?', fresh ? 1 : 0, Date.now(), code); return true;
  }
  async pass(email, last = MONTH) { const t = random(), now = Date.now(); this.sql.exec('DELETE FROM passes WHERE until < ?', now); this.sql.exec('INSERT INTO passes (id, email, until) VALUES (?, ?, ?)', await sha(t), email, now + last); return t }
  // taking someone off the list stops their pass at once
  async tester(key) { if (!/^[0-9a-f]{64}$/.test(key)) return ''; const r = this.one('SELECT email, until FROM passes WHERE id = ?', await sha(key)); return r && r.until > Date.now() && this.allowed(r.email) ? r.email : '' }
  async use(who, token, defaults, key = '') {
    const d = day();
    if (await this.team(token)) { this.tick(d, 'team'); return '' }
    const l = this.limits(defaults), tester = await this.tester(key);
    if (!l.ai) return 'off';
    if (this.closed() && !tester) return 'closed';
    if (tester) who = 't ' + (await sha(d + (tester.match(GIFTED)?.[1] || tester))).slice(0, 24); // counted by person, not by address. One gift is one person, on however many phones
    if (this.has(d, who) >= l.person) return 'you';
    if (this.has(d, 'everyone') >= l.total) return 'everyone';
    this.tick(d, who); this.tick(d, 'everyone'); return '';
  }
  // a ceiling on everything else strangers can write: per visitor, and for everybody
  room(who, what, mine, all) { const d = day(), a = what + ' ' + who, b = what + ' all'; if (this.has(d, a) >= mine || this.has(d, b) >= all) return false; this.tick(d, a); this.tick(d, b); return true }

  // ---- gifts ----
  gift(slug) { return /^[a-z0-9-]{2,40}$/.test(slug) && this.one('SELECT slug, name, first, sender, host, hello FROM gifts WHERE slug = ?', slug) || null }
  async giftopen(who, token, slug) { if (!this.gift(slug) || await this.team(token) || !this.room(who, 'giftopen', 30, 1000)) return false; this.sql.exec('UPDATE gifts SET opens = opens + 1, last = ? WHERE slug = ?', Date.now(), slug); return true }
  // a few phones for each gift, so a link that gets around does not open the site to everybody. Each phone sees only its own trips
  async giftpass(who, token, slug, key) {
    if (!this.gift(slug)) return {error: 'gone'}; const e = await this.tester(key); if (e.match(GIFTED)?.[1] === slug) return {key}; // opening a gift always logs in as the person it is for, whoever was logged in before
    const us = await this.team(token) || this.isteam(e), like = 'gift:' + slug + ':%';
    if (!us && (!this.room(who, 'giftpass', 10, 200) || this.one('SELECT COUNT(*) n FROM passes WHERE email LIKE ? AND email NOT LIKE ? AND until > ?', like, '%:' + US, Date.now()).n >= PHONES)) return {error: 'limit'};
    if (!us) this.agree('gift:' + slug, this.gift(slug).name);
    return {key: await this.pass('gift:' + slug + ':' + (us ? US : random().slice(0, 12)), 6 * MONTH)};
  }
  async ideas(key) { const e = await this.owner(key); return e ? this.all('SELECT id, title, place, saved, text FROM plans WHERE email = ? ORDER BY saved DESC, at DESC LIMIT 12', e) : [] }
  async giftsent(who, token, slug, p) {
    const ideas = (await this.ideas(p.key)).filter(x => p.ideas.includes(x.id));
    const g = this.gift(slug); if (!g) return 'gone'; if (!this.room(who, 'gift', 10, 200)) return 'limit'; const test = await this.team(token) ? 1 : 0;
    this.sql.exec("INSERT INTO people (at, kind, name, contact, country, title, body, grade, score, device, test, trip) VALUES (?, 'gift', ?, ?, '', ?, ?, '', 100, ?, ?, ?)", Date.now(), p.name, p.phone || p.email, 'from ' + g.sender, [p.phone && p.email && 'Email: ' + p.email, ideas.length && 'Ideas from the site: ' + ideas.map(x => x.title + ' (' + x.place + ')').join('; '), p.body].filter(Boolean).join('\n'), p.device ? await sha(p.device) : '', test, ideas.map(x => x.text).filter(Boolean).join('\n\n- - -\n\n').slice(0, 30000));
    if (!test) this.sql.exec('UPDATE gifts SET sent = ? WHERE slug = ?', Date.now(), slug); return '';
  }

  // ---- what the website sends ----
  // no more than 60 alerts a day, so nobody can fill the team's inbox
  bookroom(who) { return this.room(who, 'book', 80, 4000) }
  alertroom() { return this.room('desk', 'alert', 60, 60) }
  async person(who, token, p) {
    // somebody who is already let in, but filled in the form instead of logging in. Nothing to ask the team, so it is only noted in the log
    if (p.kind === 'tester' && this.allowed(p.contact.toLowerCase())) { const e = p.contact.toLowerCase(); if (this.room(who, 'away', 10, 300)) this.log('ask', e, p.name, p.link && this.holder(p.link) ? p.link : ''); return this.one('SELECT email FROM links WHERE code = ?', p.link || '')?.email === e ? 'in' : true }
    if (p.kind === 'tester' && p.link && this.holder(p.link)) { p.body = 'Came with the invite link of ' + this.holder(p.link); if (this.room(who, 'away', 10, 300)) this.log('ask', p.contact.toLowerCase(), p.name, p.link) }
    if (!this.room(who, 'people', 40, 3000)) return false;
    if (p.kind === 'tester' && this.one("SELECT id FROM people WHERE kind = 'tester' AND contact = ? AND status = 'new'", p.contact)) return true;
    const test = await this.team(token) ? 1 : 0, device = p.device ? await sha(p.device) : '';
    if (p.kind === 'joined' && device && this.one("SELECT id FROM people WHERE device = ? AND contact = ? AND kind = 'joined'", device, p.contact)) return true;
    this.sql.exec('INSERT INTO people (at, kind, name, contact, country, title, body, grade, score, device, test, checked, no, trip) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', Date.now(), p.kind, p.name, p.contact, p.country, p.title, p.body, p.grade, p.score, device, test, p.checked ? 1 : 0, p.no || '', p.trip || '');
    return 'new';
  }
  async forget(who, device, key = '') {
    const e = await this.owner(key); if (!device && !e || !this.room(who, 'forget', 20, 3000)) return false;
    if (device) this.sql.exec('DELETE FROM people WHERE device = ?', await sha(device));
    if (e) for (const t of ['plans', 'logins', 'visits', 'passes']) this.sql.exec(`DELETE FROM ${t} WHERE email = ?`, e);
    if (e) this.sql.exec('DELETE FROM agreed WHERE email = ?', e.replace(GIFTED, 'gift:$1'));
    return true;
  }

  // ---- trips people build while logged in ----
  async owner(key) { if (!/^[0-9a-f]{64}$/.test(key)) return ''; const r = this.one('SELECT email, until FROM passes WHERE id = ?', await sha(key)); return r && r.until > Date.now() && (!this.closed() || this.allowed(r.email)) ? r.email : '' }
  async plan(who, token, key, p) {
    const e = await this.owner(key), test = !e && await this.team(token) || e.endsWith(':' + US); if (!e && !test) return 'login';
    if (!this.room(who, 'plans', 300, 4000)) return 'limit';
    const email = e || '', was = this.one('SELECT email, saved FROM plans WHERE id = ?', p.id), t = Date.now(); if (was && was.email !== email) return 'login';
    this.sql.exec(`INSERT INTO plans (id, email, first, at, title, place, line, asked, changes, ai, saved, test, text, body, no) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (id) DO UPDATE SET at = excluded.at, title = excluded.title, place = excluded.place, line = excluded.line, changes = excluded.changes, ai = excluded.ai, saved = max(saved, excluded.saved), text = excluded.text, body = excluded.body, no = excluded.no`,
      p.id, email, t, t, p.title, p.place, p.line, p.asked, p.changes, p.ai, p.saved, test ? 1 : 0, p.text, p.body, p.no);
    this.sql.exec('DELETE FROM plans WHERE email = ? AND id NOT IN (SELECT id FROM plans WHERE email = ? ORDER BY saved DESC, at DESC LIMIT 100)', email, email);
    return '';
  }
  // every trip they built, whether or not they pressed Save it. Removing one deletes it here too
  async mine(key) { const e = await this.owner(key); return e ? this.all('SELECT id, body FROM plans WHERE email = ? ORDER BY at DESC LIMIT 60', e).map(r => ({id: r.id, trip: JSON.parse(r.body)})) : null }
  async unplan(key, id) { const e = await this.owner(key); if (!e) return false; this.sql.exec('DELETE FROM plans WHERE id = ? AND email = ?', id, e); return true }
  async read(token, id) { return await this.team(token) ? this.one('SELECT text, body FROM plans WHERE id = ?', id) || {text: '', body: '{}'} : null }
  skill(who, name, place, asked) {
    const key = tidy(name); if (key.length < 3 || !this.room(who, 'skills', 60, 3000)) return false; const t = Date.now();
    if (!this.one('SELECT key FROM skills WHERE key = ?', key) && this.one('SELECT COUNT(*) n FROM skills').n >= 5000) return false;
    this.sql.exec('INSERT INTO skills (key, name, place, asked, seen, first, last) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (key) DO UPDATE SET asked = asked + excluded.asked, seen = seen + excluded.seen, last = excluded.last', key, name, place, asked ? 1 : 0, asked ? 0 : 1, t, t);
    return true;
  }
  async trip(who, token, skill, place, ai) {
    if (await this.team(token)) return true;
    if (!this.room(who, 'trips', 100, 8000)) return false; const d = day();
    this.sql.exec('INSERT INTO trips (day, skill, place, ai, n) VALUES (?, ?, ?, ?, 1) ON CONFLICT (day, skill, place, ai) DO UPDATE SET n = n + 1', d, skill, place, ai ? 1 : 0); return true;
  }
  async pick(who, token, p) {
    if (await this.team(token)) return true;
    if (!this.room(who, 'picks', 200, 12000)) return false;
    this.sql.exec('INSERT INTO picks (day, what, cat, skill, place, country, city, n) VALUES (?, ?, ?, ?, ?, ?, ?, 1) ON CONFLICT (day, what, cat, skill, place, country, city) DO UPDATE SET n = n + 1', day(), p.what, p.cat, p.skill, p.place, p.country, p.city); return true;
  }
  async visit(who, token, v) {
    if (await this.team(token)) return true;
    if (!this.room(who, 'visits', 300, 20000)) return false;
    this.sql.exec(`INSERT INTO sittings (id, day, country, source, phone, gap, secs, skills, trips, changes, got, saved, shared, asked) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (id) DO UPDATE SET secs = max(secs, excluded.secs), skills = max(skills, excluded.skills), trips = max(trips, excluded.trips), changes = max(changes, excluded.changes), got = max(got, excluded.got), saved = max(saved, excluded.saved), shared = max(shared, excluded.shared), asked = max(asked, excluded.asked)`,
      v.id, day(), v.country, v.source, v.phone, v.gap, v.secs, v.skills, v.trips, v.changes, v.got, v.saved, v.shared, v.asked);
    this.sql.exec('DELETE FROM sittings WHERE day < ?', day(Date.now() - 400 * 864e5)); return true;
  }
  async stats(token, days) {
    if (!await this.team(token)) return null; const from = day(Date.now() - (days - 1) * 864e5), S = 'FROM sittings WHERE day >= ?';
    // somebody's first visit inside the window: never here before, or last here before the window began
    const total = this.one(`SELECT COUNT(*) visits, SUM(CASE WHEN gap < 0 OR julianday(day) - gap < julianday(?) THEN 1 ELSE 0 END) people, SUM(CASE WHEN gap < 0 THEN 1 ELSE 0 END) fresh, SUM(phone) phone, SUM(skills) skills, SUM(trips) trips, SUM(got) got,
      SUM(trips > 0) built, SUM(changes > 0) changed, SUM(got > 0 OR saved > 0 OR shared > 0) kept, SUM(got > 0) downloaded, SUM(asked > 0) asked ${S}`, from, from), mid = q => total.visits ? this.one(`SELECT secs ${S} ORDER BY secs LIMIT 1 OFFSET ?`, from, Math.floor(total.visits * q))?.secs || 0 : 0;
    const by = c => this.all(`SELECT ${c} k, COUNT(*) visits, SUM(trips > 0) built, SUM(got > 0) got, SUM(asked > 0) asked ${S} GROUP BY ${c} ORDER BY visits DESC LIMIT 60`, from);
    const w = x => `SUM(CASE WHEN what = '${x}' THEN n ELSE 0 END) ${x}`, of = (c, n) => this.all(`SELECT ${c} k, MAX(cat) cat, ${['seen', 'built', 'got', 'saved', 'asked'].map(w).join(', ')} FROM picks WHERE day >= ? AND ${c} <> '' GROUP BY ${c} ORDER BY built DESC, seen DESC LIMIT ${n}`, from);
    return {days, total: {...total, middle: mid(.5), long: mid(.9)}, daily: this.all(`SELECT day k, COUNT(*) visits, SUM(trips) trips ${S} GROUP BY day ORDER BY day`, from), countries: by('country'), sources: by('source'), cats: of('cat', 20), skills: of('skill', 100), places: of('place', 40), cities: of('city', 40)};
  }
  live() { return this.all("SELECT name, family, home, abroad, words FROM skills WHERE status = 'live' ORDER BY rowid").map(s => ({n: s.name, f: s.family, d: s.home || '', o: s.abroad || '', a: JSON.parse(s.words || '[]')})) }

  // ---- the team login ----
  emails() { return [...new Set([OWNER, ...this.get('emails').split(',').filter(Boolean)])] }
  client() { return this.get('google') }
  // email comes from google.js, which has checked it
  async known(email, name, link = '') { if (!this.ready() || !this.emails().includes(email)) { this.log('away', email, name, link); return {error: 'notteam'} } this.log('desk', email, name, link); return {token: await this.open(email, email)} }
  isteam(email) { return this.emails().includes(email) }
  door(who, email) { return this.room(who, 'door', 60, 8000) && this.emails().includes(email.toLowerCase()) }
  ready() { return !!this.get('pass') && this.get('code') === SETUP }
  // '' for nobody, 'owner' or 'admin'. A login made with the password has no email on it. An admin taken off the list is out at once
  async role(token) {
    if (!token) return ''; const r = this.one('SELECT until, email, who FROM sessions WHERE id = ?', await sha(token)); if (!r || r.until <= Date.now()) return '';
    if (!r.email && !this.emails().includes(r.who)) return ''; // a password login with no name on it, or the name of somebody no longer on the list, is over
    return !r.email || r.email === OWNER ? 'owner' : this.emails().includes(r.email) ? 'admin' : '';
  }
  // an admin who comes back while still logged in is written down too, once for each sitting
  async back(token) {
    const id = await sha(token), r = this.one('SELECT email, who, seen FROM sessions WHERE id = ?', id), now = Date.now(); if (!r) return;
    if (now - r.seen > 30 * 6e4) this.log(r.email ? 'desk' : 'key', r.email || r.who); this.sql.exec('UPDATE sessions SET seen = ? WHERE id = ?', now, id);
  }
  async team(token) { return !!await this.role(token) }
  async open(email = '', who = '') { const t = random(), now = Date.now(); this.sql.exec('DELETE FROM sessions WHERE until < ?', now); this.sql.exec('INSERT INTO sessions (id, until, email, who, seen) VALUES (?, ?, ?, ?, ?)', await sha(t), now + MONTH, email, who, now); return t }
  // six wrong guesses and that address waits fifteen minutes; six hundred from anywhere and everybody does
  blocked(who) { const s = 'try ' + Math.floor(Date.now() / WAIT); return this.has(s, who) >= TRIES || this.has(s, 'any') >= 600 }
  wrong(who) { const s = 'try ' + Math.floor(Date.now() / WAIT); this.sql.exec("DELETE FROM uses WHERE day LIKE 'try %' AND day <> ?", s); for (const w of [who, 'any']) this.sql.exec('INSERT INTO uses (day, who, n) VALUES (?, ?, 1) ON CONFLICT (day, who) DO UPDATE SET n = n + 1', s, w) }
  async setup(who, code, pass) {
    if (this.ready()) return {error: 'done'};
    if (this.blocked(who)) return {error: 'wait'};
    if (!same(await sha(tidy(code).replace(/ /g, '')), SETUP)) { this.wrong(who); return {error: 'code'} }
    if (pass.length < 10) return {error: 'short'};
    const salt = random(), h = await slow(pass, salt);
    if (this.ready()) return {error: 'done'};
    this.sql.exec('DELETE FROM sessions'); this.put('salt', salt); this.put('pass', h); this.put('code', SETUP); return {token: await this.open('', OWNER)};
  }
  async login(who, pass, email = '') {
    if (!this.ready()) return {error: 'setup'};
    if (this.blocked(who)) return {error: 'wait'};
    this.wrong(who); // counted before the slow part, so guesses sent together cannot slip through
    if (!same(await slow(pass, this.get('salt')), this.get('pass'))) { this.log('wrong', /^[^\s@]+@[^\s@]+$/.test(email) ? email : ''); return {error: 'pass'} }
    if (!this.emails().includes(email)) return {error: 'whoareyou'}; // the password is right, so say it, but we want a name in the log
    this.log('key', email);
    this.sql.exec("DELETE FROM uses WHERE day LIKE 'try %' AND who = ?", who); return {token: await this.open('', email)};
  }
  async logout(token, everywhere) { if (everywhere && await this.role(token) === 'owner') this.sql.exec('DELETE FROM sessions'); else this.sql.exec('DELETE FROM sessions WHERE id = ?', await sha(token)) }

  // ---- what the desk shows and changes. Every one checks the login first ----
  async see(token, defaults) {
    const role = await this.role(token); if (!role) return null; await this.back(token); this.tie(); const d = day(), from = day(Date.now() - 29 * 864e5);
    const seen = Object.fromEntries(this.all('SELECT email, at FROM visits').map(v => [v.email, v.at])), last = Object.fromEntries(this.all("SELECT email, MAX(at) at FROM logins WHERE what = 'in' GROUP BY email").map(v => [v.email, v.at]));
    const testers = await Promise.all([...new Set([...this.testers(), ...this.emails()])].map(async e => ({email: e, last: last[e] || 0, seen: seen[e] || 0, ai: this.has(d, 't ' + (await sha(d + e)).slice(0, 24))})));
    return {
      // how many phones are in and how many trips they built. Not which ones: that comes only when the person sends them
      gifts: this.all('SELECT * FROM gifts ORDER BY made DESC LIMIT 200').map(g => ({...g, phones: this.one('SELECT COUNT(*) n FROM passes WHERE email LIKE ? AND email NOT LIKE ? AND until > ?', 'gift:' + g.slug + ':%', '%:' + US, Date.now()).n, built: this.one('SELECT COUNT(*) n FROM plans WHERE email LIKE ? AND test = 0', 'gift:' + g.slug + ':%').n})),
      // no name or email here on purpose: a trip gets a name only when its owner writes to us with it
      plans: this.all("SELECT id, at, title, place, line, asked, changes, ai, saved, test, no FROM plans ORDER BY at DESC LIMIT 300"),
      links: this.all('SELECT * FROM links ORDER BY made DESC LIMIT 300').map(l => ({...l, others: this.all("SELECT email, MAX(name) name, MAX(at) at, COUNT(*) n, SUM(what = 'in') inside FROM logins WHERE link = ? AND email <> '' AND email <> ? GROUP BY email ORDER BY at DESC LIMIT 30", l.code, l.email), self: l.email && this.one("SELECT COUNT(*) n FROM logins WHERE link = ? AND email = ? AND what = 'in'", l.code, l.email)?.n || 0})),
      terms: TERMS, agreed: this.all('SELECT email, v, name, at FROM agreed ORDER BY at DESC LIMIT 500'),
      logins: this.all('SELECT at, what, email, name, link FROM logins ORDER BY id DESC LIMIT 500'), testers,
      people: (this.settle(), this.all('SELECT id, at, kind, name, contact, country, title, body, grade, score, status, note, test, checked, no, trip FROM people ORDER BY id DESC LIMIT 500')),
      skills: this.all('SELECT * FROM skills ORDER BY asked * 3 + seen DESC, last DESC, name LIMIT 2000').map(s => ({...s, words: JSON.parse(s.words || '[]')})),
      trips: this.all('SELECT skill, place, SUM(n) n, SUM(CASE WHEN ai = 1 THEN n ELSE 0 END) ai FROM trips WHERE day >= ? GROUP BY skill, place ORDER BY n DESC LIMIT 100', from),
      days: this.all('SELECT day, SUM(n) n, SUM(CASE WHEN ai = 1 THEN n ELSE 0 END) ai FROM trips WHERE day >= ? GROUP BY day ORDER BY day', from),
      today: {everyone: this.has(d, 'everyone'), team: this.has(d, 'team')}, settings: {...this.limits(defaults), google: this.client(), closed: this.level(), testers: this.testers()}, families: FAMILIES,
      role, admins: this.emails().map(e => ({email: e, owner: e === OWNER, name: this.one("SELECT name FROM logins WHERE email = ? AND name <> '' ORDER BY id DESC LIMIT 1", e)?.name || '', last: this.one("SELECT MAX(at) at FROM logins WHERE email = ? AND what IN ('desk', 'key')", e)?.at || 0}))
    };
  }
  async change(token, b) {
    const role = await this.role(token); if (!role) return null; const s = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';
    if (b.do === 'person') { if (!STATUS.includes(b.status)) return {error: 'bad'}; this.sql.exec('UPDATE people SET status = ?, note = ? WHERE id = ?', b.status, s(b.note, 2000), Number(b.id)) }
    else if (b.do === 'remove') this.sql.exec('DELETE FROM people WHERE id = ?', Number(b.id));
    else if (b.do === 'cleartests') this.sql.exec('DELETE FROM people WHERE test = 1');
    // adding a tester puts them on the list and makes their own link, in one go. Nobody gets on the list any other way than by the team's hand
    else if (b.do === 'addtester') {
      const name = s(b.name, 60), email = s(b.email, 120).toLowerCase(), l = this.testers(); if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]{2,}$/.test(email)) return {error: 'email'};
      const had = l.includes(email); if (!had) { if (l.length >= 100) return {error: 'full'}; this.put('testers', [...l, email].join(',')) }
      this.tie(); if (name) this.sql.exec('UPDATE links SET name = ? WHERE email = ?', name, email); return {ok: true, had, code: this.one('SELECT code FROM links WHERE email = ?', email).code};
    }
    // admins: only the owner's hand puts them on the list or takes them off
    else if (b.do === 'addadmin' || b.do === 'dropadmin') {
      if (role !== 'owner') return {error: 'owner'}; const email = s(b.email, 120).toLowerCase(), l = this.emails().filter(x => x !== OWNER);
      if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]{2,}$/.test(email)) return {error: 'email'}; if (email === OWNER) return b.do === 'addadmin' ? {ok: true} : {error: 'bad'};
      if (b.do === 'addadmin') { if (!l.includes(email) && l.length >= 20) return {error: 'fulladmin'}; this.put('emails', [...new Set([...l, email])].join(',')) }
      else { this.put('emails', l.filter(x => x !== email).join(',')); this.sql.exec('DELETE FROM sessions WHERE email = ?', email); if (!this.testers().includes(email)) this.sql.exec('DELETE FROM passes WHERE email = ?', email) }
    }
    else if (b.do === 'addgift') {
      const one = (v, n) => s(v, n).replace(/\s+/g, ' '), name = one(b.name, 60), sender = one(b.sender, 40), first = name.split(' ')[0], slug = s(b.slug, 40).toLowerCase() || first.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (!name || !sender) return {error: 'giftname'}; if (!/^[a-z0-9][a-z0-9-]{0,38}[a-z0-9]$/.test(slug)) return {error: 'giftslug'}; if (this.gift(slug)) return {error: 'gifttaken'};
      this.sql.exec('INSERT INTO gifts (slug, name, first, sender, host, hello, made) VALUES (?, ?, ?, ?, ?, ?, ?)', slug, name, first, sender, one(b.host, 40), one(b.hello, 40) || 'Happy birthday', Date.now()); return {ok: true, slug};
    }
    // the same gift and the same link, as if nobody had opened it yet. For after our own tests
    else if (b.do === 'freshgift') { const g = this.gift(s(b.slug, 40)); if (g) { for (const t of ['passes', 'plans', 'visits']) this.sql.exec(`DELETE FROM ${t} WHERE email LIKE ?`, 'gift:' + g.slug + ':%'); this.sql.exec('UPDATE gifts SET opens = 0, last = 0, sent = 0 WHERE slug = ?', g.slug); this.sql.exec('DELETE FROM agreed WHERE email = ?', 'gift:' + g.slug) } }
    else if (b.do === 'dropgift') { const g = this.gift(s(b.slug, 40)); if (g) { this.sql.exec('DELETE FROM gifts WHERE slug = ?', g.slug); this.sql.exec('DELETE FROM agreed WHERE email = ?', 'gift:' + g.slug); for (const t of ['passes', 'plans', 'visits']) this.sql.exec(`DELETE FROM ${t} WHERE email LIKE ?`, 'gift:' + g.slug + ':%') } }
    else if (b.do === 'droptester') { const email = s(b.email, 120).toLowerCase(); this.put('testers', this.testers().filter(x => x !== email).join(',')); this.sql.exec('DELETE FROM passes WHERE email = ?', email); this.tie() }
    else if (b.do === 'dropplan') this.sql.exec('DELETE FROM plans WHERE id = ?', s(b.id, 60));
    else if (b.do === 'dropmytests') this.sql.exec('DELETE FROM plans WHERE test = 1');
    else if (b.do === 'addskills') {
      const src = ['asked', 'found', 'team'].includes(b.source) ? b.source : 'team', t = Date.now(); let added = 0, again = 0;
      for (const x of (Array.isArray(b.list) ? b.list : []).slice(0, 100)) {
        const name = s(x?.name, 60), place = s(x?.place, 60), key = tidy(name); if (key.length < 3) continue;
        if (this.one('SELECT key FROM skills WHERE key = ?', key)) { again++; if (src === 'asked') this.sql.exec('UPDATE skills SET asked = asked + 1, last = ? WHERE key = ?', t, key) }
        else { added++; this.sql.exec('INSERT INTO skills (key, name, place, asked, first, last, source) VALUES (?, ?, ?, ?, ?, ?, ?)', key, name, place, src === 'asked' ? 1 : 0, t, t, src) }
      }
      return {ok: true, added, again};
    }
    else if (b.do === 'skill') {
      const was = this.one('SELECT key FROM skills WHERE key = ?', s(b.key, 80)), name = s(b.name, 60), home = s(b.home, 60), abroad = s(b.abroad, 60), note = s(b.note, 1000);
      if (b.status === 'live') {
        if (tidy(name).length < 3 || !FAMILIES.includes(b.family) || !home && !abroad) return {error: 'missing'};
        const words = [...new Set([name, ...(Array.isArray(b.words) ? b.words : [])].map(tidy).filter(x => x.length > 2 && x.length < 50))].slice(0, 20), key = was?.key || tidy(name), t = Date.now();
        this.sql.exec("INSERT INTO skills (key, name, first, last, status, family, home, abroad, words, note) VALUES (?, ?, ?, ?, 'live', ?, ?, ?, ?, ?) ON CONFLICT (key) DO UPDATE SET name = excluded.name, status = 'live', family = excluded.family, home = excluded.home, abroad = excluded.abroad, words = excluded.words, note = excluded.note", key, name, t, t, b.family, home, abroad, JSON.stringify(words), note);
      } else if (was && b.status === 'keep') this.sql.exec('UPDATE skills SET name = ?, family = ?, home = ?, abroad = ?, note = ? WHERE key = ?', tidy(name).length > 2 ? name : was.key, FAMILIES.includes(b.family) ? b.family : '', home, abroad, note, was.key);
      else if (was && (b.status === 'no' || b.status === 'new')) this.sql.exec('UPDATE skills SET status = ? WHERE key = ?', b.status, was.key);
      else return {error: 'bad'};
    } else if (b.do === 'settings') {
      const n = (v, a, z) => Math.min(z, Math.max(a, Math.round(Number(v)) || a));
      if (b.testers !== undefined) { const l = [...new Set(s(b.testers, 8000).toLowerCase().split(/[\s,;]+/).filter(Boolean))]; if (l.length > 100 || l.some(x => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x))) return {error: 'email'}; this.put('testers', l.join(',')); this.put('closed', ['all', 'on', 'off'].includes(b.closed) ? b.closed : b.closed ? 'on' : 'off') }
      if (b.google !== undefined) { if (role !== 'owner') return {error: 'owner'}; const g = s(b.google, 200); if (g && !/^[\w-]+\.apps\.googleusercontent\.com$/.test(g)) return {error: 'google'}; this.put('google', g) }
      if (b.person !== undefined) { this.put('ai', b.ai ? 'on' : 'off'); this.put('person', n(b.person, 1, 200)); this.put('total', n(b.total, 1, 5000)) }
    } else return {error: 'bad'};
    return {ok: true};
  }
}
