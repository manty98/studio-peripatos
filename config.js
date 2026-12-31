// Settings. Anyone can read this file, so never put a key or a password here.

// The address of the AI server, for example 'https://studio-peripatos-ai.yourname.workers.dev'.
// Leave it empty to switch the AI off: the page then writes every trip by itself.
self.AI_SERVER='https://studio-peripatos.studioperipatos.workers.dev';

if(self.AI_SERVER)document.querySelectorAll('[data-ai]').forEach(e=>e.hidden=false);
