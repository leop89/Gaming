// Everything that stands still: houses, mill, lamps, docks, plants.
import * as THREE from 'three';
import { HOUSES, MILL, WELL, STALLS, BARRELS, BENCHES, POSTS, FENCES, TREES, DOCKS, LAMPS, isleF, buildSolids } from '../sim/layout.js';
import { inSolid } from '../sim/nav.js';
import { surfaceAt } from '../art/tiles.js';
import { Build } from './build.js';
import { plantMat, shared } from './mats.js';
const WALL = [0xf3e6c8, 0xe8c9a0, 0xcfdcd0], ROOF = [0xc8604a, 0x5f7fa0, 0xb98a4a], BEAM = 0x7a5238, WOOD = 0xb98a62, GLASS = 0xffc766;
export const CHIMNEYS = [];
function windowAt(b, x, y, z, w, h, side) { // side: 0 south, 1 east, 2 north, 3 west
  const a = side * Math.PI / 2, dx = Math.sin(a), dz = Math.cos(a), put = (k, ww, hh, dd, c, ox, oy, out) => b.box(k, ww, hh, dd, c, x + dz * ox + dx * out, y + oy, z - dx * ox + dz * out, 0, a, 0);
  put('glow', w, h, 0.05, GLASS, 0, 0, 0.02); put('wood', w + 0.2, 0.1, 0.16, BEAM, 0, -0.1, 0.04); put('wood', w + 0.2, 0.1, 0.12, BEAM, 0, h, 0.04); for (const s of [-1, 0, 1]) put('wood', s ? 0.1 : 0.06, h, 0.1, BEAM, s * (w / 2 + 0.03) * (s ? 1 : 0), 0, 0.04); put('wood', w, 0.05, 0.08, BEAM, 0, h / 2, 0.04);
  for (const s of [-1, 1]) put('wood', 0.3, h + 0.08, 0.06, 0x4f8f88, s * (w / 2 + 0.24), -0.04, 0.05);
}
function house(b, h) {
  const { x, z, w, d } = h, H = h.h, wall = WALL[h.wall], roof = ROOF[h.roof], s = z + d / 2, ax = h.ridge === 'x', half = (ax ? d : w) / 2, len = ax ? w : d, up = half * 0.95, ov = 0.45;
  b.box('stone', w + 0.16, 0.45, d + 0.16, 0xffffff, x, 0, z); b.box('plaster', w, H - 0.45, d, wall, x, 0.45, z);
  for (const i of [-1, 1]) for (const j of [-1, 1]) b.box('wood', 0.22, H - 0.4, 0.22, BEAM, x + i * w / 2, 0.42, z + j * d / 2);
  for (const j of [-1, 1]) { b.box('wood', w + 0.1, 0.16, 0.14, BEAM, x, H - 0.16, z + j * d / 2); b.box('wood', 0.14, 0.16, d + 0.1, BEAM, x + j * w / 2, H - 0.16, z); if (h.inn) { b.box('wood', w + 0.1, 0.16, 0.14, BEAM, x, 2.35, z + j * d / 2); b.box('wood', 0.14, 0.16, d + 0.1, BEAM, x + j * w / 2, 2.35, z); } }
  const P = (l, o, y) => (ax ? [x + l, y, z + o] : [x + o, y, z - l]), L = len / 2 + ov, O = half + ov, ey = H - ov * 0.95 + 0.08, ry = H + up + 0.08, slope = Math.hypot(O, ry - ey); // gable roof
  b.quad('shingle', P(-L, O, ey), P(L, O, ey), P(L, 0, ry), P(-L, 0, ry), roof, 2 * L, slope); b.quad('shingle', P(L, -O, ey), P(-L, -O, ey), P(-L, 0, ry), P(L, 0, ry), roof, 2 * L, slope);
  b.quad('wood', P(L, O, ey - 0.14), P(-L, O, ey - 0.14), P(-L, 0, ry - 0.14), P(L, 0, ry - 0.14), 0x6a4a38, 2 * L, slope); b.quad('wood', P(-L, -O, ey - 0.14), P(L, -O, ey - 0.14), P(L, 0, ry - 0.14), P(-L, 0, ry - 0.14), 0x6a4a38, 2 * L, slope);
  const l = len / 2; b.tri('plaster', P(l, half, H), P(l, -half, H), P(l, 0, H + up), wall); b.tri('plaster', P(-l, -half, H), P(-l, half, H), P(-l, 0, H + up), wall);
  const ang = Math.atan2(ry - ey, O); for (const e of [-1, 1]) for (const o of [-1, 1]) { const g = new THREE.BoxGeometry(0.12, 0.24, slope); ax ? b.add('wood', g, BEAM, x + e * L, (ey + ry) / 2 - 0.05, z + o * O / 2, o * ang, 0, 0) : b.add('wood', g, BEAM, x + o * O / 2, (ey + ry) / 2 - 0.05, z - e * L, ang * o, Math.PI / 2, 0); }
  b.box('wood', ax ? 2 * L : 0.2, 0.16, ax ? 0.2 : 2 * L, 0x8a5a3c, x, ry - 0.08, z);
  const cx = x + (ax ? w * 0.28 : w * 0.2), cz = z - (ax ? d * 0.12 : d * 0.25), top = H + up + 0.55; b.box('stone', 0.75, top - H + 0.2, 0.75, 0xe8d8d0, cx, H - 0.2, cz); b.box('stone', 0.95, 0.18, 0.95, 0xffffff, cx, top, cz); CHIMNEYS.push([cx, top + 0.3, cz]);
  const dx = x + h.door; b.box('wood', 1.0, 2.05, 0.1, 0x9a5a3c, dx, 0.12, s + 0.02); for (const i of [-1, 1]) b.box('wood', 0.14, 2.15, 0.2, BEAM, dx + i * 0.56, 0.1, s + 0.03); b.box('wood', 1.3, 0.16, 0.24, BEAM, dx, 2.2, s + 0.03); b.box('stone', 1.4, 0.13, 0.6, 0xffffff, dx, 0, s + 0.3); b.box('glow', 0.08, 0.08, 0.08, 0xffd27a, dx + 0.33, 1.05, s + 0.1); b.box('glow', 0.36, 0.3, 0.04, GLASS, dx, 1.55, s + 0.07);
  for (const wx of h.inn ? [-2.8, 0.6, 2.5] : [h.door > 0 ? -w * 0.27 : w * 0.27]) if (Math.abs(wx - h.door) > 1) windowAt(b, x + wx, 1.05, s, 0.9, 0.95, 0); if (h.inn) for (const wx of [-2.3, 0, 2.3]) windowAt(b, x + wx, 2.95, s, 0.85, 0.95, 0);
  windowAt(b, x + w / 2, 1.1, z, 0.85, 0.9, 1); windowAt(b, x - w / 2, 1.1, z, 0.85, 0.9, 3); windowAt(b, x + 0.4, 1.1, z - d / 2, 0.85, 0.9, 2);
  if (h.inn) { b.box('wood', 0.1, 0.1, 0.95, BEAM, dx + 1.0, 2.75, s + 0.45); b.box('wood', 0.08, 0.62, 0.8, 0x4f8f88, dx + 1.0, 2.05, s + 0.5); b.box('glow', 0.1, 0.3, 0.3, 0xffd27a, dx + 1.0, 2.2, s + 0.5); }
  if (!h.inn) { const wx = h.door > 0 ? -w * 0.27 : w * 0.27; b.box('wood', 1.1, 0.24, 0.3, WOOD, x + wx, 0.72, s + 0.18); }
}
function mill(b) {
  const { x, z, r } = MILL; b.cyl('stone', r * 0.98, r + 0.12, 1.2, 10, 0xffffff, x, 0, z); b.cyl('plaster', r * 0.68, r * 0.96, 4.6, 10, WALL[0], x, 1.2, z); b.cyl('shingle', 0.05, r * 0.92, 1.9, 10, ROOF[0], x, 5.75, z); b.cyl('wood', r * 0.74, r * 0.74, 0.2, 10, BEAM, x, 5.65, z);
  b.box('wood', 1.0, 2.0, 0.14, 0x9a5a3c, x, 0.1, z + r - 0.02); b.box('stone', 1.4, 0.13, 0.6, 0xffffff, x, 0, z + r + 0.3); windowAt(b, x, 2.9, z + r * 0.86, 0.6, 0.7, 0);
  const s = new Build(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, dx = Math.cos(a), dy = Math.sin(a); s.box('wood', 0.16, 3.5, 0.12, BEAM, 0, 0, 0, 0, 0, a); for (let k = 0; k < 6; k++) s.box('wood', 0.75, 0.06, 0.05, WOOD, -dy * (0.9 + k * 0.48) + dx * 0.4, dx * (0.9 + k * 0.48) + dy * 0.4, 0, 0, 0, a); s.box('cloth', 0.62, 2.5, 0.03, 0xf0e2c4, -dy * 0.85 + dx * 0.42, dx * 0.85 + dy * 0.42, -0.04, 0, 0, a); } s.cyl('wood', 0.26, 0.26, 0.9, 8, BEAM, 0, 0, -0.55, Math.PI / 2); return s;
}
function lampPost(b, l) {
  const { x, z } = l; b.cyl('stone', 0.62, 0.78, 0.35, 8, 0xffffff, x, 0, z); b.cyl('stone', 0.42, 0.55, 0.35, 8, 0xe8e8f0, x, 0.35, z); b.cyl('iron', 0.1, 0.17, 2.2, 8, 0x3f5560, x, 0.7, z); b.cyl('iron', 0.5, 0.28, 0.16, 8, 0x4d6a74, x, 2.85, z);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; b.box('iron', 0.08, 1.05, 0.08, 0x4d6a74, x + Math.cos(a) * 0.45, 3.0, z + Math.sin(a) * 0.45); } b.cyl('iron', 0.08, 0.72, 0.5, 4, 0xb97a32, x, 4.05, z, 0, Math.PI / 4); b.cyl('iron', 0.09, 0.09, 0.22, 6, 0xe8b44a, x, 4.55, z); for (const s of [-1, 1]) b.box('iron', 0.5, 0.07, 0.07, 0x4d6a74, x + s * 0.3, 2.45, z);
}
export function crateGeo() { const b = new Build(); b.box('wood', 0.74, 0.74, 0.74, 0xd0a06a, 0, 0.02, 0); for (const i of [-1, 1]) for (const j of [-1, 1]) { b.box('wood', 0.1, 0.8, 0.1, 0x8a5f3e, i * 0.36, 0, j * 0.36); b.box('wood', 0.8, 0.1, 0.1, 0x8a5f3e, 0, i > 0 ? 0.7 : 0, j * 0.36); b.box('wood', 0.1, 0.1, 0.8, 0x8a5f3e, j * 0.36, i > 0 ? 0.7 : 0, 0); } return b; }
export function buildVillage(scene, mats) {
  CHIMNEYS.length = 0; const b = new Build(); HOUSES.forEach(h => house(b, h)); const sails = mill(b); LAMPS.forEach(l => lampPost(b, l));
  b.cyl('stone', 0.98, 1.02, 0.8, 12, 0xffffff, WELL.x, 0, WELL.z); b.cyl('dark', 0.78, 0.78, 0.02, 12, 0x101820, WELL.x, 0.8, WELL.z); for (const s of [-1, 1]) b.box('wood', 0.14, 2.1, 0.14, BEAM, WELL.x + s * 0.85, 0, WELL.z); b.box('wood', 1.9, 0.12, 0.12, WOOD, WELL.x, 1.55, WELL.z); for (const s of [-1, 1]) b.box('shingle', 2.2, 0.08, 0.85, ROOF[2], WELL.x, 2.15, WELL.z + s * 0.34, s * 0.62); b.cyl('wood', 0.2, 0.16, 0.3, 8, WOOD, WELL.x + 0.3, 0.98, WELL.z);
  STALLS.forEach(s => { const { x, z, w, d } = s; b.box('wood', w, 0.9, d * 0.8, WOOD, x, 0, z); b.box('wood', w + 0.15, 0.08, d, 0xd0a878, x, 0.9, z); for (const i of [-1, 1]) for (const j of [-1, 1]) b.box('wood', 0.1, j > 0 ? 2.05 : 2.45, 0.1, BEAM, x + i * w / 2, 0, z + j * d / 2); for (let i = 0; i < 7; i++) b.box('cloth', (w + 0.3) / 7, 0.06, d + 0.7, i % 2 ? 0xf3e6c8 : s.c ? 0x4f9a90 : 0xd8573c, x - (w + 0.3) / 2 + (i + 0.5) * (w + 0.3) / 7, 2.2, z, 0.24);
    for (let i = 0; i < 4; i++) { const px = x - w * 0.36 + i * w * 0.24; b.box('wood', 0.5, 0.14, 0.6, 0x9a7048, px, 0.98, z); for (let k = 0; k < 5; k++) b.add('dark', new THREE.IcosahedronGeometry(0.1, 0), [0xd9543f, 0xe8b44a, 0x7fa04a, 0xc87a3a][(i + s.c) % 4], px - 0.14 + (k % 3) * 0.14, 1.16, z - 0.14 + (k >> 1) * 0.15); } });
  BARRELS.forEach(([x, z]) => { b.cyl('wood', 0.36, 0.33, 0.45, 10, WOOD, x, 0.45, z); b.cyl('wood', 0.33, 0.36, 0.02, 10, 0x8a6a4a, x, 0.9, z); b.cyl('wood', 0.38, 0.32, 0.45, 10, WOOD, x, 0, z); for (const y of [0.14, 0.42, 0.72]) b.cyl('iron', 0.4, 0.4, 0.06, 10, 0x5a6670, x, y, z); });
  BENCHES.forEach(({ x, z }) => { b.box('wood', 1.6, 0.08, 0.42, WOOD, x, 0.44, z); b.box('wood', 1.6, 0.24, 0.06, WOOD, x, 0.68, z - 0.2); for (const s of [-1, 1]) { b.box('wood', 0.1, 0.44, 0.4, BEAM, x + s * 0.65, 0, z); b.box('wood', 0.08, 0.5, 0.06, BEAM, x + s * 0.65, 0.46, z - 0.2); } });
  POSTS.forEach(([x, z], i) => { b.box('wood', 0.14, 2.3, 0.14, BEAM, x, 0, z); b.box('wood', 0.7, 0.09, 0.09, BEAM, x + 0.25, 2.2, z); b.box('iron', 0.26, 0.06, 0.26, 0x4d6a74, x + 0.5, 2.1, z); b.box('glow', 0.2, 0.26, 0.2, i % 2 ? 0x8fe0d0 : 0xff9d5a, x + 0.5, 1.83, z); });
  FENCES.forEach(([x1, z1, x2, z2]) => { const L = Math.hypot(x2 - x1, z2 - z1), n = Math.round(L / 1.2), ew = z1 === z2; for (let i = 0; i <= n; i++) b.box('wood', 0.13, 1.0, 0.13, 0x9a7a5a, x1 + (x2 - x1) * i / n, 0, z1 + (z2 - z1) * i / n); for (const y of [0.4, 0.76]) b.box('wood', ew ? L : 0.07, 0.11, ew ? 0.07 : L, 0xb09070, (x1 + x2) / 2, y, (z1 + z2) / 2); });
  DOCKS.forEach(({ x, z, w, d }) => { b.box('wood', w, 0.12, d, 0xb09070, x, 0.0, z); for (let i = 0; i <= 2; i++) for (const s of [-1, 1]) b.box('wood', 0.18, 1.6, 0.18, BEAM, x - w / 2 + i * w / 2, -1, z + s * d / 2); const bx = x + (x < 0 ? -1.4 : 1.6), bz = z + 1.7; b.box('wood', 2.3, 0.1, 0.9, WOOD, bx, -0.3, bz); for (const s of [-1, 1]) { b.box('wood', 2.6, 0.36, 0.08, 0x4f8f88, bx, -0.25, bz + s * 0.45, s * 0.25); b.box('wood', 0.08, 0.36, 0.9, 0x4f8f88, bx + s * 1.25, -0.22, bz); } b.box('wood', 0.3, 0.05, 0.9, 0xd0a878, bx, 0, bz); });
  b.meshes(mats, scene); const sailGroup = new THREE.Group(); sails.meshes(mats, sailGroup, false); sailGroup.position.set(MILL.x, 4.9, MILL.z + MILL.r * 0.72 + 0.5); scene.add(sailGroup); return { sailGroup };
}
function instanced(scene, sheet, list, w, h, sway) { // list: x, y, z, scale, frame
  const g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2 - h * 0.027, 0); const m = new THREE.InstancedMesh(g, plantMat(sheet, sway), list.length), fr = new Float32Array(list.length * 4), M = new THREE.Matrix4(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), cw = 1 / sheet.cols, ch = 1 / sheet.rows;
  list.forEach(([x, y, z, s, f], i) => { M.compose(V.set(x, y, z), Q, S.setScalar(s)); m.setMatrixAt(i, M); fr.set([(f % sheet.cols) * cw, 1 - ch - Math.floor(f / sheet.cols) * ch, cw, ch], i * 4); }); g.setAttribute('aFrame', new THREE.InstancedBufferAttribute(fr, 4)); m.frustumCulled = false; scene.add(m); return m;
}
export function buildPlants(scene, trees, small, rand) {
  instanced(scene, trees, TREES.map(([x, z, k], i) => [x, 0, z, 0.95 + ((i * 37) % 10) / 32, k]), 112 / 28, 150 / 28, 0.004);
  const far = []; for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + rand() * 0.1, r = 1.55 + rand() * 0.5; far.push([Math.cos(a) * 25 * r, -0.4, Math.sin(a) * 22 * r - 2, 0.9 + rand() * 0.5, i % 3 ? 1 : 0]); } instanced(scene, trees, far.filter(f => f[2] < 14), 4, 150 / 28, 0.004); // islets across the water
  const cast = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.35, 1), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), TREES.length); TREES.forEach(([x, z], i) => cast.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 2.9, z))); cast.castShadow = true; scene.add(cast);
  const { solids } = buildSolids(), list = []; let tries = 0;
  while (list.length < 1050 && tries++ < 9000) { const x = (rand() - 0.5) * 50, z = (rand() - 0.5) * 42, f = isleF(x, z); if (f > 1.22 || inSolid(solids, x, z, 0.3)) continue; const r = rand(), wet = f > 0.93, k = surfaceAt(x, z); if (!wet && k !== 'grass' && !(r < 0.05 && k === 'dirt')) continue; const kind = wet ? (r < 0.6 ? 3 : 4) : r < 0.5 ? 0 : r < 0.68 ? 1 : r < 0.76 ? 2 : r < 0.86 ? 5 : r < 0.95 ? 6 : 7; list.push([x, wet ? Math.min(0, (1 - f) * 2) : 0, z, wet ? 1 + rand() * 0.5 : 0.6 + rand() * 0.4, kind]); }
  instanced(scene, small, list, 32 / 30, 38 / 30, 0.07);
}
