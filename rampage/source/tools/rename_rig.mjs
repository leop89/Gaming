import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d = await io.read(process.argv[2]); let n = 0;
for (const node of d.getRoot().listNodes()) { const nm = node.getName(); const r = nm.replace(/^mixamorig\d+:/, 'mixamorig:'); if (r !== nm) { node.setName(r); n++; } }
await io.write(process.argv[3], d); console.log('renamed', n);
