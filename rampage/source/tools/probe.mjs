import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { getBounds } from '@gltf-transform/functions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d = await io.read(process.argv[2]); const depth = +(process.argv[3] || 3);
function tris(n) { let t = 0; n.traverse(c => { const m = c.getMesh(); if (m) for (const p of m.listPrimitives()) t += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3; }); return t; }
function mats(n) { const s = new Set(); n.traverse(c => { const m = c.getMesh(); if (m) for (const p of m.listPrimitives()) s.add(p.getMaterial()?.getName()); }); return [...s].join(','); }
function at(n, dep) { if (dep === depth) { const b = getBounds(n); console.log(n.getName().padEnd(28), 'tris', String(tris(n)).padStart(6), 'min', b.min.map(v => v.toFixed(1)).join(','), 'max', b.max.map(v => v.toFixed(1)).join(','), mats(n)); return; } for (const c of n.listChildren()) at(c, dep + 1); }
for (const n of d.getRoot().listScenes()[0].listChildren()) at(n, 0);
