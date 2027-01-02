import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
for (const f of process.argv.slice(2)) {
  const doc = await io.read(f); let tex = 0, geo = 0, anim = 0, maxRes = 0;
  for (const t of doc.getRoot().listTextures()) { tex += t.getImage().byteLength; const s = t.getSize(); if (s) maxRes = Math.max(maxRes, s[0]); }
  for (const a of doc.getRoot().listAccessors()) { const arr = a.getArray(); if (!arr) continue; let inAnim = false; for (const p of a.listParents()) if (p.propertyType === 'AnimationSampler') inAnim = true; if (inAnim) anim += arr.byteLength; else geo += arr.byteLength; }
  console.log(f.split('/').pop().padEnd(22), 'tex', (tex / 1e6).toFixed(1), 'MB (' + doc.getRoot().listTextures().length + ', max ' + maxRes + ')', 'geo', (geo / 1e6).toFixed(1), 'anim', (anim / 1e6).toFixed(1));
}
