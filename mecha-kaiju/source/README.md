# Mecha Kaiju (メカ怪獣)

Giant machines, giant monsters, one small Japanese island. A browser fighting game with a small open city you can knock down, and a board game (Board battle) where landing on a rival's district can start a fight.

- Play: open `Mecha-Kaiju.html` in Chrome, Edge, Firefox or Safari. Nothing to install.
- Build and test: double-click `build-and-test.bat` (needs Node.js 20+). It makes `dist/mecha-kaiju.html`.
- Change the balance: every number is in `src/tune.js`, the roster is in `src/sim/titans.js`.
- Change the characters: see `blender/`. `python make_titans.py raiko full` models, textures and exports one titan (needs Blender 5.3's `bpy`), then `python tools/pack.py blender/out`, then build.
- New Japanese words need their letters in the font: `python tools/font.py DelaGothicOne-Regular.ttf` (needs `pip install fonttools brotli`).

## Where things are
| Folder | Job |
|---|---|
| `src/sim` | The rules: island, titans, strikes, damage, waves, computer players, crowds. Runs without a screen. |
| `src/board` | The board game: the 24 spaces and the rules. Runs without a screen. |
| `src/view` | The picture: city, sea, sky, titans, animation, effects, camera. |
| `src/ui` | Pages, on-screen display, touch controls, every word. |
| `src/audio` | Every sound and the music, calculated in code. |
| `blender` | The scripts that sculpt, texture and export the six titans. |
| `test` | `bots.mjs` automatic matches, `pages.mjs` every page on computer and phone, `units.mjs` rules, saving and items, `sound.mjs` levels, `board.mjs` thousands of board games, `boardpage.mjs` whole board games on screen. |

See `CREDITS.txt`.
