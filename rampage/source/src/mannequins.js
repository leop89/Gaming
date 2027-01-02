// Mannequins for the boutiques, photographed once when the game loads.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { renderer } from './render.js';
import { MODELS, PEOPLE } from './assets.js';
import { isTouch } from './touch.js';
// ---- mannequins: the game's own people in their own clothes, with plain white heads and hands, standing still
const MODELLED = [
  'Female_Party_02',
  'Male_Adult_04',
  'Business_Female_01',
  'Business_Male_02',
  'Female_Adult_11',
  'Male_Adult_12',
  'Female_Adult_06',
  'Male_Adult_03',
];
export const FIGURES = MODELLED.length;
let figures = null;
export function mannequins() {
  if (figures) return figures;
  const k = isTouch() ? 0.5 : 1,
    CW = 256 * k,
    CH = 512 * k,
    rt = new THREE.WebGLRenderTarget(CW * FIGURES, CH, {
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      samples: 4,
      type: THREE.HalfFloatType,
    });
  const scene = new THREE.Scene(),
    cam = new THREE.OrthographicCamera(-0.5, 0.5, 2, 0, 0.1, 10);
  cam.position.z = 4;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8074, 1.5));
  const key = new THREE.DirectionalLight(0xfff0dc, 2.4);
  key.position.set(-1.5, 3, 3);
  scene.add(key);
  const old = { rt: renderer.getRenderTarget(), tone: renderer.toneMapping, clear: renderer.getClearAlpha(), auto: renderer.autoClear },
    colour = renderer.getClearColor(new THREE.Color());
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0x000000, 0);
  renderer.setRenderTarget(rt);
  rt.scissorTest = true;
  renderer.autoClear = true;
  MODELLED.forEach((who, i) => {
    rt.viewport.set(i * CW, 0, CW, CH);
    rt.scissor.set(i * CW, 0, CW, CH);
    renderer.setRenderTarget(rt);
    const src = PEOPLE[who];
    if (!src) {
      renderer.clear();
      return;
    }
    const fig = SkeletonUtils.clone(src.scene),
      woman = /Female/.test(who),
      clip = MODELS.CitizenClips.animations.find(a => a.name === (woman ? 'F_Wait' : 'M_Wait')),
      mixer = new THREE.AnimationMixer(fig);
    if (clip) {
      mixer.clipAction(clip).play();
      mixer.setTime(1 + i * 0.9);
    }
    fig.rotation.y = ((i % 3) - 1) * 0.4;
    fig.traverse(o => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      o.material = o.material.clone();
      // clothes are painted in the top half of each person's picture; face and hair below become smooth white plaster (and no hair)
      o.material.onBeforeCompile = sh => {
        sh.fragmentShader = sh.fragmentShader.replace(
          '#include <map_fragment>',
          '#include <map_fragment>\nif (vMapUv.y > 0.5 && vMapUv.x > 0.5) discard;\nif (vMapUv.y > 0.5) diffuseColor.rgb = vec3(0.62, 0.59, 0.54);\nelse { float skin = smoothstep(0.1, 0.2, diffuseColor.r - diffuseColor.b) * smoothstep(0.12, 0.3, diffuseColor.r) * step(diffuseColor.b, diffuseColor.g) * step(diffuseColor.g, diffuseColor.r * 0.82); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.59, 0.54), skin * 0.9); }',
        );
      };
      o.material.customProgramCacheKey = () => 'mannequin';
    });
    scene.add(fig);
    renderer.render(scene, cam);
    scene.remove(fig);
  });
  rt.scissorTest = false;
  renderer.setRenderTarget(old.rt);
  renderer.toneMapping = old.tone;
  renderer.setClearColor(colour, old.clear);
  renderer.autoClear = old.auto;
  return (figures = rt.texture);
}
