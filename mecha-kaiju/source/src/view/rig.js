// Moves a skeleton: planted feet that step when the body moves on, hands that go where the pose says, a tail that follows.
import * as THREE from 'three';
import { stance } from './poses.js';
import { ground } from '../sim/world.js';
import { clamp, damp, lerp, wrap } from '../util.js';
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), E = new THREE.Euler(), a1 = V(), a2 = V(), a3 = V(), a4 = V(), a5 = V(), q1 = Q(), q2 = Q(), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
const KEYS = ['lean', 'twist', 'tilt', 'drop', 'fwd', 'head', 'jaw', 'wing', 'pitch', 'dangle', 'flat', 'sink', 'blade'];
export class Rig {
  constructor(body, mat) {
    this.body = body; this.root = new THREE.Group(); this.b = {}; this.rest = {};
    const bones = body.bones.map((d) => { const o = new THREE.Bone(); o.position.set(...d.p); this.b[d.name] = o; this.rest[d.name] = new THREE.Vector3(...d.p); return o; }); this.root.add(...bones);
    this.mesh = new THREE.SkinnedMesh(body.geo, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.root.add(this.mesh); this.root.updateMatrixWorld(true); this.mesh.bind(new THREE.Skeleton(bones), new THREE.Matrix4());
    this.p = { L: [0.3, -0.7, 0.3], R: [0.3, -0.7, 0.3] }; for (const k of KEYS) this.p[k] = 0; this.swing = 0; this.jolt = V(); this.joltV = V(); this.tail = []; for (let i = 1; this.b['tail' + i]; i++) this.tail.push({ n: 'tail' + i, a: 0, v: 0 });
    this.legs = []; for (const s of ['L', 'R', 'L2', 'R2']) if (this.b['leg' + s]) { const r = this.rest, h = r['leg' + s], k = r['shin' + s], f = r['foot' + s]; this.legs.push({ s, l1: h.distanceTo(k), l2: k.distanceTo(f), d1: k.clone().sub(h).normalize(), d2: f.clone().sub(k).normalize(), out: k.clone().sub(h), pos: V(), from: V(), to: V(), t: 1, yaw: 0, y0: f.y }); } this.four = this.legs.length > 2;
    this.fresh = true; this.onStep = null; this.H = body.bones.find((v) => v.name === 'hips').p[1]; this.face = 0; this.time = 0; this.S = 1; this.cq = Q(); this.cp = V(); this.hq = Q(); this.hp = V(); this.world = {};
  }
  hit(dx, dz, k) { const c = Math.cos(-this.face), s = Math.sin(-this.face); this.joltV.x += (dx * c + dz * s) * k * 9; this.joltV.z += (-dx * s + dz * c) * k * 9; }
  pose(name, q, p) { this.b[name].quaternion.copy(q); if (p) this.b[name].position.copy(p); }
  // carry a joint along with the piece it hangs from
  hang(name, parent, pq, pp, out) { return out.copy(this.rest[name]).sub(this.rest[parent]).applyQuaternion(pq).add(pp); }
  update(f, dt) {
    const S = this.S = f.def.scale; this.root.scale.setScalar(S); this.time += dt; const [want, k] = stance(f, f.t, this.time, this), p = this.p; for (const n of KEYS) p[n] = damp(p[n], want[n] || 0, n === 'flat' ? 12 : k, dt); for (const s of ['L', 'R']) for (let i = 0; i < 3; i++) p[s][i] = damp(p[s][i], want[s][i], k, dt);
    this.joltV.multiplyScalar(Math.exp(-9 * dt)).addScaledVector(this.jolt, -140 * dt); this.jolt.addScaledVector(this.joltV, dt); this.jolt.clampLength(0, 0.6);
    if (this.fresh) { this.face = f.face; } const turn = wrap(f.face - this.face); this.face = wrap(this.face + turn * (1 - Math.exp(-(f.st === 'strike' || f.st === 'launched' ? 30 : 14) * dt))); const yaw = this.face + (want.spin || 0) * 6.283;
    const sink = f.st === 'arrive' ? (f.how === 'sky' ? Math.max(0, 1 - f.t / 0.7) * 34 : -(Math.max(0, 1 - f.t / 1.1) ** 1.6) * (f.h + 1)) : 0; this.sinkY = sink; this.root.position.set(f.x, f.y + sink, f.z); this.root.rotation.y = yaw; this.root.updateMatrixWorld(true);
    this.torso(p, f); this.limbs(p, f, yaw, dt); this.extras(p, f, turn, dt); if (p.pitch < -0.01 || p.pitch > 0.01) this.tumble(p); this.fresh = false;
  }
  torso(p, f) {
    const b = this.b, hp = a1.copy(this.rest.hips); hp.y -= p.drop + this.body.sit || p.drop; hp.z += p.fwd; hp.x += -this.swing * 0.08; hp.y -= Math.abs(this.swing) * 0.1 * Math.min(1, f.walk / 6); const hq = this.hq.setFromEuler(E.set(p.lean * 0.3 - this.jolt.z * 0.2, p.twist * 0.35, p.tilt, 'YXZ')); this.hp.copy(hp); this.pose('hips', hq, hp);
    const cq = this.cq.setFromEuler(E.set(p.lean + this.jolt.z * 0.9, p.twist, p.tilt - this.jolt.x * 0.9, 'YXZ')); this.hang('chest', 'hips', hq, hp, this.cp); this.pose('chest', cq, this.cp);
    const hd = this.hang('head', 'chest', cq, this.cp, a2), hdq = q1.setFromEuler(E.set(p.lean * 0.25 + p.head + this.jolt.z * 1.3, p.twist * 0.15, p.tilt * 0.5, 'YXZ')); this.pose('head', hdq, hd); this.hdq = hdq.clone();
    if (b.jaw) { this.hang('jaw', 'head', hdq, hd, a3); q2.setFromAxisAngle(X, p.jaw * 0.62); this.pose('jaw', q2.premultiply(hdq), a3); } if (b.lure1) { this.hang('lure1', 'head', hdq, hd, a3); q2.setFromEuler(E.set(Math.sin(this.time * 2) * 0.1 - this.jolt.z, Math.sin(this.time * 1.3) * 0.15, 0)).premultiply(hdq); this.pose('lure1', q2, a3); this.hang('lure2', 'lure1', q2, a3, a4); this.pose('lure2', q2.multiply(q1.setFromAxisAngle(X, Math.sin(this.time * 2.6) * 0.2)), a4); }
  }
  // two-bone reach. rest directions tell each bone how far it has turned
  reach(up, low, end, start, l1, l2, target, pole, d1, d2, endQ) {
    const dir = a3.copy(target).sub(start), d = clamp(dir.length(), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998); dir.normalize(); const c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), s = Math.sqrt(Math.max(0, 1 - c * c)); a4.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize(); const u = a5.copy(dir).multiplyScalar(c).addScaledVector(a4, s); const mid = a2.copy(start).addScaledVector(u, l1);
    this.b[up].position.copy(start); this.b[up].quaternion.setFromUnitVectors(d1, u); this.b[low].position.copy(mid); const w = a4.copy(start).addScaledVector(dir, d).sub(mid).normalize(); this.b[low].quaternion.setFromUnitVectors(d2, w); this.b[end].position.copy(mid).addScaledVector(w, l2); this.b[end].quaternion.copy(endQ || this.b[low].quaternion);
  }
  limbs(p, f, yaw, dt) {
    if (this.b.armL) for (const s of ['L', 'R']) { const r = this.rest, sg = s === 'L' ? 1 : -1, sh = this.hang('arm' + s, 'chest', this.cq, this.cp, new THREE.Vector3()), l1 = r['arm' + s].distanceTo(r['fore' + s]), l2 = r['fore' + s].distanceTo(r['hand' + s]), A = l1 + l2, h = p[s], tq = q1.setFromEuler(E.set(p.lean * 0.55, p.twist, 0, 'YXZ')), t = new THREE.Vector3(h[0] * sg, h[1], h[2]).multiplyScalar(A * 0.97).applyQuaternion(tq).add(sh), pole = new THREE.Vector3(sg * 0.9, -0.75, -0.55).applyQuaternion(tq); this.d ||= {}; const D = this.d[s] ||= [r['fore' + s].clone().sub(r['arm' + s]).normalize(), r['hand' + s].clone().sub(r['fore' + s]).normalize()]; this.reach('arm' + s, 'fore' + s, 'hand' + s, sh, l1, l2, t, pole, D[0], D[1]); if (this.body.sword && s === 'R') this.b.handR.quaternion.multiply(q1.setFromAxisAngle(X, p.blade * 1.5)); }
    this.feet(p, f, yaw, dt);
  }
  feet(p, f, yaw, dt) {
    const c = Math.cos(yaw), s = Math.sin(yaw), R = this.rest, moving = Math.hypot(f.vx, f.vz), loose = clamp(p.dangle, 0, 1), air = f.air || f.st === 'held' || loose > 0.5, steps = this.legs.filter((l) => l.t < 1).length, max = this.four ? 2 : 1, spin = this.b.tail1 ? 0 : 0; let sw = 0;
    for (const l of this.legs) {
      const S = this.S, r = R['foot' + l.s], wide = 1 + 0.06 * p.drop, rx = r.x * wide * S, rz = (r.z + (this.four ? 0 : l.s === 'L' ? 0.5 : -0.35) * (moving < 1 ? 1 : 0)) * S, wx = f.x + rx * c + rz * s, wz = f.z - rx * s + rz * c; if (this.fresh || air) { l.pos.set(wx, f.y, wz); l.t = 1; l.yaw = yaw; }
      const far = Math.hypot(wx - l.pos.x, wz - l.pos.z), lim = ((this.four ? 0.9 : 0.75) + moving * 0.06) * S, other = this.legs.every((o) => o === l || o.t >= 1 || (this.four && (o.s.length !== l.s.length) !== (o.s[0] === l.s[0])));
      if (!air && l.t >= 1 && steps < max && other && (far > lim || (far > 0.35 * S && moving < 0.5) || Math.abs(wrap(yaw - l.yaw)) > 0.7) && !this.legs.some((o) => o !== l && o.t >= 1 && steps === 0 && Math.hypot(f.x + (R['foot' + o.s].x * c + R['foot' + o.s].z * s) * S - o.pos.x, f.z + (-R['foot' + o.s].x * s + R['foot' + o.s].z * c) * S - o.pos.z) > far + 0.15)) { l.t = 0; l.from.copy(l.pos); l.dur = clamp(0.56 - moving * 0.027, 0.2, 0.52) * (f.def.boss ? 1.7 : 1); l.y1 = l.yaw; }
      if (l.t < 1) { l.t = Math.min(1, l.t + dt / l.dur); const e = l.t * l.t * (3 - 2 * l.t), lead = l.dur * (1 - l.t) + 0.13; l.to.set(wx + f.vx * lead, 0, wz + f.vz * lead); l.pos.lerpVectors(l.from, l.to, e); l.yaw = l.y1 + wrap(yaw - l.y1) * e; if (l.t >= 1 && this.onStep) this.onStep(l.pos.x, l.pos.z, moving, f); }
      const lift = l.t < 1 ? Math.sin(l.t * 3.1416) * (0.5 + moving * 0.07) * (f.def.boss ? 1.6 : 1) : 0, gy = air ? f.y : ground(l.pos.x, l.pos.z), t = new THREE.Vector3((l.pos.x - f.x) / S, (gy - f.y) / S + l.y0 + lift, (l.pos.z - f.z) / S), lx = t.x * c - t.z * s, lz = t.x * s + t.z * c; t.x = lx; t.z = lz; if (l.t < 1 && !this.four) sw += (l.s === 'L' ? 1 : -1) * Math.sin(l.t * 3.1416);
      const hipP = this.hang('leg' + l.s, 'hips', this.hq, this.hp, new THREE.Vector3()); if (loose > 0.01) { const d = new THREE.Vector3(r.x * 1.1, hipP.y - (l.l1 + l.l2) * 0.86, hipP.z - 0.35 + (l.s[0] === 'L' ? 0.5 : -0.25)); if (f.st !== 'idle' || air) t.lerp(d, air ? Math.max(loose, 0.75) : loose); } if (p.sink) t.y += (f.y - 1) * 0;
      const pole = this.four ? new THREE.Vector3(l.out.x * 0.6, 2.2, l.out.z) : new THREE.Vector3(r.x * 0.22, 0.1, 1); q2.setFromEuler(E.set(l.t < 1 ? Math.sin(l.t * 6.283) * 0.4 : loose * 0.5, wrap(l.yaw - yaw), 0)); this.reach('leg' + l.s, 'shin' + l.s, 'foot' + l.s, hipP, l.l1, l.l2, t, pole, l.d1, l.d2, q2);
    }
    this.swing = damp(this.swing, sw, 12, dt); void spin;
  }
  extras(p, f, turn, dt) {
    let pq = this.hq, pp = this.hp, pn = 'hips', yaw = 0; this.tail.forEach((t, i) => { t.v += (-t.a * 22 - t.v * 5 - turn * 26 * (i + 1) * 0.5) * dt; t.a = clamp(t.a + t.v * dt, -0.7, 0.7); const w = Math.sin(this.time * 1.4 - i * 0.8) * 0.07 * (1 + i * 0.3); yaw += t.a * 0.6 + w; const q = new THREE.Quaternion().setFromEuler(E.set(p.lean * 0.25 + (p.drop - 0.28) * -0.12 + Math.sin(this.time * 1.1 - i) * 0.03, yaw, 0, 'YXZ')), o = this.hang(t.n, pn, pq, pp, new THREE.Vector3()); this.pose(t.n, q, o); pq = q; pp = o; pn = t.n; });
    if (this.b.wingL1) for (const s of ['L', 'R']) { const g = s === 'L' ? 1 : -1, o = this.hang(`wing${s}1`, 'chest', this.cq, this.cp, a1), fold = this.body.fold || 0, q = new THREE.Quaternion().setFromEuler(E.set(0, g * (fold + Math.max(0, -p.wing) * 0.9) * -1, g * p.wing * 0.62)).premultiply(this.cq); this.pose(`wing${s}1`, q, o); this.hang(`wing${s}2`, `wing${s}1`, q, o, a2); this.pose(`wing${s}2`, q2.setFromEuler(E.set(0, g * -Math.max(0, -p.wing) * 0.8, g * (p.wing * 0.5 - 0.1))).premultiply(q), a2); }
  }
  tumble(p) { // lying down and being thrown: turn the whole body about its middle
    const c = new THREE.Vector3(0, this.H, 0), q = new THREE.Quaternion().setFromAxisAngle(X, p.pitch), back = this.body.back || 1.35, dy = -p.flat * (this.H - back); for (const n in this.b) { const o = this.b[n]; o.position.sub(c).applyQuaternion(q).add(c); o.position.y += dy; o.quaternion.premultiply(q); }
  }
  tip(name, off, out) { return out.copy(off).applyQuaternion(this.b[name].quaternion).add(this.b[name].position).multiplyScalar(this.S).applyAxisAngle(Y, this.root.rotation.y).add(this.root.position); }
  point(name, out) { return out.copy(this.b[name].position).multiplyScalar(this.S).applyAxisAngle(Y, this.root.rotation.y).add(this.root.position); }
}
export { lerp };
