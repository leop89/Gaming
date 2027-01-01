// What each finisher does to the loser's shape at every moment, and what stands on top of them.
import { M } from './math.js'; import { smooth, clamp, lerp } from '../util.js';
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), pop = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2); // overshoots, then settles
const pulse = (t, at, len) => (t < at || t > at + len ? 0 : Math.sin(((t - at) / len) * Math.PI));
// Returns { s: scale of the loser, dy, hide, tint, items: [[prop, position, turn, scale]] } with positions relative to the loser
export function scene(id, t, time, h) {
  const o = { s: [1, 1, 1], dy: 0, hide: false, tint: null, items: [], light: null }, k = h / 1.9, add = (n, p, y, s) => o.items.push([n, p, y, s]), squash = (q) => { o.s = [1 + q * 0.35, 1 - q * 0.5, 1 + q * 0.35]; }, remains = (at, c) => { if (t <= at) return; o.hide = true; const g = smooth(seg(t, at, at + 9)); add('rubble', [0, 0, 0], 0.7, [k * g, k * g, k * g]); o.light = [c, 1.6 * Math.exp(-(t - at) * 0.012), 0.5]; };
  if (id === 'quillow') {
    if (t > 198) { const r = [200, 212, 224].reduce((q, a) => q + pop(seg(t, a, a + 8)) / 3, 0), c = smooth(seg(t, 277, 283)), sink = smooth(seg(t, 330, 420)) * 0.4; add('spikes', [0, -sink * 2, 0], 0.3, [k * lerp(1.15, 0.5, c), k * r * lerp(1, 1.12, c), k * lerp(1.15, 0.5, c)]); if (t < 283) { const q = 0.1 * r + 0.3 * c; o.s = [1 - q, 1 + q * 0.3, 1 - q]; } o.light = [[0.4, 1, 0.35], 1.6 * r, 1.2]; }
    remains(283, [0.4, 1, 0.35]);
  } else if (id === 'vesper') {
    const w = seg(t, 122, 206), sq = [236, 258, 276, 290, 300].reduce((q, a, i) => q + pulse(t, a, 13) * (0.16 + i * 0.03), 0), thin = [236, 258, 276, 290, 300].filter((a) => t > a).length * 0.07; o.s = [1 - 0.3 * w, 1, 1 - 0.3 * w]; o.hide = t > 190;
    if (t > 122 && t < 309) { const g = smooth(w), x = k * (0.5 + 0.5 * g) * (1 - thin - sq); add('cocoon', [0, 0, 0], t < 208 ? t * 0.15 : 0, [x, k * g * (1 + sq * 0.5), x]); o.light = [[0.9, 0.3, 1], 0.5 + sq * 5, 1.2]; }
    remains(311, [0.85, 0.35, 1]); if (t > 311) { o.items = []; add('rubble', [0, 0, 0], 1.9, [k * 0.8, k * 0.35, k * 0.8]); }
  } else if (id === 'brackjaw') {
    squash(pulse(t, 84, 10) + pulse(t, 166, 9)); const H = [236, 284, 332], flat = H.filter((a) => t >= a).length; let y = 18; if (t >= 224) { y = lerp(18, 0, seg(t, 224, 236) ** 2); if (t > 254) y = lerp(0, 6.5, smooth(seg(t, 254, 272))) * (1 - seg(t, 274, 284) ** 2); if (t > 302) y = lerp(0, 9, smooth(seg(t, 302, 321))) * (1 - seg(t, 323, 332) ** 2); }
    if (t > 218) add('anchor', [0, y - 0.2 * flat, 0], 0.5, [1.25, 1.25, 1.25]); if (flat) o.s = [1 + flat * 0.3, 1 - flat * 0.3, 1 + flat * 0.3]; o.shade = seg(t, 200, 234) * 2.1; remains(335, [0.25, 0.75, 1]); if (t > 335) o.items = o.items.map((q) => (q[0] === 'rubble' ? ['rubble', q[1], q[2], [k * 1.5, k * 0.5, k * 1.5]] : q));
  } else if (id === 'skirl') {
    const sp = [236, 256, 272].filter((a) => t > a).length; if (t > 176) o.tint = [0.75, 0.75, 0.82]; if (sp) o.s = [1, 1 - sp * 0.012, 1]; if (t > 236 && t < 286) o.dy = Math.sin(t * 2.2) * 0.012 * sp; if (sp) o.light = [[0.7, 1, 0.85], sp * 1.2, 1.2]; remains(286, [0.6, 1, 0.8]);
  } else if (id === 'tallowmane') {
    const wax = seg(t, 124, 176), burn = seg(t, 200, 290), char = seg(t, 230, 300); o.tint = [lerp(1 + wax * 1.1, 0.13, char), lerp(1 + wax * 0.8, 0.1, char), lerp(1 + wax * 0.4, 0.1, char)]; o.s = [1 + wax * 0.06 - char * 0.09, 1 - char * 0.03, 1 + wax * 0.06 - char * 0.09];
    if (t > 200 && t < 315) { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.34 * k, y = ((i * 0.37) % 1) * h * 0.8, f = pop(seg(t, 200 + i * 5, 214 + i * 5)) * (0.75 + 0.3 * Math.sin(time * (17 + i) + i)) * (1 - 0.45 * seg(t, 285, 312)); add('flame', [Math.cos(a) * r, y, Math.sin(a) * r], i, [f * 1.1, f * (1 + 0.3 * Math.sin(time * 21 + i * 2)), f * 1.1]); } o.light = [[1, 0.5, 0.15], 5 * (0.8 + 0.2 * Math.sin(time * 19)) * (1 - 0.5 * burn), 1.4]; } remains(315, [1, 0.45, 0.12]);
  } else if (id === 'harrow') {
    squash([62, 88, 114, 140, 179, 203].reduce((q, a) => q + pulse(t, a, 9), 0)); const dr = seg(t, 240, 306); if (dr) { o.tint = [lerp(1, 0.28, dr), lerp(1, 0.28, dr), lerp(1, 0.32, dr)]; o.s = [1 - dr * 0.16, 1, 1 - dr * 0.16]; } remains(309, [1, 0.5, 0.15]);
    if (t > 228) { const lit = t > 326, g = pop(seg(t, 228, 242)) * 0.3; o.lamp = [lit ? 'lampLit' : 'lamp', g, dr]; }
  }
  return o;
}
export const sceneItems = (o, p, meshes, floor) => o.items.map(([n, q, yaw, s]) => ({ mesh: meshes[n], m: M.trs([p.x + q[0], (floor && n === 'rubble' ? 0 : p.y) + q[1], p.z + q[2]], yaw, s) }));
