// The place: a mountaintop threshing terrace on festival night, just before the sun goes.
import { Mesh } from './mesh.js';
import { V, Q } from './math.js';
import { rng } from '../util.js'; import { railing, dressTerrace } from './scenery.js';
export const FLOOR = -0.32, TIERS = [{ r: 19.1, y: 0.18 }, { r: 20.8, y: 0.68 }, { r: 22.5, y: 1.18 }], POST_R = 17.9;
const wood = [0.3, 0.18, 0.11], dark = [0.17, 0.1, 0.08], stone = [0.46, 0.4, 0.37], straw = [0.72, 0.54, 0.25];
const at = (a, r, y = FLOOR) => [Math.cos(a) * r, y, Math.sin(a) * r];

function ground() {
  const ring = new Mesh(), land = new Mesh();
  ring.lathe([0, 0, 0], [[10.7, 0], [7, 0], [4, 0], [1.5, 0], [0, 0]].reverse().map(([r, y]) => [r, y]), [1, 1, 1], 0, 96);
  land.lathe([0, 0, 0], [[10.4, FLOOR], [14, FLOOR], [18.2, FLOOR], [23.4, FLOOR], [26, -0.45], [32, -1.1], [42, -4], [60, -14]], [1, 1, 1], 0, 96);
  for (const m of [ring, land]) for (let i = 0; i < m.i.length; i += 3) { const y = m.v[m.i[i] * 13 + 4]; if (y < 0) for (let k = 0; k < 1; k++) { } } // normals checked in fixUp
  const flat = new Mesh(); flat.lathe([0, 0, 0], [[10.4, FLOOR], [14, FLOOR], [18.2, FLOOR], [23.5, FLOOR], [24.6, -0.95], [32, -1], [48, -1.05], [80, -1.1], [150, -1.2]], [1, 1, 1], 0, 96); fixUp(flat);
  fixUp(ring); fixUp(land); return { ring, land, flat };
}
function fixUp(m) { for (let v = 0; v < m.v.length; v += 13) if (m.v[v + 4] < 0) { m.v[v + 3] *= -1; m.v[v + 4] *= -1; m.v[v + 5] *= -1; } }

function terrace(m, rail) {
  m.jit = 0.35;
  for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; m.box(at(a, 10.95, -0.13), [0.3, 0.2, 0.52], stone, 0.15, -a, 0.14); } // kerb stones
  for (let t = 0; t < 3; t++) { const { r, y } = TIERS[t]; // seating steps
    m.lathe([0, 0, 0], [[r - 0.85, FLOOR - 0.1], [r - 0.85, y - 0.08], [r - 0.79, y], [r + 0.9, y]], (k) => (k > 0.5 ? [0.52, 0.45, 0.4] : [0.36, 0.3, 0.29]), 0.1, 120); }
  m.lathe([0, 0, 0], [[23.4, 1.18], [23.42, FLOOR - 0.3]], [0.36, 0.3, 0.29], 0.1, 96);
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2 + 0.13; lampStone(m, at(a, 10.95, 0.07)); }
  if (rail) return railing(m, rail);
  m.jit = 0.12; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, b = ((i + 1) / 48) * Math.PI * 2; m.box(at(a, 18.05, FLOOR + 0.45), [0.06, 0.45, 0.06], wood, 0.2, -a); for (const h of [0.42, 0.8]) m.cone(at(a, 18.05, FLOOR + h), at(b, 18.05, FLOOR + h), 0.035, 0.035, wood, 0.2, 6); }
}
function lampStone(m, p) { const j = m.jit; m.jit = 0; m.lathe(p, [[0.1, 0], [0.13, 0.04], [0.12, 0.09], [0.06, 0.1]], [0.34, 0.17, 0.1], 0.5, 10); m.lathe(V.add(p, [0, 0.09, 0]), [[0.03, 0], [0.045, 0.05], [0.025, 0.12], [0, 0.19]], [1, 0.62, 0.22], 3.2, 8); m.jit = j; }

