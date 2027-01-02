// The shape of the land: a coastline, hills that follow the circuit, and mountains behind.
import { smooth } from '../sim/track.js';
import { FORMS } from './landforms.js';
const COAST = [[1500, 90], [420, 84], [250, 52], [200, 24], [160, 16], [0, 15.5], [-120, 16.5], [-160, 32], [-186, 53], [-236, 57], [-239, 20], [-231, -8], [-246, -34], [-272, -34], [-287, -8], [-287, 60], [-318, 63], [-356, 36], [-371, -44], [-360, -116], [-333, -196], [-350, -300], [-440, -430], [-700, -640], [-1500, -760], [-1500, -1500], [1500, -1500]];
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
export const fbm = (x, y, n = 4) => { let a = 0.5, s = 0; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2.03 + 5.3; y = y * 2.03 + 1.7; a *= 0.5; } return s; };
// Metres inland; negative means out at sea.
export function inland(x, z) {
  let best = 1e9, inside = false;
  for (let i = 0, j = COAST.length - 1; i < COAST.length; j = i++) {
    const [ax, az] = COAST[j], [bx, bz] = COAST[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t)); if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) inside = !inside;
  }
  return inside ? best : -best;
}
const axis = (lo, hi, a, b, step) => { const o = []; for (let v = a; v <= b + 0.01; v += step) o.push(v); let g = step; for (let v = a; v > lo;) { g *= 1.16; v -= g; o.unshift(Math.max(lo, v)); } g = step; for (let v = o[o.length - 1]; v < hi;) { g *= 1.16; v += g; o.push(Math.min(hi, v)); } return o; };

