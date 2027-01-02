import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { getBounds } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
for (const f of process.argv.slice(2)) { const d = await io.read(f); const s = d.getRoot().listScenes()[0]; let tris = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) tris += p.getIndices().getCount() / 3;
  console.log(f.split('/').pop(), 'tris', tris, 'top:', s.listChildren().map(n => { const b = getBounds(n); return n.getName() + '(' + b.max.map((v, i) => (v - b.min[i]).toFixed(2)).join('x') + ')'; }).join(' ')); }
