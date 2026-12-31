// Checks a Google login. Google signs a short message with the person's name and email; we check that signature
// against Google's public keys, that it was made for our website, and that it has not run out.
const KEYS = 'https://www.googleapis.com/oauth2/v3/certs';
let keys = null, until = 0;
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const json = s => JSON.parse(new TextDecoder().decode(bytes(s)));
async function find(kid) {
  if (!keys || Date.now() > until || !keys.some(k => k.kid === kid)) {
    if (keys && Date.now() < until - 55 * 6e4) return null; // asked Google less than five minutes ago
    const r = await fetch(KEYS); if (!r.ok) throw Error('google keys ' + r.status);
    keys = (await r.json()).keys; until = Date.now() + 36e5;
  }
  return keys.find(k => k.kid === kid && k.kty === 'RSA') || null;
}
export async function google(token, client) {
  try {
    if (!client || typeof token !== 'string' || token.length > 4000) return null;
    const [h, p, s, more] = token.split('.'); if (!s || more !== undefined) return null;
    const head = json(h); if (head.alg !== 'RS256') return null;
    const k = await find(head.kid); if (!k) return null;
    const key = await crypto.subtle.importKey('jwk', {kty: k.kty, n: k.n, e: k.e, alg: 'RS256', ext: true}, {name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256'}, false, ['verify']);
    if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(s), new TextEncoder().encode(h + '.' + p))) return null;
    const c = json(p), now = Date.now() / 1000;
    if (c.aud !== client || !['accounts.google.com', 'https://accounts.google.com'].includes(c.iss) || !(c.exp > now) || c.iat > now + 300) return null;
    if (c.email_verified !== true || typeof c.email !== 'string') return null;
    const email = c.email.toLowerCase();
    // sure: Google itself runs this mailbox (a gmail address or a Google Workspace one). Only these may open the desk
    return {email, name: String(c.given_name || c.name || email.split('@')[0]).slice(0, 60), sure: /@(gmail|googlemail)\.com$/.test(email) || !!c.hd};
  } catch (e) { console.error('google', e?.message); return null }
}
