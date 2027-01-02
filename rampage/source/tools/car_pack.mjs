// Realistic vehicles (+ fire escape) -> one GLB, one scene per item, transforms baked, simplified, textures to webp
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { mergeDocuments, prune, dedup, getBounds, weld, simplify, join, flatten, compactPrimitive } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const SRC = '/home/claude/real/cars/';
// name, folder, size (m), measured axis ('len' = longest horizontal, 'h' = height), extra Y rotation (deg), target tris
const ITEMS = JSON.parse(process.argv[2]);
const mul = (a, b) => { const r = new Array(16); for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + rr] * b[c * 4 + k]; r[c * 4 + rr] = s; } return r; };
const rotY = d => { const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; };
const out = new Document(); out.createBuffer();
const JOBS = []; for (const it of ITEMS) { JOBS.push(it); const lo = it.slice(); lo[0] = it[0] + '_lo'; lo[5] = it[8] || 2500; lo[7] = 'sloppy'; JOBS.push(lo); }
for (const [name, folder, size, axis, ry, target, texMax, err] of JOBS) {
  const doc = await io.read(SRC + folder + '/scene.gltf');
  const src = doc.getRoot().listScenes()[0];
  src.setName(name);
  // bake every mesh node's world matrix (with the extra rotation) and hang it straight under the scene
  const R = rotY(ry || 0), nodes = [];
  src.traverse(n => { if (n.getMesh()) nodes.push([n, mul(R, n.getWorldMatrix())]); });
  const root = doc.createNode(name); 
  for (const [n, M] of nodes) root.addChild(doc.createNode(n.getName()).setMesh(n.getMesh()).setMatrix(M));
  for (const c of src.listChildren()) src.removeChild(c);
  src.addChild(root);
  await doc.transform(prune());
  const b = getBounds(src), c = [(b.min[0] + b.max[0]) / 2, b.min[1], (b.min[2] + b.max[2]) / 2];
  const L = axis === 'h' ? b.max[1] - b.min[1] : Math.max(b.max[0] - b.min[0], b.max[2] - b.min[2]), k = size / L;
  for (const ch of root.listChildren()) { const m = ch.getMatrix(); m[12] -= c[0]; m[13] -= c[1]; m[14] -= c[2]; const S = [k,0,0,0, 0,k,0,0, 0,0,k,0, 0,0,0,1]; ch.setMatrix(mul(S, m)); }
  await doc.transform(flatten(), join({ keepNamed: false }), weld({}));
  let tris = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) tris += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3;
  if (target && tris > target) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: target / tris, error: typeof err === 'number' ? err : 0.004, lockBorder: false }));
  if (err === 'sloppy') for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
    const I = p.getIndices(), P = p.getAttribute('POSITION'); const idx = new Uint32Array(I.getArray()), pos = new Float32Array(P.getCount() * 3);
    for (let i = 0; i < P.getCount(); i++) { const v = P.getElement(i, []); pos.set(v, i * 3); }
    const want = Math.max(3, Math.floor(idx.length * target / tris / 3) * 3);
    const [res] = MeshoptSimplifier.simplifySloppy(idx, pos, 3, null, want, 0.02);
    I.setArray(new Uint32Array(res)); compactPrimitive(p);
  }
  let t2 = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) t2 += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3;
  for (const t of doc.getRoot().listTextures()) { t.setName(name.replace('_lo', '') + '_' + t.getName()); t.setExtras({ max: texMax || 1024 }); }
  const b2 = getBounds(src);
  console.log(name.padEnd(11), 'size', b2.max.map((v, i) => (v - b2.min[i]).toFixed(2)).join(' x '), 'tris', tris, '->', t2, 'mats', doc.getRoot().listMaterials().length);
  mergeDocuments(out, doc);
}
const buf = out.getRoot().listBuffers()[0];
out.getRoot().listAccessors().forEach(a => a.setBuffer(buf)); out.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
await out.transform(prune(), dedup());
out.createExtension(EXTTextureWebP).setRequired(true);
for (const t of out.getRoot().listTextures()) { const mx = (t.getExtras() || {}).max || 1024; const img = await sharp(Buffer.from(t.getImage())).resize(mx, mx, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer(); t.setImage(new Uint8Array(img)).setMimeType('image/webp'); }
await io.write('/home/claude/build3d/packed3/cars.glb', out);
console.log('written');
