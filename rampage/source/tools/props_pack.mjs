// Poly Haven (CC0) street props -> one GLB: each item is a scene (+ a light "_lo" copy), centred on the ground, simplified
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { mergeDocuments, prune, dedup, getBounds, weld, simplify, join, flatten, compactPrimitive } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const SRC = '/home/claude/hd/models/';
const mul = (a, b) => { const r = new Array(16); for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + rr] * b[c * 4 + k]; r[c * 4 + rr] = s; } return r; };
const tris = d => { let t = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += p.getIndices().getCount() / 3; return t; };
// name, file, [top-level nodes], hi tris, lo tris, texture size
const ITEMS = [
  ['ACUnit', 'exterior_aircon_unit', ['exterior_aircon_unit'], 900, 220, 512],
  ['ACUnitRust', 'exterior_aircon_unit', ['exterior_aircon_unit_rusted'], 900, 220, 512],
  ['Hydrant2', 'fire_hydrant', ['fire_hydrant_aged', 'fire_hydrant_cap_01_aged', 'fire_hydrant_cap_02_aged', 'fire_hydrant_cap_03_aged', 'fire_hydrant_chain_aged'], 3000, 400, 512],
  ['TrashCan', 'metal_trash_can', ['metal_trash_can', 'metal_trash_can_lid', 'metal_trash_can_handle_left', 'metal_trash_can_handle_right'], 1800, 300, 512],
  ['TrashCanRust', 'metal_trash_can', ['metal_trash_can_rust', 'metal_trash_can_rust_lid', 'metal_trash_can_rust_handle_left', 'metal_trash_can_rust_handle_right'], 1800, 300, 512],
  ['TrashBag', 'trashbag', null, 1400, 260, 512],
  ['Cardboard', 'cardboard_box_01', null, 500, 80, 512],
  ['Crate', 'plastic_crate_01', null, 1500, 200, 512],
  ['Planter', 'planter_box_01', null, 1500, 250, 512],
  ['UtilBox', 'utility_box_01', null, 4404, 300, 512],
  ['UtilBox2', 'utility_box_02', null, 3000, 300, 512],
  ['WetSign', 'WetFloorSign_01', null, 228, 228, 256],
  ['Manhole', 'water_manhole_cover', null, 1500, 150, 512],
  ['Barrier', 'concrete_road_barrier_02', null, 2500, 350, 512],
  ['Rat', 'street_rat', null, 700, 120, 256],
];
const out = new Document(); out.createBuffer();
for (const [name0, file, keep, hiT, loT, texMax] of ITEMS) for (const lo of [false, true]) {
  const name = name0 + (lo ? '_lo' : '');
  const doc = await io.read(SRC + file + '/' + file + '.gltf');
  const src = doc.getRoot().listScenes()[0]; src.setName(name);
  for (const c of src.listChildren()) if (keep && !keep.includes(c.getName())) src.removeChild(c);
  if (name0 === 'TrashCan') src.traverse(n => { if (n.getName() === 'metal_trash_can_lid') n.setTranslation([0.5, 0.943, 0]).setRotation([0, 0, 0, 1]); });   // lid on (the rusty one keeps it knocked off)
  const nodes = []; src.traverse(n => { if (n.getMesh()) nodes.push([n, n.getWorldMatrix()]); });
  const root = doc.createNode(name); for (const [n, M] of nodes) root.addChild(doc.createNode(n.getName()).setMesh(n.getMesh()).setMatrix(M));
  for (const c of src.listChildren()) src.removeChild(c); src.addChild(root);
  await doc.transform(prune());
  const b = getBounds(src), c = [(b.min[0] + b.max[0]) / 2, b.min[1], (b.min[2] + b.max[2]) / 2];
  for (const ch of root.listChildren()) { const m = ch.getMatrix(); m[12] -= c[0]; m[13] -= c[1]; m[14] -= c[2]; ch.setMatrix(m); }
  await doc.transform(flatten(), join({ keepNamed: false }), weld({}));
  const t0 = tris(doc), target = lo ? loT : hiT;
  if (t0 > target * 1.1) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: target / t0, error: lo ? 0.05 : 0.01, lockBorder: false }));
  if (tris(doc) > target * 1.6) for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {     // still too heavy: topology-free reduction
    const I = p.getIndices(), P = p.getAttribute('POSITION'), idx = new Uint32Array(I.getArray()), pos = new Float32Array(P.getCount() * 3);
    for (let i = 0; i < P.getCount(); i++) pos.set(P.getElement(i, []), i * 3);
    const want = Math.max(3, Math.floor(idx.length * target / tris(doc) / 3) * 3); const [res] = MeshoptSimplifier.simplifySloppy(idx, pos, 3, null, want, 0.05); I.setArray(new Uint32Array(res)); compactPrimitive(p);
  }
  for (const t of doc.getRoot().listTextures()) { t.setName(name0 + '_' + t.getName()); t.setExtras({ max: lo ? 128 : texMax }); }
  const b2 = getBounds(src);
  console.log(name.padEnd(14), 'size', b2.max.map((v, i) => (v - b2.min[i]).toFixed(2)).join(' x '), 'tris', t0, '->', tris(doc));
  mergeDocuments(out, doc);
}
const buf = out.getRoot().listBuffers()[0];
out.getRoot().listAccessors().forEach(a => a.setBuffer(buf)); out.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
await out.transform(prune(), dedup());
out.createExtension(EXTTextureWebP).setRequired(true);
for (const t of out.getRoot().listTextures()) { const mx = (t.getExtras() || {}).max || 512; const img = await sharp(Buffer.from(t.getImage())).resize(mx, mx, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer(); t.setImage(new Uint8Array(img)).setMimeType('image/webp'); }
await out.transform(dedup());
await io.write('/home/claude/build3d/packed3/props.glb', out);
console.log('written');
