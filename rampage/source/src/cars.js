// Parked cars and the clutter on the pavement.
import * as THREE from 'three';
import { TPL } from './assets.js';
import { addBox, centered } from './world.js';
import { _up } from './ape_body.js';
import { ST, srand, NYC } from './facades.js';
import { chunkAdd, chunkAddM, BOX, CAR_COLS, CAR_PAINT } from './street.js';

// the photo-real cars come with dozens of little untextured materials: fold those into a few shared ones (colour goes in the
// vertex colours) so a block of parked cars stays a handful of draw calls; the car paint gets a clear coat
function prepCars() {
  if (NYC.carsReady) return;
  NYC.carsReady = true;
  NYC.carVC = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 });
  NYC.carChrome = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.9 });
  NYC.carGlass = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.03,
    metalness: 0.1,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    envMapIntensity: 1.6,
  });
  NYC.paintVC = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.45, clearcoat: 1, clearcoatRoughness: 0.06 });
  for (const name of ['Taxi', 'CrownVic', 'NYPD', 'Camry', 'Prius', 'Van', 'BoxTruck'].flatMap(n => [n, n + '_lo'])) {
    const t = TPL[name];
    if (!t) continue;
    const base = name.replace('_lo', '');
    for (const p of t.parts) {
      const m = p.mat,
        nm = m.name || '';
      if (nm === CAR_PAINT[base]) {
        p.paint = true;
        p.col = m.color.clone();
        p.mat = NYC.paintVC;
        continue;
      }
      if (m.map) {
        // textured: keep, but give the body panels a clear coat and fix the glass
        if (m.transparent || m.opacity < 1 || /glass|vitre/i.test(nm)) {
          m.transparent = true;
          m.opacity = Math.min(m.opacity, 0.7);
          m.depthWrite = false;
          m.roughness = 0.03;
          m.metalness = 0.1;
          m.color.multiplyScalar(0.35);
        } else if (/main_frame|Body|Carrosserie|TruckMt/.test(nm)) {
          const pm = new THREE.MeshPhysicalMaterial({
            map: m.map,
            normalMap: m.normalMap,
            metalnessMap: m.metalnessMap,
            roughnessMap: m.roughnessMap,
            color: m.color,
            roughness: Math.min(m.roughness, 0.5),
            metalness: m.metalness,
            clearcoat: 0.9,
            clearcoatRoughness: 0.08,
            name: nm,
          });
          if (base === 'Taxi') pm.color.setRGB(1.0, 0.86, 0.42); // NYC taxi yellow
          p.mat = pm;
          m.dispose && 0;
        }
        continue;
      }
      p.col = m.color.clone();
      if (m.transparent || m.opacity < 1 || /glass|vitre|vidrio|window/i.test(nm)) {
        p.mat = NYC.carGlass;
        p.col.lerp(new THREE.Color(0.02, 0.025, 0.03), 0.6);
      } else if (/luz|light|phare|feux|blinker|lamp|flash/i.test(nm))
        p.mat = NYC.carVC; // lamp lenses: no mirror glints
      else if (m.metalness > 0.6 || /chrom|cromo|alu|rin|jante|disk/i.test(nm)) p.mat = NYC.carChrome;
      else p.mat = NYC.carVC;
    }
    // far versions: every material becomes one shared vertex-coloured one (textures averaged to a colour) = 2 draw calls per block
    if (name.endsWith('_lo'))
      for (const p of t.parts) {
        if (p.mat === NYC.carGlass || p.mat === NYC.paintVC) {
          if (p.mat === NYC.paintVC) p.mat = NYC.carVC;
          continue;
        }
        if (p.mat.map) {
          p.col = avgTex(p.mat.map).multiply(p.mat.color);
          p.mat = /glass|vitre/i.test(p.mat.name) ? NYC.carGlass : NYC.carVC;
        } else if (p.mat === NYC.carChrome) p.mat = NYC.carVC;
      }
    // the same material object is shared by both prepared copies of a template, so swap in one physical material per name
    const seen = NYC.physSeen || (NYC.physSeen = new Map());
    for (const p of t.parts)
      if (p.mat.isMeshPhysicalMaterial && p.mat.name && p.mat !== NYC.paintVC && p.mat !== NYC.carGlass) {
        const k = base + '|' + p.mat.name;
        if (seen.has(k)) p.mat = seen.get(k);
        else seen.set(k, p.mat);
      }
  }
}
// detailed models go in the chunk's near set, their light versions in its far set; updateStreet shows one or the other
function lodAdd(C, kind, M, paint) {
  const keep = C.parts;
  for (const [name, target] of [
    [kind, C.hiParts || (C.hiParts = new Map())],
    [kind + '_lo', C.loParts || (C.loParts = new Map())],
  ]) {
    const t = TPL[name];
    if (!t) continue;
    C.parts = target;
    for (const p of t.parts) chunkAddM(C, p.mat, p.geo, M.clone().multiply(p.matrix), p.paint ? paint : p.col);
  }
  C.parts = keep;
}
export function lodProp(C, name, x, y, z, ry, sc = 1) {
  const off = centered(name),
    M = new THREE.Matrix4()
      .compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(_up, ry), new THREE.Vector3(sc, sc, sc))
      .multiply(new THREE.Matrix4().makeTranslation(off.x, off.y, off.z));
  lodAdd(C, name, M);
}
// ---- photo-scanned street clutter (Poly Haven, CC0): what makes a New York sidewalk look lived in ----
export function trashPile(C, x, z, seed) {
  // black garbage bags piled at the kerb for collection, a box or two, sometimes a rat
  if (!TPL.TrashBag) return;
  const n = 3 + Math.floor(srand(seed, 1) * 6),
    s = Math.sign(x);
  for (let k = 0; k < n; k++) {
    const dx = (srand(seed, 10 + k) - 0.5) * 1.1,
      dz = (srand(seed, 20 + k) - 0.5) * 2.4,
      up = k > 3 && srand(seed, 30 + k) < 0.5 ? 0.3 : 0;
    lodProp(C, 'TrashBag', x + dx, up, z + dz, srand(seed, 40 + k) * 6.28, 0.85 + srand(seed, 50 + k) * 0.35);
  }
  if (TPL.Cardboard && srand(seed, 2) < 0.6) lodProp(C, 'Cardboard', x + s * 0.3, 0, z + 1.4, srand(seed, 3) * 6.28, 1.2);
  if (TPL.Rat && srand(seed, 4) < 0.35) lodProp(C, 'Rat', x - s * 0.7, 0, z - 1.6, srand(seed, 5) * 6.28, 1.4);
  C.cols.push(addBox(x - 0.65, x + 0.65, z - 1.3, z + 1.3, 0.6, 'solid'));
}
export function acUnits(C, side, za, zb, h, fi, seed) {
  // window air conditioners on the older walk-ups
  const o = NYC.facOpt && NYC.facOpt[fi];
  if (!o || !TPL.ACUnit || o.curtain || !o.lintel) return;
  const fh = o.floorH || 3.5,
    ww = o.winW || 2.4,
    x = side * ST.walk - side * 0.2,
    lo = Math.min(za, zb),
    hi = Math.max(za, zb);
  const floors = Math.min(5, Math.floor(h / fh) - 1);
  for (let f = 2; f < floors; f++)
    for (let cz = Math.ceil(lo / ww) * ww + ww / 2; cz < hi - 0.6; cz += ww) {
      if (cz < lo + 0.6 || srand(seed + f * 31, Math.round(cz * 10)) > 0.16) continue;
      lodProp(
        C,
        srand(seed + f, Math.round(cz)) < 0.4 ? 'ACUnitRust' : 'ACUnit',
        x,
        f * fh + (o.wy0 ?? 0.24) * fh - 0.02,
        cz,
        (-side * Math.PI) / 2,
        1.05,
      );
    }
}
export function bodega(C, s, z, seed) {
  // milk crates and a planter out front of a shop, a wet-floor sign by the door
  if (!TPL.Crate) return;
  const x = s * (ST.walk - 0.7);
  const n = 1 + Math.floor(srand(seed, 1) * 4);
  for (let k = 0; k < n; k++)
    lodProp(C, 'Crate', x - s * (k % 2) * 0.35, Math.floor(k / 2) * 0.26, z - (k % 2) * 0.1 - Math.floor(k / 2) * 0.05, srand(seed, 2 + k) * 0.4, 1);
  if (TPL.Planter && srand(seed, 9) < 0.6) lodProp(C, 'Planter', x, 0, z - 2.2, Math.PI / 2, 1);
  if (TPL.WetSign && srand(seed, 10) < 0.3) lodProp(C, 'WetSign', x - s * 0.6, 0, z + 1.2, srand(seed, 11) * 6.28, 1);
}
function avgTex(tex) {
  try {
    const c = document.createElement('canvas');
    c.width = c.height = 8;
    const g = c.getContext('2d');
    g.drawImage(tex.image, 0, 0, 8, 8);
    const d = g.getImageData(0, 0, 8, 8).data;
    let r = 0,
      gg = 0,
      b = 0;
    for (let i = 0; i < d.length; i += 4) {
      r += d[i];
      gg += d[i + 1];
      b += d[i + 2];
    }
    return new THREE.Color(r / 64 / 255, gg / 64 / 255, b / 64 / 255).convertSRGBToLinear();
  } catch (e) {
    return new THREE.Color(0.3, 0.3, 0.3);
  }
}
const PARKED = [
  ['Taxi', 0.34],
  ['CrownVic', 0.12],
  ['Camry', 0.16],
  ['Prius', 0.1],
  ['Van', 0.1],
  ['BoxTruck', 0.06],
  ['NYPD', 0.06],
];
export function pickCar(r) {
  let a = 0;
  for (const [k, w] of PARKED) {
    a += w;
    if (r < a && TPL[k]) return k;
  }
  return TPL.Taxi ? 'Taxi' : 'Sedan';
}
export function car(C, x, z, ry, kind, pad) {
  if (!TPL.Camry) return { position: new THREE.Vector3(x, 0, z) }; // the detailed cars are still downloading: leave the space free, the block is rebuilt when they arrive
  prepCars();
  if (TPL[kind]) {
    const t = TPL[kind],
      off = centered(kind),
      M = new THREE.Matrix4()
        .compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(_up, ry), new THREE.Vector3(1, 1, 1))
        .multiply(new THREE.Matrix4().makeTranslation(off.x, off.y, off.z));
    const paint = new THREE.Color(CAR_COLS[Math.floor(Math.abs(Math.sin(x * 12.9 + z * 78.2)) * CAR_COLS.length)]).convertSRGBToLinear();
    if (kind === 'Sedan') {
      for (const p of t.parts)
        chunkAddM(C, p.mat.name === 'Chassis' ? NYC.paintVC : p.mat, p.geo, M.clone().multiply(p.matrix), p.mat.name === 'Chassis' ? paint : p.col);
    } else lodAdd(C, kind, M, paint);
    const sz = t.box.getSize(new THREE.Vector3()),
      c = Math.abs(Math.cos(ry)),
      sn = Math.abs(Math.sin(ry)),
      hx = (sz.x * c + sz.z * sn) / 2 + pad - 0.12,
      hz = (sz.x * sn + sz.z * c) / 2 + pad;
    const body = addBox(x - hx, x + hx, z - hz, z + hz, Math.min(sz.y, 1.7), 'solid');
    body.car = true;
    C.cols.push(body);
    return { position: new THREE.Vector3(x, 0, z) };
  }
  const col = kind === 'Taxi' ? 0xf2c21a : 0x5a6470;
  const m = NYC['car' + kind] || (NYC['car' + kind] = new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.5 }));
  chunkAdd(C, m, BOX, x, 0.7, z, ry, 1.9, 0.9, 4.6);
  chunkAdd(C, NYC.dark, BOX, x, 1.35, z, ry, 1.7, 0.6, 2.4);
  C.cols.push(addBox(x - 1.1, x + 1.1, z - 2.4, z + 2.4, 1.6, 'solid'));
}
