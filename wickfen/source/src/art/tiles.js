// Repeating surface textures and the painted ground, made pixel by pixel.
import { rgb } from './px.js';
import { isleF, HOUSES, LAMPS, WELL, MILL, DOORS, STALLS } from '../sim/layout.js';
const hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function noise(x, y, s, wrap = 0) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, f = t => t * t * (3 - 2 * t), m = a => (wrap ? ((a % wrap) + wrap) % wrap : a), a = hash(m(i), m(j), s), b = hash(m(i + 1), m(j), s), c = hash(m(i), m(j + 1), s), d = hash(m(i + 1), m(j + 1), s); return a + (b - a) * f(u) + (c - a) * f(v) + (a - b - c + d) * f(u) * f(v); }
const N = 64, tile = fn => { const o = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = fn(x, y), i = (y * N + x) * 4; o[i] = c[0]; o[i + 1] = c[1]; o[i + 2] = c[2]; o[i + 3] = 255; } return { data: o, w: N, h: N }; };
const q = (v, n = 6) => Math.round(v * n) / n, tint = (c, k) => [Math.min(255, c[0] * k), Math.min(255, c[1] * k), Math.min(255, c[2] * k)];
export const TILES = {
  plaster: () => tile((x, y) => tint([236, 226, 204], 0.86 + 0.14 * q(noise(x / 8, y / 8, 1, 8)) - (hash(x, y) > 0.97 ? 0.1 : 0))),
  wood: () => tile((x, y) => { const p = y >> 3, e = y % 8 === 0 || (x + p * 23) % 32 === 0; return tint([190, 146, 104], (e ? 0.55 : 0.82 + 0.1 * hash(p, 0, 3)) + 0.18 * q(noise(x / 11, y * 0.9, 4), 4)); }),
  shingle: () => tile((x, y) => { const r = y >> 3, u = (x + (r % 2) * 4) & 7, i = ((x + (r % 2) * 4) >> 3) % 8, v = y & 7; return tint([206, 200, 198], (v === 0 ? 0.5 : v === 7 ? 1.12 : u === 0 ? 0.6 : 0.78 + 0.26 * hash(i, r, 7))); }),
  stone: () => tile((x, y) => { const r = y >> 3, o = (r % 2) * 8, u = (x + o) & 15, i = ((x + o) >> 4) % 4, v = y & 7; return tint([176, 176, 184], v === 0 || u === 0 ? 0.5 : (v === 1 || u === 1 ? 1.08 : 0.76 + 0.24 * hash(i, r, 5)) + 0.08 * (hash(x, y) - 0.5)); }),
  cloth: () => tile((x, y) => tint((x >> 3) % 2 ? [240, 230, 208] : [255, 255, 255], 0.92 + 0.08 * hash(x, y))),
};
const PATHS = [[0, 1.5, 0, -8], [0, 1.5, 0, 9], [0, 1, -13, 1.2], [0, 1, 13, 0.6], [0, -8, -12, -8.6], [0, -8, 12, -8.6], [0, 9, -11, 9.6], [0, 9, 12, 9.4], [-13, 1.2, -18, 13], [13, 0.6, 21, 1.4]];
const seg = (px, pz, [a, b, c, d]) => { const vx = c - a, vz = d - b, t = Math.max(0, Math.min(1, ((px - a) * vx + (pz - b) * vz) / (vx * vx + vz * vz))); return Math.hypot(px - a - vx * t, pz - b - vz * t); };
function cobble(x, z) { // jittered cells
  const s = 0.42, i = Math.floor(x / s), j = Math.floor(z / s); let a = 9, b = 9, id = 0;
  for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const m = i + di, n = j + dj, d = Math.hypot(x - (m + 0.2 + 0.6 * hash(m, n, 1)) * s, z - (n + 0.2 + 0.6 * hash(m, n, 2)) * s); if (d < a) { b = a; a = d; id = hash(m, n, 3); } else if (d < b) b = d; }
  return b - a < 0.045 ? 0.52 : a < 0.08 ? 1.06 : 0.78 + id * 0.22;
}
export function groundTexture(W, H, sx, sz) { // covers sx by sz metres
  const o = new Uint8Array(W * H * 4), grass = rgb(0x5f8a4c), moss = rgb(0x47724c), dirt = rgb(0x9a7a56), stone = rgb(0x9b9aa2), mud = rgb(0x6b5a48);
  const shadow = (x, z) => { let k = 1; for (const h of HOUSES) { const d = Math.hypot(Math.max(0, Math.abs(x - h.x) - h.w / 2), Math.max(0, Math.abs(z - h.z) - h.d / 2)); k = Math.min(k, 0.55 + d * 0.6); } for (const c of [...LAMPS, { ...MILL }, WELL]) k = Math.min(k, 0.55 + Math.max(0, Math.hypot(x - c.x, z - c.z) - (c.r || 0.8)) * 0.7); for (const s of STALLS) k = Math.min(k, 0.6 + Math.hypot(Math.max(0, Math.abs(x - s.x) - s.w / 2), Math.max(0, Math.abs(z - s.z) - s.d / 2)) * 0.6); return k; };
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = (i / W - 0.5) * sx, z = (0.5 - j / H) * sz, f = isleF(x, z), n = noise(x * 1.3, z * 1.3, 1), m = noise(x * 5, z * 5, 2), g = hash(i, j, 9); // j=0 is the south edge after the flip
    let c = n + m * 0.5 > 0.82 ? grass : moss, k = 0.86 + 0.12 * q(m, 5) + (g > 0.93 ? 0.16 : g < 0.06 ? -0.14 : 0);
    let pd = 99; for (const p of PATHS) { const d = seg(x, z, p); if (d < pd) pd = d; } for (const d of DOORS) pd = Math.min(pd, Math.hypot(x - d.x, (z - d.z) * 0.8) + 0.25);
    const sq = Math.hypot(x * 0.92, z - 0.4) - 5.6 + (n - 0.5) * 0.7, ring = Math.min(...LAMPS.map(l => Math.hypot(x - l.x, z - l.z))) - 2 + (n - 0.5) * 0.3, edge = pd + (m - 0.5) * 0.5 + (n - 0.5) * 0.5;
    if (sq < 0 || ring < 0) { c = stone; k = cobble(x, z) + (sq > -0.4 && m > 0.55 ? -0.12 : 0); if (g > 0.5 && m > 0.72) c = moss; } else if (edge < 1.0) { c = dirt; k = 0.82 + 0.2 * q(m, 4) + (g > 0.95 ? 0.2 : 0) - (edge > 0.85 ? 0.16 : 0); }
    if (f > 0.93) { const t = q(Math.min(1, (f - 0.93) * 9 + (m - 0.5) * 0.3), 4); c = [c[0] + (mud[0] - c[0]) * t, c[1] + (mud[1] - c[1]) * t, c[2] + (mud[2] - c[2]) * t]; }
    k *= Math.min(1, shadow(x, z)); const a = (j * W + i) * 4; o[a] = Math.min(255, c[0] * k); o[a + 1] = Math.min(255, c[1] * k); o[a + 2] = Math.min(255, c[2] * k); o[a + 3] = 255;
  } return { data: o, w: W, h: H };
}
export function surfaceAt(x, z) { let d = 99; for (const p of PATHS) d = Math.min(d, seg(x, z, p)); for (const q of DOORS) d = Math.min(d, Math.hypot(x - q.x, z - q.z)); return Math.hypot(x * 0.92, z - 0.4) < 6 || LAMPS.some(l => Math.hypot(x - l.x, z - l.z) < 2.3) ? 'stone' : d < 1.3 ? 'dirt' : 'grass'; }
