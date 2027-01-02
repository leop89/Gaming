// a grass clump: three crossed alpha-masked cards (60 cm wide, 45 cm tall), double sided
import { Document, NodeIO } from '@gltf-transform/core'; import fs from 'fs';
const [png, out] = process.argv.slice(2);
const doc = new Document(); const buf = doc.createBuffer();
const tex = doc.createTexture('blades').setImage(new Uint8Array(fs.readFileSync(png))).setMimeType('image/png');
const mat = doc.createMaterial('grass').setBaseColorTexture(tex).setAlphaMode('MASK').setAlphaCutoff(0.4).setDoubleSided(true).setRoughnessFactor(0.9).setMetallicFactor(0);
const P = [], N = [], UV = [], I = [];
const W = 0.6, Hh = 0.45;
for (let k = 0; k < 3; k++) {
  const a = k * Math.PI / 3, cx = Math.cos(a) * W / 2, cz = Math.sin(a) * W / 2, b = P.length / 3;
  // glTF is Y-up
  P.push(-cx, 0, -cz,  cx, 0, cz,  cx, Hh, cz,  -cx, Hh, -cz);
  for (let j = 0; j < 4; j++) N.push(0, 1, 0);   // up-facing normals light grass evenly
  UV.push(0, 1, 1, 1, 1, 0, 0, 0);
  I.push(b, b + 1, b + 2, b, b + 2, b + 3);
}
const acc = (arr, type, T) => doc.createAccessor().setArray(new T(arr)).setType(type).setBuffer(buf);
const prim = doc.createPrimitive().setAttribute('POSITION', acc(P, 'VEC3', Float32Array)).setAttribute('NORMAL', acc(N, 'VEC3', Float32Array))
  .setAttribute('TEXCOORD_0', acc(UV, 'VEC2', Float32Array)).setIndices(acc(I, 'SCALAR', Uint16Array)).setMaterial(mat);
const mesh = doc.createMesh('grass').addPrimitive(prim);
doc.createScene().addChild(doc.createNode('grass').setMesh(mesh));
await new NodeIO().write(out, doc); console.log(out, 'ok');
