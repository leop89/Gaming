// Automatic drivers race the finished rules over and over and look for anything odd.
import { Race } from '../src/sim/race.js'; import { ROSTER } from '../src/sim/roster.js'; import { LEVELS_LIST } from '../src/sim/levels.js'; import { DT } from '../src/tune.js';
const per = {}, N = +process.argv[2] || 100, bad = [], wins = {}, tot = { falls: 0, hits: 0, wall: 0, boost: 0, drift: 0, trick: 0, items: 0, over: 0 }, lapT = { easy: [], normal: [], hard: [] }, spread = [];
for (let n = 0; n < N; n++) {
  const level = ['easy', 'normal', 'hard'][Math.floor(n / LEVELS_LIST.length) % 3], where = process.argv[3] || LEVELS_LIST[n % LEVELS_LIST.length].id, tr = (per[where] ||= { races: 0, lap: 0, falls: 0, hits: 0, walls: 0, spread: 0 }), t0 = { ...tot }, r = new Race({ player: ROSTER[n % 8].id, level, seed: 1000 + n, demo: true, track: where }), slow = new Map(), far = new Map();
  let t = 0, lastRank = '';
  while (r.cars.some((c) => !c.done) && t < 300) {
    r.update(); t += DT;
    for (const e of r.drain()) { if (e.type === 'splash') tot.falls++; if (e.type === 'hit') tot.hits++; if (e.type === 'wall') tot.wall++; if (e.type === 'boost') tot.boost++; if (e.type === 'drift') tot.drift++; if (e.type === 'trick') tot.trick++; if (e.type === 'use') tot.items++; }
    for (const c of r.cars) {
      if (![c.x, c.y, c.z, c.v, c.yaw].every(Number.isFinite)) { bad.push(`${n} ${where}: ${c.who.id} has a broken number`); t = 999; }
      if (Math.abs(c.v) > 72) bad.push(`${n} ${where}: ${c.who.id} too fast ${c.v}`);
      const lim = c.d > 0 ? r.track.get('wallR', c.s) : r.track.get('wallL', c.s); if (!c.rescue && Math.abs(c.d) > lim + 0.6) bad.push(`${n} ${where}: ${c.who.id} through a wall at ${c.s | 0}`);
      const k = r.time > 3 && c.v < 3 && !c.spin && !c.rescue ? (slow.get(c) || 0) + DT : 0; slow.set(c, k); if (k > 6) { bad.push(`${n} ${where}: ${c.who.id} stuck at ${c.s | 0}`); slow.set(c, 0); }
    }
    const key = r.order.slice(0, 3).map((c) => c.id).join(); if (key !== lastRank) { tot.over++; lastRank = key; }
  }
  if (r.cars.some((c) => !c.done)) bad.push(`${n}: not everyone finished`);
  tr.races++; tr.lap += r.order[0].done / 3; tr.spread += r.order[7].done - r.order[0].done; tr.falls += tot.falls - t0.falls; tr.hits += tot.hits - t0.hits; tr.walls += tot.wall - t0.wall; const w = r.order[0]; wins[w.who.id] = (wins[w.who.id] || 0) + 1; lapT[level].push(w.done / 3); spread.push(r.order[7].done - w.done);
}
const avg = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
console.log(`${N} races. Winner's lap: easy ${avg(lapT.easy)}s, normal ${avg(lapT.normal)}s, hard ${avg(lapT.hard)}s. First to last ${avg(spread)}s apart.`);
console.table(Object.fromEntries(Object.entries(per).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([a, b]) => [a, a === 'races' ? b : +(b / v.races).toFixed(1)]))]))); console.log('Per race:', Object.entries(tot).map(([k, v]) => `${k} ${(v / N).toFixed(1)}`).join(', ')); console.log('Wins:', wins);
if (bad.length) { console.error(`${bad.length} problems:\n` + [...new Set(bad)].slice(0, 20).join('\n')); process.exit(1); }
console.log('No crashes, stuck cars or cars through walls.');
