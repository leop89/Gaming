import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { getBounds } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(process.argv[2]);
for (const s of doc.getRoot().listScenes()) { const b = getBounds(s); console.log(s.getName(), b.max.map((v,i)=>(v-b.min[i]).toFixed(2)).join(' x ')); }
