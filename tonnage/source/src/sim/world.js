// The island: ground height, roads, buildings, landmarks, trees. No drawing here.
import { T } from '../tune.js';
import { clamp, smooth, fbm, noise, rng } from '../util.js';
const W = T.world;
const coast = (a) => 86 + 5 * Math.sin(3 * a + 1) + 4 * Math.sin(5 * a + 2);
export const PADS = [[14, -72, 9, 7.2], [-64, -18, 11, 0.6], [67, -4, 13, 0.6], [-60, 40, 6, 0.9], [60, -42, 10, 0.6]]; // flattened spots: x, z, radius, height
export function height(x, z) {
  const r = Math.hypot(x, z), e = coast(Math.atan2(z, x)) - r;
  let h = e > 0 ? Math.min(0.6, e * 0.16) : Math.max(-4.5, e * 0.22);
  const hill = smooth(44, 72, -z + 3 * Math.sin(x * 0.06)) * smooth(0, 20, e);
  h += hill * (3 + 9 * fbm(x * 0.035 + 9, z * 0.035 + 4) * (0.55 + 0.45 * Math.cos(x * 0.03)));
  if (z > W.quay) { const q = Math.abs(x) < 50 ? 1 : smooth(62, 50, Math.abs(x)); h += (Math.max(-4.2, -2.1 - (z - W.quay) * 0.05) - h) * q; }
  for (const [px, pz, pr, ph] of PADS) { const d = Math.hypot(x - px, z - pz); if (d < pr + 7) h += (ph - h) * smooth(pr + 7, pr, d); }
  return h;
}
export const LANDMARKS = [
  { kind: 'spire', name: 'Meridian Spire', x: 0, z: 0, w: 5, d: 5, h: 19, hp: 520 },
  { kind: 'power', name: 'Calder Power', x: 67, z: -4, w: 11, d: 9, h: 7.5, hp: 620 },
  { kind: 'stadium', name: 'Tidewater Stadium', x: -64, z: -18, w: 15, d: 13, h: 2.9, hp: 520 },
  { kind: 'dish', name: 'Ridge Observatory', x: 14, z: -72, w: 6, d: 6, h: 6.4, hp: 380 },
  { kind: 'wheel', name: 'The Big Wheel', x: 36, z: 43, w: 7, d: 2.6, h: 8.2, hp: 300 },
  { kind: 'light', name: 'Gull Point Light', x: -60, z: 40, w: 2.6, d: 2.6, h: 7.4, hp: 260 },
];
function put(w, b) { b.id = w.buildings.length; b.max = b.hp; b.y = height(b.x, b.z); b.alive = true; w.buildings.push(b); return b; }
const clear = (w, x, z, r) => w.buildings.every((b) => Math.abs(b.x - x) > b.w / 2 + r || Math.abs(b.z - z) > b.d / 2 + r);
function block(w, R, cx, cz, size) {
  const centre = Math.hypot(cx * 0.9, cz), old = cx < -26, dock = cz > 24;
  if (Math.abs(cx) < 7 && Math.abs(cz) < 7) return;
  if (R() < 0.17 && centre > 11) { w.parks.push([cx, cz, size]); return; }
  if (old || (centre > 40 && !dock)) { // small houses in rows
    const n = 3; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (R() < 0.88) { const s = size / n; put(w, { type: 'house', x: cx - size / 2 + s * (i + 0.5), z: cz - size / 2 + s * (j + 0.5), w: s * (0.62 + R() * 0.2), d: s * (0.62 + R() * 0.2), h: 0.8 + R() * 0.8, hp: 16, tint: R(), seed: R() }); } return;
  }
  if (dock) { for (let i = 0; i < 2; i++) put(w, { type: 'ware', x: cx, z: cz - size / 4 + i * size / 2, w: size * 0.9, d: size * 0.38, h: 1.3 + R() * 0.6, hp: 46, tint: R(), seed: R() }); return; }
  const tall = clamp(1.15 - centre / 46, 0.12, 1), split = R();
  const cells = split < 0.2 ? [[0, 0, 1, 1]] : split < 0.55 ? [[-0.25, 0, 0.5, 1], [0.25, -0.25, 0.5, 0.5], [0.25, 0.25, 0.5, 0.5]] : [[-0.25, -0.25, 0.5, 0.5], [0.25, -0.25, 0.5, 0.5], [-0.25, 0.25, 0.5, 0.5], [0.25, 0.25, 0.5, 0.5]];
  for (const [ox, oz, a, b] of cells) {
    const h = 1.1 + tall * (0.7 + 8.2 * Math.pow(R(), 2.1)), ww = size * a * 0.86, d = size * b * 0.86;
    put(w, { type: h > 3.6 ? 'tower' : 'office', x: cx + ox * size, z: cz + oz * size, w: ww, d, h, hp: 30 + h * ww * d * 1.7, tint: R(), seed: R() });
  }
}
export function makeWorld(seed = 7) {
  const R = rng(seed), w = { buildings: [], parks: [], trees: [], roadsX: [], roadsZ: [], pads: [], ships: [] };
  for (const l of LANDMARKS) put(w, { type: 'landmark', tint: 0, seed: R(), ...l });
  const nx = W.cityX / W.pitch, nz = W.cityZ / W.pitch, size = W.pitch - W.road;
  for (let i = -nx; i <= nx; i++) w.roadsX.push(i * W.pitch + W.pitch / 2);
  for (let i = -nz; i <= nz; i++) w.roadsZ.push(i * W.pitch + W.pitch / 2);
  for (let i = -nx; i <= nx; i++) for (let j = -nz; j <= nz; j++) block(w, R, i * W.pitch, j * W.pitch, size);
  for (let i = 0; i < 5; i++) put(w, { type: 'crane', x: -34 + i * 14, z: 47.6, w: 2.2, d: 3.4, h: 5.2, hp: 60, tint: R(), seed: R() });
  for (let i = 0; i < 26; i++) { const x = -40 + R() * 64, z = 44 + R() * 1.6; if (clear(w, x, z, 1)) put(w, { type: 'stack', x, z, w: 1.25, d: 0.5, h: 0.5 + Math.floor(R() * 3) * 0.26, hp: 8, tint: R(), seed: R() }); }
  for (let i = 0; i < 3; i++) put(w, { type: 'hangar', x: 55 + i * 5.4, z: -44, w: 4.6, d: 6, h: 1.9, hp: 50, tint: R(), seed: R() });
  for (let i = 0; i < 6; i++) { const x = -46 + i * 15 + R() * 4, z = -61 - 6 * R(); if (Math.hypot(x - 14, z + 72) > 15) put(w, { type: 'turbine', x, z, w: 0.7, d: 0.7, h: 5.4, hp: 26, tint: R(), seed: R() }); }
  for (let i = 0; i < 2600 && w.trees.length < 620; i++) {
    const a = R() * 6.283, r = Math.sqrt(R()) * 84, x = Math.cos(a) * r, z = Math.sin(a) * r, h = height(x, z);
    const inCity = Math.abs(x) < 55 && Math.abs(z) < 43; if (h < 0.35 || inCity || PADS.some((p) => Math.hypot(x - p[0], z - p[1]) < p[2] + 1) || noise(x * 0.09, z * 0.09) < (z < -44 ? 0.3 : 0.58)) continue;
    w.trees.push({ x, z, y: h, s: 0.55 + R() * 0.6, alive: true });
  }
  for (const [x, z, s] of w.parks) for (let i = 0; i < 9; i++) w.trees.push({ x: x + (R() - 0.5) * s * 0.85, z: z + (R() - 0.5) * s * 0.85, y: height(x, z), s: 0.45 + R() * 0.35, alive: true });
  w.ships = [[-30, 57, 0.1], [-6, 60, 0], [22, 56.5, -0.08], [52, 66, 1.1], [-70, 62, 2.2]].map(([x, z, a]) => ({ x, z, a }));
  // pickup spots: open road crossings and open ground, never inside anything
  w.pads = [[6, 6, 'heal'], [-30, -18, 'energy'], [42, 18, 'energy'], [-18, 30, 'heal'], [54, -24, 'fury'], [-48, 46, 'heal'], [30, -52, 'heal'], [-18, -54, 'energy'], [1, 48, 'fury'], [-72, 8, 'fury']].map(([x, z, kind]) => ({ x, z, y: Math.max(height(x, z), 0), kind, wait: 0 }));
  w.total = w.buildings.reduce((s, b) => s + b.max, 0);
  index(w); return w;
}
const key = (i, j) => i * 1000 + j, CELL = 8;
function index(w) {
  w.grid = new Map(); w.treeGrid = new Map();
  const add = (g, i, j, o) => { const k = key(i, j); (g.get(k) || g.set(k, []).get(k)).push(o); };
  for (const b of w.buildings) for (let i = Math.floor((b.x - b.w / 2) / CELL); i <= Math.floor((b.x + b.w / 2) / CELL); i++) for (let j = Math.floor((b.z - b.d / 2) / CELL); j <= Math.floor((b.z + b.d / 2) / CELL); j++) add(w.grid, i, j, b);
  w.trees.forEach((t, id) => { t.id = id; add(w.treeGrid, Math.floor(t.x / CELL), Math.floor(t.z / CELL), t); });
}
const found = new Set();
export function near(w, x, z, r, fn, trees = false) {
  const g = trees ? w.treeGrid : w.grid; found.clear();
  for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) {
    const list = g.get(key(i, j)); if (list) for (const b of list) if (b.alive && !found.has(b)) { found.add(b); }
  }
  for (const b of [...found]) fn(b);
}
export const gapTo = (b, x, z) => Math.hypot(Math.max(Math.abs(x - b.x) - b.w / 2, 0), Math.max(Math.abs(z - b.z) - b.d / 2, 0));
export const ground = (x, z) => Math.max(height(x, z), W.wade);
