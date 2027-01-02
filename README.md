# Studio Peripatos

Travel to learn a skill, anywhere in the world. A plain website: no build step, no packages to install.

Live address: https://findperipatos.online (until the full launch; connected in `wrangler.jsonc`, registered at GoDaddy until 1 January 2028)
Also at: https://manty98.github.io/studio-peripatos/

## What is in here

| File | What it holds |
| --- | --- |
| `index.html` | Every page, its words and its styles |
| `send.js` | Sends what visitors choose to send to the desk, and brings back skills added there |
| `door.js` | The door people meet while the site is for testers only |
| `config.js` | The address of the AI server |
| `words.js` | Page titles, search descriptions, picture descriptions |
| `dictionary.js` | The list of skills and how typed words are understood |
| `travel.js` | Cities, distances, flight timings, best months |
| `planner.js` | Turns what a visitor types into a trip |
- `food.js`: food trips people cook themselves. One line per town: the dish, its shopping list, a vegetarian dish, what to eat out. Add a line to add a town.
| `skills.js` | Muay Thai, cooking and wine pages, stories, things to play with |
| `site.js` | Page switching, phone screens, login screen, to-do list, sights |
| `map.js` | The world map. Loads after the page is up |
| `pdf.js` | The itinerary PDF. Loads after the page is up |
| `icon.svg`, `icon-180.png`, `icon-192.png`, `favicon.ico` | The walker, for browser tabs and phone home screens |
| `privacy.html` | What we keep about people. Change it whenever that changes |
| `share.jpg` | The picture shown when the link is shared |

To change words on a page, edit `index.html`. The famous places are at the top of the `SEE` block in `site.js`, one town per line.

## The AI server

Cloudflare is connected to this repository and updates itself on every push to `main`. It serves the website at https://findperipatos.online (and still at https://studio-peripatos.studioperipatos.workers.dev) and answers `/trip` there with the AI. It needs no key, answers only our own websites, gives each visitor a few plans a day, and stops for everyone at a daily limit.

- Allowed websites and starting limits: `wrangler.jsonc`. Limits set at the desk win.
- What the AI is told: `server/src/rules.js`.
- Tests: `cd server && npm test`.
- `.assetsignore` lists what Cloudflare must not show as web pages.

## Google login

Make a client ID in Google Cloud (Clients, Create client, Web application) with these JavaScript origins: `https://findperipatos.online`, `https://manty98.github.io` and `https://studio-peripatos.studioperipatos.workers.dev`. Paste it at the desk under Settings. The check is in `server/src/google.js`. There is no secret key to store.

## Testers only

The site starts behind a door (`door.js`): only the Google emails listed at the desk (Settings, Who can use it) and the team come in. Others can ask for access and show up under People. The desk can also open the site to look at, or open it fully.

The server enforces the list for the AI and for logins. The pages themselves are public files, here and on GitHub Pages, so the door keeps visitors out but does not hide the code.

## The desk

The team's private page is https://findperipatos.online/admin. It shows the people who wrote to us, skills waiting for review, what people build, and the AI limits. "Open the site in test mode" removes the login wall and our daily limit. Typing a team email (set under Settings) at the website's own Log in button also leads here. The password is always needed, because the website does not check who owns an email.

- The database and the login: `server/src/desk.js`. The page: `server/src/admin.html`. The website's side: `send.js`.
- Forgotten the password? Put the scrambled form (SHA-256, small letters, no dashes) of a new one-time code in `SETUP` in `server/src/desk.js`, push, and set a new password on the page.
- The database lives in the Cloudflare account, not in this repository. Never put visitors' details in these files: anyone can read them.

## Good to know

- Saved trips stay in the visitor's own browser. When someone makes an account or sends us something, their name, number or email and message go to the desk. Nothing is checked by a code, so a number could be mistyped or made up.
- Trip plans can be written by an AI through the small server in `server/`. Its address goes in `config.js`. When that is empty, or the AI is busy or over its daily limit, the rules in `planner.js` write the plan instead. Never put a key in these files: anyone can read them.
- When the web address changes, replace `findperipatos.online` in `wrangler.jsonc`, `index.html`, `pdf.js`, `404.html` and here.
- `pdf.js` includes the QR code generator by Kazuhiko Arase (MIT licence). The Figtree and Caveat fonts are under the SIL Open Font License.

## Hidden stories

`trails.js` holds the hand-written trips built around one idea. To add one, copy a block that starts with `@` and change the words. The map, the skills page and the planner pick it up by themselves.

## Keeping trips possible

`real.js` stops trips that cannot happen (no snow, no sea, no desert, no alcohol, too few days) and moves them to the nearest real place, and says so. It also holds the ordinary holidays, such as a beach, a honeymoon or penguins. The AI gets the same rules in `server/src/rules.js`.

`STOP` and `CARE` in `real.js` are the countries we leave out and the ones that carry a travel warning. They were checked on 2 January 2027. Look again every month, and change `rules.js` too.

## Gifts

A consultation can be given to somebody as a gift. Make the page at /admin, People, Gifts. The link (/for/ and a name) opens the whole website for that person, on up to six devices. `server/src/gift.html` is the gift page, `gift.js` changes the website for them: a Gift button in the header, and the gift wherever paid help would be offered. Names live only in the database, never in this repository.

## Classes from Viator

`server/src/viator.js` finds classes for a trip: same skill, same town, or else the same country. `book.js` shows up to three on the trip page. Gift visitors do not see them.
It needs the secret `VIATOR_KEY` in Cloudflare (Workers, studio-peripatos, Settings, Variables and Secrets). Never put the key in this repository. Without it nothing shows. A search is kept for an hour at most, which is Viator's limit.

Klook is a link to its search, shown only in countries where it has plenty of classes. It needs `self.KLOOK` in `config.js`, which is not a secret.
