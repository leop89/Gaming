import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS); const doc = await io.read(process.argv[2]);
for (const sc of doc.getRoot().listScenes()) if (sc.getName().startsWith(process.argv[3])) { console.log('scene', sc.getName()); sc.traverse(n => { if (n.getMesh()) console.log('  ', n.getName(), n.getTranslation().map(v=>+v.toFixed(2)), n.getMesh().listPrimitives().map(p=>p.getAttribute('POSITION').getCount())); }); }