export function lantern(m, p, s, col, em = 1.9) {
  m.lathe(p, [[0.09 * s, -0.42 * s], [0.19 * s, -0.36 * s], [0.25 * s, -0.24 * s], [0.265 * s, -0.12 * s], [0.25 * s, 0], [0.19 * s, 0.11 * s], [0.09 * s, 0.17 * s]], (t) => V.mul(col, 0.78 + 0.35 * Math.sin(t * 34) * 0.3 + 0.2 * (1 - t)), 1 + em * 0.62, 12);
  for (const y of [-0.45, 0.16]) m.lathe(p, [[0, y * s], [0.1 * s, y * s], [0.1 * s, (y + 0.04) * s], [0, (y + 0.04) * s]], dark, 0.3, 10);
  m.cone(V.add(p, [0, -0.45 * s, 0]), V.add(p, [0, -0.72 * s, 0]), 0.022 * s, 0.03 * s, [0.72, 0.2, 0.12], 0.1, 5);
}
function strings(m, lights) {
  const N = 12, cols = [[1, 0.36, 0.09], [1, 0.55, 0.16], [0.95, 0.2, 0.09]];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + 0.26, b = a + (Math.PI * 2) / N, p = at(a, POST_R);
    m.jit = 0.1; m.tube([p, V.add(p, [0, 2.6, 0]), V.add(p, [0, 5.3, 0])], [0.12, 0.1, 0.075], wood, 0.2, 9); m.box(V.add(p, [0, 0.2, 0]), [0.2, 0.24, 0.2], stone, 0.1, -a); m.box(V.add(p, [0, 4.95, 0]), [0.42, 0.05, 0.06], dark, 0.2, -a);
    m.jit = 0; const e = at(b, POST_R), pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12, q = V.mix(p, e, t); q[1] = FLOOR + 5.1 - 4 * t * (1 - t) * 1.1; pts.push(q); } m.tube(pts, pts.map(() => 0.018), dark, 0.1, 5, false);
    for (let k = 1; k < 6; k++) { const q = pts[k * 2], c = cols[(i + k) % 3]; m.cone(q, V.add(q, [0, -0.2, 0]), 0.008, 0.008, dark, 0, 4); lantern(m, V.add(q, [0, -0.36, 0]), k % 2 ? 1.05 : 0.8, c); lights.push([...V.add(q, [0, -0.5, 0]), 0.4]); }
    const out = [Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36], s = [-Math.sin(a), 0, Math.cos(a)], top = V.add(p, V.add(out, [0, 4.9, 0])), w = 0.34; // painted banner
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { const pt = (u, v) => V.add(top, V.add(V.mul(s, (u / 4 - 0.5) * w * 2), [Math.cos(a) * Math.sin(v * 0.9 + i) * 0.05, -v * 0.3, Math.sin(a) * Math.sin(v * 0.9 + i) * 0.05])), mark = (y - 2.5) ** 2 + ((x - 1.5) * 1.3) ** 2 < 3.3 || y === 6; m.quad(pt(x, y), pt(x + 1, y), pt(x + 1, y + 1), pt(x, y + 1), mark ? [0.93, 0.82, 0.62] : i % 2 ? [0.62, 0.17, 0.11] : [0.14, 0.27, 0.32], 0.05); }
  }
}
function house(m, a, r) {
  const o = at(a, r, -1.0), yaw = -a + Math.PI / 2, q = Q.axis(0, 1, 0, yaw), at2 = (x, y, z) => V.add(o, Q.rot(q, [x, y, z])), bx = (x, y, z, w, h, d, c, g = 0.1) => m.box(at2(x, y, z), [w, h, d], c, g, yaw, 0.06);
  m.jit = 0.1; bx(0, 0.5, 0, 4.4, 0.6, 2.9, stone); bx(0, 2.6, 0, 3.8, 1.6, 2.3, [0.66, 0.55, 0.42]);
  for (const x of [-3.8, -1.9, 0, 1.9, 3.8]) for (const z of [2.33, -2.33]) bx(x, 2.6, z, 0.12, 1.6, 0.1, dark); for (const y of [1.3, 4.15]) for (const z of [2.36, -2.36]) bx(0, y, z, 3.95, 0.1, 0.09, dark);
  m.jit = 0; for (const x of [-2.85, -0.95, 0.95, 2.85]) for (const s of [1, -1]) { bx(x, 2.75, s * 2.32, 0.62, 0.72, 0.03, [1, 0.6, 0.28], 1.95); for (const k of [-0.2, 0.2]) bx(x + k, 2.75, s * 2.37, 0.025, 0.72, 0.02, dark); bx(x, 2.75, s * 2.37, 0.62, 0.025, 0.02, dark); }
  m.jit = 0.25; const prof = [[3.5, 3.95], [2.5, 4.5], [1.5, 5.3], [0.6, 6.25], [0, 6.6]]; // sagging thatch
  for (const s of [1, -1]) for (let k = 0; k < 4; k++) for (let x = -5; x < 5; x++) { const h = (i, X) => { const e = 1 - i * 0.09, sag = Math.abs(X / 5) ** 3 * 0.35; return at2(X * e, prof[i][1] + sag, s * prof[i][0]); }; const c = V.mul(straw, 0.62 + 0.1 * ((x + k) & 1)); s > 0 ? m.quad(h(k, x), h(k, x + 1), h(k + 1, x + 1), h(k + 1, x), c, 0.02) : m.quad(h(k, x + 1), h(k, x), h(k + 1, x), h(k + 1, x + 1), c, 0.02); }
  for (const s of [1, -1]) m.fan(at2(s * 3.6, 4.2, 0), prof.map(([z, y], i) => at2(s * 5 * (1 - i * 0.09) * 0.97, y, z)).concat(prof.map(([z, y], i) => at2(s * 5 * (1 - i * 0.09) * 0.97, y, -z)).reverse()), [0.42, 0.28, 0.18], 0.05); m.tube([at2(-3.4, 6.95, 0), at2(0, 6.68, 0), at2(3.4, 6.95, 0)], [0.17, 0.2, 0.17], dark, 0.1, 8);
}
function tree(m, a, r, h, col, R) {
  const o = at(a, r, -1.5 - Math.max(0, r - 32) * 0.25), lean = [R() - 0.5, 0, R() - 0.5]; m.jit = 0.2; const top = V.add(o, [lean[0] * h * 0.4, h * 0.62, lean[2] * h * 0.4]);
  m.tube([o, V.add(o, [lean[0] * 0.3, h * 0.3, lean[2] * 0.3]), top], [0.34, 0.24, 0.12], dark, 0.05, 8);
  for (let k = 0; k < 7; k++) { const t = k * 0.9 + R(), rr = h * (0.13 + R() * 0.17), c = V.add(top, [Math.cos(t) * rr * 1.5, (R() - 0.3) * h * 0.3, Math.sin(t) * rr * 1.5]); m.tube([V.mix(o, top, 0.7), V.mix(top, c, 0.7)], [0.09, 0.03], dark, 0.05, 5);
    m.bone = 1; for (let j = 0; j < 330; j++) { const d = V.norm([R() - 0.5, (R() - 0.42) * 0.8, R() - 0.5]), p = V.add(c, V.mul([d[0], d[1] * 0.72, d[2]], rr * (0.75 + R() * 0.45))), s = 0.12 + R() * 0.1, u = V.norm(V.cross(d, [0.3, 1, 0.2])), w = V.cross(d, u), cc = V.mul(col, 0.62 + 0.55 * (d[1] * 0.5 + 0.5) + R() * 0.2), n = V.norm(V.add(d, [0, 0.4, 0]));
      const f = [[-1.25, 0], [0, -0.62], [1.25, 0], [0, 0.62]].map(([x, y]) => m.vert(V.add(p, V.add(V.mul(u, x * s), V.add(V.mul(w, y * s), V.mul(d, -0.15 * s * (x * x + y * y))))), n, cc, 0.05)); m.tri(f[0], f[1], f[2]); m.tri(f[0], f[2], f[3]); } m.bone = 0; }
}
function props(m, R) {
  m.jit = 0.2;
  for (const [a, r] of [[0.75, 15.6], [2.35, 15.8], [3.95, 15.6], [5.5, 15.9]]) { // straw ricks with a rope belt
    m.lathe(at(a, r), [[1.0, 0], [1.08, 0.5], [0.95, 1.1], [0.55, 1.6], [0.14, 1.95], [0, 2.0]], (t, f) => V.mul(straw, 0.75 + 0.3 * Math.sin(f * 41 + t * 9) ** 2), 0.02, 26); m.lathe(at(a, r), [[1.0, 0.94], [1.06, 0.99], [1.0, 1.04]], [0.6, 0.2, 0.12], 0.05, 26);
    for (let k = 0; k < 5; k++) { const p = at(a + 0.1 + k * 0.022, r + (k % 2) * 0.5 - 0.5), s = 0.2 + R() * 0.1, c = [[0.9, 0.42, 0.1], [0.75, 0.5, 0.15], [0.42, 0.45, 0.16]][k % 3]; for (let j = 0; j < 7; j++) { const t = j * 0.9; m.ball(V.add(p, [Math.cos(t) * s * 0.45, s * 0.75, Math.sin(t) * s * 0.45]), [s * 0.62, s * 0.76, s * 0.62], c, 0.4, null, 8); } m.cone(V.add(p, [0, s * 1.3, 0]), V.add(p, [s * 0.15, s * 1.9, 0]), 0.03, 0.02, [0.25, 0.3, 0.1], 0.1, 5); }
  }
  for (const a of [1.55, 4.7]) { // the two great drums, set on cradles
    const p = at(a, 15.7), d = V.norm([-Math.cos(a), 0.12, -Math.sin(a)]), c = V.add(p, [0, 1.42, 0]), L = (k) => V.add(c, V.mul(d, k)), s = [-Math.sin(a), 0, Math.cos(a)];
    m.tube([L(-0.8), L(-0.4), L(0), L(0.4), L(0.8)], [0.78, 0.94, 0.98, 0.94, 0.78], [0.5, 0.15, 0.09], 0.5, 24, false); for (const e of [0.8, -0.8]) { m.tube([L(e * 0.985), L(e * 1.04)], [0.8, 0.79], [0.85, 0.75, 0.58], 0.15, 24); m.tube([L(e * 0.93), L(e * 0.98)], [0.83, 0.83], dark, 0.3, 24, false); for (let k = 0; k < 16; k++) { const t = k * 0.3927, u = V.cross(d, s); m.ball(V.add(L(e * 0.95), V.add(V.mul(s, Math.cos(t) * 0.84), V.mul(u, Math.sin(t) * 0.84))), 0.03, [0.75, 0.55, 0.2], 0.9, null, 6); } }
    for (const e of [-0.5, 0.5]) for (const k of [-1, 1]) m.cone(V.add(V.add(p, V.mul(d, e)), V.mul(s, k * 0.95)), V.add(V.add(L(e), [0, -0.5, 0]), V.mul(s, k * 0.62)), 0.09, 0.09, dark, 0.2, 7);
  }
}
// Lantern light painted into whatever hangs near it
export function glowOn(x, lights, tint) { for (let v = 0; v < x.v.length; v += 13) { if (x.v[v + 9] > 1) continue; let s = 0; for (const l of lights) { const dx = x.v[v] - l[0], dy = x.v[v + 1] - l[1], dz = x.v[v + 2] - l[2], q = dx * dx + dy * dy + dz * dz; if (q < 30 * Math.max(1, l[3] * 1.5)) s += l[3] / (1 + (q * 0.7) / Math.max(1, l[3])); } if (!s) continue; s = Math.min(1.8, s); for (let k = 0; k < 3; k++) x.v[v + 6 + k] = x.v[v + 6 + k] * (1 + s * tint[k]) + 0.05 * s * tint[k]; } }
export function buildArena() {
  const R = rng(77), m = new Mesh(), lights = [], g = ground(); terrace(m); strings(m, lights); props(m, R); house(m, 2.2, 33); house(m, 4.15, 34); house(m, 0.95, 32); dressTerrace(m, R, lights);
  const cols = [[0.85, 0.3, 0.1], [0.92, 0.52, 0.12], [0.68, 0.16, 0.1], [0.55, 0.42, 0.13]]; for (let i = 0; i < 17; i++) { const a = (i / 17) * Math.PI * 2 + R() * 0.22; if ([0.95, 1.57, 2.2, 4.15, 4.75, 5.45].some((q) => Math.abs(a - q) < 0.24)) continue; tree(m, a, 27.5 + R() * 9, 6.5 + R() * 4, cols[i % 4], R); }
  for (const x of [m, g.land]) glowOn(x, lights, [1, 0.55, 0.2]);
  const base = {}; for (const id of ['pit', 'harbour', 'chapel']) terrace((base[id] = new Mesh()), id); return { props: m, ring: g.ring, land: g.land, flat: g.flat, base };
}

