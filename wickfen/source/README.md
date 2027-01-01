# Wickfen
An original 2.5D game with a first-person view.

- Start it: open `../index.html` in a current browser. Nothing to install.
- Build it: `npm install` once, then `npm run build`. It writes `dist/wickfen.html`; copy that over `../index.html`.
- Test it: `npm test` (rules, saving, frame limit), `npm run bots` (100 automatic games). `node tests/browser.mjs` and `node tests/review.mjs` check the finished file and need Chromium; set its path in `scripts/shoot.mjs`.
- Change the balance: every number is in `src/tune.js`.

## Credits
- three.js, MIT licence (3D drawing)
- Jersey 15 by The Soft Type Project Authors, SIL Open Font License 1.1 (lettering)
- All characters, art, music and sound were made in code for this game.
