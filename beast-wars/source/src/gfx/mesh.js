// Builds triangle meshes: hard-surface shapes here, smooth blended bodies from sdf().
// Vertex layout: position3 normal3 colour3 material1 bones2 weight1. Material: 0-1 gloss, above 1 glows.
import { V, Q } from './math.js';
export const STRIDE = 13;
const noise3 = (x, y, z) => { const s = Math.sin(x * 12.9 + y * 78.2 + z * 37.7) * 43758.5; return s - Math.floor(s); };

export class Mesh {
  constructor() { this.v = []; this.i = []; this.bone = 0; this.jit = 0; }
  get n() { return this.v.length / STRIDE; }
  vert(p, n, c, m = 0) {
    const j = this.jit ? 1 + (noise3(p[0], p[1], p[2]) - 0.5) * this.jit : 1;
    this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0] * j, c[1] * j, c[2] * j, m, this.bone, this.bone, 1); return this.n - 1;
  }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d, col, m) { const n = V.norm(V.cross(V.sub(b, a), V.sub(d, a))), s = [a, b, c, d].map((p) => this.vert(p, n, col, m)); this.tri(s[0], s[1], s[2]); this.tri(s[0], s[2], s[3]); return this; }

  ball(c, r, col, m = 0, q = null, seg = 12) {
    r = typeof r === 'number' ? [r, r, r] : r; const base = this.n, h = Math.ceil(seg * 0.6);
    for (let y = 0; y <= h; y++) for (let x = 0; x <= seg; x++) {
      const t = (y / h) * Math.PI, f = (x / seg) * Math.PI * 2; let d = [Math.sin(t) * Math.cos(f), Math.cos(t), Math.sin(t) * Math.sin(f)];
      let p = [d[0] * r[0], d[1] * r[1], d[2] * r[2]], n = V.norm([d[0] / r[0], d[1] / r[1], d[2] / r[2]]);
      if (q) { p = Q.rot(q, p); n = Q.rot(q, n); } this.vert(V.add(c, p), n, typeof col === 'function' ? col(d) : col, m);
    }
    this.grid(base, h, seg); return this;
  }
  grid(base, h, seg) { for (let y = 0; y < h; y++) for (let x = 0; x < seg; x++) { const a = base + y * (seg + 1) + x, b = a + seg + 1; this.tri(a, a + 1, b); this.tri(a + 1, b + 1, b); } }

  // A tube through points with a radius at each: horns, ropes, trunks, quills, beaks
  tube(pts, rad, col, m = 0, seg = 8, cap = true) {
    const base = this.n, L = pts.length; let ref = [0.13, 0.21, 0.97];
    for (let k = 0; k < L; k++) {
      const t = V.norm(V.sub(pts[Math.min(k + 1, L - 1)], pts[Math.max(k - 1, 0)])); const s = V.norm(V.cross(t, ref)), u = V.cross(s, t); ref = u;
      const r = rad[k], dr = (rad[Math.min(k + 1, L - 1)] - rad[Math.max(k - 1, 0)]) / (V.len(V.sub(pts[Math.min(k + 1, L - 1)], pts[Math.max(k - 1, 0)])) || 1);
      for (let x = 0; x <= seg; x++) {
        const a = (x / seg) * Math.PI * 2, d = V.add(V.mul(s, Math.cos(a)), V.mul(u, Math.sin(a)));
        this.vert(V.add(pts[k], V.mul(d, r)), V.norm(V.sub(d, V.mul(t, dr))), typeof col === 'function' ? col(k / (L - 1), a) : col, m);
      }
    }
    for (let y = 0; y < L - 1; y++) for (let x = 0; x < seg; x++) { const a = base + y * (seg + 1) + x, b = a + seg + 1; this.tri(a, a + 1, b); this.tri(a + 1, b + 1, b); }
    if (cap) for (const e of [0, L - 1]) if (rad[e] > 0.004) {
      const t = V.norm(V.sub(pts[e], pts[e ? e - 1 : 1])), c = this.vert(pts[e], t, typeof col === 'function' ? col(e ? 1 : 0, 0) : col, m), o = this.n;
      for (let x = 0; x <= seg; x++) { const k = (base + e * (seg + 1) + x) * STRIDE; this.vert([this.v[k], this.v[k + 1], this.v[k + 2]], t, [this.v[k + 6], this.v[k + 7], this.v[k + 8]], m); }
      for (let x = 0; x < seg; x++) e ? this.tri(c, o + x, o + x + 1) : this.tri(c, o + x + 1, o + x);
    }
    return this;
  }
  cone(a, b, ra, rb, col, m = 0, seg = 8) { return this.tube([a, V.mix(a, b, 0.5), b], [ra, (ra + rb) / 2, rb], col, m, seg); }

  // Box with softened edges, so it catches light like a made thing
  box(c, h, col, m = 0, yaw = 0, bev = 0.12) {
    const q = Q.axis(0, 1, 0, yaw), b = Math.min(...h) * bev * 2, put = (p) => V.add(c, Q.rot(q, p)), ax = [[0, 1, 2], [1, 2, 0], [2, 0, 1]];
    for (const [u, v, w] of ax) for (const s of [-1, 1]) {
      const pt = (x, y) => { const p = [0, 0, 0]; p[u] = x * (h[u] - b); p[v] = y * (h[v] - b); p[w] = s * h[w]; return put(p); };
      s > 0 ? this.quad(pt(-1, -1), pt(1, -1), pt(1, 1), pt(-1, 1), col, m) : this.quad(pt(-1, 1), pt(1, 1), pt(1, -1), pt(-1, -1), col, m);
      for (const t of [-1, 1]) { // bevel strips along u, between faces w and v
        const e = (x, on) => { const p = [0, 0, 0]; p[u] = x * (h[u] - b); p[v] = t * (on ? h[v] : h[v] - b); p[w] = s * (on ? h[w] - b : h[w]); return put(p); };
        s * t > 0 ? this.quad(e(-1, 0), e(1, 0), e(1, 1), e(-1, 1), col, m) : this.quad(e(-1, 1), e(1, 1), e(1, 0), e(-1, 0), col, m);
      }
    }
    return this;
  }
  // Profile [radius, height] spun round a vertical line
  lathe(c, prof, col, m = 0, seg = 16) {
    const base = this.n;
    prof.forEach(([r, y], k) => {
      const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)], ny = -(b[0] - a[0]), nr = b[1] - a[1], l = Math.hypot(ny, nr) || 1;
      for (let x = 0; x <= seg; x++) { const f = (x / seg) * Math.PI * 2; this.vert([c[0] + Math.cos(f) * r, c[1] + y, c[2] + Math.sin(f) * r], [Math.cos(f) * nr / l, ny / l, Math.sin(f) * nr / l], typeof col === 'function' ? col(k / (prof.length - 1), f) : col, m); }
    });
    for (let y = 0; y < prof.length - 1; y++) for (let x = 0; x < seg; x++) { const a = base + y * (seg + 1) + x, b = a + seg + 1; this.tri(a, b, a + 1); this.tri(a + 1, b, b + 1); }
    return this;
  }
  // Thin two-sided shape from an outline fan (wings, leaves, feathers, cloth)
  fan(center, rim, col, m = 0) {
    for (const s of [1, -1]) {
      const n = V.mul(V.norm(V.cross(V.sub(rim[1], center), V.sub(rim[0], center))), -s), o = this.vert(center, n, typeof col === 'function' ? col(0, 0) : col, m);
      rim.forEach((p, k) => this.vert(p, n, typeof col === 'function' ? col(1, k / (rim.length - 1)) : col, m));
      for (let k = 0; k < rim.length - 1; k++) s > 0 ? this.tri(o, o + 1 + k, o + 2 + k) : this.tri(o, o + 2 + k, o + 1 + k);
    }
    return this;
  }
  data() { return { v: new Float32Array(this.v), i: new Uint32Array(this.i) }; }
}

