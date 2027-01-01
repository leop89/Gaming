# TONNAGE

Giant machines, giant monsters, one small island. A browser fighting game with a small open city you can knock down.

- Play: open https://leop89.github.io/Gaming/tonnage/ in Chrome, Edge, Firefox or Safari. Nothing to install.
- Build and test: double-click `build-and-test.bat` (needs Node.js 20+). It makes `dist/tonnage.html`.
- Change the balance: every number is in `src/tune.js`, the roster is in `src/sim/titans.js`.
- Change the characters: see `blender/`. Run `make_titans.py` in Blender 5.3, then `python tools/pack.py blender/game`, then build.

## Where things are
| Folder | Job |
|---|---|
| `src/sim` | The rules: island, titans, strikes, damage, waves, computer players, crowds. Runs without a screen. |
| `src/view` | The picture: city, sea, sky, titans, animation, effects, camera. |
| `src/ui` | Pages, on-screen display, touch controls, every word. |
| `src/audio` | Every sound and the music, calculated in code. |
| `blender` | The scripts that sculpt, texture and export the nine titans. |
| `test` | `bots.mjs` automatic matches, `pages.mjs` every page on computer and phone, `units.mjs` rules, saving and items, `sound.mjs` levels. |

See `CREDITS.txt`.
