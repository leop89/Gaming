import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { prune, dedup, simplifyPrimitive, weld, resample, quantize } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('/home/claude/ranger/leonard_anim.glb');
await doc.transform(weld());
let tris = 0;
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
  const r = /Body/.test(m.getName()) ? 0.35 : /Hair/.test(m.getName()) ? 0.3 : /Eyelash/.test(m.getName()) ? 1 : 0.35;
  if (r < 1) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: r, error: 0.01, lockBorder: true });
  tris += p.getIndices().getCount() / 3;
}
console.log('tris', tris);
await doc.transform(resample({ tolerance: 0.0005 }), prune(), dedup());
doc.createExtension(EXTTextureWebP).setRequired(true);
for (const t of doc.getRoot().listTextures()) {
  const mats = t.listParents().filter(p => p.propertyType === 'Material');
  const isColor = mats.some(m => m.getBaseColorTexture() === t);
  const max = isColor ? 1024 : 512;
  const img = await sharp(Buffer.from(t.getImage())).resize(max, max, { fit: 'inside' }).webp({ quality: 82 }).toBuffer();
  t.setImage(new Uint8Array(img)).setMimeType('image/webp');
}
await doc.transform(quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
await io.write('/home/claude/build3d/packed3/Ranger.glb', doc);