/* ---- smooth blended bodies ---- */
const evalPrim = (p, x, y, z) => {
  if (p.b) { const [ax, ay, az] = p.a, bx = p.b[0] - ax, by = p.b[1] - ay, bz = p.b[2] - az, px = x - ax, py = y - ay, pz = z - az;
    let t = (px * bx + py * by + pz * bz) / p.l2; t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = px - bx * t, dy = py - by * t, dz = pz - bz * t;
    return Math.sqrt(dx * dx + dy * dy + dz * dz) - (p.ra + (p.rb - p.ra) * t); }
  let dx = x - p.a[0], dy = y - p.a[1], dz = z - p.a[2]; if (p.q) [dx, dy, dz] = Q.rot(p.q, [dx, dy, dz]);
  const r = p.r, k0 = Math.hypot(dx / r[0], dy / r[1], dz / r[2]), k1 = Math.hypot(dx / (r[0] * r[0]), dy / (r[1] * r[1]), dz / (r[2] * r[2]));
  return k1 < 1e-6 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
export const ell = (bone, a, r, col, k = 0.08, rx = 0, rz = 0) => ({ bone, a, r, col, k, q: rx || rz ? Q.euler(-rx, 0, -rz) : null });
export const cap = (bone, a, b, ra, rb, col, k = 0.06) => ({ bone, a, b, ra, rb, col, k, l2: V.dot(V.sub(b, a), V.sub(b, a)) || 1e-6 });

export function field(prims, x, y, z) {
  let d = 1e9; for (const p of prims) { const e = evalPrim(p, x, y, z), h = Math.max(p.k - Math.abs(d - e), 0) / p.k; d = Math.min(d, e) - (h * h * p.k) / 4; } return d;
}
// Walks outward from inside the body and returns the skin point in a direction
export function skin(prims, from, dir) { dir = V.norm(dir); let lo = 0, hi = 0.02; while (hi < 2 && field(prims, ...V.add(from, V.mul(dir, hi))) < 0) { lo = hi; hi += 0.02; }
  for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; field(prims, ...V.add(from, V.mul(dir, m))) < 0 ? (lo = m) : (hi = m); } return V.add(from, V.mul(dir, lo)); }