/* gifts the crowd throws in, about 0.6 m tall so they read from the fighting camera */
export function buildGifts() {
  const gourd = new Mesh(), oil = new Mesh(), pepper = new Mesh(), rope = [0.62, 0.2, 0.12];
  gourd.lathe([0, 0, 0], [[0, 0], [0.14, 0.01], [0.23, 0.09], [0.25, 0.2], [0.19, 0.31], [0.09, 0.38], [0.12, 0.45], [0.13, 0.52], [0.08, 0.59], [0.035, 0.62], [0.03, 0.67], [0, 0.68]], (t, f) => V.mul([0.98, 0.7, 0.2], 0.85 + 0.15 * Math.sin(f * 8)), 0.85, 20); gourd.lathe([0, 0.365, 0], [[0.1, -0.02], [0.13, 0], [0.1, 0.03]], rope, 0.1, 14); gourd.fan([0, 0.36, 0.13], [[-0.05, 0.2, 0.25], [0, 0.18, 0.26], [0.05, 0.22, 0.25]], rope, 0.1);
  oil.lathe([0, 0, 0], [[0, 0], [0.17, 0.0], [0.2, 0.05], [0.2, 0.28], [0.15, 0.36], [0.07, 0.4], [0.07, 0.48], [0.1, 0.5], [0, 0.505]], (t) => (t > 0.25 && t < 0.42 ? [0.92, 0.85, 0.68] : [0.12, 0.42, 0.5]), 0.95, 20); oil.lathe([0, 0.5, 0], [[0.03, 0], [0.05, 0.05], [0.025, 0.13], [0, 0.19]], [0.5, 0.95, 1], 3, 8); oil.tube([[0.07, 0.44, 0], [0.2, 0.44, 0], [0.25, 0.33, 0], [0.19, 0.24, 0]], [0.02, 0.02, 0.02, 0.02], [0.1, 0.34, 0.42], 0.9, 6);
  for (let k = 0; k < 3; k++) { const a = k * 2.09, c = Math.cos(a), s = Math.sin(a); pepper.tube([[c * 0.03, 0.5, s * 0.03], [c * 0.12, 0.42, s * 0.12], [c * 0.17, 0.24, s * 0.17], [c * 0.13, 0.08, s * 0.13], [c * 0.05, 0.01, s * 0.05]], [0.05, 0.085, 0.078, 0.045, 0.006], (t) => V.mix([0.95, 0.14, 0.06], [1, 0.5, 0.1], t * t), 1.35, 10); pepper.cone([c * 0.03, 0.5, s * 0.03], [0, 0.62, 0], 0.03, 0.015, [0.3, 0.42, 0.12], 0.2, 6); }
  return { gourd, oil, pepper };
}
export function buildShapes() {
  const s = new Mesh(), c = new Mesh(), a = new Mesh(), w = new Mesh(); s.ball([0, 0, 0], 1, [1, 1, 1], 0, null, 24); c.tube([[0, 0, 0], [0, 0, 0.25], [0, 0, 0.5], [0, 0, 0.75], [0, 0, 1]], [1, 1, 1, 1, 1], [1, 1, 1], 0, 24, false);
  a.lathe([0, 0, 0], [[0.62, 0], [0.86, 0.12], [0.88, 0.35], [0.7, 0.62], [0.4, 0.85], [0.08, 1]], [1, 1, 1], 0, 28); const sf = new Mesh(); sf.tube([[0, 0, 0], [0, 0, 0.33], [0, 0, 0.66], [0, 0, 1]], [0.12, 0.4, 0.7, 1], [1, 1, 1], 0, 28, false); w.lathe([0, 0, 0], [[10.35, 0], [10.35, 2], [10.35, 4], [10.35, 6]], [1, 1, 1], 0, 96); return { sphere: s, tube: c, aura: a, ward: w, shaft: sf };
}
