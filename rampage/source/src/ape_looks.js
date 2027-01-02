// What makes each primate its own animal: coat colours, fur, a silver back, tails, and the shape of head and limbs.
import * as THREE from 'three';
import { live } from './state.js';

// `sat` and `tint` recolour the scanned coat; `head` and `limb` reshape bones (sideways, along, forward); `tail` is a path of [back, up] steps
const LOOKS = {
  m: {
    sat: 0.35,
    tint: 0xd6c3a0,
    limb: 0.8,
    head: [0.95, 1.0, 1.08],
    tail: [
      [0.1, 0],
      [0.24, 0.07],
      [0.35, 0.24],
      [0.4, 0.46],
      [0.5, 0.62],
    ],
    thick: 0.022,
    hair: 0x8a7656,
  },
  n: {
    sat: 0.25,
    tint: 0xa5936f,
    limb: 0.9,
    head: [0.84, 0.94, 1.42],
    tail: [
      [0.1, 0],
      [0.24, 0.12],
      [0.36, 0.13],
      [0.45, -0.02],
      [0.48, -0.22],
      [0.47, -0.42],
    ],
    thick: 0.026,
    hair: 0x5f5a40,
  },
  c: { sat: 0.45, tint: 0x6c635e },
  t: { sat: 0.4, tint: 0x8a7c70 },
  b: { sat: 0.35, tint: 0x4a4644, head: [1.06, 1.06, 1.04] },
  A: { sat: 0.15, tint: 0x8d8a88 },
};
for (const k in LOOKS) {
  const l = LOOKS[k];
  if (!l.tail) continue;
  const [b, u] = l.tail.at(-1);
  l.tip = new THREE.Vector3(0, -0.85 * b + 0.53 * u, -0.53 * b - 0.85 * u).normalize(); // from root to tip, in the hip bone's axes
  l.flat = new THREE.Quaternion()
    .setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), l.tip, new THREE.Vector3(1, 0, 0).cross(l.tip)))
    .invert();
}
const LIMBS = /^DEF-(upper_arm|thigh)\.?[LR]/;
const NOISE = `
  float fh(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float fn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(fh(i), fh(i + vec3(1,0,0)), f.x), mix(fh(i + vec3(0,1,0)), fh(i + vec3(1,1,0)), f.x), f.y), mix(mix(fh(i + vec3(0,0,1)), fh(i + vec3(1,0,1)), f.x), mix(fh(i + vec3(0,1,1)), fh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;

/** Recolour a scanned coat without losing its detail. */
function dyeCoat(mat, look) {
  const uSat = { value: look.sat },
    uDye = { value: new THREE.Color(look.tint).multiplyScalar(1.5) };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uSat, uDye });
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uSat; uniform vec3 uDye;')
      .replace(
        '#include <map_fragment>',
        '#include <map_fragment>\n{ float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat) * uDye; }',
      );
  };
  mat.customProgramCacheKey = () => 'dyedCoat';
}
/** The gorilla model came almost plain grey: grow it a black coat of long hair, a silver saddle, and dark bare skin on the face and hands. */
function gorillaCoat(mat) {
  mat.roughness = 0.78;
  mat.envMapIntensity = 0.6;
  mat.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRest; varying vec3 vRestN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position; vRestN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRest; varying vec3 vRestN;' + NOISE)
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec3 fwd = vec3(-0.756, 0.0, 0.654); float along = dot(vRest - vec3(0.37, 0.13, -0.34), fwd);          // 0 at the hips, 1.15 at the head
        float clump = fn(vRest * vec3(26.0, 9.0, 26.0)), hair = fn(vRest * vec3(120.0, 26.0, 120.0) + clump * 3.0);
        float saddle = smoothstep(-0.45, 0.1, along) * (1.0 - smoothstep(0.4, 0.95, along)) * smoothstep(-0.25, 0.6, vRestN.y) * smoothstep(-0.05, 0.25, vRest.y);
        float face = smoothstep(1.24, 1.34, along) * smoothstep(0.3, 0.4, vRest.y); float skin = max(face, smoothstep(-0.78, -0.88, vRest.y));
        vec3 coat = mix(vec3(0.022, 0.021, 0.024), vec3(0.13, 0.133, 0.145), saddle * (0.55 + 0.6 * clump)) * (0.2 + 1.5 * hair * hair + 0.25 * clump);
        diffuseColor.rgb = mix(coat, vec3(0.045, 0.04, 0.04) * (0.7 + 0.5 * clump), skin);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        { vec3 q = vRest * vec3(95.0, 20.0, 95.0); vec3 b = vec3(fn(q), fn(q + 31.7), fn(q + 63.1)) - 0.5; normal = normalize(normal + b * mix(1.0, 0.25, skin)); }`,
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(0.62 + 0.3 * hair, 0.5, skin);')
      .replace(
        '#include <lights_physical_fragment>',
        '#include <lights_physical_fragment>\nmaterial.specularColor *= 0.3; material.specularColorBlended *= 0.3;',
      ); // fur doesn't shine like skin;
  };
  mat.customProgramCacheKey = () => 'gorillaCoat';
}
const tails = new Map();
function tailFor(key, look) {
  if (!tails.has(key)) {
    // in the hip bone's own axes: "back" and "up" for an animal on all fours
    const pts = look.tail.map(([b, u]) => new THREE.Vector3(0, -0.85 * b + 0.53 * u, -0.53 * b - 0.85 * u)),
      N = 18,
      R = 7,
      geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, look.thick, R),
      P = geo.attributes.position,
      c = new THREE.Vector3(),
      v = new THREE.Vector3(),
      curve = new THREE.CatmullRomCurve3(pts);
    for (let i = 0; i <= N; i++) {
      curve.getPointAt(i / N, c);
      const k = 1.25 - 0.95 * (i / N);
      for (let j = 0; j <= R; j++) {
        const n = i * (R + 1) + j;
        v.fromBufferAttribute(P, n).sub(c).multiplyScalar(k).add(c);
        P.setXYZ(n, v.x, v.y, v.z);
      }
    }
    geo.computeVertexNormals();
    tails.set(key, { geo, mat: new THREE.MeshStandardMaterial({ color: look.hair, roughness: 0.95 }) });
  }
  const t = tails.get(key),
    m = new THREE.Mesh(t.geo, t.mat);
  m.castShadow = true;
  return m;
}
/** Called once when an ape is made. */
export function dressApe(e) {
  if (e.T.gorilla) {
    e.obj.traverse(o => {
      if (o.isMesh) gorillaCoat(o.material);
    });
    return;
  }
  const look = LOOKS[e.T.key];
  if (!look) return;
  const bones = [];
  e.obj.traverse(o => {
    if (o.isMesh && /Body|Head/.test(o.material.name)) {
      o.material.color.setHex(0xffffff);
      dyeCoat(o.material, /Head/.test(o.material.name) ? { ...look, sat: Math.min(1, look.sat + 0.35) } : look);
    }
    if (o.isBone && look.limb && LIMBS.test(o.name)) bones.push([o, look.limb, 1, look.limb]);
  });
  if (look.head && e.head) bones.push([e.head, ...look.head]);
  e.shape = bones.map(([b, x, y, z]) => [b, b.scale.x * x, b.scale.y * y, b.scale.z * z]);
  if (look.tail && e.pelvis) {
    e.tail = tailFor(e.T.key, look);
    e.pelvis.add(e.tail);
  }
}
const _up = new THREE.Vector3(0, 1, 0),
  _f = new THREE.Vector3(),
  _s = new THREE.Vector3(),
  _b = new THREE.Matrix4(),
  _p = new THREE.Quaternion(),
  _g = new THREE.Quaternion();
/** A dead animal's tail goes limp and lies flat on the ground. */
export function dropTail(e, k) {
  if (!e.tail) return;
  e.pelvis.getWorldQuaternion(_p);
  _f.copy(LOOKS[e.T.key].tip).applyQuaternion(_p).setY(0).normalize();
  _s.crossVectors(_f, _up);
  // the tail curls in the plane across its own x axis: turn that axis upright
  _g.setFromRotationMatrix(_b.makeBasis(_up, _f, _s.negate())).multiply(LOOKS[e.T.key].flat);
  e.tail.quaternion.slerp(_p.invert().multiply(_g), Math.min(1, k));
}
/** Called after the animation has moved the bones, which would otherwise undo the reshaping. */
export function keepShape(e, dt) {
  if (e.shape) for (const [b, x, y, z] of e.shape) b.scale.set(x, y, z);
  if (e.tail) {
    const t = live.elapsed * (e._spd > 1 ? 7 : 2.2) + e.phase;
    e.tail.rotation.set(Math.sin(t * 0.7) * 0.1, 0, Math.sin(t) * 0.22);
  }
}
