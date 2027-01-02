// Driver performance: blinking, looking about, cheering, throwing, and a scarf that flies in the wind.
import * as THREE from 'three';
import { plainLit } from './road.js';
const N = 9, SEG = 0.135, V = () => new THREE.Vector3();
let cloth; const scarfMaterial = () => (cloth ||= plainLit({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 }));

// A chain of points pulled along by the neck; wind and gravity do the rest.
class Scarf {
  constructor(scene, who) {
    this.scene = scene; this.p = Array.from({ length: N }, V); this.o = Array.from({ length: N }, V); const g = this.g = new THREE.BufferGeometry(), c = [], ix = [], A = new THREE.Color(who.paint[1]), B = new THREE.Color(who.paint[2]);
    for (let i = 0; i < N; i++) for (let k = 0; k < 2; k++) { const q = i % 3 === 2 || i === N - 1 ? B : A; c.push(q.r, q.g, q.b); } for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 6).fill(0.577), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); this.mesh = new THREE.Mesh(g, scarfMaterial()); this.mesh.frustumCulled = false; this.mesh.castShadow = true; scene.add(this.mesh); this.t = Math.random() * 9; this.d = V();
  }
  update(anchor, fwd, speed, dt, show) {
    this.mesh.visible = show; if (!show) { this.live = false; return; } const { p, o, d } = this; this.t += dt; if (!this.live || p[0].distanceTo(anchor) > 5) { this.live = true; p.forEach((q, i) => { q.copy(anchor).addScaledVector(fwd, -SEG * i); o[i].copy(q); }); }
    const h = Math.min(0.033, dt), lift = Math.min(1, speed / 26); d.copy(anchor).sub(p[0]);
    for (let i = 1; i < N; i++) { p[i].addScaledVector(d, 0.86); o[i].addScaledVector(d, 0.86); const q = p[i], x = q.x, y = q.y, z = q.z, k = 0.94, w = Math.sin(this.t * (9 + speed * 0.22) - i * 0.95) * (5 + speed * 1.5) * (0.35 + i / N); q.x += (x - o[i].x) * k + (-fwd.x * speed * 1.5 - fwd.z * w) * h * h * 5; q.y += (y - o[i].y) * k + (-9 * (1 - lift * 0.9) + lift * 9 + Math.cos(this.t * 13 - i * 1.3) * lift * 34) * h * h * 3; q.z += (z - o[i].z) * k + (-fwd.z * speed * 1.5 + fwd.x * w) * h * h * 5; o[i].set(x, y, z); }
    p[0].copy(anchor); o[0].copy(anchor); for (let r = 0; r < 5; r++) for (let i = 1; i < N; i++) { const a = p[i - 1], b = p[i]; d.copy(b).sub(a); const l = d.length() || 1; b.copy(a).addScaledVector(d, SEG / l); }
    const P = this.g.attributes.position, M = this.g.attributes.normal; for (let i = 0; i < N; i++) { const w = 0.07 + i * 0.008, q = p[i], tw = Math.sin(this.t * 5 - i * 0.55) * 0.9 * i / N + 0.35, cy = Math.cos(tw) * w, sx = Math.sin(tw) * w; P.setXYZ(i * 2, q.x + fwd.z * sx, q.y - cy, q.z - fwd.x * sx); P.setXYZ(i * 2 + 1, q.x - fwd.z * sx, q.y + cy, q.z + fwd.x * sx); M.setXYZ(i * 2, -fwd.z, 0.5, fwd.x); M.setXYZ(i * 2 + 1, -fwd.z, 0.7, fwd.x); } P.needsUpdate = M.needsUpdate = true;
  }
  free() { this.scene.remove(this.mesh); this.g.dispose(); }
}
export class Actor {
  constructor(view, models, scene, who) { this.v = view; this.m = models.folk; this.scarf = new Scarf(scene, who); this.pose = 'drive'; this.left = 0; this.blink = 1 + Math.random() * 3; this.shut = 0; this.bend = V(); this.bendV = V(); this.glance = 0; this.glanceT = 2; this.n = V(); this.f = V(); this.home = view.suit.geometry; this.lids = new THREE.Mesh(models.folk['lids_' + who.id], view.headMat); view.head.add(this.lids); this.lids.visible = false; }
  act(pose, secs) { this.left = secs; if (this.pose === pose) return; this.pose = pose; this.v.suit.geometry = pose === 'drive' ? this.home : this.m['pose_' + pose]; this.pop = 1; }
  update(dt, time, rivals) {
    const v = this.v, c = v.car; if (this.left > 0 && (this.left -= dt) <= 0) this.act('drive', 0); this.pop = Math.max(0, (this.pop || 0) - dt * 5); const s = Math.sin(this.pop * Math.PI) * 0.16; v.driver.scale.set(1 - s * 0.5, 1 + s, 1 - s * 0.5);
    this.blink -= dt; if (this.blink < 0) { this.shut = 0.11; this.blink = Math.random() < 0.2 ? 0.28 : 1.6 + Math.random() * 3.4; } this.shut -= dt; this.lids.visible = this.shut > 0 || c.spin > 0.15 || (this.pose === 'cheer' && Math.sin(time * 2.3 + c.id) > -0.2);
    // glance at a car right alongside
    this.glanceT -= dt; if (this.glanceT < 0) { this.glanceT = 0.5; this.glance = 0; for (const o of rivals) { if (o.car === c || !o.at || !v.at) continue; const dx = o.at.x - v.at.x, dz = o.at.z - v.at.z; if (Math.abs(dx) + Math.abs(dz) > 9) continue; const fx = Math.sin(v.at.yaw), fz = Math.cos(v.at.yaw), side = dx * -fz + dz * fx, along = dx * fx + dz * fz; if (Math.abs(side) > 1.2 && Math.abs(along) < 4 && Math.random() < 0.6) { this.glance = -Math.sign(side) * 0.9; this.glanceT = 0.9; } } } v.look = this.glance;
    // lean into bends, duck at speed, bounce when cheering
    const lean = (c.drift ? c.drift * 0.20 : c.steer * 0.13) * Math.min(1, Math.abs(c.v) / 20), hop = this.pose === 'cheer' ? Math.abs(Math.sin(time * 7 + c.id)) * 0.07 : 0; v.driver.rotation.z += (lean - v.driver.rotation.z) * Math.min(1, dt * 8); v.driver.rotation.x += ((c.boost > 0 ? -0.10 : c.v > 36 ? 0.07 : 0) - v.driver.rotation.x) * Math.min(1, dt * 6); v.driver.position.y = v.u.seat[1] + hop + (c.onKerb || c.rough ? Math.abs(Math.sin(time * 31)) * 0.02 : 0);
    // ears and fins are springs: speed bends them back, bumps and turns wobble them
    const B = this.bend, W = this.bendV, back = -Math.min(0.9, Math.max(0, c.v) / 62) + Math.sin(time * 27 + c.id) * 0.05 * Math.min(1, c.v / 40), sway = -v.turn * 0.5 - (c.rate || 0) * 0.18; W.z += ((back - B.z) * 190 - W.z * 11) * dt; W.x += ((sway - B.x) * 190 - W.x * 9) * dt; W.y += ((-v.squash * 1.6 - B.y) * 240 - W.y * 9) * dt; B.addScaledVector(W, dt); B.clampScalar(-1.1, 1.1); v.headMat.userData.u.uBend.value.copy(B);
    if (!v.at) return; v.driver.updateWorldMatrix(true, false); this.n.set(0, 0.415, -0.13).applyMatrix4(v.driver.matrixWorld); this.f.set(0, 0, 1).transformDirection(v.driver.matrixWorld); this.scarf.update(this.n, this.f, Math.max(0, c.v), dt, v.root.visible && !v.light);
  }
  free() { this.scarf.free(); }
}
