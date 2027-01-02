// Realistic guns + hats -> one GLB, one scene per item, world transforms baked, skins removed
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { mergeDocuments, prune, dedup, getBounds, quantize } from '@gltf-transform/functions';
import sharp from 'sharp';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const ITEMS = [['Taxi', 'nyc_taxi'], ['Sedan', 'sedan'], ['TrafficLight', 'nyc_traffic_light'], ['Hydrant', 'nyc_hydrant'], ['Subway', 'subway_entrance']];
const ROT = {};
const LEN = JSON.parse(process.argv[2] || '{}');   // real lengths in metres
const RPGCOL = { 'Material': [0.025, 0.027, 0.025, 0.75], 'Material.003': [0.13, 0.05, 0.018, 0], 'Material.002': [0.03, 0.03, 0.028, 0.8], 'Material.009': [0.05, 0.022, 0.01, 0],
  'Material.006': [0.035, 0.045, 0.018, 0.2], 'Material.005': [0.03, 0.03, 0.02, 0.4], 'Material.001': [0.03, 0.03, 0.03, 0.8], 'Material.004': [0.01, 0.01, 0.01, 0.5] };      // per-item extra rotation (euler degrees) to put the barrel along -x
const mul = (a, b) => { const r = new Array(16); for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + rr] * b[c * 4 + k]; r[c * 4 + rr] = s; } return r; };
function euler(x, y, z) { const d = Math.PI / 180, cx = Math.cos(x * d), sx = Math.sin(x * d), cy = Math.cos(y * d), sy = Math.sin(y * d), cz = Math.cos(z * d), sz = Math.sin(z * d);
  const Rx = [1,0,0,0, 0,cx,sx,0, 0,-sx,cx,0, 0,0,0,1], Ry = [cy,0,-sy,0, 0,1,0,0, sy,0,cy,0, 0,0,0,1], Rz = [cz,sz,0,0, -sz,cz,0,0, 0,0,1,0, 0,0,0,1]; return mul(Rz, mul(Ry, Rx)); }
const out = new Document(); out.createBuffer();
for (const [name, file] of ITEMS) {
  const doc = await io.read('/home/claude/nyc/' + file + '.glb');
  doc.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
  const src = doc.getRoot().listScenes()[0];
  const scene = doc.createScene(name), root = doc.createNode(name); scene.addChild(root);
  const R = ROT[name] ? euler(...ROT[name]) : euler(0, 0, 0);
  const lod = n => { for (let q = n; q; q = q.getParentNode && q.getParentNode()) if (/LOD[1-9]/.test(q.getName())) return true; return false; };
  src.traverse(n => {
    const mesh = n.getMesh(); if (!mesh || lod(n)) return;
    if (name === 'Subway' && /sidewalk|steps|Rails|Wall|ceiling/i.test(n.getName())) return;
    const skin = n.getSkin();
    if (skin) {      // bake the rest pose into the vertices (rigid parts: weighted joint matrices)
      const joints = skin.listJoints(), ibm = skin.getInverseBindMatrices();
      const JM = joints.map((j, i) => mul(j.getWorldMatrix(), ibm.getElement(i, [])));
      for (const p of mesh.listPrimitives()) {
        const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), J = p.getAttribute('JOINTS_0'), W = p.getAttribute('WEIGHTS_0');
        for (let i = 0; i < P.getCount(); i++) {
          const j = J.getElement(i, []), w = W.getElement(i, []), v = P.getElement(i, []), nn = N ? N.getElement(i, []) : null;
          const o = [0, 0, 0], on = [0, 0, 0];
          for (let k = 0; k < 4; k++) { if (!w[k]) continue; const M = JM[j[k]];
            for (let r = 0; r < 3; r++) { o[r] += w[k] * (M[r] * v[0] + M[4 + r] * v[1] + M[8 + r] * v[2] + M[12 + r]); if (nn) on[r] += w[k] * (M[r] * nn[0] + M[4 + r] * nn[1] + M[8 + r] * nn[2]); } }
          P.setElement(i, o); if (nn) { const l = Math.hypot(...on) || 1; N.setElement(i, on.map(x => x / l)); }
        }
      }
      for (const p of mesh.listPrimitives()) for (const sem of ['JOINTS_0', 'WEIGHTS_0']) p.setAttribute(sem, null);
      n.setSkin(null);
      root.addChild(doc.createNode(n.getName()).setMesh(mesh).setMatrix(R));
      return;
    }
    root.addChild(doc.createNode(n.getName()).setMesh(mesh).setMatrix(mul(R, n.getWorldMatrix())));
  });
  for (const s of doc.getRoot().listSkins()) s.dispose();
  src.dispose();
  // re-centre: origin at the middle of the item
  const b = getBounds(scene), c = b.min.map((v, i) => (v + b.max[i]) / 2);
  for (const ch of root.listChildren()) { const m = ch.getMatrix(); m[12] -= c[0]; m[13] -= c[1]; m[14] -= c[2]; ch.setMatrix(m); }
  if (LEN[name]) { const L = Math.max(b.max[0] - b.min[0], b.max[2] - b.min[2]), k = LEN[name] / L; for (const ch of root.listChildren()) { const m = ch.getMatrix(); for (let i = 0; i < 15; i++) m[i] *= k; ch.setMatrix(m); } }
  if (name === 'RPG7') for (const m of doc.getRoot().listMaterials()) { const c = RPGCOL[m.getName()]; if (c) m.setBaseColorFactor([c[0], c[1], c[2], 1]).setMetallicFactor(c[3]).setRoughnessFactor(0.55); }
  if (name === 'Pistol_G17') for (const m of doc.getRoot().listMaterials()) { const lum = m.getBaseColorFactor()[0]; m.setBaseColorFactor(lum > 0.15 ? [0.03, 0.03, 0.032, 1] : [0.012, 0.012, 0.014, 1]).setMetallicFactor(lum > 0.15 ? 0.7 : 0.1).setRoughnessFactor(lum > 0.15 ? 0.4 : 0.6).setEmissiveFactor([0, 0, 0]).setEmissiveTexture(null); }
  const b2 = getBounds(scene);
  console.log(name.padEnd(12), 'size', b2.max.map((v, i) => (v - b2.min[i]).toFixed(3)).join(' x '));
  await doc.transform(prune());
  mergeDocuments(out, doc);
}
const buf = out.getRoot().listBuffers()[0];
out.getRoot().listAccessors().forEach(a => a.setBuffer(buf)); out.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
await out.transform(prune(), dedup());
out.createExtension(EXTTextureWebP).setRequired(true);
for (const t of out.getRoot().listTextures()) { const img = await sharp(Buffer.from(t.getImage())).resize(1024, 1024, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer(); t.setImage(new Uint8Array(img)).setMimeType('image/webp'); }
await io.write('/home/claude/build3d/packed3/nyc.glb', out);
