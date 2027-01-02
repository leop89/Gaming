// Measures how the steering feels, and laps the track with a key-pressing driver: on/off steering, slow reactions.
import { Race } from '../src/sim/race.js'; import { DT } from '../src/tune.js';
const fresh = (s = 60, v = 40) => { const r = new Race({ player: 'mochi', solo: true }); while (r.time < 0.05) r.update({}); const c = r.human; c.place(s, 0); c.v = v; r.drain(); return r; }, W = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function response() {
  const go = (drift, hold, n = 30) => { const r = fresh(), c = r.human, y = [c.yaw]; for (let i = 0; i < n; i++) { r.update({ throttle: 1, brake: 0, steer: i * DT < hold ? 1 : 0, drift: drift && i * DT < hold }); y.push(c.yaw); } return y.map((v, i) => (i ? -W(v - y[i - 1]) / DT : 0)); };
  const a = go(false, 9), full = a[28], t60 = a.findIndex((v) => v > full * 0.63) * DT, tap = go(false, 0.1, 30).reduce((p, q) => p + q * DT, 0), d = go(true, 9), jerk = Math.max(...d.slice(1).map((v, i) => Math.abs(v - d[i]))), rel = go(true, 0.3), out = Math.max(...rel.slice(1).map((v, i) => Math.abs(v - rel[i])));
  return { 'turn at top speed, rad/s': full.toFixed(2), 'tightest radius, m': (40 / full).toFixed(0), 'time to respond, ms': (t60 * 1000).toFixed(0), 'quick tap turns, degrees': (tap * 57.3).toFixed(1), 'biggest jolt entering a drift': jerk.toFixed(2), 'biggest jolt leaving a drift': out.toFixed(2) };
}
export function person({ delay = 0.17, drifts = false, seed = 1, laps = 3, assist = true } = {}) {
  const r = new Race({ player: 'mochi', solo: true, laps, seed, assist }), c = r.human, t = r.track, q = []; let wall = 0, grass = 0, flips = 0, last = 0, key = 0, hold = false;
  while (!c.done && r.time < 300) {
    const s = c.s + 7 + c.v * 0.5, p = t.point(s, t.get('line', s) * 0.8), e = -W(Math.atan2(p.x - c.x, p.z - c.z) - c.yaw); q.push(e - (c.rate || 0) * delay * 0.6); const see = q[Math.max(0, q.length - 1 - Math.round(delay / DT))];
    const on = key ? 0.03 : 0.085; key = see > on ? 1 : see < -on ? -1 : 0; if (drifts) { const b = t.get('curve', c.s + 24); hold = hold ? Math.abs(t.get('curve', c.s + 6)) > 0.007 && Math.sign(b || 1) === c.drift || (!c.drift && Math.abs(b) > 0.013) : Math.abs(b) > 0.016 && key === Math.sign(b) && c.v > 30 && !t.inGap(c.s + 20) && t.gap(t.lip, c.s) > 60; }
    if (key !== last) flips++; last = key; r.update({ throttle: 1, brake: 0, steer: key, drift: hold }); for (const x of r.drain()) if (x.type === 'wall' && r.time - (r.hitAt || -9) > 0.5) { wall++; r.hitAt = r.time; } if (c.rough) grass += DT;
  }
  return { lap: c.done ? (c.done / laps).toFixed(1) : 'did not finish', 'wall hits': wall, 'seconds on grass': grass.toFixed(1), 'key presses a lap': Math.round(flips / laps) };
}
if (process.argv[1].endsWith('feel.mjs')) { console.table(response()); console.table({ 'steering only': person(), 'slow reactions': person({ delay: 0.27 }), 'with drifting': person({ drifts: true }) }); }
