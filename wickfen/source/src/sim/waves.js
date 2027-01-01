import { TUNE } from '../tune.js';
import { SPAWNS } from './layout.js';
import { finish } from './game.js';
export function makeQueue(wave, D, rand) {
  const q = []; for (const k in wave.list) { const n = k === 'snuffer' ? 1 : Math.max(1, Math.round(wave.list[k] * D.count)); for (let i = 0; i < n; i++) q.push(k); }
  for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1));[q[i], q[j]] = [q[j], q[i]]; }
  const heavy = q.filter(k => k === 'hulk'), rest = q.filter(k => k !== 'hulk' && k !== 'snuffer'); // big ones come late, the boss first
  return [...(wave.boss ? ['snuffer'] : []), ...rest.slice(0, rest.length >> 1), ...heavy, ...rest.slice(rest.length >> 1)];
}
export function stepWaves(g, dt) {
  const W = TUNE.waves[g.wave];
  if (g.waveState === 'lull') {
    if (g.lesson && g.wave === 0 && g.lamps[0].light < 96 && g.t < 25) return; // let a new player mend the first lamp in peace
    if ((g.waveT -= dt) > 0) return;
    g.waveState = 'fight'; g.queue = makeQueue(W, g.D, g.rand); g.spawnT = 0.2; g.waveStart = g.t; g.emit('wave', { n: g.wave + 1, name: W.name, boss: !!W.boss }); return;
  }
  const alive = g.gloams.filter(e => !e.calm);
  if (g.queue.length && (g.spawnT -= dt) <= 0 && alive.length < TUNE.maxAlive) {
    const k = g.queue.shift(), far = SPAWNS.filter(s => Math.hypot(s[0] - g.player.x, s[1] - g.player.z) > 9), s = far[Math.floor(g.rand() * far.length)];
    g.spawn(k, s[0] + (g.rand() - 0.5) * 1.5, s[1] + (g.rand() - 0.5) * 1.5); g.spawnT = W.every * (0.7 + g.rand() * 0.6);
  }
  if (W.boss && g.calmedBy.snuffer) return finish(g, 'dawn');
  if (g.queue.length || alive.length) return;
  const kept = g.lamps.filter(l => l.lit).length; g.lamps.forEach(l => { if (l.lit) g.feedLamp(l, TUNE.lamp.waveMend); });
  g.score += Math.round(kept * TUNE.score.lampKept * g.D.score);
  g.wave++; g.waveState = 'lull'; g.waveT = TUNE.lull; g.emit('waveclear', { n: g.wave, kept });
  const p = g.player; g.drop(p.x + 1.4, p.z, p.hp < 80 ? 'honeycake' : undefined);
}
