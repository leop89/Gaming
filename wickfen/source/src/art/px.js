// A tiny pixel painter. Every shape writes colour AND surface direction, so sprites react to the lamps in 3D.
export const rgb = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const L = [-0.42, 0.68, 0.6];
let seed = 7; export const reseed = s => { seed = s; };
export const rnd = () => { seed = (seed * 16807 + 11) % 2147483647; return seed / 2147483647; };
export class Px {
  constructor(w, h) { this.w = w; this.h = h; this.c = new Float32Array(w * h * 3); this.n = new Float32Array(w * h * 3); this.id = new Int16Array(w * h); this.e = new Float32Array(w * h); this.k = 0; }
  put(x, y, col, nx, ny, nz, o) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x;
    if (o.in && this.id[i] !== o.in) return;
    let t = (nx * L[0] + ny * L[1] + nz * L[2]) + (o.noise ? (rnd() - 0.5) * o.noise : 0); // light in four flat steps
    const q = o.flat ? 1 : t > 0.86 ? 1.17 : t > 0.45 ? 1 : t > 0.08 ? 0.8 : 0.62, cool = q < 1 ? (1 - q) * 26 : 0;
    this.c[i * 3] = col[0] * q; this.c[i * 3 + 1] = col[1] * q; this.c[i * 3 + 2] = Math.min(255, col[2] * q + cool);
    this.n[i * 3] = nx; this.n[i * 3 + 1] = ny; this.n[i * 3 + 2] = nz; this.id[i] = this.k; this.e[i] = o.glow || 0;
  }
  ell(cx, cy, rx, ry, col, o = {}) {
    this.k++; col = rgb(col);
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1 || (o.top !== undefined && y > o.top) || (o.bot !== undefined && y < o.bot)) continue;
      const z = Math.sqrt(1 - d * 0.92), l = Math.hypot(u, v, z); this.put(x, y, col, u / l, -v / l, z / l, o);
    } return this.k;
  }
  cap(x1, y1, x2, y2, r1, r2, col, o = {}) {
    this.k++; col = rgb(col); const dx = x2 - x1, dy = y2 - y1, LL = dx * dx + dy * dy || 1, R = Math.max(r1, r2) + 1;
    for (let y = Math.floor(Math.min(y1, y2) - R); y <= Math.max(y1, y2) + R; y++) for (let x = Math.floor(Math.min(x1, x2) - R); x <= Math.max(x1, x2) + R; x++) {
      const px = x + 0.5 - x1, py = y + 0.5 - y1, t = Math.max(0, Math.min(1, (px * dx + py * dy) / LL)), r = r1 + (r2 - r1) * t, ex = (px - dx * t) / r, ey = (py - dy * t) / r, d = ex * ex + ey * ey;
      if (d > 1) continue; const z = Math.sqrt(1 - d * 0.92), l = Math.hypot(ex, ey, z); this.put(x, y, col, ex / l, -ey / l, z / l, o);
    } return this.k;
  }
  poly(pts, col, o = {}) { // flat-ish panel; `round` bows the normal across its width
    this.k++; col = rgb(col); const ys = pts.map(p => p[1]), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
    for (let y = y0; y <= y1; y++) {
      const xs = []; const yy = y + 0.5;
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yy) !== (b[1] <= yy)) xs.push(a[0] + (yy - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) {
        const u = o.round === undefined ? 0 : ((x + 0.5 - xs[i]) / (xs[i + 1] - xs[i] || 1) * 2 - 1) * o.round, ny = o.ny ?? 0.15, l = Math.hypot(u, ny, 0.8); this.put(x, y, col, u / l, ny / l, 0.8 / l, o);
      }
    } return this.k;
  }
  dot(x, y, col, o = {}) { this.k++; this.put(Math.round(x), Math.round(y), rgb(col), 0, 0.2, 0.98, { flat: true, ...o }); }
  rect(x, y, w, h, col, o = {}) { this.k++; const c = rgb(col); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(Math.round(x) + i, Math.round(y) + j, c, 0, 0.2, 0.98, { flat: true, ...o }); }
  finish(line = 0x171527) { // soft inner lines and a dark tinted outline
    const { w, h, id, c, e } = this, d = Float32Array.from(c), nid = Int16Array.from(id), o = rgb(line);
    const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : id[y * w + x]);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (id[i]) { const up = at(x, y - 1), lf = at(x - 1, y); if (!e[i] && ((up > id[i]) || (lf > id[i] && at(x + 1, y) === id[i]))) for (let q = 0; q < 3; q++) d[i * 3 + q] *= 0.74; continue; }
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([a, b]) => at(x + a, y + b)); if (!nb) continue;
      const j = (y + nb[1]) * w + x + nb[0]; nid[i] = 9999; for (let q = 0; q < 3; q++) { d[i * 3 + q] = o[q] * 0.7 + c[j * 3 + q] * 0.2; this.n[i * 3 + q] = this.n[j * 3 + q]; }
    }
    this.c = d; this.id = nid; return this;
  }
}
export function sheet(cells, cols) { // cells: Px[], all one size -> colour + normal/glow pixel arrays, bottom row first
  const w = cells[0].w, h = cells[0].h, rows = Math.ceil(cells.length / cols), W = w * cols, H = h * rows, col = new Uint8Array(W * H * 4), nor = new Uint8Array(W * H * 4);
  for (let i = 0; i < W * H; i++) { nor[i * 4] = nor[i * 4 + 1] = 128; nor[i * 4 + 2] = 255; }
  cells.forEach((p, k) => {
    const ox = (k % cols) * w, oy = Math.floor(k / cols) * h;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!p.id[i]) continue; const j = ((H - 1 - (oy + y)) * W + ox + x) * 4;
      for (let q = 0; q < 3; q++) { col[j + q] = Math.min(255, p.c[i * 3 + q]); nor[j + q] = (p.n[i * 3 + q] * 0.5 + 0.5) * 255; } col[j + 3] = 255; nor[j + 3] = Math.min(255, p.e[i] * 255);
    }
  });
  return { W, H, w, h, cols, rows, col, nor };
}
