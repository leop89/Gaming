// Puts each Rocketbox person on the game's own skeleton (same joint names and axes as the citizen animations), so one set of clips moves everybody.
import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import * as THREE from 'three'; import { readFileSync } from 'fs';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const [ranger, src, atlas, out] = process.argv.slice(2);
const L = await io.read(ranger), D = JSON.parse(readFileSync(src));
const nodes = L.getRoot().listNodes(), parent = new Map(); for (const n of nodes) for (const c of n.listChildren()) parent.set(c, n);
const short = n => n.getName().replace('mixamorig:', ''), by = new Map(nodes.map(n => [short(n), n]));
const rest = new Map(), wm = n => { const m = new THREE.Matrix4().compose(new THREE.Vector3(...n.getTranslation()), new THREE.Quaternion(...n.getRotation()), new THREE.Vector3(...n.getScale())); return parent.get(n) ? wm(parent.get(n)).multiply(m) : m; };
for (const n of nodes) { const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); wm(n).decompose(p, q, s); rest.set(short(n), { p, q, s }); }
const unit = rest.get('Hips').p.y > 10 ? 100 : 1;                 // the skeleton's own units: cm or m
const PJ = {}; for (const k in D.joints) PJ[k] = new THREE.Vector3(...D.joints[k]).multiplyScalar(unit);
const legL = (rest.get('LeftUpLeg').p.y + rest.get('RightUpLeg').p.y) / 2, legP = (PJ.LeftUpLeg.y + PJ.RightUpLeg.y) / 2, k = legL / legP;   // same leg length as the animations expect: feet stay on the ground
for (const n in PJ) PJ[n].multiplyScalar(k);
PJ.Hips = PJ.LeftUpLeg.clone().add(PJ.RightUpLeg).multiplyScalar(0.5).add(rest.get('Hips').p.clone().sub(rest.get('LeftUpLeg').p.clone().add(rest.get('RightUpLeg').p).multiplyScalar(0.5)));
const CHILD = { Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head' };
for (const S of ['Left', 'Right']) { Object.assign(CHILD, { [S + 'Shoulder']: S + 'Arm', [S + 'Arm']: S + 'ForeArm', [S + 'ForeArm']: S + 'Hand', [S + 'UpLeg']: S + 'Leg', [S + 'Leg']: S + 'Foot' });
  for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) for (const i of [1, 2]) CHILD[S + 'Hand' + f + i] = S + 'Hand' + f + (i + 1); }
