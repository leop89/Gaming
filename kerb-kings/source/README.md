# Kerb Kings - code

A browser kart racer. Play it at https://leop89.github.io/Gaming/kerb-kings/

- `npm install`, then `npm start` builds the game and serves it at http://localhost:8080
- On Windows, double-click `start.bat`. On Mac or Linux, run `start.sh`
- `npm test` checks the rules and runs 102 automatic races. `npm run pages` presses every button in a real browser (needs Chrome)

| Folder | What is in it |
| --- | --- |
| `src/tune.js` | Every number that balances the game |
| `src/sim/` | Rules: track, cars, items, computer drivers, race. Runs without graphics |
| `src/view/` | Drawing: world, cars, effects, camera |
| `src/audio/` | Engines, sounds and music, all made by code |
| `src/ui/` | Menus, race display, touch buttons |
| `blender/` | Python scripts that model everything in Blender (`pip install bpy scikit-image scipy pillow`) |
| `assets/` | Finished models and textures |
| `tools/`, `test/` | Build, local server, checks and pictures |
