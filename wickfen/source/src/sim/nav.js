// Collision and pathfinding on a grid of flow fields.
import { isleF } from './layout.js';
const C = 0.6, X0 = -27, Z0 = -23, W = 90, H = 77, FAR = 1e9;
export const cellOf = (x, z) => {
  const i = Math.floor((x - X0) / C), j = Math.floor((z - Z0) / C);
  return i < 0 || j < 0 || i >= W || j >= H ? -1 : j * W + i;
};
const cx = k => X0 + (k % W + 0.5) * C, cz = k => Z0 + (Math.floor(k / W) + 0.5) * C;

export function push(solids, p, r) { // move a circle out of everything solid; returns true if it touched
  let hit = false;
  for (let pass = 0; pass < 2; pass++) for (const s of solids) {
    if (!s.on) continue;
    if (s.r !== undefined) {
      const dx = p.x - s.x, dz = p.z - s.z, m = s.r + r, d2 = dx * dx + dz * dz;
      if (d2 < m * m) { const d = Math.sqrt(d2) || 1e-4; p.x = s.x + dx / d * m; p.z = s.z + dz / d * m; hit = true; }
    } else {
      const dx = p.x - s.x, dz = p.z - s.z, ex = s.hw - Math.abs(dx), ez = s.hd - Math.abs(dz);
      if (ex > 0 && ez > 0) { // centre inside
        if (ex < ez) p.x = s.x + (dx < 0 ? -1 : 1) * (s.hw + r); else p.z = s.z + (dz < 0 ? -1 : 1) * (s.hd + r);
        hit = true; continue;
      }
      const qx = Math.max(-s.hw, Math.min(s.hw, dx)), qz = Math.max(-s.hd, Math.min(s.hd, dz));
      const ux = dx - qx, uz = dz - qz, d2 = ux * ux + uz * uz;
      if (d2 < r * r) { const d = Math.sqrt(d2) || 1e-4; p.x = s.x + qx + ux / d * r; p.z = s.z + qz + uz / d * r; hit = true; }
    }
  }
  return hit;
}
export function inSolid(solids, x, z, r = 0) {
  for (const s of solids) {
    if (!s.on) continue;
    if (s.r !== undefined) { if ((x - s.x) ** 2 + (z - s.z) ** 2 < (s.r + r) ** 2) return s; }
    else {
      const ux = Math.max(0, Math.abs(x - s.x) - s.hw), uz = Math.max(0, Math.abs(z - s.z) - s.hd);
      if (ux * ux + uz * uz < r * r || (ux === 0 && uz === 0)) return s;
    }
  }
  return null;
}
export function keepAshore(p, limit) { // slide along the shoreline
  for (let n = 0; n < 6; n++) {
    const f = isleF(p.x, p.z); if (f <= limit) return;
    const e = 0.05, gx = (isleF(p.x + e, p.z) - f) / e, gz = (isleF(p.x, p.z + e) - f) / e, g = gx * gx + gz * gz || 1;
    p.x -= gx * (f - limit) / g; p.z -= gz * (f - limit) / g;
  }
}
export class Nav {
  constructor(solids) { this.solids = solids; this.free = [new Uint8Array(W * H), new Uint8Array(W * H)]; this.rebuild(); }
  rebuildNear(x, z) { const i0 = Math.floor((x - X0) / C), j0 = Math.floor((z - Z0) / C); for (let j = j0 - 4; j <= j0 + 4; j++) for (let i = i0 - 4; i <= i0 + 4; i++) { if (i < 0 || j < 0 || i >= W || j >= H) continue; const k = j * W + i;[0.44, 0.9].forEach((r, b) => { this.free[b][k] = isleF(cx(k), cz(k)) < 1.75 && !inSolid(this.solids, cx(k), cz(k), r) ? 1 : 0; }); } }
  rebuild() {
    [0.44, 0.9].forEach((r, big) => {
      for (let k = 0; k < W * H; k++) this.free[big][k] = isleF(cx(k), cz(k)) < 1.75 && !inSolid(this.solids, cx(k), cz(k), r) ? 1 : 0;
    });
  }
  field(x, z, big = 0, out = null) { // walking distance from every cell to (x,z)
    const free = this.free[big], d = out || new Float32Array(W * H); d.fill(FAR);
    let q = [], n = 0;
    for (let rad = 0.9; !q.length && rad < 5; rad += 0.8)
      for (let k = 0; k < W * H; k++) if (free[k]) { const r = Math.hypot(cx(k) - x, cz(k) - z); if (r < rad) { d[k] = r; q.push(k); } }
    // label-correcting search: grid is small, so a plain queue is fast enough
    while (n < q.length) {
      const k = q[n++], i = k % W, j = (k / W) | 0, b = d[k];
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const a = i + di, c = j + dj; if (a < 0 || c < 0 || a >= W || c >= H) continue;
        const m = c * W + a; if (!free[m]) continue;
        if (di && dj && (!free[j * W + a] || !free[c * W + i])) continue;
        const v = b + (di && dj ? C * 1.4142 : C);
        if (v < d[m] - 1e-3) { d[m] = v; q.push(m); }
      }
    }
    return d;
  }
  dist(field, x, z) { const k = cellOf(x, z); return k < 0 ? FAR : field[k]; }
  dir(field, x, z, out) { // unit direction downhill from (x,z)
    const k = cellOf(x, z); let best = k < 0 ? FAR : field[k], bx = 0, bz = 0;
    const i0 = Math.floor((x - X0) / C), j0 = Math.floor((z - Z0) / C);
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const i = i0 + di, j = j0 + dj; if (i < 0 || j < 0 || i >= W || j >= H) continue;
      const m = j * W + i, far = Math.abs(di) > 1 || Math.abs(dj) > 1;
      if (far && best < FAR) continue; // only look further when standing in a blocked cell
      if (field[m] < best) { best = field[m]; bx = cx(m) - x; bz = cz(m) - z; }
    }
    const l = Math.hypot(bx, bz); if (l < 1e-6) { out.x = out.z = 0; return false; }
    out.x = bx / l; out.z = bz / l; return true;
  }
  open(x, z, out, big = 0) { // direction to the middle of the nearest open cell; false when already there
    const i0 = Math.floor((x - X0) / C), j0 = Math.floor((z - Z0) / C); let bd = FAR, k = -1;
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) { const i = i0 + di, j = j0 + dj; if (i < 0 || j < 0 || i >= W || j >= H) continue; const m = j * W + i; if (!this.free[big][m]) continue; const d = Math.hypot(cx(m) - x, cz(m) - z); if (d < bd) { bd = d; k = m; } }
    if (k < 0 || bd < 0.06) return false; out.x = (cx(k) - x) / bd; out.z = (cz(k) - z) / bd; return true;
  }
  clear(x1, z1, x2, z2, big = 0) { // can something walk straight there?
    const L = Math.hypot(x2 - x1, z2 - z1), n = Math.ceil(L / 0.3);
    for (let i = 1; i < n; i++) { const k = cellOf(x1 + (x2 - x1) * i / n, z1 + (z2 - z1) * i / n); if (k < 0 || !this.free[big][k]) return false; }
    return true;
  }
}
