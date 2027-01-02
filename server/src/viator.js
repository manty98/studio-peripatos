// Classes on Viator that fit a trip: the same skill, in the same town, or else the same country. Needs the secret VIATOR_KEY (an affiliate key).
// Viator's rules we follow: a search is kept for an hour at most, people book on Viator through the link Viator gives us, and reviews stay out of search engines
// (they only come through /api/book, which is a POST, and robots.txt closes /api/).
const API = 'https://api.viator.com/partner', HOUR = 3600, DAY = 86400;
const flat = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const SKIP = new Set('a an and the of in to with for your family home local making make craft art skills skill basics learning traditional class lesson course workshop'.split(' '));
const SAME = {pottery: 'potter|ceramic|clay', cooking: 'cook|culinary|chef', wine: 'wine|vineyard|winery', diving: 'dive|diving|scuba|padi', surfing: 'surf', baking: 'bak|bread|pastry', bread: 'bread|bak', weaving: 'weav|loom|textile', massage: 'massage', photography: 'photo', painting: 'paint', silversmithing: 'silver', jewellery: 'jewel', perfume: 'perfume|scent', chocolate: 'chocolate', coffee: 'coffee|barista|latte', sushi: 'sushi', pasta: 'pasta', kayaking: 'kayak', sailing: 'sail', climbing: 'climb', yoga: 'yoga', meditation: 'meditat', calligraphy: 'calligraph', dancing: 'danc', glassblowing: 'glass', batik: 'batik', flamenco: 'flamenco', tango: 'tango'};
const TEACH = /\b(class|classes|lesson|lessons|course|courses|workshop|workshops|learn|learning|training|school|masterclass|make your own|hands on|beginner|beginners|instructor)\b/;
const words = skill => flat(skill).split(' ').filter(w => w.length > 2 && !SKIP.has(w)).map(w => new RegExp('\\b(' + (SAME[w] || w.replace(/(ing|ies|es|s|y)$/, '') || w) + ')'));
const ALIAS = {'the uk': 'united kingdom', uae: 'united arab emirates', 'south korea': 'south korea', czechia: 'czech republic', turkiye: 'turkey'};

export const fits = (skill, p) => { const t = flat(p.title), all = t + ' ' + flat(p.description), w = words(skill); return w.length > 0 && w.every(r => r.test(all)) && w.some(r => r.test(t)) && TEACH.test(all) };
// "Kochi, Kerala" or "Mashiko, Japan": the town if Viator has it, and the country around it
export const spot = (list, place) => {
  const by = new Map(list.map(d => [d.destinationId, d])), part = String(place || '').split(',').map(flat).map(x => ALIAS[x] || x).filter(Boolean), last = part.at(-1);
  const up = d => { const o = []; for (let n = 0; d && n < 8; n++) { o.push(d); d = by.get(d.parentDestinationId) } return o };
  const town = part.length > 1 ? list.find(d => flat(d.name) === part[0] && d.type !== 'COUNTRY' && up(d).slice(1).some(u => flat(u.name) === last || u.type === 'COUNTRY' && last === 'kerala' && flat(u.name) === 'india')) : null;
  const wide = list.find(d => d.type === 'COUNTRY' && flat(d.name) === last) || list.find(d => flat(d.name) === last) || town && up(town).find(d => d.type === 'COUNTRY');
  return {town, wide};
};
const safe = (u, host) => { try { const x = new URL(u); return x.protocol === 'https:' && host.test(x.hostname) ? x.href : '' } catch { return '' } };
const card = p => {
  const v = (p.images?.find(i => i.isCover) || p.images?.[0])?.variants || [], img = [...v].sort((a, b) => a.width - b.width).find(x => x.width >= 400) || v.at(-1), d = p.duration || {}, mins = d.fixedDurationInMinutes || d.variableDurationFromMinutes || 0;
  return {title: String(p.title || '').slice(0, 140), text: String(p.description || '').replace(/\s+/g, ' ').slice(0, 170), img: safe(img?.url, /./), url: safe(p.productUrl, /(^|\.)viator\.com$/), stars: Math.round((p.reviews?.combinedAverageRating || 0) * 10) / 10, votes: p.reviews?.totalReviews || 0, from: p.pricing?.summary?.fromPrice || 0, cur: p.pricing?.currency || '', mins};
};

const ask = async (env, path, body, keep, net) => {
  const box = globalThis.caches?.default, id = new Request('https://viator.cache' + path + '?' + encodeURIComponent(JSON.stringify(body || ''))), old = box && await box.match(id).catch(() => null);
  if (old) return old.json();
  const r = await net(API + path, {method: body ? 'POST' : 'GET', headers: {'exp-api-key': env.VIATOR_KEY, Accept: 'application/json;version=2.0', 'Accept-Language': 'en-US', ...(body ? {'Content-Type': 'application/json'} : {})}, ...(body ? {body: JSON.stringify(body)} : {}), signal: AbortSignal.timeout(12000)});
  if (!r.ok) throw Error('viator ' + r.status);
  const t = await r.text(); if (box) await box.put(id, new Response(t, {headers: {'Cache-Control': 'max-age=' + keep, 'Content-Type': 'application/json'}})).catch(() => {});
  return JSON.parse(t);
};
export async function classes(env, skill, place, currency, net = fetch) {
  if (!env.VIATOR_KEY) return {off: true};
  const {town, wide} = spot((await ask(env, '/destinations', null, DAY, net)).destinations || [], place);
  for (const d of [town, wide]) {
    if (!d) continue;
    const r = await ask(env, '/search/freetext', {searchTerm: skill, productFiltering: {destination: String(d.destinationId)}, searchTypes: [{searchType: 'PRODUCTS', pagination: {start: 1, count: 30}}], currency}, HOUR, net);
    const list = (r.products?.results || []).filter(p => fits(skill, p)).map(card).filter(c => c.url && c.title).slice(0, 3);
    if (list.length) return {where: d.name, near: d === town, list};
  }
  return {list: []};
}
