// Cameras: the chase view, the opening fly-past, trackside shots and the winner's orbit.
import * as THREE from 'three';
const V = () => new THREE.Vector3(), lerp = (a, b, t) => a + (b - a) * t;
export class Director {
  constructor(track, settings) { this.track = track; this.set = settings; this.cam = new THREE.PerspectiveCamera(70, 1.78, 0.2, 5000); this.shake = 0; this.yaw = 0; this.pos = V(); this.aim = V(); this.fov = 70; this.mode = 'chase'; this.t = 0; this.speed = 0; this.punch = 0; this.shot = 0; this.h = 0; }
  cut(mode) { this.mode = mode; this.t = 0; this.fresh = true; }
  bump(k) { if (this.set.shake) this.shake = Math.min(1.1, this.shake + k); }
  update(view, dt, back) {
    this.t += dt; const a = view?.at; if (!a) return; const c = view.car;
    if (this.mode === 'chase') this.chase(view, a, c, dt, back); else if (this.mode === 'intro') this.intro(); else if (this.mode === 'side') this.side(a, c, dt); else if (this.mode === 'podium') this.orbit(a, dt, 7.4, 2.9, 0.3, this.offset); else if (this.mode === 'show') this.orbit(a, dt, this.wide ? 6.4 : 5.2, 1.35, 0.22, this.offset);
    this.shake *= Math.exp(-dt * 5.5); const s = this.shake * this.shake * 0.34, t = performance.now() / 1000; if (s > 0.0004) { this.cam.position.x += Math.sin(t * 71) * s; this.cam.position.y += Math.sin(t * 83 + 1) * s; this.cam.rotateZ(Math.sin(t * 59) * s * 0.10); }
    this.punch *= Math.exp(-dt * 3.2); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
  }
  chase(view, a, c, dt, back) {
    const fast = Math.min(1, Math.max(0, a.v) / 56), boost = c.boost > 0 || c.comet > 0 ? 1 : 0, k = this.fresh ? 1 : Math.min(1, dt * (c.air && !c.hopped ? 3.2 : 10)), want = c.yaw - (c.drift ? (this.lean = lerp(this.lean || 0, c.drift * 0.13, Math.min(1, dt * 5))) : (this.lean = lerp(this.lean || 0, 0, Math.min(1, dt * 5)))); this.yaw += Math.atan2(Math.sin(want - this.yaw), Math.cos(want - this.yaw)) * k; this.h = this.fresh ? a.y : lerp(this.h, a.y, Math.min(1, dt * (c.air ? 5 : 13)));
    const big = c.air && !c.hopped ? 1 : 0; this.big = lerp(this.fresh ? 0 : this.big, big, Math.min(1, dt * 3)); this.far = lerp(this.fresh ? 5.3 : this.far, 5.15 + fast * 0.55 + boost * 0.9 + this.big * 1.9, Math.min(1, dt * 4)); const y = back ? this.yaw + Math.PI : this.yaw, d = this.far, fx = Math.sin(y), fz = Math.cos(y), hi = 2.35 + this.big * 0.5;
    this.cam.position.set(a.x - fx * d, this.h + hi, a.z - fz * d); const g = this.track.project(this.cam.position.x, this.cam.position.z, c.s), gy = this.track.height(g.s, Math.max(-9, Math.min(9, g.d))) + 0.9; if (this.cam.position.y < gy && !this.track.inGap(g.s)) this.cam.position.y = gy; this.cam.up.set(0, 1, 0); this.cam.lookAt(a.x + fx * 4.2, this.h + 1.02 - this.big * 0.5, a.z + fz * 4.2); this.cam.rotateZ((c.rate || 0) * 0.011 * fast * (back ? 0 : 1));
    const base = this.set.fov; this.fov = lerp(this.fresh ? base : this.fov, base + fast * 7 + boost * 13 + this.big * 5, Math.min(1, dt * 5)); this.cam.fov = this.fov; this.speed = lerp(this.speed, this.set.blur ? Math.max(0, fast - 0.62) * 0.9 + boost * 0.75 : 0, Math.min(1, dt * 6)); this.fresh = false;
  }
  intro() { // three quick looks at the place before the lights
    const S = [{ a: [-330, 30, 150], b: [-210, 17, 112], la: [-262, 4, 20], lb: [-262, 5, 40], f: 50 }, { a: [150, 48, -40], b: [98, 36, -60], la: [60, 22, -190], lb: [20, 24, -210], f: 52 }, { a: [27, 4.1, 5.5], b: [9, 4.6, 4.5], la: [-8, 3.9, -2.5], lb: [-16, 3.9, -0.5], f: 48 }]; const len = 2.1, i = Math.min(2, Math.floor(this.t / len)), s = S[i], t = Math.min(1, this.t / len - i), e = t * 0.9 + 0.1 * t * t; this.cam.position.set(...s.a.map((v, k) => lerp(v, s.b[k], e))); this.cam.up.set(0, 1, 0); this.cam.lookAt(...s.la.map((v, k) => lerp(v, s.lb[k], e))); this.cam.fov = s.f; this.speed = 0; this.introDone = this.t >= len * 3;
  }
  side(a, c, dt) { // television cameras: pick a spot ahead and pan
    const t = this.track, gone = this.spot ? t.gap(c.s, this.spot.s) : 99; if (!this.spot || gone > 26 || gone < -90 || this.t > 7 || this.fresh) { this.t = 0; this.shot = (this.shot + 1) % 5; const s = c.s + 34, sd = this.shot % 2 ? 1 : -1, kind = this.shot; const p = t.point(s, sd * ((sd > 0 ? t.get('wallR', s) : t.get('wallL', s)) - (kind === 2 ? 2.4 : 0.9))); this.spot = { s: t.mod(s), x: p.x, y: t.get('y', s) + [1.0, 2.6, 0.55, 5.5, 1.5][kind], z: p.z, f: [46, 38, 62, 44, 34][kind], chase: kind === 3 }; if (t.inGap(s)) this.spot = { ...this.spot, x: -262, z: 74, y: 6, f: 50 }; this.fresh = true; }
    const q = this.spot; if (q.chase) { const y = c.yaw + Math.PI * 0.82 + Math.sin(this.t * 0.4) * 0.25; this.cam.position.set(a.x + Math.sin(y) * -7, a.y + 2.0, a.z + Math.cos(y) * -7); } else this.cam.position.set(q.x, q.y, q.z); this.aim.lerp(new THREE.Vector3(a.x, a.y + 0.8, a.z), this.fresh ? 1 : Math.min(1, dt * 9)); this.fresh = false; this.cam.up.set(0, 1, 0); this.cam.lookAt(this.aim); this.cam.fov = lerp(this.cam.fov, q.f, 1); this.speed = 0;
  }
  orbit(a, dt, d, h, w, off) { const y = this.mode === 'show' ? a.yaw - 0.72 + Math.sin(this.t * w) * 0.35 : a.yaw + 0.62 + this.t * w; this.cam.position.set(a.x + Math.sin(y) * d, a.y + h, a.z + Math.cos(y) * d); this.cam.up.set(0, 1, 0); this.cam.lookAt(a.x, a.y + 0.78, a.z); if (off) { this.cam.translateX(off[0]); this.cam.translateY(off[1]); } this.cam.fov = 38; this.speed = 0; }
}
