// Restructures the downloaded jungle models into one GLB with one named scene per plant/rock,
// pivot at the plant's base, simplified meshes and webp textures.
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { EXTTextureWebP } from '@gltf-transform/extensions';
import { mergeDocuments, prune, dedup, quantize, simplifyPrimitive, weld, getBounds } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
const mat4 = {
  create: () => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1],
  fromTranslation: (o, v) => { const m = mat4.create(); m[12] = v[0]; m[13] = v[1]; m[14] = v[2]; return m; },
  multiply: (o, a, b) => { const r = new Array(16); for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + rr] * b[c * 4 + k]; r[c * 4 + rr] = s; } return r; },
};
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const R = '/home/claude/jungle/raw/';
// [scene name, file, node name (or null = whole file), simplify ratio]
const PLANTS = [
  ['Palm_A', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Palm_B081', 0.6], ['Palm_B', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Palm_B082', 0.6], ['Palm_C', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Palm_B083', 0.6],
  ['Banana_A', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Banana_B091', 1], ['Banana_B', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Banana_B092', 1],
  ['Fern_A', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Fern_B051', 0.3], ['Fern_B', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Fern_B052', 0.5], ['Fern_C', 'tropical_plants_pack_m02p.glb', 'SM_MZRa_Fern_B053', 0.5],
  ['Monstera_A', 'tropical_plants_pack_m02p.glb', 'tree.007SM_MZRa_Monstera_B072', 0.6], ['Monstera_B', 'tropical_plants_pack_m02p.glb', 'tree.006SM_MZRa_Monstera_B071', 0.6],
  ['Monstera_C', 'tropical_plants_pack_m02p.glb', 'tree.003SM_MZRa_Monstera_B073', 0.6], ['Monstera_D', 'tropical_plants_pack_m02p.glb', 'tree.002SM_MZRa_Monstera_B074', 0.6],
  ...[1, 2, 3, 4, 5].map(i => ['Broadleaf_' + i, 'broadleaf_plants_pack_gameready_lods.glb', `Broadleaf_plant_00${i}_LOD0`, 1]),
  ['Coconut', 'coconut_palm.glb', null, 0.7], ['BananaTree', 'banana_plant.glb', null, 1], ['CurlyPalm', 'curly_palm.glb', null, 0.8],
  ['JungleTree', 'jungle_tree.glb', null, 0.45],
  ['Bamboo_A', 'free_bamboo_set.glb', 'bambooBlock.008_21', 0.7], ['Bamboo_B', 'free_bamboo_set.glb', 'bambooBlock.011_18', 0.7], ['Bamboo_C', 'free_bamboo_set.glb', 'bambooBlock.013_16', 0.7],
  ['Bamboo_D', 'free_bamboo_set.glb', 'bambooBlock.015_14', 0.7], ['Bamboo_E', 'free_bamboo_set.glb', 'bambooBlock.016_13', 0.7],
  ...['a', 'b', 'c', 'd'].map(s => ['Fern2_' + s, 'ph/fern_02/fern_02.gltf', 'fern_02_' + s, 0.6]),
  ...['a', 'b', 'c', 'd', 'e'].map(s => ['Calathea_' + s, 'ph/calathea_orbifolia_01/calathea_orbifolia_01.gltf', 'calathea_orbifolia_01_' + s, 0.3]),
  ...['01_a', '01_b', '01_c', '04_d', '05_e', '06_f'].map(s => ['Anthurium_' + s.slice(-1), 'ph/anthurium_botany_01/anthurium_botany_01.gltf', 'anthurium_botany_' + s, 0.12]),
  ...[1, 2, 3, 4, 5, 6].map(i => ['Rock_' + i, 'ph/rock_moss_set_01/rock_moss_set_01.gltf', 'rock_moss_set_01_rock0' + i, 0.12]),
  ['Stump', 'ph/tree_stump_01/tree_stump_01.gltf', 'tree_stump_01', 0.06],
];
const files = [...new Set(PLANTS.map(p => p[1]))];
const out = new Document(); out.createBuffer();
let total = 0;
for (const f of files) {
  const doc = await io.read(R + f);
  doc.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
  const src = doc.getRoot().listScenes()[0];
  const byName = new Map(); src.traverse(n => byName.set(n.getName(), n));
  const done = new Set();
  for (const [name, , nodeName, ratio] of PLANTS.filter(p => p[1] === f)) {
    const plant = nodeName ? byName.get(nodeName) : null;
    if (nodeName && !plant) throw new Error('missing node ' + nodeName + ' in ' + f);
    const pivot = plant ? plant.getWorldMatrix().slice(12, 15) : [0, 0, 0];
    const inv = mat4.fromTranslation(mat4.create(), pivot.map(v => -v));
    const scene = doc.createScene(name), root = doc.createNode(name);
    scene.addChild(root);
    let tris = 0;
    const visit = n => {
      const mesh = n.getMesh();
      if (mesh && !/Man ref|Ground|Circle|Billboard/.test(n.getName())) {
        if (!done.has(mesh) && ratio < 1) {
          for (const p of mesh.listPrimitives()) { simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio, error: name === 'JungleTree' ? 0.03 : 0.004, lockBorder: name !== 'JungleTree' }); }
          done.add(mesh);
        }
        for (const p of mesh.listPrimitives()) tris += p.getIndices().getCount() / 3;
        const m = mat4.multiply(mat4.create(), inv, n.getWorldMatrix());
        root.addChild(doc.createNode(n.getName()).setMesh(mesh).setMatrix(Array.from(m)));
      }
      n.listChildren().forEach(visit);
    };
    if (plant) visit(plant); else src.listChildren().forEach(visit);
    const b = getBounds(scene);
    console.log(name.padEnd(14), 'tris', String(tris | 0).padStart(6), 'size', b.max.map((v, i) => (v - b.min[i]).toFixed(2)).join(' x '), 'minY', b.min[1].toFixed(2));
    total += tris;
  }
  src.dispose();
  await doc.transform(prune());
  mergeDocuments(out, doc);
}
// one buffer
const buf = out.getRoot().listBuffers()[0];
out.getRoot().listAccessors().forEach(a => a.setBuffer(buf));
out.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
await out.transform(prune(), dedup());
// textures: big trees/rocks keep 1024 px, small plants get 512 px
out.createExtension(EXTTextureWebP).setRequired(true);
// occlusion maps aren't needed; normal and roughness maps can be smaller than the colour
for (const m of out.getRoot().listMaterials()) { m.setOcclusionTexture(null); if (m.getAlphaMode() !== 'OPAQUE') m.setMetallicRoughnessTexture(null); }
await out.transform(prune());
for (const t of out.getRoot().listTextures()) {
  const mats = t.listParents().filter(p => p.propertyType === 'Material');
  const users = mats.map(m => m.getName()).join(',');
  const isColor = mats.some(m => m.getBaseColorTexture() === t), isNormal = mats.some(m => m.getNormalTexture() === t);
  const small = /Broadleaf|fern_02|calathea|anthurium|Banana_B09|Monstera|Fern_B05|Tree_[1-4]Mat|bamboo/i.test(users) && !/Palm/.test(users);
  const max = isColor ? (small ? 512 : 1024) : isNormal ? (small ? 256 : 512) : 256;
  const img = await sharp(Buffer.from(t.getImage())).resize(max, max, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  t.setImage(new Uint8Array(img)).setMimeType('image/webp');
}
await out.transform(quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
await io.write('/home/claude/build3d/packed3/jungle.glb', out);
console.log('total tris', total | 0);
