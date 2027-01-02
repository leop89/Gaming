import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions'; import { prune, dedup } from '@gltf-transform/functions';
import sharp from 'sharp';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('/home/claude/prim/voltG/scene.gltf');
await doc.transform(prune(), dedup());
doc.createExtension(EXTTextureWebP).setRequired(true);
for (const t of doc.getRoot().listTextures()) { const img = await sharp(Buffer.from(t.getImage())).resize(1024, 1024, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer(); t.setImage(new Uint8Array(img)).setMimeType('image/webp'); }
for (const m of doc.getRoot().listMaterials()) console.log('mat', m.getName(), m.getRoughnessFactor(), m.getMetallicFactor());
for (const a of doc.getRoot().listAnimations()) console.log('anim', a.getName());
await io.write('/home/claude/build3d/packed3/Gorilla.glb', doc);
