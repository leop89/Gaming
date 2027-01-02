// The soft dark patch where something touches the ground: under every foot, every body, every ape lying in the street.
import * as THREE from 'three';
import { live } from './state.js';
import { world, enemies, player } from './world.js';
import { clamp } from './core.js';

const MOST = 220,
  FAR = 34, // metres: beyond this nobody can see it
  FOOT = { size: 0.2, dark: 0.75, lift: 0.28 },
  BODY = { size: 0.52, dark: 0.34 },
  DEAD = { hips: 0.62, chest: 0.62, head: 0.36, haL: 0.24, haR: 0.24, foL: 0.24, foR: 0.24, dark: 0.62 };
let patches = null,
  n = 0;
const M = new THREE.Matrix4(),
  p = new THREE.Vector3(),
  c = new THREE.Color();
function build() {
  const S = 64,
    px = new Uint8Array(S * S * 4);
  for (let i = 0; i < S * S; i++) {
    const d = Math.hypot((i % S) - 31.5, Math.floor(i / S) - 31.5) / 31.5,
      k = clamp(1 - d, 0, 1);
    px[i * 4 + 3] = 255 * k * k * (3 - 2 * k);
  }
  const t = new THREE.DataTexture(px, S, S);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, fog: false });
  // each patch carries its own darkness in its colour
  mat.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.a *= vColor.r; diffuseColor.rgb = vec3(0.0);');
  };
  patches = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), mat, MOST);
  patches.setColorAt(0, c.setRGB(1, 1, 1));
  patches.frustumCulled = false;
  patches.renderOrder = -1;
}
function patch(x, y, z, size, dark) {
  if (n >= MOST || dark < 0.02) return;
  patches.setMatrixAt(n, M.makeScale(size, 1, size).setPosition(x, y + 0.012, z));
  patches.setColorAt(n++, c.setRGB(dark, dark, dark));
}
const feetOf = who => {
  if (!who.feet) {
    who.feet = [];
    who.obj.traverse(
      o => o.isBone && /(Left|Right)Foot$|^DEF-foot\.?[LR]$|^DEF-hand\.?[LR]$|^Bip01_?[LR]_?(Foot|Hand)(_|$)/.test(o.name) && who.feet.push(o),
    );
  }
  return who.feet;
};
function standing(who, k) {
  const o = who.obj.position;
  patch(o.x, o.y, o.z, BODY.size * k, BODY.dark);
  for (const f of feetOf(who)) {
    p.setFromMatrixPosition(f.matrixWorld);
    patch(p.x, o.y, p.z, FOOT.size * k, FOOT.dark * clamp(1 - (p.y - o.y - 0.08 * k) / (FOOT.lift * k), 0, 1));
  }
}
const near = o => o.visible && Math.hypot(o.position.x - player.x, o.position.z - player.z) < FAR;
export function groundShadows() {
  if (!patches) build();
  if (patches.parent !== world) world.add(patches);
  n = 0;
  for (const a of live.allies) if (near(a.obj)) standing(a, 1);
  for (const e of enemies) {
    if (!near(e.obj)) continue;
    const k = e.sizeK || 1;
    if (!e.rag) standing(e, k);
    else
      for (const j in e.rag.J)
        if (DEAD[j]) {
          const q = e.rag.J[j].p;
          patch(q.x, 0, q.z, DEAD[j] * k, DEAD.dark * clamp(1 - (q.y - 0.3 * k) / 0.7, 0, 1));
        }
  }
  patches.count = n;
  patches.instanceMatrix.needsUpdate = true;
  patches.instanceColor.needsUpdate = true;
}
