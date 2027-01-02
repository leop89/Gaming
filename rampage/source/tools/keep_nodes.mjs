// keep only mesh nodes whose name matches a regex, drop the rest, prune, write glb (Unreal-friendly)
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer'; import { prune, dequantize } from '@gltf-transform/functions'; import sharp from 'sharp';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [src, dst, re] = process.argv.slice(2);
const doc = await io.read(src);
const rx = new RegExp(re || '.');
for (const n of doc.getRoot().listNodes()) { if (n.getMesh() && !rx.test(n.getName())) n.setMesh(null); }
for (const a of doc.getRoot().listAnimations()) a.dispose();
await doc.transform(dequantize(), prune());
for (const t of doc.getRoot().listTextures()) {
  const mt = t.getMimeType();
  if (mt === 'image/webp') { const png = await sharp(Buffer.from(t.getImage())).png().toBuffer(); t.setImage(new Uint8Array(png)).setMimeType('image/png'); }
  // keep textures modest: 1K
  const s = t.getSize(); if (s && s[0] > 1024) { const buf = await sharp(Buffer.from(t.getImage())).resize(1024).toFormat(t.getMimeType() === 'image/png' ? 'png' : 'jpeg').toBuffer(); t.setImage(new Uint8Array(buf)); }
}
for (const e of doc.getRoot().listExtensionsUsed()) if (['EXT_texture_webp', 'EXT_meshopt_compression', 'KHR_mesh_quantization'].includes(e.extensionName)) e.dispose();
await io.write(dst, doc);
let v = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) v += p.getAttribute('POSITION').getCount();
console.log(dst.split('/').pop(), 'verts', v);
