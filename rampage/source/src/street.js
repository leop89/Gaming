// Building the avenue block by block: towers, signs, lamps, kerbs.
import { shopAt } from './shops.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { live } from './state.js';
import { TPL } from './assets.js';
import { world, items, player, addBox, centered } from './world.js';
import { _up } from './ape_body.js';
import { spawnItem } from './items.js';
import { ST, srand, NYC, nycMats } from './facades.js';
import { lodProp, trashPile, acUnits, bodega, pickCar, car } from './cars.js';

// ---------- geometry helpers (each chunk merges its pieces per material) ----------
const _gm = new THREE.Matrix4(),
  _gq = new THREE.Quaternion(),
  _gs = new THREE.Vector3(),
  _gp = new THREE.Vector3();
export function chunkAdd(C, mat, geo, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, col, uvRow) {
  _gm.compose(_gp.set(x, y, z), _gq.setFromAxisAngle(_up, ry), _gs.set(sx, sy, sz));
  chunkAddM(C, mat, geo, _gm, col, uvRow);
}
const _white = new THREE.Color(1, 1, 1);
export function chunkAddM(C, mat, geo, M, col, uvRow) {
  const g = geo.index ? geo.clone() : geo.clone();
  g.applyMatrix4(M);
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
  for (const k of Object.keys(g.morphAttributes)) delete g.morphAttributes[k];
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!g.attributes.normal) g.computeVertexNormals();
  if (uvRow !== undefined) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setY(i, (uvRow + 0.1 + uv.getY(i) * 0.8) / 16);
  }
  if (mat.vertexColors) {
    const c = col || _white,
      n = g.attributes.position.count,
      a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3] = c.r;
      a[i * 3 + 1] = c.g;
      a[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  } else if (g.attributes.color) g.deleteAttribute('color');
  if (!g.index) {
    const idx = new Uint32Array(g.attributes.position.count);
    for (let i = 0; i < idx.length; i++) idx[i] = i;
    g.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  for (const k of Object.keys(g.attributes)) {
    const a = g.attributes[k];
    if (a.isInterleavedBufferAttribute || a.normalized || !(a.array instanceof Float32Array))
      g.setAttribute(
        k,
        new THREE.Float32BufferAttribute(
          Array.from({ length: a.count * a.itemSize }, (_, j) => a.getComponent(Math.floor(j / a.itemSize), j % a.itemSize)),
          a.itemSize,
        ),
      );
  }
  (C.parts.get(mat) || C.parts.set(mat, []).get(mat)).push(g);
}
export const CONE = new THREE.ConeGeometry(1, 1, 12),
  BOX = new THREE.BoxGeometry(1, 1, 1),
  PLANE_UP = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
  CYL = new THREE.CylinderGeometry(1, 1, 1, 10),
  CYL6 = new THREE.CylinderGeometry(1, 1, 1, 6);
