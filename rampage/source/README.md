# RAMPAGE

A first-person shooter for the browser: escaped primates loose on 5th Avenue. Plays on computers and phones.

## Play it
Open https://leop89.github.io/Gaming/rampage/

## Where things are (`src/`)
| To change... | Look in |
|---|---|
| weapon, ape and difficulty numbers | `core.js`, `settings.js` |
| how loud each sound is | `sound.js` (the MIX table at the top) |
| what an ape decides to do | `ape_brain.js` (one small function per state of mind) |
| how apes hit, throw and hunt in packs | `ape_attacks.js` |
| what each ape looks like | `ape_looks.js` |
| the people | `citizens.js` |
| waves, score, radar | `waves.js` |
| guns / walking / grenades / pickups | `guns.js`, `player.js`, `grenades.js`, `items.js` |
| buildings and street | `facades.js`, `street.js`, `cars.js` |
| what is inside each shop | `shops.js`, `shop_walls.js`, `shop_windows.js`, `shop_brushes.js`, `mannequins.js` |
| how bodies fall, shadows underfoot | `ragdoll.js`, `ground_shadows.js` |
| light, sky, final look | `render.js` |
| menus, options | `menu.js`, `screens.js` |
| phone controls | `touch.js` |

## Rules that keep it working
- A file only *defines* things when it loads. `main.js` starts the game, in order.
- Values that several files change live in `state.js`, used as `live.something`. Everything else stays private to its file.

## Build and check
`build3.sh` builds the game into `dist3/`. `check.sh` builds it, presses every button, plays it by finger, measures the walking,
runs it in Safari's engine, and then lets a robot play whole games while watching for anything that jumps, slides or gets stuck.
