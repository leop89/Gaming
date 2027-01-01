// Hard parts: armour plates, tubes, horns, claws, teeth, eyes. Everything is added into one mesh per titan.
import * as THREE from 'three';
const V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
export const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export class Kit {
  constructor(bones) { this.bones = bones; this.ix = Object.fromEntries(bones.map((b, i) => [b.name, i])); this.P = []; this.N = []; this.C = []; this.M = []; this.SI = []; this.SW = []; this.I = []; this.mir = false; this.log = []; }
  both(fn) { fn(1); this.mir = true; fn(-1); this.mir = false; }
  name(b) { return this.mir ? b.replace(/L(\d?)$/, 'R$1') : b; }
  add(geo, bone, m, color, mat = {}) {
    const kind = geo.userData.kind || '', g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, b0 = this.P.length / 3, mm = m.clone(); if (this.mir) mm.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); g.applyMatrix4(mm); if (!mat.smooth) g.computeVertexNormals(); const n = g.attributes.normal, flip = mm.determinant() < 0, c = typeof color === 'string' ? hex(color) : color, bi = this.ix[this.name(bone)]; if (bi === undefined) throw new Error('no bone ' + bone);
    for (let i = 0; i < p.count; i++) { this.P.push(p.getX(i), p.getY(i), p.getZ(i)); const s = flip && !mat.smooth ? -1 : 1; this.N.push(n.getX(i) * s, n.getY(i) * s, n.getZ(i) * s); this.C.push(...c); this.M.push(mat.r ?? 0.5, mat.m ?? 0.55, mat.g ?? 0); this.SI.push(bi, 0, 0, 0); this.SW.push(1, 0, 0, 0); }
    if (this.log) { const v = []; for (let i = 0; i < p.count; i += 3) for (const j of flip ? [0, 2, 1] : [0, 1, 2]) v.push(+p.getX(i + j).toFixed(4), +p.getY(i + j).toFixed(4), +p.getZ(i + j).toFixed(4)); this.log.push({ b: this.name(bone), c: c.map((q) => +q.toFixed(4)), m: [mat.r ?? 0.5, mat.m ?? 0.55, mat.g ?? 0], s: mat.smooth ? 1 : 0, k: kind, v }); }
    for (let i = 0; i < p.count; i += 3) flip ? this.I.push(b0 + i, b0 + i + 2, b0 + i + 1) : this.I.push(b0 + i, b0 + i + 1, b0 + i + 2); return this;
  }
  m4(at, rot = [0, 0, 0], s = [1, 1, 1]) { return new THREE.Matrix4().compose(V(at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), V(s)); }
  // a plate with cut edges; taper shrinks the top [x, z]
  box(bone, at, size, color, o = {}) { return this.add(chamfer(...size, o.c ?? Math.min(...size) * 0.16, o.taper || [1, 1], o.shift || 0), bone, this.m4(at, o.rot), color, o); }
  tube(bone, a, b, r1, r2, color, o = {}) { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(), g = new THREE.CylinderGeometry(r2, r1, L, o.n || 12, 1, !!o.open); return this.add(g, bone, new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), V([1, 1, 1])), color, { smooth: o.n > 7 || !o.n, ...o }); }
  ball(bone, at, r, color, o = {}) { const s = Array.isArray(r) ? r : [r, r, r]; return this.add(new THREE.SphereGeometry(1, o.n || 14, o.n2 || 10), bone, this.m4(at, o.rot, s), color, { smooth: true, ...o }); }
  // a curved spike: horn, claw, tusk or tooth
  horn(bone, at, dir, L, r, color, o = {}) {
    const n = o.n || 6, seg = o.seg || 5, D = V(dir).normalize(), bend = V(o.bend || [0, 0, 0]), pts = [], P = [], I = []; let p = V(at), d = D.clone(); for (let i = 0; i <= seg; i++) { pts.push([p.clone(), d.clone()]); p.addScaledVector(d, L / seg); d.addScaledVector(bend, 1 / seg).normalize(); }
    const side = Math.abs(D.y) > 0.9 ? V([1, 0, 0]) : UP; pts.forEach(([q, e], i) => { const u = new THREE.Vector3().crossVectors(e, side).normalize(), v = new THREE.Vector3().crossVectors(e, u), rr = r * Math.pow(1 - i / seg, o.pow || 0.8) + 0.004; for (let j = 0; j < n; j++) { const a = (j / n) * 6.2832, c = Math.cos(a) * rr * (o.flat || 1), s = Math.sin(a) * rr; P.push(q.x + u.x * c + v.x * s, q.y + u.y * c + v.y * s, q.z + u.z * c + v.z * s); } });
    for (let i = 0; i < seg; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, e = b + n; I.push(a, b, c, b, e, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return this.add(g, bone, new THREE.Matrix4(), color, { smooth: n > 5, r: 0.45, m: 0.05, ...o });
  }
  // a thin double sided sheet with its own skinning; fn(u, v) gives {p, c, g, w:[[bone, weight]...]}
  sheet(nu, nv, fn, o = {}) {
    for (const side of [1, -1]) { const b0 = this.P.length / 3, pts = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = fn(i / nu, j / nv); pts.push(q); } const at = (i, j) => V(pts[Math.max(0, Math.min(nu, i)) * (nv + 1) + Math.max(0, Math.min(nv, j))].p);
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = pts[i * (nv + 1) + j], n = at(i + 1, j).sub(at(i - 1, j)).cross(at(i, j + 1).sub(at(i, j - 1))).normalize().multiplyScalar(side * (this.mir ? -1 : 1)), x = this.mir ? -1 : 1; this.P.push((q.p[0] + 0) * x, q.p[1] + n.y * 0.03, q.p[2] + n.z * 0.03); this.N.push(n.x * (this.mir ? -1 : 1) * 1, n.y * 1, n.z * 1); this.C.push(...(side > 0 === !!o.top ? q.c : q.c2 || q.c)); this.M.push(o.r ?? 0.5, 0, q.g || 0); const w = q.w; for (let k = 0; k < 4; k++) { this.SI.push(w[k] ? this.ix[this.name(w[k][0])] : 0); this.SW.push(w[k] ? w[k][1] : 0); } }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = b0 + i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1, f = side * (this.mir ? -1 : 1) > 0; f ? this.I.push(a, c, b, b, c, d) : this.I.push(a, b, c, b, d, c); } }
    return this;
  }
  join(s) { // adds a grown skin
    const b0 = this.P.length / 3; for (const [a, b] of [[this.P, s.pos], [this.N, s.nor], [this.C, s.col], [this.M, s.mat], [this.SI, s.si], [this.SW, s.sw]]) for (let i = 0; i < b.length; i++) a.push(b[i]); for (const i of s.idx) this.I.push(b0 + i); return this;
  }
  geometry() {
    const g = new THREE.BufferGeometry(), f = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); f('position', this.P, 3); f('normal', this.N, 3); f('color', this.C, 3); f('aMat', this.M, 3); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.SI, 4)); f('skinWeight', this.SW, 4); g.setIndex(this.I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, 0), 30); return g;
  }
}
function chamfer(w, h, d, c, taper, shift) { // box with every edge cut
  const P = [], x = w / 2, y = h / 2, z = d / 2, f = (px, py, pz) => { const t = (py + y) / h; return [px * (1 + (taper[0] - 1) * t), py, pz * (1 + (taper[1] - 1) * t) + shift * t]; }, pts = {};
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const e of [-1, 1]) { pts[`x${a}${b}${e}`] = f(a * x, b * (y - c), e * (z - c)); pts[`y${a}${b}${e}`] = f(a * (x - c), b * y, e * (z - c)); pts[`z${a}${b}${e}`] = f(a * (x - c), b * (y - c), e * z); }
  const q = (...k) => { const v = k.map((i) => pts[i]), n = new THREE.Vector3().crossVectors(V(v[1]).sub(V(v[0])), V(v[2]).sub(V(v[0]))), m = v.reduce((s, p) => s.add(V(p)), new THREE.Vector3()).divideScalar(v.length).sub(new THREE.Vector3(0, 0, shift / 2)); if (n.dot(m) < 0) v.reverse(); for (let i = 1; i < v.length - 1; i++) P.push(...v[0], ...v[i], ...v[i + 1]); };
  for (const s of [-1, 1]) { q(`x${s}-1-1`, `x${s}1-1`, `x${s}11`, `x${s}-11`); q(`y-1${s}-1`, `y1${s}-1`, `y1${s}1`, `y-1${s}1`); q(`z-1-1${s}`, `z1-1${s}`, `z11${s}`, `z-11${s}`); for (const t of [-1, 1]) { q(`x${s}${t}-1`, `x${s}${t}1`, `y${s}${t}1`, `y${s}${t}-1`); q(`x${s}-1${t}`, `x${s}1${t}`, `z${s}1${t}`, `z${s}-1${t}`); q(`y-1${s}${t}`, `y1${s}${t}`, `z1${s}${t}`, `z-1${s}${t}`); for (const u of [-1, 1]) q(`x${s}${t}${u}`, `y${s}${t}${u}`, `z${s}${t}${u}`); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); g.userData.kind = 'box'; return g;
}
// Skeleton builder: give the left side, get both
export function skeleton(j) { const out = []; for (const [name, p] of Object.entries(j)) { out.push({ name, p }); if (/L\d?$/.test(name)) out.push({ name: name.replace(/L(\d?)$/, 'R$1'), p: [-p[0], p[1], p[2]] }); } return out; }
