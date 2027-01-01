// Settings. Anyone can read this file, so never put a key or a password here.

// The address of the AI server, for example 'https://studio-peripatos-ai.yourname.workers.dev'.
// Leave it empty to switch the AI off: the page then writes every trip by itself.
// On our own address (workers.dev, or any domain connected to it in Cloudflare) the site talks to the server it came from.
self.AI_SERVER=/^https:/.test(location.href)&&!/github\.io$/.test(location.hostname)?location.origin:'https://studio-peripatos.studioperipatos.workers.dev';

if(self.AI_SERVER)document.querySelectorAll('[data-ai]').forEach(e=>e.hidden=false);