function box(C, mat, x0, x1, y0, y1, z0, z1, col) {
  chunkAdd(C, mat, BOX, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)); // positive sizes: a mirrored box would be inside out
  if (col) C.cols.push(addBox(Math.min(x0, x1), Math.max(x0, x1), Math.min(z0, z1), Math.max(z0, z1), y1, col, null, y0));
}
function propClone(C, name, x, z, ry, s = 1, solid = true, pad = 0, y = 0, paint) {
  const t = TPL[name];
  if (!t) return null;
  const off = centered(name),
    M = new THREE.Matrix4()
      .compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(_up, ry), new THREE.Vector3(s, s, s))
      .multiply(new THREE.Matrix4().makeTranslation(off.x, off.y, off.z));
  for (const p of t.parts) {
    const isPaint = paint && p.mat.name === 'Chassis';
    chunkAddM(C, isPaint ? NYC.paintVC : p.mat, p.geo, M.clone().multiply(p.matrix), isPaint ? paint : undefined);
  }
  const g = { position: new THREE.Vector3(x, y, z) };
  if (solid) {
    const sz = t.box.getSize(new THREE.Vector3()).multiplyScalar(s),
      c = Math.abs(Math.cos(ry)),
      sn = Math.abs(Math.sin(ry)),
      hx = (sz.x * c + sz.z * sn) / 2 + pad,
      hz = (sz.x * sn + sz.z * c) / 2 + pad;
    C.cols.push(addBox(x - hx, x + hx, z - hz, z + hz, sz.y, 'solid'));
  }
  return g;
}
// one skyscraper (plus a set-back tower on the tall ones), facing the avenue
function tower(C, side, za, zb, h, k, i) {
  const x0 = side * ST.walk,
    depth = 22,
    mat = NYC.fac[k % NYC.fac.length];
  box(C, mat, x0, x0 + side * depth, 0, h, za, zb, 'solid');
  box(C, NYC.roof, x0 + side * 0.2, x0 + side * (depth - 0.2), h, h + 1.1, za + 0.2 * Math.sign(zb - za), zb - 0.2 * Math.sign(zb - za)); // parapet
  const fi = k % NYC.fac.length,
    dz = Math.sign(zb - za),
    stone = NYC.trim;
  acUnits(C, side, za, zb, h, fi, i);
  // a projecting cornice under the roof line and a belt course over the shops: what makes an old NYC facade read as stone
  if (fi !== 3) {
    chunkAdd(C, stone, BOX, x0 - side * 0.32, h - 0.35, (za + zb) / 2, 0, 0.64, 0.7, Math.abs(zb - za) + 0.2);
    chunkAdd(C, stone, BOX, x0 - side * 0.18, h - 0.95, (za + zb) / 2, 0, 0.36, 0.25, Math.abs(zb - za));
    chunkAdd(C, stone, BOX, x0 - side * 0.12, 4.72, (za + zb) / 2, 0, 0.24, 0.32, Math.abs(zb - za));
  } else chunkAdd(C, NYC.pole, BOX, x0 - side * 0.1, 4.72, (za + zb) / 2, 0, 0.2, 0.5, Math.abs(zb - za)); // glass tower: steel band
  // fire escapes zig-zag up the brick walk-ups
  if (NYC.brick.has(fi) && TPL.FireEscape && Math.abs(zb - za) > 7 && srand(i, 61) < 0.95) {
    const fz = za + dz * (3 + srand(i, 62) * (Math.abs(zb - za) - 6)),
      floors = Math.min(Math.floor((h - 6) / 10), 1 + (srand(i, 63) < 0.6 ? 1 : 0));
    for (let f = 0; f < floors; f++) lodProp(C, 'FireEscape', x0 - side * 0.68, 5.2 + f * 10, fz, side > 0 ? 0 : Math.PI);
  }
  // a wooden water tank on the roofs of the older, lower buildings
  if (NYC.brick.has(fi) && h < 60 && srand(i, 64) < 0.55)
    waterTower(C, x0 + side * (6 + srand(i, 65) * 8), (za + zb) / 2 + (srand(i, 66) - 0.5) * 3, h + 1.1);
  if (h > 45 && srand(i, 3) < 0.7) {
    const h2 = h + 12 + srand(i, 4) * 40,
      inset = 4 + srand(i, 5) * 3;
    box(
      C,
      NYC.fac[(k + (srand(i, 6) < 0.5 ? 0 : 3)) % NYC.fac.length],
      x0 + side * inset,
      x0 + side * depth,
      h,
      h2,
      za + Math.sign(zb - za) * 2,
      zb - Math.sign(zb - za) * 2,
    );
  }
  // storefront: awning and shop sign
  const len = Math.abs(zb - za),
    zc = (za + zb) / 2;
  for (let n = Math.floor(Math.min(za, zb) / 9.6); n <= Math.floor(Math.max(za, zb) / 9.6); n++) {
    // one sign per shop (three 3.2 m windows), true to what is inside
    const z = (n + 0.5) * 9.6,
      room = Math.min(Math.abs(z - za), Math.abs(z - zb));
    if ((z - za) * (z - zb) > 0 || room < 2.4) continue;
    const id = shopAt(n, side),
      r = id * 3 + (n & 7),
      w = Math.min(room * 2 - 0.6, 6);
    NYC.shops.push([n, side, id]);
    chunkAdd(C, NYC.signMat, BOX, x0 - side * 0.1, 4.0, z, 0, 0.1, 0.56, w, undefined, id);
    if (r % 3 !== 1 && w > 4) chunkAdd(C, NYC.awnMat, BOX, x0 - side * 0.4, 3.4, z, 0, 0.8, 0.06, w, NYC.awn[r % NYC.awn.length]);
  }
}
// ---------- one 40 m block of the avenue ----------
export function buildChunk(i) {
  nycMats();
  const z0 = -i * ST.chunk,
    z1 = z0 - ST.chunk,
    C = { i, z0, z1, group: new THREE.Group(), parts: new Map(), cols: [], items: [] };
  const cross = i % 2 === 1,
    zc = z0 - (ST.chunk - ST.cross); // a cross street fills the far end of odd blocks
  // road, lane markings, sidewalks, curbs
  chunkAdd(C, NYC.road, PLANE_UP, 0, 0, (z0 + z1) / 2, 0, ST.road * 2, 1, ST.chunk);
  chunkAdd(C, NYC.marks, PLANE_UP, 0, 0.01, (z0 + (cross ? zc : z1)) / 2, 0, ST.road * 2, 1, cross ? ST.chunk - ST.cross : ST.chunk);
  for (const s of [-1, 1]) {
    const wz1 = cross ? zc : z1;
    chunkAdd(C, NYC.walk, PLANE_UP, (s * (ST.road + ST.walk)) / 2, 0.005, (z0 + wz1) / 2, 0, ST.walk - ST.road, 1, z0 - wz1);
    chunkAdd(C, NYC.curb, BOX, s * (ST.road + 0.12), 0.06, (z0 + wz1) / 2, 0, 0.24, 0.12, z0 - wz1);
  }
  if (i === 0) {
    // behind the start: a cross street and a solid row of buildings, so looking back shows a city, not the sky photo
    chunkAdd(C, NYC.road, PLANE_UP, 0, 0.002, z0 + ST.cross / 2, 0, 160, 1, ST.cross);
    chunkAdd(C, NYC.zebra, PLANE_UP, 0, 0.012, z0 + ST.xwalk / 2, 0, ST.road * 2, 1, 3.2);
    for (const s of [-1, 1]) {
      chunkAdd(C, NYC.walk, PLANE_UP, s * (ST.walk + 33), 0.004, z0 + ST.xwalk / 2, 0, 66, 1, ST.xwalk);
      trafficLight(C, s, z0 + 0.7, true);
    }
    chunkAdd(C, NYC.walk, PLANE_UP, 0, 0.004, z0 + ST.cross - ST.xwalk / 2, 0, 160, 1, ST.xwalk);
    [
      [-80, -34, 52],
      [-34, -10, 88],
      [-10, 14, 64],
      [14, 40, 110],
      [40, 80, 46],
    ].forEach(([xa, xb, hh], k) => box(C, NYC.fac[(k * 3 + 1) % NYC.fac.length], xa, xb, 0, hh, z0 + ST.cross, z0 + ST.cross + 24));
    C.cols.push(addBox(-80, 80, z0 + ST.cross - 1, z0 + ST.cross + 24, 40, 'solid'));
  }
  if (cross) {
    // the cross street: road out to the sides, crosswalks, corners with lights, a canyon of buildings
    chunkAdd(C, NYC.road, PLANE_UP, 0, 0.002, (zc + z1) / 2, 0, 160, 1, ST.cross);
    for (const zz of [zc - ST.xwalk / 2, z1 + ST.xwalk / 2]) chunkAdd(C, NYC.zebra, PLANE_UP, 0, 0.012, zz, 0, ST.road * 2, 1, 3.2);
    for (const s of [-1, 1]) {
      for (const [za, zb] of [
        [zc, zc - ST.xwalk],
        [z1 + ST.xwalk, z1],
      ]) {
        chunkAdd(C, NYC.walk, PLANE_UP, s * (ST.walk + 33), 0.004, (za + zb) / 2, 0, 66, 1, ST.xwalk);
        chunkAdd(C, NYC.curb, BOX, s * (ST.walk + 33), 0.06, za === zc ? zb : za, 0, 66, 0.12, 0.24);
      }
      chunkAdd(C, NYC.zebra, PLANE_UP, s * (ST.road + (ST.walk - ST.road) / 2), 0.012, (zc + z1) / 2, Math.PI / 2, ST.cross - ST.xwalk * 2, 1, 3.4); // crosswalk over the side street
      for (let k = 0; k < 3; k++) {
        const xa = s * (ST.walk + 22 + k * 18),
          xb = xa + s * 17,
          hh = 30 + srand(i * 3 + k, 11 + s) * 70;
        box(C, NYC.fac[(i + k + (s > 0 ? 2 : 0)) % NYC.fac.length], xa, xb, 0, hh, z1 - 0.5, z1 - 20);
        box(C, NYC.fac[(i + k + 1) % NYC.fac.length], xa, xb, 0, hh * 0.8, zc + 20, zc + 0.5);
      }
      box(C, NYC.fac[(i + 4) % NYC.fac.length], s * 80, s * 100, 0, 60, z1 - 1, zc + 1); // end of the cross street, in the haze
      trafficLight(C, s, zc - 0.7);
      trafficLight(C, s, z1 + 0.7, true);
    }
  }
  // the blocks of buildings along both sides
  for (const s of [-1, 1]) {
    let z = z0;
    const end = cross ? zc : z1;
    let k = 0;
    while (z > end + 0.5) {
      let w = 9 + srand(i * 11 + k, s + 20) * 14;
      if (z - w < end + 6) w = z - end;
      const h = 22 + Math.pow(srand(i * 11 + k, s + 30), 1.6) * 110;
      tower(C, s, z, z - w, h, Math.floor(srand(i * 11 + k, s + 40) * 60), i * 31 + k * 7 + s);
      z -= w;
      k++;
    }
  }
  // street furniture: lamps, hydrants, bins, kiosks, a subway entrance, a sidewalk shed; parked and abandoned cars
  const endZ = cross ? zc : z1;
  for (const s of [-1, 1]) {
    for (let z = z0 - 6 - srand(i, s) * 4; z > endZ + 3; z -= 20) lampPost(C, s, z);
    if (srand(i, 50 + s) < 0.6) {
      const z = z0 - 4 - srand(i, 51 + s) * (z0 - endZ - 8);
      hydrant(C, s * (ST.road + 0.75), z);
    }
    for (let n = 0; n < 2; n++)
      if (srand(i, 52 + s + n * 7) < 0.55) {
        const z = z0 - 3 - srand(i, 53 + s + n * 7) * (z0 - endZ - 6);
        bin(C, s * (ST.road + 0.8), z);
      }
    if (srand(i, 54 + s) < 0.3) {
      const z = z0 - 8 - srand(i, 55 + s) * (z0 - endZ - 16);
      box(C, NYC.dark, s * (ST.walk - 3.2), s * (ST.walk - 1.8), 0, 2.3, z, z - 2.6, 'solid');
      chunkAdd(C, NYC.signMat, BOX, s * (ST.walk - 3.23), 1.98, z - 1.3, 0, 0.05, 0.5, 2.2, undefined, (i + 3) % 16);
    }
    if (srand(i, 56 + s) < 0.22 && i > 0) {
      const z = z0 - 10 - srand(i, 57 + s) * Math.max(1, z0 - endZ - 22);
      subway(C, s, z);
    }
    for (let n = 0; n < 2; n++)
      if (srand(i, 100 + s * 5 + n) < 0.6)
        trashPile(C, s * (ST.road + 0.85), z0 - 5 - srand(i, 101 + s * 5 + n) * (z0 - endZ - 10), i * 97 + s * 13 + n);
    if (srand(i, 110 + s) < 0.55) bodega(C, s, z0 - 6 - srand(i, 111 + s) * (z0 - endZ - 12), i * 41 + s);
    if (TPL.UtilBox && srand(i, 112 + s) < 0.3) {
      const z = z0 - 4 - srand(i, 113 + s) * (z0 - endZ - 8),
        x = s * (ST.walk - 0.4);
      lodProp(C, srand(i, 114) < 0.5 ? 'UtilBox' : 'UtilBox2', x, 0, z, (-s * Math.PI) / 2, 1);
      C.cols.push(addBox(x - 0.3, x + 0.3, z - 0.5, z + 0.5, 1.1, 'solid'));
    }
    if (srand(i, 58 + s) < 0.35 && i > 0) {
      const za = z0 - 4 - srand(i, 59 + s) * Math.max(1, z0 - endZ - 20),
        zb = za - 12;
      shed(C, s, za, zb);
    }
    // parked cars along the kerb
    for (let z = z0 - 5; z > endZ + 4; z -= 7.5)
      if ((i > 0 || window.ASSETS.glb.cars) && srand(i * 5 + Math.round(z), s + 60) < 0.42)
        car(C, s * (ST.road - 1.3), z - srand(i, z) * 2, Math.PI, pickCar(srand(i * 3, z + s)), 0.08);
  }
  if (TPL.Manhole)
    for (let n = 0; n < 2; n++)
      if (srand(i, 120 + n) < 0.7)
        lodProp(C, 'Manhole', (srand(i, 121 + n) - 0.5) * ST.road, -0.055, z0 - 5 - srand(i, 122 + n) * (z0 - endZ - 10), 0, 1.1);
  if (TPL.Barrier && i > 2 && srand(i, 125) < 0.35) {
    // NYPD-style concrete barriers closing a lane
    const z = z0 - 8 - srand(i, 126) * (z0 - endZ - 16),
      x = (srand(i, 127) < 0.5 ? -1 : 1) * (ST.road - 3.2),
      n = 2 + Math.floor(srand(i, 128) * 3);
    for (let k = 0; k < n; k++) lodProp(C, 'Barrier', x, 0, z - k * 1.6, Math.PI / 2, 1);
    C.cols.push(addBox(x - 0.3, x + 0.3, z - (n - 1) * 1.6 - 0.8, z + 0.8, 1.1, 'solid'));
  }
  if (i > 1 && srand(i, 70) < 0.55) {
    // an abandoned taxi across a lane (cover, and something to jump on)
    const z = z0 - 6 - srand(i, 71) * (z0 - endZ - 12),
      x = (srand(i, 72) - 0.5) * (ST.road * 2 - 6);
    car(C, x, z, (srand(i, 73) - 0.5) * 1.2 + (srand(i, 74) < 0.5 ? 0 : Math.PI), pickCar(srand(i, 75)), 0);
  }
  // pickups along the way
  if (i > 0) {
    const pick = (t, x, z) => {
      const before = items.length;
      spawnItem(t, x, z);
      for (let k = before; k < items.length; k++) C.items.push(items[k]);
    };
    if (i === 3) pick('shotgun', 0, z0 - 20);
    if (i === 9) pick('rockets', 0, z0 - 20);
    const r = srand(i, 80);
    if (r < 0.45) pick('ammo', (srand(i, 81) - 0.5) * 10, z0 - 10 - srand(i, 82) * 15);
    if (srand(i, 83) < 0.3) pick('health', (srand(i, 84) - 0.5) * 10, z0 - 12 - srand(i, 85) * 15);
    if (srand(i, 86) < 0.38) pick('armor', (srand(i, 87) - 0.5) * 8, z0 - 14 - srand(i, 88) * 12);
    if (srand(i, 89) < 0.2) pick('nades', (srand(i, 90) - 0.5) * 8, z0 - 14 - srand(i, 91) * 12);
    if (i > 9 && srand(i, 92) < 0.25) pick('rocketammo', (srand(i, 93) - 0.5) * 8, z0 - 14 - srand(i, 94) * 12);
  }
  // merge
  for (const [mat, geos] of C.parts) {
    const g = mergeGeometries(geos, false);
    geos.forEach(x => x.dispose());
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    m.castShadow = !mat.transparent && mat !== NYC.road && mat !== NYC.walk;
    C.group.add(m);
    (C.merged || (C.merged = [])).push(g);
  }
  for (const [key, set] of [
    ['hi', C.hiParts],
    ['lo', C.loParts],
  ]) {
    const G = (C[key] = new THREE.Group());
    C.group.add(G);
    if (!set) continue;
    for (const [mat, geos] of set) {
      const g = mergeGeometries(geos, false);
      geos.forEach(x => x.dispose());
      const m = new THREE.Mesh(g, mat);
      m.receiveShadow = key === 'hi';
      m.castShadow = key === 'hi' && !mat.transparent;
      G.add(m);
      (C.merged || (C.merged = [])).push(g);
    }
  }
  C.hiParts = C.loParts = null;
  C.zc = (C.z0 + C.z1) / 2;
  chunkLod(C);
  C.parts = null;
  world.add(C.group);
  live.chunks.set(i, C);
}
export function chunkLod(C) {
  const near = Math.abs(C.zc - player.z) < 70;
  if (C.hi) {
    C.hi.visible = near;
    C.lo.visible = !near;
  }
}
export function removeChunk(C) {
  world.remove(C.group);
  for (const g of C.merged || []) g.dispose();
  const dead = new Set(C.cols);
  live.colliders = live.colliders.filter(b => !dead.has(b));
  for (const it of C.items) {
    const k = items.indexOf(it);
    if (k >= 0) {
      world.remove(it.obj);
      items.splice(k, 1);
    }
  }
  live.chunks.delete(C.i);
}
function lampPost(C, s, z) {
  const x = s * (ST.road + 0.55);
  chunkAdd(C, NYC.pole, CYL6, x, 3.6, z, 0, 0.09, 7.2, 0.09);
  chunkAdd(C, NYC.pole, BOX, x - s * 1.0, 7.15, z, 0, 2.0, 0.09, 0.09);
  chunkAdd(C, NYC.pole, BOX, x - s * 1.9, 7.05, z, 0, 0.7, 0.16, 0.32);
  chunkAdd(C, NYC.lamp, BOX, x - s * 1.9, 6.95, z, 0, 0.55, 0.04, 0.24);
  chunkAdd(C, NYC.pole, CYL, x, 0.35, z, 0, 0.16, 0.7, 0.16);
  C.cols.push(addBox(x - 0.14, x + 0.14, z - 0.14, z + 0.14, 7, 'post'));
  if (srand(Math.round(z), 99) < 0.25) chunkAdd(C, NYC.street, BOX, x, 3.2, z, 0, 0.04, 0.3, 1.1);
}
function trafficLight(C, s, z, far) {
  // mast pole with the signal head hanging over the avenue
  const x = s * (ST.road + 0.6),
    arm = 4.2,
    y = 5.6;
  chunkAdd(C, NYC.pole, CYL6, x, y / 2, z, 0, 0.11, y, 0.11);
  chunkAdd(C, NYC.pole, BOX, x - (s * arm) / 2, y - 0.1, z, 0, arm, 0.1, 0.1);
  C.cols.push(addBox(x - 0.15, x + 0.15, z - 0.15, z + 0.15, y, 'post'));
  if (TPL.TrafficLight) propClone(C, 'TrafficLight', x - s * (arm - 0.3), z, far ? Math.PI : 0, 1.1, false, 0, y - 1.25);
}
function hydrant(C, x, z) {
  if (TPL.Hydrant2) {
    lodProp(C, 'Hydrant2', x, 0, z, Math.random() * 6.28, 1.05);
    C.cols.push(addBox(x - 0.2, x + 0.2, z - 0.2, z + 0.2, 0.85, 'solid'));
    return;
  }
  if (TPL.Hydrant) {
    propClone(C, 'Hydrant', x, z, 0, 1, true, 0.05);
    return;
  }
  const red = NYC.red;
  chunkAdd(C, red, CYL, x, 0.35, z, 0, 0.16, 0.7, 0.16);
  chunkAdd(C, red, CYL, x, 0.75, z, 0, 0.12, 0.12, 0.12);
  C.cols.push(addBox(x - 0.2, x + 0.2, z - 0.2, z + 0.2, 0.8, 'solid'));
}
function bin(C, x, z) {
  if (TPL.TrashCan) {
    lodProp(C, Math.abs(z * 7) % 3 < 1 ? 'TrashCanRust' : 'TrashCan', x, 0, z, Math.abs(z * 13) % 6.28, 1);
    C.cols.push(addBox(x - 0.32, x + 0.32, z - 0.32, z + 0.32, 0.9, 'solid'));
    return;
  }
  chunkAdd(C, NYC.can, CYL, x, 0.45, z, 0, 0.3, 0.9, 0.3);
  C.cols.push(addBox(x - 0.32, x + 0.32, z - 0.32, z + 0.32, 0.9, 'solid'));
}
function subway(C, s, z) {
  if (TPL.Subway) {
    propClone(C, 'Subway', s * (ST.walk - 3.0), z, 0, 1, true);
    chunkAdd(C, NYC.dark, PLANE_UP, s * (ST.walk - 3.0), 0.02, z, 0, 1.9, 1, 4.6);
    return;
  }
  box(C, NYC.pole, s * (ST.walk - 4), s * (ST.walk - 2), 0, 1.0, z, z - 5, 'solid');
}
function shed(C, s, za, zb) {
  // NYC sidewalk shed: green plywood roof on posts, chimps love perching up there
  const xa = s * (ST.walk - 3.6),
    xb = s * ST.walk;
  box(C, NYC.shed, xa, xb, 3.3, 3.55, za, zb);
  box(C, NYC.shed, xa - s * 0.05, xa + s * 0.05, 3.55, 4.4, za, zb);
  for (let z = za; z >= zb - 0.1; z -= 4) {
    chunkAdd(C, NYC.pole, BOX, xa + s * 0.1, 1.65, z, 0, 0.12, 3.3, 0.12);
    C.cols.push(addBox(xa - 0.1 + s * 0.1, xa + 0.1 + s * 0.1, z - 0.08, z + 0.08, 3.3, 'post'));
  }
  C.cols.push(addBox(Math.min(xa, xb), Math.max(xa, xb), zb, za, 3.55, 'deck', null, 3.3));
  C.perches = C.perches || [];
  C.perches.push([s * (ST.walk - 1.8), (za + zb) / 2, 3.55]);
}
function waterTower(C, x, z, y) {
  for (const [dx, dz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    chunkAdd(C, NYC.pole, BOX, x + dx * 1.3, y + 1.6, z + dz * 1.3, 0, 0.14, 3.2, 0.14);
  chunkAdd(C, NYC.pole, BOX, x, y + 3.25, z, 0, 3.2, 0.12, 3.2);
  chunkAdd(C, NYC.wood, CYL, x, y + 5.1, z, 0, 1.75, 3.6, 1.75);
  chunkAdd(C, NYC.pole, CYL, x, y + 4.0, z, 0, 1.78, 0.08, 1.78);
  chunkAdd(C, NYC.pole, CYL, x, y + 6.1, z, 0, 1.78, 0.08, 1.78);
  chunkAdd(C, NYC.tankRoof, CONE, x, y + 7.45, z, 0, 1.95, 1.1, 1.95);
}
export const CAR_COLS = [0x1c2230, 0x7a1c1c, 0xc8ccd0, 0x2a2c2e, 0x1d3a5a, 0x5a5e62, 0xe8e6e0, 0x101010, 0x3a4048];
export const CAR_PAINT = { Sedan: 'Chassis', CrownVic: 'Material.071', Camry: 'CAMRY', Prius: 'Color.002' };

// ---------- the city behind you ----------
// blocks far behind are taken away again, so a row of towers across the avenue closes the view there, out in the haze
let rear = null;
export function cityBehind(first) {
  if (!rear) {
    rear = new THREE.Group();
    const geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    [
      [-62, -30, 58],
      [-30, -9, 92],
      [-9, 12, 70],
      [12, 34, 112],
      [34, 62, 50],
    ].forEach(([xa, xb, h], k) => {
      const m = new THREE.Mesh(geo, NYC.fac[(k * 3 + 1) % NYC.fac.length]);
      m.scale.set(xb - xa, h, 24);
      m.position.set((xa + xb) / 2, 0, 12);
      rear.add(m);
    });
  }
  if (rear.parent !== world) world.add(rear);
  rear.visible = first > 0; // (the start of the avenue has its own row)
  rear.position.z = -first * ST.chunk + 1;
}
