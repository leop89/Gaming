import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d = await io.read(process.argv[2]); const maxD = +(process.argv[3]||99);
function walk(n, dep) { if (dep>maxD) return; const s=n.getScale(), t=n.getTranslation(); console.log(' '.repeat(dep*2)+n.getName()+(n.getMesh()?' [mesh]':'')+(n.getSkin()?' [skin]':'')+' t='+t.map(v=>v.toFixed(2))+' s='+s.map(v=>v.toFixed(3))); for (const c of n.listChildren()) walk(c, dep+1); }
for (const sc of d.getRoot().listScenes()) for (const n of sc.listChildren()) walk(n, 0);
