// first-person arms + weapon packs -> small GLBs (webp textures, fixed stray weights, pistol textured)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { prune, dedup, resample, mergeDocuments } from '@gltf-transform/functions';
import sharp from 'sharp';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
async function webp(doc) {
  doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const t of doc.getRoot().listTextures()) {
    const mats = t.listParents().filter(p => p.propertyType === 'Material');
    const isColor = mats.some(m => m.getBaseColorTexture() === t);
    const img = await sharp(Buffer.from(t.getImage())).resize(isColor ? 1024 : 512, isColor ? 1024 : 512, { fit: 'inside' }).webp({ quality: isColor ? 82 : 75 }).toBuffer();
    t.setImage(new Uint8Array(img)).setMimeType('image/webp');
  }
}
function fixStray(doc, meshName, jointName) {     // vertices bound to the root joint fly off as long spikes
  const sk = doc.getRoot().listSkins()[0], joints = sk.listJoints(), ji = joints.findIndex(j => j.getName() === jointName), root = joints.findIndex(j => j.getName() === '_rootJoint');
  for (const m of doc.getRoot().listMeshes()) if (m.getName() === meshName) for (const p of m.listPrimitives()) {
    const J = p.getAttribute('JOINTS_0'), W = p.getAttribute('WEIGHTS_0'); let n = 0;
    for (let i = 0; i < J.getCount(); i++) { const j = J.getElement(i, []), w = W.getElement(i, []); if (j.some((x, k) => x === root && w[k] > 0) || w.reduce((a, b) => a + b, 0) < 0.5) { J.setElement(i, [ji, 0, 0, 0]); W.setElement(i, [1, 0, 0, 0]); n++; } }
    console.log('fixed', n, 'stray verts in', meshName);
  }
}
const rifle = await io.read('/home/claude/fps/rifle.glb');
fixStray(rifle, 'ACRRifle_Pmag_0', 'Pmag_061');
// the pistol pack ships untextured: borrow the rifle pack's arms material (same arms mesh), paint the pistol
const pistol = await io.read('/home/claude/fps/pistol.glb');
{
  const armsSrc = rifle.getRoot().listMaterials().find(m => m.getName() === 'arms');
  const tmp = await io.read('/home/claude/fps/rifle.glb');
  // copy the arms textures into the pistol doc
  const map = mergeDocuments(pistol, tmp);
  const copied = map.get(tmp.getRoot().listMaterials().find(m => m.getName() === 'arms'));
  for (const m of pistol.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
    if (m.getName() === 'arms_arms_0') p.setMaterial(copied);
  }
  // drop everything else that came across from the rifle doc
  for (const s of pistol.getRoot().listScenes().slice(1)) s.dispose();
  for (const a of pistol.getRoot().listAnimations()) if (!/Pistol/.test(a.getName())) a.dispose();
  const paint = (meshName, col, metal, rough) => { for (const m of pistol.getRoot().listMeshes()) if (m.getName() === meshName) for (const p of m.listPrimitives()) p.setMaterial(pistol.createMaterial(meshName).setBaseColorFactor([...col, 1]).setMetallicFactor(metal).setRoughnessFactor(rough)); };
  paint('xd_frame_Material_0', [0.02, 0.02, 0.022], 0.05, 0.62);     // polymer frame
  paint('xd_frame.001_Material_0', [0.035, 0.035, 0.038], 0.8, 0.38); // steel slide
  paint('xd_frame.002_Material_0', [0.025, 0.025, 0.027], 0.6, 0.45); // magazine
  const buf = pistol.getRoot().listBuffers()[0]; pistol.getRoot().listAccessors().forEach(a => a.setBuffer(buf)); pistol.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
}
const shotgun = await io.read('/home/claude/fps/shotgun.glb');
for (const [doc, name] of [[rifle, 'fps_rifle'], [pistol, 'fps_pistol'], [shotgun, 'fps_shotgun']]) {
  await doc.transform(resample({ tolerance: 0.0002 }), prune(), dedup());
  await webp(doc);
  await io.write(`/home/claude/build3d/packed3/${name}.glb`, doc);
  console.log(name, doc.getRoot().listAnimations().map(a => a.getName()).join(', '));
}
