// The giants that stand still: things you drive through, and where the moving ones get their room.
const TUNNEL = { cove: 'tun_shark', harvest: 'tun_pumpkin', frost: 'tun_ice', canyon: 'dino', temple: 'tun_snake', hollow: 'tun_skull', magma: 'tun_dragon', thunder: 'robot' };
const LONG = { tun_shark: 50, tun_pumpkin: 34, tun_ice: 50, dino: 58, tun_snake: 54, tun_skull: 36, tun_dragon: 50, robot: 20 };
// The straightest free stretch of road for something `len` metres long.
function spot(S, t, len, shut) {
  let best = 1e9, at = null; for (let s = 205; s < t.len - 125; s += 4) { if (s > t.lip - 125 - len / 2 && s < t.land + 62 + len / 2) continue; if (shut.some((q) => Math.abs(t.gap(q, s)) < 60)) continue; let m = 0; for (let k = -len / 2; k <= len / 2; k += 5) m = Math.max(m, Math.abs(t.get('curve', s + k))); m += Math.abs(s / t.len - 0.45) * 0.004; if (m < best) { best = m; at = s; } } return at;
}
// The point inside the lap that is farthest from any road.
export function open(t, box) { let best = 0, at = [0, 0]; for (let x = box[0] + 60; x < box[1] - 60; x += 9) for (let z = box[2] + 60; z < box[3] - 60; z += 9) { let m = 1e9, odd = false; for (let i = 0, j = t.n - 1; i < t.n; j = i++) if ((t.z[i] > z) !== (t.z[j] > z) && x < (t.x[j] - t.x[i]) * (z - t.z[i]) / (t.z[j] - t.z[i]) + t.x[i]) odd = !odd; if (!odd) continue; for (let i = 0; i < t.n; i += 5) m = Math.min(m, (t.x[i] - x) ** 2 + (t.z[i] - z) ** 2); if (m > best) { best = m; at = [x, z]; } } return { x: at[0], z: at[1], r: Math.sqrt(best) }; }
export function showpieces(S) {
  const t = S.track, name = TUNNEL[t.id]; S.hole = null;
  if (name) { const s = spot(S, t, LONG[name], t.id === 'canyon' ? [262, 1150] : []), p = t.point(s, 0), L = LONG[name]; S.hole = s; S.put(name, p.x, p.y - 0.15, p.z, t.yaw(s)); for (let k = -L / 2; k <= L / 2; k += 7) for (const d of [-20, 20]) { const q = t.point(s + k, d); S.take(q.x, q.z, name === 'robot' ? 7 : 5.5, 0.35); } }
  if (t.home) for (const o of [18, 36, 56]) { const s = t.land + o, p = t.point(s, 0); S.put('tentacle', p.x, p.y - 1.5, p.z, t.yaw(s) + (o === 36 ? Math.PI : 0)); }
  if (t.id === 'canyon' || t.id === 'snack') { S.rail = railway(S, t); for (const q of S.rail) S.take(q[0], q[2], 3.2, 0.8); }
  const o = open(t, S.land.box); S.open = o; if (['harvest', 'thunder'].includes(t.id)) S.take(o.x, o.z, Math.min(o.r - 22, 34), 1);
}
// A line that runs beside the road all the way round, and over the gap on a trestle.
function railway(S, t) {
  let P = []; for (let s = 0; s < t.len; s += 4) { const near = Math.min(1, Math.max(0, 1 - Math.max(0, Math.abs(t.gap(s, t.start - 8)) - 105) / 60)), over = S.hole !== null && Math.abs(t.gap(s, S.hole)) < 50 ? 9 : 0, d = -(t.get('wallL', s) + 5.8 + near * 30 + over), p = t.point(s, d); P.push([p.x, t.get('y', s) + 0.5, p.z]); }
  const n = P.length; for (let k = 0; k < 7; k++) P = P.map((_, i) => [0, 1, 2].map((a) => (P[(i + n - 2) % n][a] + P[(i + n - 1) % n][a] * 2 + P[i][a] * 2 + P[(i + 1) % n][a] * 2 + P[(i + 2) % n][a]) / 8)); return P;
}
