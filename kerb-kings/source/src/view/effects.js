// Turns what happens in the race into things you can see.
import { P, Sparks, Skids } from './sparks.js';
const DRIFT = [[1, 1, 1], [0.35, 1.5, 5], [5, 2.2, 0.35], [4.5, 0.7, 5]], r = (a) => (Math.random() - 0.5) * 2 * a;
export class Effects {
  constructor(scene) { this.sparks = new Sparks(scene); this.skids = new Skids(scene); this.tick = 0; }
  clear() { this.sparks.clear(); this.skids.clear(); }
  back(v, side, along = 0) { const a = v.at, u = v.u, sx = Math.cos(a.yaw), sz = -Math.sin(a.yaw), fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), q = u.ry + along; return [a.x + sx * side * 0.82 + fx * q, a.y, a.z + sz * side * 0.82 + fz * q, fx, fz, sx, sz]; }
  drive(views, dt, cam) { // continuous effects, every frame
    this.tick += dt; const n = Math.min(3, Math.floor(this.tick / 0.016)); if (n) this.tick -= n * 0.016; if (this.tick > 0.1) this.tick = 0;
    for (const v of views) {
      const c = v.car; if (!v.at || c.rescue > 0) { this.skids.lift(c.id + 'a'); this.skids.lift(c.id + 'b'); continue; } const near = Math.hypot(v.at.x - cam.x, v.at.z - cam.z) < 75; if (!near) continue;
      const slip = !c.air && (c.drift || c.spin > 0 || (c.input.brake > 0 && c.v > 12)); for (const s of [1, -1]) { const k = c.id + (s > 0 ? 'a' : 'b'); if (!slip || c.rough) { this.skids.lift(k); continue; } const [x, y, z, , , sx, sz] = this.back(v, s); this.skids.mark(k, x, c.track.height(c.s, c.d + s * 0) + 0.022, z, sx, sz, 0.12, 0.5); }
      for (let i = 0; i < n; i++) this.step(v, c);
    }
  }
  step(v, c) {
    const sp = this.sparks, L = DRIFT[c.level];
    for (const s of [1, -1]) {
      const [x, y, z, fx, fz, sx, sz] = this.back(v, s), bx = -fx * c.v, bz = -fz * c.v, mx = fx * c.v, mz = fz * c.v;
      if (c.drift && !c.air) { if (Math.random() < 0.55) sp.add(P.smoke, x, y + 0.18, z, mx * 0.35 + r(1), 0.9 + Math.random(), mz * 0.35 + r(1), { size: 0.28, grow: 1.9, life: 0.55, color: [0.92, 0.9, 0.9], alpha: 0.26, drag: 2 }); if (c.level) for (let i = 0; i < 2; i++) sp.add(P.spark, x, y + 0.08, z, mx * 0.72 + sx * s * 2.4 + r(3), 2 + Math.random() * 4.5, mz * 0.72 + sz * s * 2.4 + r(3), { size: 0.034, life: 0.32, color: L, gravity: 16, stretch: 0.016 }); if (c.level && Math.random() < 0.6) sp.add(P.flame, x, y + 0.1, z, mx * 0.9, 0.5, mz * 0.9, { size: 0.24, grow: -0.6, life: 0.16, color: L.map((q) => q * 0.35), alpha: 0.8 }); }
      if (c.boost > 0 || c.comet > 0) { const hot = c.comet > 0 ? [5, 3.2, 0.6] : c.boostPow > 1.3 ? [4.5, 1.2, 4.5] : [0.8, 2.2, 6], px = v.at.x + sx * s * 0.22 - fx * 1.9, pz = v.at.z + sz * s * 0.22 - fz * 1.9; sp.add(P.flame, px, y + 0.42, pz, mx * 0.86 + r(0.8), r(0.5), mz * 0.86 + r(0.8), { size: 0.26, grow: -0.7, life: 0.17, color: hot, alpha: 0.95 }); if (Math.random() < 0.4) sp.add(P.spark, px, y + 0.4, pz, mx * 0.72 + r(3), 1 + r(2.5), mz * 0.72 + r(3), { size: 0.022, life: 0.28, color: hot, gravity: 9, stretch: 0.011 }); }
      if (c.rough && c.v > 6 && Math.random() < 0.6) { const k = c.boost > 0 ? 1.4 : 1; sp.add(P.dust, x, y + 0.1, z, mx * 0.35 + r(1.6), 1.2 + Math.random() * 1.8, mz * 0.35 + r(1.6), { size: 0.3 * k, grow: 1.7, life: 0.65, color: [0.62, 0.52, 0.36], alpha: 0.42, drag: 2 }); if (Math.random() < 0.35) sp.add(P.paper, x, y + 0.1, z, mx * 0.3 + r(2), 3 + r(1.5), mz * 0.3 + r(2), { size: 0.045, life: 0.6, color: [0.16, 0.25, 0.05], gravity: 12, spin: 12 }); }
    }
    if (c.drafting && c.draft > 0.35 && Math.random() < 0.6) { const a = v.at, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw); const q = (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random() * 0.8); sp.add(P.streak, a.x - fz * q + fx * 2, a.y + 0.3 + Math.random() * 1.3, a.z + fx * q + fz * 2, fx * c.v * 0.55, 0, fz * c.v * 0.55, { size: 0.02, life: 0.26, color: [0.9, 1, 1.1], alpha: 0.2, stretch: 0.035 }); }
    if (c.spin > 0 && Math.random() < 0.35) sp.add(P.star, v.at.x + r(0.8), v.at.y + 1.7, v.at.z + r(0.8), r(2), 1.5, r(2), { size: 0.16, life: 0.55, color: [1.6, 1.1, 0.15], spin: 6 });
  }
  burst(kind, n, x, y, z, speed, up, o) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, q = speed * (0.35 + Math.random() * 0.65); this.sparks.add(kind, x, y, z, Math.cos(a) * q, up * (0.3 + Math.random() * 0.9), Math.sin(a) * q, typeof o === 'function' ? o(i) : o); } }
  ring(x, y, z, grow, color, life = 0.45) { this.sparks.add(P.ring, x, y, z, 0, 0, 0, { size: 0.6, grow, life, color: color.map((v) => v * 0.5), alpha: 0.55, spin: 0 }); }
  event(e, v) {
    const a = v?.at || { x: 0, y: 0, z: 0, v: 0, yaw: 0 }, x = e.x ?? a.x, y = (e.y ?? a.y), z = e.z ?? a.z, paper = () => ({ size: 0.07, life: 1.3, color: [[1.2, 0.1, 0.12], [1.3, 0.8, 0.05], [0.05, 0.4, 1.2], [0.1, 0.8, 0.3], [1, 1, 1]][Math.floor(Math.random() * 5)], gravity: 5, drag: 1.6, spin: 9 });
    if (e.type === 'box') { this.burst(P.paper, 20, x, y + 1, z, 7, 5, paper); this.burst(P.star, 6, x, y + 1, z, 5, 4, { size: 0.2, life: 0.5, color: [1.6, 1.3, 0.3], gravity: 6 }); }
    if (e.type === 'bolt') this.burst(P.star, 5, x, y + 0.9, z, 3.5, 3.5, { size: 0.13, life: 0.4, color: [1.8, 1.2, 0.2], gravity: 5 });
    if (e.type === 'hit') { v.kick(-5); this.burst(P.star, 9, x, y + 0.8, z, 6, 5, { size: 0.2, life: 0.6, color: [1.8, 1.1, 0.12], gravity: 9 }); this.burst(P.dust, 9, x, y + 0.2, z, 6, 1, { size: 0.3, grow: 1.7, life: 0.5, color: [0.8, 0.78, 0.74], alpha: 0.3, drag: 3 }); this.ring(x, y + 0.35, z, 12, [3, 1.8, 0.4], 0.3); }
    if (e.type === 'land') { const k = Math.min(1.4, e.hard / 12); v.kick(-6 * k); this.ring(x, y + 0.3, z, 15 * k, [1.4, 1.3, 1.1]); this.burst(P.dust, Math.round(18 * k), x, y + 0.15, z, 9 * k, 1.3, { size: 0.45, grow: 2.6, life: 0.7, color: [0.78, 0.74, 0.68], alpha: 0.4, drag: 2.5 }); this.burst(P.spark, Math.round(26 * k), x, y + 0.1, z, 13, 5, { size: 0.035, life: 0.5, color: [6, 3, 0.8], gravity: 20, floor: y + 0.03 }); }
    if (e.type === 'wall') { const q = Math.min(26, 5 + e.into * 1.3); v.kick(-Math.min(3, e.into * 0.2)); for (let i = 0; i < q; i++) this.sparks.add(P.spark, x + e.nx * 0.95, y + 0.3 + Math.random() * 0.4, z + e.nz * 0.95, Math.sin(a.yaw) * a.v * 0.5 - e.nx * 5 + r(4), 2 + Math.random() * 4, Math.cos(a.yaw) * a.v * 0.5 - e.nz * 5 + r(4), { size: 0.035, life: 0.45, color: [6, 3.2, 1], gravity: 18 }); }
    if (e.type === 'bump') { v?.kick(-1.6); this.burst(P.spark, 12, x, y, z, 7, 4, { size: 0.03, life: 0.35, color: [5, 3, 1], gravity: 16 }); if (e.rel > 5) this.burst(P.star, 4, x, y + 0.4, z, 5, 3, { size: 0.18, life: 0.4, color: [1.6, 1.4, 0.6] }); }
    if (e.type === 'boost') { v.kick(2.4); if (e.kind === 'start' || e.kind === 'nitro' || e.kind === 'pad' || e.kind.startsWith('drift')) this.ring(x, y + 0.4, z, 9, e.kind === 'drift3' ? [3, 0.6, 3.4] : [0.5, 1.8, 3.4], 0.3); }
    if (e.type === 'use') v.actor.act('throw', 0.5); if (e.type === 'hop') v.kick(1.6); if (e.type === 'trick') { v.style = Math.abs(v.car.input.steer) > 0.3 ? 0 : 1 + Math.floor(Math.random() * 2); v.actor.act('cheer', 0.75); this.burst(P.star, 9, x, y + 0.8, z, 5, 3, { size: 0.2, life: 0.55, color: [0.4, 1.4, 2.4] }); }
    if (e.type === 'splash') { for (let i = 0; i < 70; i++) { const q = Math.random() * 6.28, s = Math.random() * 5; this.sparks.add(P.water, x + r(1), 0.1, z + r(1), Math.cos(q) * s, 6 + Math.random() * 11, Math.sin(q) * s, { size: 0.35, grow: 0.5, life: 1.1, color: [0.95, 1, 1.05], alpha: 0.75, gravity: 17 }); } this.ring(x, 0.15, z, 12, [1, 1.3, 1.5], 0.9); }
    if (e.type === 'use' && e.item === 'horn') { for (const g of [22, 34, 46]) this.ring(x, y + 0.5, z, g, [3, 2.2, 0.4], 0.5); this.burst(P.dust, 26, x, y + 0.2, z, 18, 1.5, { size: 0.5, grow: 3, life: 0.6, color: [0.85, 0.8, 0.7], alpha: 0.4, drag: 2 }); }
    if (e.type === 'use' && e.item === 'comet') { this.ring(x, y + 0.5, z, 20, [5, 3, 0.5]); v.kick(7); } if (e.type === 'airbag') { this.ring(x, y + 0.6, z, 12, [0.5, 2, 3.2]); this.burst(P.smoke, 12, x, y + 0.7, z, 6, 3, { size: 0.5, grow: 2, life: 0.5, color: [0.8, 0.95, 1.05], alpha: 0.5, drag: 3 }); }
    if (e.type === 'pop' || e.type === 'bounce') this.burst(P.spark, e.type === 'pop' ? 24 : 9, x, y + 0.3, z, 8, 5, { size: 0.035, life: 0.4, color: [5, 3, 0.9], gravity: 14 }); if (e.type === 'pop') this.burst(P.smoke, 8, x, y + 0.3, z, 4, 2, { size: 0.5, grow: 2, life: 0.5, color: [0.35, 0.34, 0.34], alpha: 0.5 });
  }
  confetti(x, y, z, n = 120) { for (let i = 0; i < n; i++) { const c = [[1.2, 0.1, 0.12], [1.3, 0.8, 0.05], [0.05, 0.4, 1.2], [0.1, 0.8, 0.3], [1.1, 1.1, 1.1]][i % 5]; this.sparks.add(P.paper, x + r(9), y + Math.random() * 3, z + r(6), r(3), Math.random() * 3, r(3), { size: 0.09, life: 4, color: c, gravity: 2.4, drag: 1.4, spin: r(9) }); } }
}
