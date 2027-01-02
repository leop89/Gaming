// Undo KHR_mesh_quantization on skinned meshes: the quantizer folded a scale/offset (T) into the
// inverse bind matrices. Recover T = jointWorld * IBM for the first joint, bake it into the vertices and IBMs.
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mat4, vec3 } from 'gl-matrix';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const [src, dst] = process.argv.slice(2);
const doc = await io.read(src);
const done = new Set();
for (const node of doc.getRoot().listNodes()) {
  const skin = node.getSkin(), mesh = node.getMesh();
  if (!skin || !mesh) continue;
  const joints = skin.listJoints(), ibmAcc = skin.getInverseBindMatrices();
  const ibm0 = mat4.fromValues(...ibmAcc.getElement(0, []));
  const T = mat4.multiply(mat4.create(), mat4.fromValues(...joints[0].getWorldMatrix()), ibm0);
  // check: same T from another joint?
  const k = Math.min(5, joints.length - 1);
  const T2 = mat4.multiply(mat4.create(), mat4.fromValues(...joints[k].getWorldMatrix()), mat4.fromValues(...ibmAcc.getElement(k, [])));
  console.log(node.getName(), 'T scale', T[0].toFixed(4), T[5].toFixed(4), T[10].toFixed(4), 'offs', T[12].toFixed(3), T[13].toFixed(3), T[14].toFixed(3), '| check', T2[0].toFixed(4), T2[12].toFixed(3));
  const N = mat4.transpose(mat4.create(), mat4.invert(mat4.create(), T));
  for (const prim of mesh.listPrimitives()) {
    for (const [sem, M, isDir] of [['POSITION', T, false], ['NORMAL', N, true]]) {
      const a = prim.getAttribute(sem); if (!a || done.has(a)) continue; done.add(a);
      const v = [0, 0, 0];
      for (let i = 0; i < a.getCount(); i++) {
        a.getElement(i, v);
        const o = isDir ? vec3.transformMat3(vec3.create(), v, [M[0], M[1], M[2], M[4], M[5], M[6], M[8], M[9], M[10]]) : vec3.transformMat4(vec3.create(), v, M);
        if (isDir) vec3.normalize(o, o);
        a.setElement(i, [o[0], o[1], o[2]]);
      }
    }
  }
  if (!done.has(ibmAcc)) {
    done.add(ibmAcc);
    const Ti = mat4.invert(mat4.create(), T);
    for (let j = 0; j < joints.length; j++) {
      const m = mat4.multiply(mat4.create(), mat4.fromValues(...ibmAcc.getElement(j, [])), Ti);
      ibmAcc.setElement(j, Array.from(m));
    }
  }
}
await io.write(dst, doc);
console.log('written', dst);
