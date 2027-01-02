// Takes the track pictures for the menu from the finished build itself. node tools/thumbs.mjs [track ...]   then rebuild
import { open, hold, run, snap } from '../test/shoot.mjs'; import { execFileSync } from 'child_process'; import fs from 'fs';
const WHEN = { porto: ['jump', 1.75], cove: ['jump', 1.75], harvest: [30, 7], thunder: ['jump', 1.8], frost: ['jump', 1.95], canyon: [31, 5], neon: [32, 9], temple: [33, 8.2], hollow: [34, 10.5], magma: ['jump', 1.9], orbit: [36, 9], snack: [37, 8] }, want = process.argv.slice(2);
const { p, errors, close } = await open({ w: 960, h: 540, settings: { blur: false, slow: false, shake: false } }); await hold(p); await p.click('[data-d=computer]'); fs.mkdirSync('assets/tracks', { recursive: true }); fs.mkdirSync('shots', { recursive: true });
for (const [t, [how, secs]] of Object.entries(WHEN)) {
  if (want.length && !want.includes(t)) continue; await p.evaluate(async (id) => { const g = window.game; await g.enter(id); g.sawIntro.add(id); g.startRace({ trial: false }); g.race.takeOver(); document.getElementById('ui').style.visibility = 'hidden'; }, t); await hold(p); await run(p, how === 'jump' ? 11 : 3.1 + secs);
  if (how === 'jump') { await p.evaluate(() => { const g = window.game, T = g.track, cs = g.race.cars.filter((c) => c !== g.race.human); g.race.human.place(T.lip - 62, 0); g.race.human.v = 46; cs.slice(0, 3).forEach((c, i) => { c.place(T.lip - 50 + i * 9, [-4.5, 4, -1.5][i]); c.v = 46; }); g.dir.fresh = true; }); await run(p, secs); }
  await new Promise((r) => setTimeout(r, 700)); await snap(p, `shots/thumb-${t}.png`); execFileSync('python3', ['-c', `from PIL import Image; Image.open('shots/thumb-${t}.png').convert('RGB').resize((480,270),Image.LANCZOS).save('assets/tracks/${t}.webp',quality=84,method=6)`]);
}
console.log(errors.length ? errors : 'ok'); await close();
