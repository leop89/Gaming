// How a body goes down: joints as points joined by sticks, pulled by gravity, pushed by the shot, resting on whatever is underneath.
import * as THREE from 'three';
import { live } from './state.js';
import { rand, clamp, GRAVITY } from './core.js';

const NAP = { settle: 2.6, step: 1 / 60, loops: 7, drag: 0.992, grip: 0.2, blow: 1.0 };
// joint: [bone in the chimp, bone in the gorilla, how thick the body is there]
const JOINTS = {
  hips: [/^DEF-pelvis/, /^Bip01_?Pelvis/, 0.13],
  chest: [/^DEF-spine\.?04/, /^Bip01_?Spine2/, 0.16],
  head: [/^DEF-head/, /^Bip01_?Head_0/, 0.13],
  shL: [/^DEF-upper_arm\.?L/, /^Bip01_?L_?UpperArm/, 0.09],
  elL: [/^DEF-forearm\.?L/, /^Bip01_?L_?Forearm/, 0.055],
  haL: [/^DEF-hand\.?L/, /^Bip01_?L_?Hand/, 0.045],
  shR: [/^DEF-upper_arm\.?R/, /^Bip01_?R_?UpperArm/, 0.09],
  elR: [/^DEF-forearm\.?R/, /^Bip01_?R_?Forearm/, 0.055],
  haR: [/^DEF-hand\.?R/, /^Bip01_?R_?Hand/, 0.045],
  thL: [/^DEF-thigh\.?L/, /^Bip01_?L_?Thigh/, 0.1],
  knL: [/^DEF-shin\.?L/, /^Bip01_?L_?Calf/, 0.065],
  foL: [/^DEF-foot\.?L/, /^Bip01_?L_?Foot/, 0.045],
  thR: [/^DEF-thigh\.?R/, /^Bip01_?R_?Thigh/, 0.1],
  knR: [/^DEF-shin\.?R/, /^Bip01_?R_?Calf/, 0.065],
  foR: [/^DEF-foot\.?R/, /^Bip01_?R_?Foot/, 0.045],
};
// [from, to, shortest, longest] as a share of the distance when it happened: 1,1 is bone; a range is a joint that can bend
const STICKS = [
  ...['thL', 'thR'].map(k => ['hips', k, 1, 1]),
  ['thL', 'thR', 1, 1],
  ...['shL', 'shR'].map(k => ['chest', k, 1, 1]),
  ['shL', 'shR', 0.9, 1],
  ['hips', 'chest', 1, 1],
  ['thL', 'shL', 0.8, 1.15],
  ['thR', 'shR', 0.8, 1.15],
  ['thL', 'shR', 0.85, 1.12],
  ['thR', 'shL', 0.85, 1.12],
  ['chest', 'head', 1, 1],
  ['head', 'shL', 0.88, 1.2],
  ['head', 'shR', 0.88, 1.2],
  ['head', 'hips', 0.92, 1.3],
  ...['L', 'R'].flatMap(s => [
    ['sh' + s, 'el' + s, 1, 1],
    ['el' + s, 'ha' + s, 1, 1],
    ['th' + s, 'kn' + s, 1, 1],
    ['kn' + s, 'fo' + s, 1, 1],
  ]),
];
const LIMBS = ['L', 'R'].flatMap(s => [
  ['sh' + s, 'el' + s],
  ['el' + s, 'ha' + s],
  ['th' + s, 'kn' + s],
  ['kn' + s, 'fo' + s],
]);
const _v = new THREE.Vector3(),
  _w = new THREE.Vector3(),
  _q = new THREE.Quaternion(),
  _m = new THREE.Matrix4(),
  _x = new THREE.Vector3(),
  _y = new THREE.Vector3(),
  _z = new THREE.Vector3();
/** Which way a part of the trunk faces, from its left and right joints and the way up the spine. */
function facing(L, R, from, to, out) {
  _x.subVectors(R, L).normalize();
  _y.subVectors(to, from);
  _z.crossVectors(_x, _y).normalize();
  _y.crossVectors(_z, _x);
  return out.setFromRotationMatrix(_m.makeBasis(_x, _y, _z));
}
const middle = (a, b, out) => out.addVectors(a, b).multiplyScalar(0.5);

