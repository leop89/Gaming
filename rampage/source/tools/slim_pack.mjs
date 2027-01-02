// the street only needs a handful of the old compound/town/sci-fi props: pull those scenes into one small pack
import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, prune, dedup } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const KEEP = { 'packed2/compound.glb': ['Health', 'ExplodingBarrel', 'TrafficCone', 'Barrier_Single', 'Barrier_Large', 'CardboardBoxes_1', 'CardboardBoxes_2', 'Debris_Papers_1', 'Debris_Papers_2', 'Debris_Papers_3', 'GasCan', 'TrashContainer', 'Pallet'],
  'packed2/guns.glb': ['Grenade'], 'packed2/scifi.glb': ['Prop_Ammo', 'Prop_Ammo_Small', 'Prop_KeyCard'], 'packed3/gear.glb': ['Pistol_G17', 'Shotgun_870', 'RPG7'] };
const out = new Document(); out.createBuffer();
for (const [f, names] of Object.entries(KEEP)) {
  const d = await io.read(f);
  for (const s of d.getRoot().listScenes()) if (!names.includes(s.getName())) { s.listChildren().forEach(c => s.removeChild(c)); s.dispose(); }
  await d.transform(prune());
  mergeDocuments(out, d);
}
const buf = out.getRoot().listBuffers()[0];
out.getRoot().listAccessors().forEach(a => a.setBuffer(buf)); out.getRoot().listBuffers().slice(1).forEach(b => b.dispose());
await out.transform(prune(), dedup());
console.log(out.getRoot().listScenes().map(s => s.getName()).join(' '));
await io.write('packed3/street.glb', out);
