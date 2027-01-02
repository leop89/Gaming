import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d = await io.read(process.argv[2]); let t = 0;
for (const x of d.getRoot().listTextures()) { const sz = x.getImage().byteLength; t += sz; const users = x.listParents().filter(p => p.propertyType === 'Material').map(m => m.getName()).join(','); console.log((sz / 1024 | 0) + 'K', x.getSize()?.join('x'), x.getMimeType(), users); }
let a = 0; for (const x of d.getRoot().listAccessors()) a += x.getByteLength(); console.log('tex total', (t / 1e6).toFixed(2), 'MB; geometry', (a / 1e6).toFixed(2), 'MB');