const basis = (a, b) => { const x = a.clone().normalize(), z = a.clone().cross(b).normalize(), y = z.clone().cross(x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
const align = new Map();
for (const [n] of rest) {
  let q = new THREE.Quaternion(); const c = CHILD[n], m = /^(Left|Right)Hand$/.exec(n);
  if (m) { const g = (P, f) => P(m[1] + 'Hand' + f + '1'), a = x => rest.get(x).p, b = x => PJ[x]; q = basis(g(b, 'Middle').clone().sub(b(n)), g(b, 'Index').clone().sub(g(b, 'Pinky'))).multiply(basis(g(a, 'Middle').clone().sub(a(n)), g(a, 'Index').clone().sub(g(a, 'Pinky'))).invert()); }
  else if (c && PJ[c] && PJ[n]) q.setFromUnitVectors(rest.get(c).p.clone().sub(rest.get(n).p).normalize(), PJ[c].clone().sub(PJ[n]).normalize());
  align.set(n, q);
}
for (const S of ['Left', 'Right']) for (const f of ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']) align.set(S + 'Hand' + f + '3', align.get(S + 'Hand' + f + '2'));
// build
const doc = new Document(), buf = doc.createBuffer(), sc = doc.createScene('Person'), made = new Map(), world = new Map();
const rootSrc = nodes.find(n => !parent.get(n) || n.getName() === 'RootNode'), root = doc.createNode('RootNode').setTranslation(rootSrc.getTranslation()).setRotation(rootSrc.getRotation()).setScale(rootSrc.getScale()); sc.addChild(root);
const order = []; const walk = n => { const s = short(n); if (PJ[s]) order.push(n); n.listChildren().forEach(walk); }; walk(by.get('Hips'));
for (const n of order) {
  const s = short(n), W = new THREE.Matrix4().compose(PJ[s], align.get(s).clone().multiply(rest.get(s).q), new THREE.Vector3(1, 1, 1)); world.set(s, W);
  let p = parent.get(n); while (p && !made.has(short(p))) p = parent.get(p);
  const local = p ? world.get(short(p)).clone().invert().multiply(W) : W, t = new THREE.Vector3(), q = new THREE.Quaternion(), sz = new THREE.Vector3(); local.decompose(t, q, sz);
  const o = doc.createNode(n.getName()).setTranslation(t.toArray()).setRotation(n.getRotation()); (p ? made.get(short(p)) : root).addChild(o); made.set(s, o);      // rests in the animations' own pose
}
const J = order.map(short), SK = doc.createSkin('Person'); J.forEach(s => SK.addJoint(made.get(s))); SK.setSkeleton(made.get('Hips'));
const M4 = new Float32Array(J.length * 16); J.forEach((s, i) => M4.set(world.get(s).clone().invert().elements, i * 16));
SK.setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(M4).setBuffer(buf));
const n = D.P.length, P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), JI = new Uint16Array(n * 4), WT = new Float32Array(n * 4);
let minY = 1e9; for (const p of D.P) minY = Math.min(minY, p[1]);
const map = D.names.map(s => J.indexOf(s)); if (map.includes(-1)) throw new Error('unmapped ' + D.names.filter((s, i) => map[i] < 0));
for (let i = 0; i < n; i++) {
  P.set(D.P[i].map(x => x / 100 * unit * k), i * 3); N.set(D.N[i], i * 3);
  let [u, v] = D.U[i]; u = Math.min(1, Math.max(0, u)); v = 1 - Math.min(1, Math.max(0, v)); const m = D.M[i], e = 0.003;    // one picture: clothes on top, face bottom left, hair bottom right
  U.set(m === 0 ? [e + u * (1 - 2 * e), e + v * (0.5 - 2 * e)] : [(m === 2 ? 0.5 : 0) + e + u * (0.5 - 2 * e), 0.5 + e + v * (0.5 - 2 * e)], i * 2);
  JI.set(D.J[i].map((j, w) => D.W[i][w] > 0 ? map[j] : 0), i * 4); WT.set(D.W[i], i * 4);
}
doc.createExtension(EXTTextureWebP).setRequired(true);
const tex = doc.createTexture('p').setImage(new Uint8Array(readFileSync(atlas))).setMimeType('image/webp');
const mat = doc.createMaterial('Person').setBaseColorTexture(tex).setAlphaMode('MASK').setAlphaCutoff(0.45).setMetallicFactor(0).setRoughnessFactor(0.82).setDoubleSided(true);
const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf);
const prim = doc.createPrimitive().setMaterial(mat).setIndices(acc('SCALAR', new Uint16Array(D.I))).setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', N)).setAttribute('TEXCOORD_0', acc('VEC2', U)).setAttribute('JOINTS_0', acc('VEC4', JI)).setAttribute('WEIGHTS_0', acc('VEC4', WT));
root.addChild(doc.createNode('Person_Mesh').setMesh(doc.createMesh('Person').addPrimitive(prim)).setSkin(SK));
await io.write(out, doc); console.log(out.split('/').pop(), 'unit', unit, 'scale', k.toFixed(3), 'joints', J.length, 'sole', (minY / 100 * k).toFixed(3), 'L ankle', rest.get('LeftFoot').p.y.toFixed(1), 'P ankle', PJ.LeftFoot.y.toFixed(1));
