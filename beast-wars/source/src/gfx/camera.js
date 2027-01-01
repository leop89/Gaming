// Side-on fighting camera that never flips, plus slower shots for menus, introductions and knockouts.
import { V, M } from './math.js';
import { damp, clamp } from '../util.js';
export class Camera {
  constructor() { this.n = [0, 0, 1]; this.eye = [0, 3, 12]; this.at = [0, 1.2, 0]; this.shakeAmt = 0; this.fov = 46; this.kick = 0; this.snap = true; this.right = [1, 0, 0]; this.speed = 5; }
  shake(k) { this.shakeAmt = Math.min(0.5, this.shakeAmt + k); }
  goal(mode, f, time, dt) {
    const [a, b] = f, mid = [(a.x + b.x) / 2, 0, (a.z + b.z) / 2], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
    if (d > 0.4) { let p = [-dz / d, 0, dx / d]; if (V.dot(p, this.n) < 0) p = V.mul(p, -1); this.n = this.snap ? p : V.norm(V.mix(this.n, p, 1 - Math.exp(-this.speed * 0.9 * dt))); }
    if (mode === 'menu') { const t = time * 0.09; return { e: [Math.cos(t) * 11, 2.5 + Math.sin(t * 1.7) * 0.8, Math.sin(t) * 11], a: [mid[0] * 0.5, 1.4, mid[2] * 0.5] }; }
    const hi = Math.max(a.y + a.h, b.y + b.h), lo = Math.min(a.y, b.y), tall = Math.max(a.h, b.h), dist = clamp(2.2 + d * 0.6 + Math.max(0, hi - lo - 2.2) * 1.45 + (tall - 1.6) * 0.95 + Math.max(0, tall - 2.2) * 1.5, 3.9, 16);
    const y = hi - lo > 2.8 ? (hi + lo) * 0.5 + 0.25 : (hi + lo) * 0.275 + 0.5 + Math.max(0, tall - 2.2) * 0.35 + Math.max(0, lo) * 0.45; let e = V.add(mid, V.mul(this.n, dist)); e[1] = 0.72 + dist * 0.07 + lo * 0.6; const r = Math.hypot(e[0], e[2]); if (r > 16.6) { e[0] *= 16.6 / r; e[2] *= 16.6 / r; } return { e, a: [mid[0], y, mid[2]], keep: f };
  }
  // Backs away quickly when a fighter nears the edge of the picture
  hold(f, asp, dt) {
    const v = V.sub(this.at, this.eye), z = V.norm(v), r = V.norm(V.cross(z, [0, 1, 0])), tan = Math.tan((this.fov * Math.PI) / 360) * asp; let need = 0;
    for (const a of f) { const q = V.sub([a.x, a.y + a.h * 0.5, a.z], this.eye); need = Math.max(need, (Math.abs(V.dot(q, r)) + a.h * 0.45) / (tan * 0.9) - V.dot(q, z)); }
    if (need > 0) { const s = Math.min(need, 5) * (1 - Math.exp(-14 * dt)); this.eye = V.sub(this.eye, V.mul([z[0], 0, z[2]], s)); const d = Math.hypot(this.eye[0], this.eye[2]); if (d > 17.2) { this.eye[0] *= 17.2 / d; this.eye[2] *= 17.2 / d; } }
  }
  close(p, dir, h, side, k = 1) { const c = Math.cos(side), s = Math.sin(side), d = [dir.x * c - dir.z * s, 0, dir.x * s + dir.z * c]; return { e: V.add([p.x, p.y + h * 0.62, p.z], V.mul(d, h * 1.9 * k)), a: [p.x, p.y + h * 0.6, p.z] }; }
  update(g, dt, time, asp, shakeOn) {
    const k = this.speed * (g.k || 1); if (this.snap) { this.eye = [...g.e]; this.at = [...g.a]; this.snap = false; } else for (let i = 0; i < 3; i++) { this.eye[i] = damp(this.eye[i], g.e[i], k * (i === 1 ? 1.6 : 1.05), dt); this.at[i] = damp(this.at[i], g.a[i], k * (i === 1 ? 2.6 : 1.4), dt); }
    if (g.keep) this.hold(g.keep, asp, dt);
    this.shakeAmt = damp(this.shakeAmt, 0, 9, dt); this.kick = damp(this.kick, 0, 8, dt); const s = shakeOn ? this.shakeAmt : 0, off = [Math.sin(time * 71) * s, Math.sin(time * 83 + 1) * s, Math.sin(time * 67 + 2) * s * 0.5], e = V.add(this.eye, V.mul(off, 0.6)), t = V.add(this.at, off);
    this.view = M.look(e, t); this.proj = M.persp(((this.fov - this.kick) * Math.PI) / 180 / Math.min(1.25, Math.max(0.85, asp / 1.777)), asp, 0.1, 160); this.vp = M.mul(this.proj, this.view); this.right = [this.view[0], this.view[4], this.view[8]]; this.up = [this.view[1], this.view[5], this.view[9]]; this.fwd = [-this.view[2], -this.view[6], -this.view[10]]; this.e = e;
  }
}
