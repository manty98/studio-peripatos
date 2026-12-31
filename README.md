# Studio Peripatos

Travel to learn a skill, anywhere in the world. A plain website: no build step, no packages to install.

Live address: https://manty98.github.io/studio-peripatos/

## What is in here

| File | What it holds |
| --- | --- |
| `index.html` | Every page, its words and its styles |
| `config.js` | The address of the AI server |
| `words.js` | Page titles, search descriptions, picture descriptions |
| `dictionary.js` | The list of skills and how typed words are understood |
| `travel.js` | Cities, distances, flight timings, best months |
| `planner.js` | Turns what a visitor types into a trip |
| `skills.js` | Muay Thai, cooking and wine pages, stories, things to play with |
| `site.js` | Page switching, phone screens, login screen, to-do list, sights |
| `map.js` | The world map. Loads after the page is up |
| `pdf.js` | The itinerary PDF. Loads after the page is up |
| `share.jpg` | The picture shown when the link is shared |

To change words on a page, edit `index.html`. The famous places are at the top of the `SEE` block in `site.js`, one town per line.

## The AI server

`server/` runs on Cloudflare and needs no key. It answers only our own website, gives each visitor a few plans a day, and stops for everyone at a daily limit.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/manty98/studio-peripatos/tree/main/server)

- Limits and allowed websites: `server/wrangler.jsonc`.
- What the AI is told: `server/src/rules.js`.
- Tests: `cd server && npm test`.
- The button makes a separate copy of `server/` in your GitHub account. After that, change the copy, because that is the one Cloudflare runs.

## Good to know

- Names and phone numbers typed at login stay in the visitor's own browser. They do not reach us until a database is connected.
- Trip plans can be written by an AI through the small server in `server/`. Its address goes in `config.js`. When that is empty, or the AI is busy or over its daily limit, the rules in `planner.js` write the plan instead. Never put a key in these files: anyone can read them.
- When the web address changes, replace `manty98.github.io/studio-peripatos` in `index.html`, `pdf.js`, `404.html` and here.
- `pdf.js` includes the QR code generator by Kazuhiko Arase (MIT licence). The Figtree and Caveat fonts are under the SIL Open Font License.