/** Let go of a body. `vx, vz`: how it was moving; `blow`: { at, dir, power } from whatever finished it. */
export function goLimp(e, vx, vz, blow) {
  const g = e.T.gorilla ? 1 : 0,
    J = {},
    s = e.sizeK;
  e.obj.updateMatrixWorld(true);
  e.obj.traverse(o => {
    if (o.isBone) for (const k in JOINTS) if (!J[k] && JOINTS[k][g].test(o.name)) J[k] = { bone: o };
  });
  for (const k in JOINTS) if (!J[k]) return false;
  const at = k => J[k].bone.getWorldPosition(new THREE.Vector3()),
    mid = at('hips'),
    spine = at('chest').sub(mid).normalize();
  // it rolls over one shoulder, and the shot decides which: a hit from its left tips it to the right
  const across = blow ? spine.x * blow.dir.z - spine.z * blow.dir.x : 0,
    roll = (Math.abs(across) > 0.35 ? Math.sign(across) : Math.random() < 0.5 ? -1 : 1) * rand(2.2, 5) * (blow && blow.wide ? 1.6 : 1),
    tumble = spine
      .clone()
      .multiplyScalar(roll)
      .add(new THREE.Vector3(rand(-1, 1), rand(-0.8, 0.8), rand(-1, 1)));
  for (const k in J) {
    const j = J[k];
    j.p = j.bone.getWorldPosition(new THREE.Vector3());
    j.q0 = j.bone.getWorldQuaternion(new THREE.Quaternion());
    j.r = JOINTS[k][2] * s;
    j.p.y = Math.max(j.p.y, j.r * 0.6);
    j.v = _w
      .subVectors(j.p, mid)
      .cross(tumble)
      .multiplyScalar(-0.8)
      .add(_v.set(vx * 0.8, Math.abs(roll) * 0.16 * Math.sqrt(s), vz * 0.8))
      .clone(); // turning about the spine, with a little lift to let it turn
    if (blow) {
      const near = Math.exp((-j.p.distanceTo(blow.at) / (0.45 * s)) * (blow.wide ? 0.2 : 1));
      j.v.addScaledVector(blow.dir, (blow.power * NAP.blow * (0.25 + near)) / Math.sqrt(s));
    }
  }
  const R = { J, t: 0, rest: 0, acc: 0 };
  R.sticks = STICKS.map(([a, b, lo, hi]) => {
    const d = J[a].p.distanceTo(J[b].p);
    return [J[a], J[b], d * lo, d * hi];
  });
  for (const [up, side] of [
    ['el', 1],
    ['el', -1],
    ['kn', 1],
    ['kn', -1],
  ]) {
    // elbows and knees fold, but never so far that a hand goes through its own shoulder
    const S = side > 0 ? 'L' : 'R',
      a = J[(up === 'el' ? 'sh' : 'th') + S],
      b = J[up + S],
      c = J[(up === 'el' ? 'ha' : 'fo') + S],
      reach = a.p.distanceTo(b.p) + b.p.distanceTo(c.p);
    R.sticks.push([a, c, reach * 0.42, reach * 0.97]);
  }
  // a body sprawls, it doesn't ball up: hands and knees stay clear of the trunk, so you can still see what it was
  const arm = J.shL.p.distanceTo(J.elL.p) + J.elL.p.distanceTo(J.haL.p),
    trunk = J.hips.p.distanceTo(J.chest.p);
  R.sticks.push(
    [J.knL, J.knR, 0.24 * s, 9],
    [J.foL, J.foR, 0.3 * s, 9],
    [J.haL, J.haR, arm * 0.7, 9],
    [J.haL, J.chest, arm * 0.62, 9],
    [J.haR, J.chest, arm * 0.62, 9],
    [J.knL, J.chest, trunk * 0.95, 9],
    [J.knR, J.chest, trunk * 0.95, 9],
    [J.elL, J.hips, trunk * 0.6, 9],
    [J.elR, J.hips, trunk * 0.6, 9],
  );
  // how each driven bone was turned when it happened, seen from the trunk
  const c = middle(J.shL.p, J.shR.p, new THREE.Vector3());
  R.hip0 = facing(J.thL.p, J.thR.p, J.hips.p, J.chest.p, new THREE.Quaternion()).invert();
  R.chest0 = facing(J.shL.p, J.shR.p, J.hips.p, c, new THREE.Quaternion()).invert();
  R.dirs = LIMBS.map(([a, b]) => ({ a: J[a], b: J[b], dir: new THREE.Vector3().subVectors(J[b].p, J[a].p).normalize(), arm: /^(sh|el)/.test(a) }));
  R.neck = new THREE.Vector3().subVectors(J.head.p, J.chest.p).normalize();
  R.back = [];
  for (let b = J.chest.bone.parent; b && b !== J.hips.bone; b = b.parent) R.back.push({ bone: b, q0: b.getWorldQuaternion(new THREE.Quaternion()) });
  R.back.reverse();
  // the boxes close enough to land on or fall against
  R.boxes = live.colliders.filter(b => !b.open && b.x0 - 2.5 < mid.x && b.x1 + 2.5 > mid.x && b.z0 - 2.5 < mid.z && b.z1 + 2.5 > mid.z);
  e.rag = R;
  return true;
}
function land(R, j) {
  const p = j.p;
  for (const b of R.boxes) {
    if (p.x < b.x0 - j.r || p.x > b.x1 + j.r || p.z < b.z0 - j.r || p.z > b.z1 + j.r || p.y > b.h + j.r || p.y < (b.y0 || 0)) continue;
    const top = b.h + j.r - p.y,
      side = [p.x - b.x0 + j.r, b.x1 + j.r - p.x, p.z - b.z0 + j.r, b.z1 + j.r - p.z],
      k = side.indexOf(Math.min(...side));
    if (top < side[k] && top < 0.5) {
      p.y += top;
      if (j.v.y < 0) j.v.y = 0;
      j.v.x *= 0.7;
      j.v.z *= 0.7;
    } else {
      if (k < 2) p.x += k ? side[1] : -side[0];
      else p.z += k === 3 ? side[3] : -side[2];
    }
  }
  if (p.y < j.r) {
    p.y = j.r;
    j.touch = true;
  }
}
function step(R, h) {
  const all = Object.values(R.J);
  for (const j of all) {
    j.old = (j.old || new THREE.Vector3()).copy(j.p);
    j.v.y -= GRAVITY * 0.72 * h;
    j.v.multiplyScalar(NAP.drag);
    j.p.addScaledVector(j.v, h);
    j.touch = false;
  }
  for (let n = 0; n < NAP.loops; n++) {
    for (const [a, b, lo, hi] of R.sticks) {
      _v.subVectors(b.p, a.p);
      const d = _v.length() || 1e-5,
        want = clamp(d, lo, hi);
      if (want === d) continue;
      const wa = b.r / (a.r + b.r), // thick parts are heavy: thin ones give way
        k = (d - want) / d;
      a.p.addScaledVector(_v, k * wa);
      b.p.addScaledVector(_v, -k * (1 - wa));
    }
    for (const j of all) land(R, j);
  }
  let fastest = 0;
  for (const j of all) {
    j.v.subVectors(j.p, j.old).divideScalar(h);
    if (j.v.length() > 9) j.v.setLength(9);
    if (j.touch) {
      const k = Math.pow(NAP.grip, h * 14);
      j.v.x *= k;
      j.v.z *= k;
      if (j.v.y > 0) j.v.y *= 0.25;
    }
    fastest = Math.max(fastest, j.v.length());
  }
  R.rest = fastest < 0.28 ? R.rest + h : 0;
}
const setWorldTurn = (bone, q) => {
  bone.parent.updateWorldMatrix(true, false);
  bone.quaternion.copy(bone.parent.getWorldQuaternion(_q).invert().multiply(q));
  bone.updateMatrixWorld(true);
};
const Dh = new THREE.Quaternion(),
  Dc = new THREE.Quaternion(),
  Db = new THREE.Quaternion(),
  turn = new THREE.Quaternion(),
  out = new THREE.Quaternion();