export class Land {
  constructor(track, step = 3, form = null) {
    this.track = track; this.form = track.home ? null : FORMS[form]; const B = this.box = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < track.n; i++) { B[0] = Math.min(B[0], track.x[i]); B[1] = Math.max(B[1], track.x[i]); B[2] = Math.min(B[2], track.z[i]); B[3] = Math.max(B[3], track.z[i]); } if (track.home) this.box = [-410, 260, -330, 110]; else this.box = [B[0] - 62, B[1] + 62, B[2] - 62, B[3] + 62]; const [x0, x1, z0, z1] = this.box;
    this.mid = track.point((track.lip + track.land) / 2, 0); this.startY = track.get('y', track.start); this.xs = axis(x0 - 1100, x1 + 1250, x0, x1, step); this.zs = axis(z0 - 1100, z1 + 1400, z0, z1, step); const nx = this.xs.length, nz = this.zs.length; this.h = new Float32Array(nx * nz); this.mix = new Float32Array(nx * nz * 3);
    this.knots = []; for (let i = 0; i < track.n; i += 8) this.knots.push([track.x[i], track.z[i], Math.min(track.y[i], i * track.step > track.lip - 30 && i * track.step < track.land ? 6 : 99)]);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) this.cell(i, j, j * nx + i);
  }
  // Nearest bit of road: distance from its middle line, side, and its height there.
  road(x, z) { const t = this.track; let b = 1e9, k = 0; for (let i = 0; i < t.n; i += 2) { const d = (t.x[i] - x) ** 2 + (t.z[i] - z) ** 2; if (d < b) { b = d; k = i; } } const p = t.project(x, z, k * t.step); return { dist: Math.sqrt(b), s: p.s, d: p.d }; }
  base(x, z, e) {
    if (e < 0) { const isle = this.isle(x, z); return Math.max(-Math.min(16, 1 + -e * 0.22), isle); }
    let w = 0, h = 0; for (const [kx, kz, ky] of this.knots) { const d = (kx - x) ** 2 + (kz - z) ** 2, q = 1 / (d * Math.sqrt(d) + 300); w += q; h += q * ky; } h /= w;
    const north = Math.max(0, -z - 235 + Math.max(0, -x - 150) * 0.1), east = Math.max(0, x - 235), wild = smooth((Math.min(north, 400) + Math.min(east, 300)) / 260);
    h += (fbm(x * 0.018, z * 0.018) - 0.46) * (5 + 22 * wild) + north * 0.34 * (0.55 + fbm(x * 0.006 + 9, z * 0.006) * 1.3) + east * 0.30 * (0.4 + fbm(x * 0.008 + 3, z * 0.008 + 4) * 1.3);
    const low = h - 2; h -= (north * 0.34 * 0.9 + east * 0.2) * (1 - smooth(e / 260)) * (x < -200 || x > 240 ? 1 : 0); h = Math.max(h, 3 + low * 0.1);
    const r = 1 - Math.abs(fbm(x * 0.0045 + 2, z * 0.0045, 3) * 2 - 1); h += Math.max(0, north - 60) * r * r * 0.30 * smooth(e / 260);
    return h;
  }
  isle(x, z) { let h = -99; for (const [ix, iz, r, t] of [[-820, 520, 210, 95], [560, 980, 260, 120], [-280, 1180, 170, 60]]) { const d = Math.hypot(x - ix, z - iz) / r; if (d < 1.15) h = Math.max(h, t * (1 - d * d) * (0.5 + fbm(x * 0.011, z * 0.011, 5)) - 3); } return h; }
  // Any track but the harbour: a landform, a trench under the jump, and a flat apron by the start.
  wildCell(i, j, k) {
    const x = this.xs[i], z = this.zs[j], t = this.track, r = this.road(x, z); let w = 0, b = 0; for (const [kx, kz, ky] of this.knots) { const d = (kx - x) ** 2 + (kz - z) ** 2, q = 1 / (d * Math.sqrt(d) + 300); w += q; b += q * ky; } b /= w;
    const f = this.form(x, z, r.dist, b), lim = r.d > 0 ? t.get('wallR', r.s) : t.get('wallL', r.s), gap = r.s > t.lip - 3 && r.s < t.land + 1; let h = f.h, pave = f.pave || 0;
    if (h > -300) {
      const ap = smooth((175 - Math.abs(x - 8)) / 30) * smooth((34 - Math.abs(z + 6)) / 12); h = h * (1 - ap) + (this.startY - 0.3) * ap; if (ap > 0.5) pave = 1; if (ap > 0.5) f.e = 60;
      if (!gap) { const q = smooth((r.dist - lim - 2.5) / (f.e < 0 ? 3 : 15)), y = t.height(r.s, Math.max(-lim - 2, Math.min(lim + 2, r.d))) - 0.45; h = y * (1 - q) + h * q; }
      const m = this.mid, along = (x - m.x) * m.tx + (z - m.z) * m.tz, side = -(x - m.x) * m.tz + (z - m.z) * m.tx, bend = Math.sin(side * 0.021) * 16 * smooth((Math.abs(side) - 30) / 80), half = (t.land - t.lip) / 2 - 4, cut = (1 - smooth((Math.abs(along + bend) - half) / 7)) * (1 - smooth((Math.abs(side) - 230) / 120)) * (gap ? 1 : smooth((r.dist - lim - 6) / 14)); h = h * (1 - cut) + Math.min(h, -4) * cut;
    }
    this.h[k] = h; this.mix[k * 3] = pave; this.mix[k * 3 + 1] = f.e; this.mix[k * 3 + 2] = 0;
  }
  cell(i, j, k) {
    if (this.form) return this.wildCell(i, j, k);
    const x = this.xs[i], z = this.zs[j], e = inland(x, z), t = this.track; let h = this.base(x, z, e), pave = 0;
    if (x > -430 && x < 270 && z > -330 && z < 120) {
      const r = this.road(x, z), lim = r.d > 0 ? t.get('wallR', r.s) : t.get('wallL', r.s), gal = r.s > t.gallery[0] - 10 && r.s < t.gallery[1] + 10, gap = r.s > t.lip - 3 && r.s < t.land + 1;
      if (gal && r.d < 0) h += 17 * smooth((-r.d - lim - 1) / 12) * smooth((r.s - t.gallery[0] + 10) / 20) * smooth((t.gallery[1] + 10 - r.s) / 20);
      if (e > 0 && !gap) h = Math.max(h, 1.6);
      if (e > 0 && z > -60 && x > -210 && x < 190) { const f = smooth((60 + z) / 22); h = h * (1 - f) + 2.9 * f; pave = smooth((70 + z) / 16) * smooth((x + 138) / 18); }
      if (!gap) { const w = smooth((r.dist - lim - 2.5) / (e < 0 ? 3 : 15)), y = t.height(r.s, Math.max(-lim - 2, Math.min(lim + 2, r.d))) - 0.45; if (e > -2 || w < 0.5) h = y * (1 - w) + h * w; if (r.s > t.town[0] - 20 && r.s < t.town[1] + 10) pave = Math.max(pave, 1 - smooth((r.dist - lim - 6) / 10)); } else if (Math.abs(r.d) < 40 && e < 4) h = Math.min(h, -3);
    }
    if (e >= 0 && e < 5 && h < 6) h = h * smooth(e / 1.5) + -0.8 * (1 - smooth(e / 1.5));
    this.h[k] = h; this.mix[k * 3] = pave; this.mix[k * 3 + 1] = e; this.mix[k * 3 + 2] = fbm(x * 0.03, z * 0.03);
  }
  find(a, v) { let lo = 0, hi = a.length - 2; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (a[m] <= v) lo = m; else hi = m - 1; } return lo; }
  height(x, z) { const i = this.find(this.xs, x), j = this.find(this.zs, z), n = this.xs.length, u = Math.max(0, Math.min(1, (x - this.xs[i]) / (this.xs[i + 1] - this.xs[i]))), v = Math.max(0, Math.min(1, (z - this.zs[j]) / (this.zs[j + 1] - this.zs[j]))), k = j * n + i; return (this.h[k] * (1 - u) + this.h[k + 1] * u) * (1 - v) + (this.h[k + n] * (1 - u) + this.h[k + n + 1] * u) * v; }
  slope(x, z) { return Math.hypot(this.height(x + 1.5, z) - this.height(x - 1.5, z), this.height(x, z + 1.5) - this.height(x, z - 1.5)) / 3; }
}
