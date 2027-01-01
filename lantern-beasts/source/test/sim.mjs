// Automatic players fight each other. Looks for crashes, stuck fighters and bad balance.
import { Fight } from '../src/sim/fight.js'; import { Brain } from '../src/sim/ai.js'; import { ROSTER } from '../src/roster.js'; import { ARENA } from '../src/config.js';
const N = +(process.argv[2] || 150), wins = {}, plays = {}, bad = []; let secs = 0, ko = 0, clashes = 0, ev = {}, combos = 0;
const levels = ['easy', 'normal', 'hard'], same = Object.fromEntries(levels.map((l) => [l, 0]));
for (let n = 0; n < N; n++) {
  const a = ROSTER[n % 6], b = ROSTER[(n + 1 + Math.floor(n / 6) % 5) % 6], lv = levels[n % 3];
  const f = new Fight(a, b, { seed: n + 1, field: [null, 'terrace', 'pit', 'harbour', 'chapel'][n % 5] }), br = [new Brain(lv, {}, n * 2 + 1), new Brain(lv, {}, n * 2 + 2)];
  let still = [0, 0], guard = 0;
  while (f.phase !== 'done' && guard++ < 60 * 140) {
    f.step(br.map((x, i) => x.think(f.f[i], f.f[1 - i], f)));
    for (const e of f.drain()) { ev[e.type] = (ev[e.type] || 0) + 1; if (e.type === 'clash') clashes++; }
    f.f.forEach((x, i) => {
      if (![x.p.x, x.p.y, x.p.z, x.hp, x.glow].every(Number.isFinite)) bad.push(`${n}: not a number`);
      if (Math.hypot(x.p.x, x.p.z) > ARENA.radius + 0.01 || x.p.y < 0 || x.p.y > 14) bad.push(`${n}: out of the ring ${x.st} ${x.p.y}`);
      still[i] = ['free', 'ko', 'win'].includes(x.st) ? 0 : (x._s === x.st + x.move ? still[i] + 1 : 0); x._s = x.st + x.move;
      if (still[i] > 600) { bad.push(`${n}: stuck in ${x.st}`); still[i] = 0; }
      const mv = Math.hypot(x.p.x - x.prev.x, x.p.z - x.prev.z); if (mv > 0.75) bad.push(`${n}: jumped ${mv.toFixed(2)} in ${x.st}`);
    });
  }
  if (f.phase !== 'done') bad.push(`${n}: never ended`);
  plays[a.id] = (plays[a.id] || 0) + 1; plays[b.id] = (plays[b.id] || 0) + 1; const w = f.result?.winner; if (w >= 0) wins[f.f[w].def.id] = (wins[f.f[w].def.id] || 0) + 1;
  secs += f.result.time; if (f.result.how === 'ko') ko++; combos = Math.max(combos, ...f.f.map((x) => x.stats.bestCombo)); same[lv] += f.result.time;
}
console.log(`${N} fights, ${ko} knockouts, average ${(secs / N).toFixed(1)}s`, Object.fromEntries(levels.map((l) => [l, (same[l] / N * 3).toFixed(0) + 's'])), 'beam clashes', clashes, 'best combo', combos);
console.log('win rate', Object.fromEntries(Object.keys(plays).map((k) => [k, Math.round(100 * (wins[k] || 0) / plays[k]) + '%'])));
console.log('events', JSON.stringify(ev)); console.log(bad.length ? 'PROBLEMS ' + bad.length + '\n' + [...new Set(bad)].slice(0, 12).join('\n') : 'no problems'); process.exitCode = bad.length ? 1 : 0;
