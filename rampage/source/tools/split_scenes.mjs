import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { prune } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS); const [src, outDir] = process.argv.slice(2);
const names = (await io.read(src)).getRoot().listScenes().map(s => s.getName()).filter(n => !n.endsWith('_lo'));
for (const n of names) { const d = await io.read(src); for (const s of d.getRoot().listScenes()) if (s.getName() !== n) { s.listChildren().forEach(c => s.removeChild(c)); s.dispose(); } d.getRoot().setDefaultScene(d.getRoot().listScenes()[0]); await d.transform(prune()); await io.write(`${outDir}/SM_${n}.glb`, d); }
console.log(names.join(' '));
