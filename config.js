// Settings. Anyone can read this file, so never put a key or a password here.

// The address of the AI server, for example 'https://studio-peripatos-ai.yourname.workers.dev'.
// Leave it empty to switch the AI off: the page then writes every trip by itself.
// On our own address (workers.dev, or any domain connected to it in Cloudflare) the site talks to the server it came from.
// www. goes to the plain address, so logins and saved trips stay in one place. The server does the same for /for/, /admin and the rest.
if(/^www\./.test(location.hostname))location.replace(location.href.replace('//www.','//'));
self.AI_SERVER=/^https:/.test(location.href)&&!/github\.io$/.test(location.hostname)?location.origin:'https://studio-peripatos.studioperipatos.workers.dev';

// Our Klook partner link, up to and including k_site= (from affiliate.klook.com, Create link). It is not a secret: every link shows it. Empty means no Klook links.
self.KLOOK='https://affiliate.klook.com/redirect?aid=151705&aff_adid=1735940&k_site=';

if(self.AI_SERVER)document.querySelectorAll('[data-ai]').forEach(e=>e.hidden=false);
