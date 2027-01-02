import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { prune, dedup, simplifyPrimitive, weld, resample, quantize } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('/home/claude/jungle/raw/male_chimpanzee_hairless_rigged_animated.glb');
const RATIO = { ChimpBody_v5: 0.32, ChimpHead_v5: 0.3, ChimpMouth_v5: 0.3, ChimpEye_v3: 0.12, ChimpTongue_v5: 0.15 };
await doc.transform(weld());
let tris = 0;
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
  const r = RATIO[p.getMaterial().getName()] || 0.3;
  simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: r, error: 0.01, lockBorder: true });
  tris += p.getIndices().getCount() / 3;
}
console.log('tris', tris);
await doc.transform(resample({ tolerance: 0.0005 }), prune(), dedup());
doc.createExtension(EXTTextureWebP).setRequired(true);
for (const t of doc.getRoot().listTextures()) {
  const users = t.listParents().filter(p => p.propertyType === 'Material').map(m => m.getName()).join(',');
  const max = /Body|Head/.test(users) ? 1024 : 256;
  const img = await sharp(Buffer.from(t.getImage())).resize(max, max, { fit: 'inside' }).webp({ quality: 82 }).toBuffer();
  t.setImage(new Uint8Array(img)).setMimeType('image/webp');
}
await doc.transform(quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
await io.write('/home/claude/build3d/packed3/Chimp.glb', doc);
