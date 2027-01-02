# Kurb Kings - code

A browser kart racer. Play it at https://leop89.github.io/Gaming/kerb-kings/

- `npm install`, then `npm start` builds the game and serves it at http://localhost:8080
- On Windows, double-click `start.bat`. On Mac or Linux, run `start.sh`
- `npm test` checks the rules and runs 120 automatic races, ten on each track. `npm run pages` presses every button in a real browser (needs Chrome)

| Folder | What is in it |
| --- | --- |
| `src/tune.js` | Every number that balances the game |
| `src/sim/` | Rules: track, cars, items, computer drivers, race. Runs without graphics |
| `src/sim/levels.js` | The twelve tracks: shape, jump, hazards, grip, gravity |
| `src/view/` | Drawing: world, cars, effects, camera |
| `src/view/spectacle.js`, `showpieces.js`, `stunts.js` | The giants, the things you drive through, ramps and hoops |
| `src/view/looks.js`, `dressing.js` | How each track looks: light, sky, plants, buildings, weather |
| `src/audio/` | Engines, sounds and music, all made by code |
| `src/ui/` | Menus, race display, touch buttons |
| `blender/` | Python scripts that model everything in Blender (`pip install bpy scikit-image scipy pillow`) |
| `assets/` | Finished models and textures |
| `tools/`, `test/` | Build, local server, checks and pictures |

To add a track: put its shape in `levels.js` and its look in `looks.js`, run `node test/shapes.mjs` to check the bends, `node test/races.mjs 20 yourtrack` to race it, then `node tools/thumbs.mjs yourtrack` for its menu picture.
