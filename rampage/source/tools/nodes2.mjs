import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer'; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(process.argv[2]);
for (const n of doc.getRoot().listNodes()) { const m=n.getMesh(); if(!m) continue; let v=0; for(const p of m.listPrimitives()) v+=p.getAttribute('POSITION').getCount();
 console.log(n.getName(), v, n.getTranslation().map(x=>x.toFixed(2)).join(','), n.getScale().map(x=>x.toFixed(2)).join(',')); }
