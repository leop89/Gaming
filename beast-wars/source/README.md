# Beast Wars

**To play:** double-click `Beast Wars.html`. It needs Chrome, Edge, Firefox or Safari from the last few years. Nothing is installed and it works offline.

## Changing it
- `src/config.js` holds every balance number. `src/roster.js` holds the fighters' stats.
- `src/sim` fight rules and computer opponent, `src/gfx` drawing, `src/audio` sound, `src/ui` pages and display.
- Combos live in `COMBOS` in `src/config.js`; the Combos page and the practice coach read them from there.
- Beasts: each one is sculpted and painted by a script in `art/` (shape, colours and skeleton). `python3 art/make.py quillow` rebuilds one into `assets/beasts`; it needs Python with `bpy` (Blender 5.3) and `numpy`. How they are lit is in `src/gfx/cel.js`.
- Scenery: landmarks, railings and moving parts are in `src/gfx/scenery.js`; stone, wood, sea and lava are in `src/gfx/shaders.js`.
- Battlefields: names, dangers and timing in `src/fields.js`, rules in `src/sim/hazards.js`, looks in `src/gfx/fields.js`.
- Special blasts and second forms: `src/specials.js`.
- Finishers: rules and timing in `src/sim/finish.js`, looks in `src/gfx/finishers.js` and `src/gfx/props.js`.
- Sounds: recipes in `src/audio/bank.js`. After changing one, run `node tools/balance.mjs` to level it.
- Dialogue: every line is in `src/dialogue.js`, who says what when is in `src/talk.js`, recordings are in `src/audio/voice`. `tools/voices.py` records them again after a change.
- `build-and-test` (`.bat` on Windows, `.sh` on Mac and Linux) tests, builds and opens the game. It needs Node.js, and esbuild (`npm install esbuild`) for the build step.
- `npm run test:pages` replays the browser checks. It needs Playwright, and the two paths at the top of `test/shots.mjs` set for your computer.

## Item list
| Item | Height | Does | Checked |
|---|---|---|---|
| Honey gourd | 0.68 m | Restores 130 health | 200 drops: always in reach, works, vanishes |
| Lamp oil | 0.69 m | Adds 45 glow | 200 drops: same |
| Ember pepper | 0.62 m | 30% harder hits for 10 seconds | 200 drops: same |

See `CREDITS.txt` for credits and `licences` for the lettering licence.