export function sdf(mesh, prims, cell, paint) {
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of prims) for (const [c, r] of p.b ? [[p.a, p.ra], [p.b, p.rb]] : [[p.a, Math.max(...p.r)]]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], c[i] - r - cell * 2); hi[i] = Math.max(hi[i], c[i] + r + cell * 2); }
  const N = lo.map((l, i) => Math.ceil((hi[i] - l) / cell) + 1), [nx, ny, nz] = N, g = new Float32Array(nx * ny * nz), at = (x, y, z) => x + nx * (y + ny * z);
  // Coarse pass first: skip blocks far from the surface
  const B = 4, far = cell * B * 1.9;
  for (let z = 0; z < nz; z += B) for (let y = 0; y < ny; y += B) for (let x = 0; x < nx; x += B) {
    const c = field(prims, lo[0] + (x + 1.5) * cell, lo[1] + (y + 1.5) * cell, lo[2] + (z + 1.5) * cell), skip = Math.abs(c) > far + 0.05;
    for (let k = z; k < Math.min(nz, z + B); k++) for (let j = y; j < Math.min(ny, y + B); j++) for (let i = x; i < Math.min(nx, x + B); i++) g[at(i, j, k)] = skip ? c : field(prims, lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const c = []; let s = 0; for (let k = 0; k < 8; k++) { const v = g[at(x + (k & 1), y + ((k >> 1) & 1), z + (k >> 2))]; c.push(v); if (v < 0) s++; }
    if (s === 0 || s === 8) continue; let px = 0, py = 0, pz = 0, n = 0;
    for (const [a, b] of E) if (c[a] < 0 !== c[b] < 0) { const t = c[a] / (c[a] - c[b]); px += (a & 1) + ((b & 1) - (a & 1)) * t; py += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t; pz += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    id[at(x, y, z)] = addSkin(mesh, prims, [lo[0] + (x + px / n) * cell, lo[1] + (y + py / n) * cell, lo[2] + (z + pz / n) * cell], cell, paint);
  }
  const face = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? mesh.i.push(a, c, b, a, d, c) : mesh.i.push(a, b, c, a, c, d); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const s = g[at(x, y, z)] < 0;
    if (s !== g[at(x + 1, y, z)] < 0) face(id[at(x, y - 1, z - 1)], id[at(x, y, z - 1)], id[at(x, y, z)], id[at(x, y - 1, z)], !s);
    if (s !== g[at(x, y + 1, z)] < 0) face(id[at(x - 1, y, z - 1)], id[at(x - 1, y, z)], id[at(x, y, z)], id[at(x, y, z - 1)], !s);
    if (s !== g[at(x, y, z + 1)] < 0) face(id[at(x - 1, y - 1, z)], id[at(x, y - 1, z)], id[at(x, y, z)], id[at(x - 1, y, z)], !s);
  }
}
function addSkin(mesh, prims, p, cell, paint) {
  const e = cell * 0.5, f = (x, y, z) => field(prims, p[0] + x, p[1] + y, p[2] + z);
  const n = V.norm([f(e, 0, 0) - f(-e, 0, 0), f(0, e, 0) - f(0, -e, 0), f(0, 0, e) - f(0, 0, -e)]);
  const col = [0, 0, 0], w = {}; let sum = 0, mat = 0;
  for (const q of prims) { const d = evalPrim(q, ...p); if (d > 0.3) continue; const c = Math.exp(-Math.max(0, d + 0.01) * 55) + 1e-9; sum += c; mat += (q.m ?? 0.13) * c; for (let i = 0; i < 3; i++) col[i] += q.col[i] * c; w[q.bone] = Math.max(w[q.bone] || 0, Math.exp(-Math.max(-0.02, d) * 26)); }
  const b = Object.entries(w).sort((a, c) => c[1] - a[1]), b0 = +(b[0]?.[0] ?? 0), b1 = +(b[1]?.[0] ?? b0), wt = b[1] ? b[0][1] / (b[0][1] + b[1][1]) : 1;
  let c = col.map((v) => v / (sum || 1)), m = mat / (sum || 1); if (paint) { const r = paint(p, c, n, b0, m); if (r) { c = r; m = r[3] ?? m; } }
  // Creases between muscles hold shadow
  let ao = 1; for (const h of [0.03, 0.07]) ao -= Math.max(0, 1 - field(prims, p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h) / h) * 0.62; ao = Math.max(0.3, Math.min(1, ao)); c = [c[0] * ao, c[1] * ao, c[2] * ao];
  // Old scars and war paint: strokes laid over the skin, seen from the front or the back
  if (mesh.marks && Math.abs(m - 0.2) > 0.03) for (const k of mesh.marks) {
    if (k.on && !k.on.includes(b0)) continue; if (k.side && n[2] * k.side < 0.12) continue;
    const x = k.b[0] - k.a[0], y = k.b[1] - k.a[1], t = Math.max(0, Math.min(1, ((p[0] - k.a[0]) * x + (p[1] - k.a[1]) * y) / (x * x + y * y))), d = Math.hypot(p[0] - k.a[0] - x * t, p[1] - k.a[1] - y * t) / (k.w * (k.paint ? 1 : 0.55 + 0.9 * Math.sin(Math.PI * (0.12 + t * 0.76))));
    if (d < 1) c = k.col; else if (!k.paint && d < 1.7) c = [c[0] * 0.45, c[1] * 0.4, c[2] * 0.42];
  }
  mesh.v.push(...p, ...n, c[0], c[1], c[2], m, b0, b1, wt); return mesh.n - 1;
}
