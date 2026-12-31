// What each finisher looks like at every moment: the loser's shape, and the thing that happens to them.
import { M } from './math.js'; import { smooth, clamp, lerp } from '../util.js';
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), pop = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2); // overshoots, then settles
// Returns { s: scale of the loser, dy, hide, tint, items: [[prop, position, turn, scale]] } with positions relative to the loser
export function scene(id, t, time, h) {
  const o = { s: [1, 1, 1], dy: 0, hide: false, tint: null, items: [], light: null }, add = (n, p, y, s) => o.items.push([n, p, y, s]);
  if (id === 'quillow') {
    const hit = seg(t, 50, 76); o.tint = [lerp(1, 0.55, hit), lerp(1, 1.1, hit), lerp(1, 0.5, hit)]; o.s = [1 - 0.12 * hit, 1 + 0.1 * hit, 1 - 0.12 * hit]; if (t > 50 && t < 78) o.dy = Math.abs(Math.sin(t * 1.3)) * 0.05;
    if (t > 126) { const k = pop(seg(t, 126, 158)), sw = Math.sin(time * 1.6) * 0.03; o.hide = t > 134; add('pine', [0, 0, 0], sw * 4, [k * (h / 2.1), k * (h / 2.1) * (1 + 0.05 * Math.sin(t * 0.3) * (1 - seg(t, 150, 200))), k * (h / 2.1)]); o.light = [[1, 0.5, 0.15], 1.8 * seg(t, 160, 190), 1.6]; }
  } else if (id === 'vesper') {
    const k = seg(t, 40, 146), b = seg(t, 184, 190); o.s = [lerp(1, 0.62, k), 1, lerp(1, 0.62, k)]; o.dy = Math.sin(seg(t, 30, 184) * Math.PI) * 0.35; o.hide = t > 128;
    if (t > 40 && b < 1) add('cocoon', [0, o.dy, 0], t * 0.14 * (t < 150 ? 1 : 0), [(0.45 + 0.55 * smooth(k)) * (h / 1.9) * (1 + b * 0.5), smooth(k) * (h / 1.9) * (1 + b * 0.3), (0.45 + 0.55 * smooth(k)) * (h / 1.9) * (1 + b * 0.5)]); o.light = [[0.75, 0.5, 1], 2 * seg(t, 150, 184), 1.2];
  } else if (id === 'brackjaw') {
    const y = t < 98 ? 16 : lerp(16, 0, seg(t, 98, 112) ** 2), sq = seg(t, 110, 114), wob = sq * (1 - seg(t, 114, 150)) * Math.sin(t * 0.9) * 0.2; if (t > 90) add('anchor', [0, y - 0.12 * sq, 0], 0.5, [1.15, 1.15, 1.15]); o.s = [1 + sq * (0.7 + wob), lerp(1, 0.07, sq) * (1 + wob), 1 + sq * (0.7 + wob)]; o.shade = seg(t, 62, 110) * 1.9;
  } else if (id === 'skirl') {
    const a = pop(seg(t, 38, 50)), b = pop(seg(t, 68, 80)), c = pop(seg(t, 98, 110)); o.s = [lerp(1, 0.04, a), lerp(1, 0.52, b), lerp(1, 0.45, c)]; o.dy = a * 0.45 + b * 0.35; o.hide = t > 118; o.tint = [lerp(1, 1.5, a), lerp(1, 1.5, a), lerp(1, 1.45, a)];
    if (t > 112) { const k = pop(seg(t, 112, 134)), f = seg(t, 170, 290), g = f * f; add('crane', [Math.sin(f * 5) * 3.4 * f, 1.0 + Math.sin(time * 3) * 0.05 + g * 9, -g * 12], 1.2 + f * 5, [k * (1 + 0.0 * f), k * (1 + 0.35 * Math.sin(t * 0.42) * seg(t, 160, 176)), k]); }
  } else if (id === 'tallowmane') {
    const g = seg(t, 32, 104), m = smooth(seg(t, 156, 246)), sy = smooth(g) * lerp(1, 0.1, m), sx = lerp(1, 1.75, m) * (h / 2.0), H = (h / 2.0) * 1.08; o.tint = [1 + g * 0.6, 1 + g * 0.45, 1 + g * 0.2]; o.hide = t > 100; if (t > 32) add('candle', [0, 0, 0], 0.4, [sx, sy * H, sx]); if (t > 130 && t < 242) { const f = pop(seg(t, 130, 142)) * (1 + 0.1 * Math.sin(time * 23)); add('flame', [0, 2.42 * sy * H, 0], 0, [f, f * (1 + 0.12 * Math.sin(time * 31)), f]); o.light = [[1, 0.55, 0.2], 4 * f, 2.6 * sy * H + 0.3]; }
  } else if (id === 'harrow') {
    const d = seg(t, 40, 58), lit = t > 108, r = smooth(seg(t, 140, 300)); o.hide = t > 56; if (t > 40) { const y = lerp(9, 0, d * d) + r * 11, w = 1 + (t > 58 ? 0.12 * Math.sin((t - 58) * 0.7) * Math.exp(-(t - 58) * 0.09) : 0); add(lit ? 'lampLit' : 'lamp', [Math.sin(time * 0.9) * r * 0.9, y, r * -2.5], time * 0.15 * r, [(h / 2.5) * w, (h / 2.5) * (2 - w), (h / 2.5) * w]); if (lit) o.light = [[1, 0.45, 0.14], 4, y + 1.4]; }
  }
  return o;
}
export const sceneItems = (o, p, meshes) => o.items.map(([n, q, yaw, s]) => ({ mesh: meshes[n], m: M.trs([p.x + q[0], p.y + q[1], p.z + q[2]], yaw, s) }));
