// Plays whole matches with computer players and reports anything odd. node test/bots.mjs [games]
import { Game } from '../src/sim/game.js'; import { ROSTER } from '../src/sim/titans.js';
const N = +process.argv[2] || 20, tally = {}, odd = []; let worst = 0;
for (let n = 0; n < N; n++) {
  const mode = n % 3 === 2 ? 'versus' : 'story', a = ROSTER[n % 6], b = ROSTER[(n * 5 + 1 + Math.floor(n / 6)) % 6 === n % 6 ? (n + 1) % 6 : (n * 5 + 1 + Math.floor(n / 6)) % 6], difficulty = ['easy', 'normal', 'hard'][Math.floor(n / 3) % 3];
  const g = new Game({ mode, titans: [a, b], difficulty, seed: n + 1, auto: true }), none = new Map(); let t = 0, still = new Map(); const seen = {};
  const t0 = performance.now(); for (; t < 60 * 900 && !(g.over && g.overT > 2); t++) { g.tick(none); for (const e of g.ev) seen[e.t] = (seen[e.t] || 0) + 1; g.ev.length = 0;
    for (const f of g.fighters) { if (![f.x, f.y, f.z, f.hp, f.face, f.vx].every(Number.isFinite)) { odd.push(`${n} ${f.name} broke at ${t}`); t = 1e9; break; } const s = still.get(f) || { x: f.x, z: f.z, t: 0 }; if (Math.hypot(f.x - s.x, f.z - s.z) > 2) { s.x = f.x; s.z = f.z; s.t = 0; } else s.t++; still.set(f, s); if (s.t === 60 * 25 && g.living(f) && f.target && Math.hypot(f.target.x - f.x, f.target.z - f.z) > 9) odd.push(`${n} ${f.name} stuck at ${f.x.toFixed(0)},${f.z.toFixed(0)} st ${f.st} plan ${g.brains.get(f)?.plan}`); } }
  worst = Math.max(worst, (performance.now() - t0) / t); if (!g.over) odd.push(`${n} ${mode} never ended, wave ${g.wave}`); const s = g.score(), k = `${mode} ${difficulty}`; const q = (tally[k] ||= { n: 0, won: 0, secs: 0, city: 0, score: 0 }); q.n++; q.won += g.over === 'won'; q.secs += g.time; q.city += s.city; q.score += s.total;
  if (process.argv[3]) console.log(n, mode, difficulty, a, g.over, 'wave', g.wave, g.time.toFixed(0) + 's', s.rank, s.total, 'city', s.city.toFixed(2), JSON.stringify(seen));
}
for (const [k, q] of Object.entries(tally)) console.log(k.padEnd(14), `won ${q.won}/${q.n}`, `avg ${(q.secs / q.n).toFixed(0)}s`, `city ${(q.city / q.n).toFixed(2)}`, `score ${(q.score / q.n).toFixed(0)}`);
console.log(`${N} games, ${odd.length} problems, slowest game averaged ${worst.toFixed(3)} ms a step`); odd.slice(0, 12).forEach((o) => console.log(' ', o)); process.exit(odd.length ? 1 : 0);