/** Put the skeleton where the joints are. */
function pose(R) {
  const J = R.J;
  facing(J.thL.p, J.thR.p, J.hips.p, J.chest.p, Dh).multiply(R.hip0);
  facing(J.shL.p, J.shR.p, J.hips.p, middle(J.shL.p, J.shR.p, _w), Dc).multiply(R.chest0);
  const hips = J.hips.bone;
  hips.parent.updateWorldMatrix(true, false);
  hips.position.copy(hips.parent.worldToLocal(_v.copy(J.hips.p)));
  setWorldTurn(hips, out.copy(Dh).multiply(J.hips.q0));
  R.back.forEach(({ bone, q0 }, i) => setWorldTurn(bone, out.copy(Db.slerpQuaternions(Dh, Dc, (i + 0.5) / (R.back.length + 1))).multiply(q0)));
  setWorldTurn(J.chest.bone, out.copy(Dc).multiply(J.chest.q0));
  const aim = (j, dir0, to, D) => {
    _v.copy(dir0).applyQuaternion(D);
    turn.setFromUnitVectors(_v, _w.subVectors(to.p, j.p).normalize());
    setWorldTurn(j.bone, out.copy(turn).multiply(D).multiply(j.q0));
  };
  for (const { a, b, dir, arm } of R.dirs) aim(a, dir, b, arm ? Dc : Dh);
  _v.copy(R.neck).applyQuaternion(Dc);
  turn.setFromUnitVectors(_v, _w.subVectors(J.head.p, J.chest.p).normalize());
  setWorldTurn(J.head.bone, out.copy(turn).multiply(Dc).multiply(J.head.q0));
}
/** Every frame while a body is settling; does nothing once it lies still. */
export function settle(e, dt) {
  const R = e.rag;
  if (R.still) return;
  R.acc = Math.min(R.acc + dt, 0.1);
  while (R.acc >= NAP.step) {
    step(R, NAP.step);
    R.acc -= NAP.step;
    R.t += NAP.step;
  }
  pose(R);
  e.x = R.J.hips.p.x;
  e.z = R.J.hips.p.z;
  if (R.t > NAP.settle + 1.5 || (R.t > 0.8 && R.rest > 0.25)) R.still = true;
}
