// Follows from behind and low, keeps the rival in frame, and never goes underground.
import * as THREE from 'three';
import { ground } from '../sim/world.js';
import { clamp, damp, wrap } from '../util.js';
export class Camera {
  constructor() { this.cam = new THREE.PerspectiveCamera(52, 1.7, 0.3, 900); this.yaw = Math.PI; this.pitch = 0.16; this.off = 0; this.offT = 0; this.pos = new THREE.Vector3(0, 8, 30); this.look = new THREE.Vector3(); this.trauma = 0; this.t = 0; this.shakeK = 1; this.kick = 0; this.fov = 52; this.far = 14; this.fresh = true; this.sens = 1; this.inv = 1; this.mode = 'follow'; }
  turn(dx, dy) { if (this.locked) { this.off = clamp(this.off - dx * 0.0035 * this.sens, -1.9, 1.9); this.offT = 1.1; } else this.yaw = wrap(this.yaw - dx * 0.0035 * this.sens); this.pitch = clamp(this.pitch + dy * 0.0025 * this.sens * this.inv, -0.2, 0.85); this.free = 1.6; }
  reveal(side, t = 1.5) { if (this.shakeK && !(this.show > 0)) { this.show = t; this.showTo = side * 0.85; } } // swing round to see a building come down
  shake(k, x, z) { const d = x === undefined ? 0 : Math.hypot(x - this.pos.x, z - this.pos.z); this.trauma = Math.min(1, this.trauma + k * clamp(1.35 - d / 75, 0, 1)); }
  follow(f, dt) {
    const t = f.target, d = t ? Math.hypot(t.x - f.x, t.z - f.z) : 99; this.locked = !!t && d < 72; this.free = Math.max(0, (this.free || 0) - dt); const big = t?.def.boss ? 1.3 : 1;
    if (this.locked) { const a = Math.atan2(t.x - f.x, t.z - f.z); if (d > 2.5) this.yaw = wrap(this.yaw + wrap(a - this.yaw) * (1 - Math.exp(-(d < 9 ? 2.2 : 5) * dt))); this.offT -= dt; if (this.offT < 0) this.off = damp(this.off, 0, 2.5, dt); if (this.show > 0) { this.show -= dt; this.off = damp(this.off, this.showTo, 3.2, dt); this.offT = 0.5; } } else { this.yaw = wrap(this.yaw + this.off); this.off = 0; if (this.free <= 0 && f.walk > 2) this.yaw = wrap(this.yaw + clamp(wrap(f.face - this.yaw), -1, 1) * dt * 0.9); }
    const y = this.yaw + this.off + (this.locked ? 0.72 * clamp(1.25 - d / 34, 0, 1) : 0), dist = (this.locked ? 10.2 + clamp(d, 0, 30) * 0.24 : 12.5) * big * (f.def.h / 6.9) ** 0.9; this.far = damp(this.far, dist, 4, dt); const aimH = f.h * 0.7, k = this.locked ? clamp(0.5 - d * 0.006, 0.28, 0.48) : 0, tx = t && k ? f.x + (t.x - f.x) * k : f.x + Math.sin(y) * 2, tz = t && k ? f.z + (t.z - f.z) * k : f.z + Math.cos(y) * 2, ty = t && k ? f.y + aimH + (t.y + t.h * 0.6 - f.y - aimH) * k * 0.8 : f.y + aimH;
    const cp = Math.cos(this.pitch), want = V1.set(f.x - Math.sin(y) * this.far * cp, f.y + f.h * 0.5 + Math.sin(this.pitch) * this.far, f.z - Math.cos(y) * this.far * cp); this.glide(want, V2.set(tx, ty, tz), dt, 11);
  }
  duel(a, b, dt) { // one picture for two people
    const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, d = Math.hypot(a.x - b.x, a.z - b.z); let s = Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2; if (Math.abs(wrap(s - this.yaw)) > Math.PI / 2) s += Math.PI; if (d > 3) this.yaw = wrap(this.yaw + wrap(s - this.yaw) * (1 - Math.exp(-1.4 * dt))); const r = clamp(17 + d * 0.95, 23, 62); this.far = damp(this.far, r, 3, dt); const y = Math.max(a.y, b.y) * 0.5; this.glide(V1.set(mx - Math.sin(this.yaw) * this.far, y + 6.5 + this.far * 0.16, mz - Math.cos(this.yaw) * this.far), V2.set(mx, y + 5.2, mz), dt, 6);
  }
  orbit(x, y, z, r, h, speed, dt, k = 3) { this.yaw += speed * dt; this.glide(V1.set(x - Math.sin(this.yaw) * r, y + h, z - Math.cos(this.yaw) * r), V2.set(x, y, z), dt, k); }
  glide(want, look, dt, k) { const g = Math.max(ground(want.x, want.z), 0) + 0.9; if (want.y < g) want.y = g; if (this.fresh) { this.pos.copy(want); this.look.copy(look); this.fresh = false; } this.pos.lerp(want, 1 - Math.exp(-k * dt)); this.look.lerp(look, 1 - Math.exp(-k * 1.2 * dt)); const g2 = Math.max(ground(this.pos.x, this.pos.z), 0) + 0.7; if (this.pos.y < g2) this.pos.y = g2; this.apply(dt); }
  apply(dt) { this.t += dt; this.trauma = Math.max(0, this.trauma - dt * 1.5); this.kick = damp(this.kick, 0, 7, dt); const s = this.trauma ** 2 * this.shakeK, n = (a) => Math.sin(this.t * a) * 0.6 + Math.sin(this.t * a * 1.7 + 2) * 0.4, c = this.cam; c.position.copy(this.pos); c.position.x += n(37) * s * 0.75; c.position.y += n(43) * s * 0.75; c.lookAt(this.look); this.view = Math.atan2(this.look.x - this.pos.x, this.look.z - this.pos.z); c.rotateZ(n(29) * s * 0.05); const portrait = c.aspect < 1.2 ? 12 : 0, fov = this.fov + this.kick * this.shakeK + portrait; if (Math.abs(c.fov - fov) > 0.01) { c.fov = fov; c.updateProjectionMatrix(); } }
}
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3();
