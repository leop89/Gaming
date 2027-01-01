import { createGame, stepGame, rng } from '../src/sim/game.js';
import { inSolid } from '../src/sim/nav.js';
import { isleF } from '../src/sim/layout.js';
import { botInput } from './bot.js';
const N = +process.argv[2] || 100, table = {}, bad = []; let steps = 0, stuckMax = 0, t0 = performance.now(), jump = 0;
for (let n = 0; n < N; n++) {
  const difficulty = ['easy', 'normal', 'hard'][n % 3], r = rng(n * 77 + 5), g = createGame({ difficulty, seed: n + 1 });
  const b = { rand: r, sloppy: 0.1 + r() * 0.7, dodge: r() }; let px = g.player.x, pz = g.player.z;
  while (!g.over && g.t < 1500) {
    stepGame(g, botInput(g, b), 1 / 60); steps++; g.events.length = 0; const p = g.player, q = Math.hypot(p.x - px, p.z - pz); jump = Math.max(jump, q); px = p.x; pz = p.z;
    if (steps % 10 === 0) {
      for (const o of [p, ...g.villagers.filter(v => !v.inside), ...g.items]) { if (!Number.isFinite(o.x + o.z)) bad.push([n, 'nan']); else if (isleF(o.x, o.z) > 1.02) bad.push([n, 'offshore', o.name || o.kind || 'player']); else if (inSolid(g.solids, o.x, o.z, 0)) bad.push([n, 'inside', o.name || o.kind || 'player', o.x.toFixed(1), o.z.toFixed(1)]); }
      for (const e of g.gloams) { if (!Number.isFinite(e.x + e.z)) bad.push([n, 'nan', e.kind]); else if (!e.calm && inSolid(g.solids, e.x, e.z, 0)) bad.push([n, 'inside', e.kind, e.x.toFixed(1), e.z.toFixed(1)]); if ((e.maxStuck || 0) > stuckMax) stuckMax = e.maxStuck; if (e.stuck > 1.1) bad.push([n, 'stuck', e.kind, e.state, e.x.toFixed(1), e.z.toFixed(1)]); }
    }
  }
  if (!g.over) bad.push([n, 'never ended', g.wave, g.queue.length, g.gloams.map(e => e.kind + e.state + e.x.toFixed(0) + ',' + e.z.toFixed(0)).join(' ')]);
  const T = table[difficulty] ||= { games: 0, dawn: 0, dark: 0, hurt: 0, score: 0, mins: 0, waves: 0, friends: 0, freed: 0 };
  T.games++; T[g.over]++; T.score += g.score; T.mins += g.t / 60; T.waves += g.wave + 1; T.friends += g.friends.size; T.freed += g.stats.freed;
}
for (const k in table) { const T = table[k]; for (const f of ['score', 'mins', 'waves', 'friends', 'freed']) T[f] = +(T[f] / T.games).toFixed(1); }
console.table(table); console.log(`${N} games, ${steps} steps, ${((performance.now() - t0) / steps).toFixed(3)} ms per step, biggest player step ${jump.toFixed(2)} m`);
const kinds = {}; bad.forEach(x => { const k = x.slice(1, 4).join(' '); kinds[k] = (kinds[k] || 0) + 1; }); console.log('problems', bad.length, Object.entries(kinds).slice(0, 14), bad.slice(0, 4)); process.exit(bad.length ? 1 : 0);
