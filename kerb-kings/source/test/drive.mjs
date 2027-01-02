// Races each track in the finished build and takes pictures on the way. node test/drive.mjs [track ...]
import { open, hold, run, snap } from './shoot.mjs';
const all = ['porto', 'cove', 'harvest', 'thunder', 'frost', 'canyon', 'neon', 'temple', 'hollow', 'magma', 'orbit', 'snack'], want = process.argv.slice(2), { p, errors, close } = await open({ quality: process.env.Q || 'high' });
if (errors.length) console.log(errors); await hold(p); await p.click('[data-d=computer]'); await run(p, 0.1);
for (const t of want.length ? want : all) {
  const t0 = Date.now(); await p.evaluate(async (id) => { const g = window.game; await g.enter(id); g.sawIntro.add(id); g.startRace({ trial: false }); g.race.takeOver(); }, t); const load = Date.now() - t0; await hold(p); await run(p, 3.3); await snap(p, `shots/d-${t}-0.png`);
  const info = await p.evaluate(() => { const i = window.game.r.info; return { calls: i.render.calls, tris: +(i.render.triangles / 1e6).toFixed(2), geo: i.memory.geometries, tex: i.memory.textures }; });
  await run(p, 9); await snap(p, `shots/d-${t}-1.png`); await p.evaluate(() => { const g = window.game, h = g.race.hazards.list[0]; if (h) { g.race.human.place(h.s - 24, 2); g.dir.fresh = true; } }); await run(p, 0.15); await snap(p, `shots/d-${t}-2.png`);
  await p.evaluate(() => { const g = window.game, T = g.track; g.race.human.place(T.lip - 60, 0); g.race.human.v = 44; g.dir.fresh = true; }); await run(p, 1.9); await snap(p, `shots/d-${t}-3.png`); console.log(t, `${(load / 1000).toFixed(1)} s to load`, JSON.stringify(info));
}
console.log(errors.length ? errors : 'No errors.'); await close();
