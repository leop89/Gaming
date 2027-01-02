import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { prune } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS), d = await io.read('packed3/Ranger.glb'), R = d.getRoot();
for (const n of R.listNodes()) if (n.getMesh()) n.dispose(); for (const m of R.listMeshes()) m.dispose(); for (const s of R.listSkins()) s.dispose(); for (const m of R.listMaterials()) m.dispose(); for (const t of R.listTextures()) t.dispose();
await d.transform(prune({ keepLeaves: true })); await io.write('packed3/CitizenClips.glb', d); console.log(R.listAnimations().map(a => a.getName()), R.listNodes().length);
