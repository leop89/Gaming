// The picture: renderer, sun, sky, and the finishing effects on top.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Lensflare } from 'three/examples/jsm/objects/Lensflare.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { $, b64ToBuffer } from './core.js';

// ---------- RENDERER ----------
export const canvas = $('view');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
export const scene = new THREE.Scene();
const HAZE = new THREE.Color(0x6a7763); // humid green-grey jungle haze
scene.fog = new THREE.FogExp2(HAZE, 0.017);
export const camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.06, 400);
camera.rotation.order = 'YXZ';
scene.add(camera);
// the sun, and the light that bounces off sky and street
export const hemi = new THREE.HemisphereLight(0xd6e8cf, 0x3a4626, 0.42);
scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffe8c4, 4.6);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
const SC = sun.shadow.camera;
SC.left = -42;
SC.right = 42;
SC.top = 42;
SC.bottom = -42;
SC.near = 1;
SC.far = 150;
sun.shadow.bias = -0.00025;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 2.5;
scene.add(sun);
scene.add(sun.target);
export const SUN_DIR = new THREE.Vector3(-0.14, 0.9, 0.14).normalize();
// physically based sky: also used to light every surface with real sky colour (image-based lighting)
function makeSky(gain) {
  const sk = new Sky();
  sk.scale.setScalar(380);
  sk.material.uniforms.skyGain = { value: gain };
  sk.material.fragmentShader =
    'uniform float skyGain;\n' +
    sk.material.fragmentShader.replace(
      'gl_FragColor = vec4( texColor, 1.0 );',
      'vec3 skc = texColor * skyGain; float skl = dot(skc, vec3(0.2126, 0.7152, 0.0722)); skc *= mix(1.0, 0.55 / max(skl, 0.001), smoothstep(0.35, 1.6, skl)); gl_FragColor = vec4( skc, 1.0 );',
    );
  const U = sk.material.uniforms;
  U.turbidity.value = 2.4;
  U.rayleigh.value = 1.6;
  U.mieCoefficient.value = 0.0012;
  U.mieDirectionalG.value = 0.62;
  U.cloudCoverage.value = 0.38;
  U.cloudDensity.value = 0.45;
  U.cloudScale.value = 0.00025;
  U.sunPosition.value.copy(SUN_DIR).multiplyScalar(400);
  return sk;
}
export const sky = makeSky(0.27);
sky.visible = false; // the photographed rainforest replaces the sky
{
  const pm = new THREE.PMREMGenerator(renderer),
    skyScene = new THREE.Scene(),
    sk2 = makeSky(0.27);
  sk2.material.uniforms.showSunDisc.value = 0;
  sk2.material.uniforms.cloudCoverage.value = 0;
  skyScene.add(sk2);
  scene.environment = pm.fromScene(skyScene, 0, 0.1, 1000).texture;
  scene.environmentIntensity = 0.5;
}
// the painted sky (tools/sky.py): the background you see, and the light on every surface
export function loadHDRI() {
  const b64 = window.ASSETS.hdr;
  if (!b64) return;
  const L = new RGBELoader();
  L.setDataType(THREE.FloatType);
  const td = L.parse(b64ToBuffer(b64));
  // the photo's sun is ~90000x brighter than its sky: clamp it, or it floods the screen with glare and burns hot spots onto
  // every glossy car (the real sun in the game is the shadow-casting light)
  const half = new Uint16Array(td.data.length),
    CL = 5;
  // light from a blue sky, warmed by the sunlit walls it bounces off on the way down (else everything in the shade turns navy)
  const WARM = [1.1, 1.0, 0.86],
    GREY = 0.5;
  for (let i = 0; i < td.data.length; i += 4) {
    const l = td.data[i] * 0.3 + td.data[i + 1] * 0.55 + td.data[i + 2] * 0.15;
    for (let c = 0; c < 4; c++)
      half[i + c] = THREE.DataUtils.toHalfFloat(c === 3 ? 1 : Math.min((td.data[i + c] + (l - td.data[i + c]) * GREY) * WARM[c], CL));
  }
  const tex = new THREE.DataTexture(half, td.width, td.height, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.flipY = true;
  tex.needsUpdate = true;
  scene.background = tex;
  scene.backgroundIntensity = 0.55;
  scene.backgroundBlurriness = 0.0;
  if (window.ASSETS.sky) {
    // the sky you see is a sharp 2K photo (stored as brightness / 5); the small HDR only lights the scene
    new THREE.TextureLoader().load('data:image/webp;base64,' + window.ASSETS.sky, t => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.mapping = THREE.EquirectangularReflectionMapping;
      scene.background = t;
      scene.backgroundIntensity = 1.12;
    });
  }
  const env = new THREE.PMREMGenerator(renderer).fromEquirectangular(tex).texture;
  scene.environment = env;
  scene.environmentIntensity = 1.55;
  vmScene.environment = env;
  vmScene.environmentIntensity = 0.75;
}
// keep the shadow map locked to whole texels as you move, so shadow edges don't shimmer
const _lsX = new THREE.Vector3(),
  _lsY = new THREE.Vector3();
_lsX.crossVectors(new THREE.Vector3(0, 1, 0), SUN_DIR).normalize();
_lsY.crossVectors(SUN_DIR, _lsX).normalize();
export function placeSun(px, pz) {
  const texel = (SC.right - SC.left) / sun.shadow.mapSize.x;
  const c = new THREE.Vector3(px, 0, pz);
  const u = Math.round(c.dot(_lsX) / texel) * texel - c.dot(_lsX),
    v = Math.round(c.dot(_lsY) / texel) * texel - c.dot(_lsY);
  c.addScaledVector(_lsX, u).addScaledVector(_lsY, v);
  sun.target.position.copy(c);
  sun.position.copy(c).addScaledVector(SUN_DIR, 75);
  sky.position.copy(camera.position);
}
// lens flare when you look toward the sun
export const sunFlare = new Lensflare();
// the gun in your hands is drawn in its own scene on top of the world (so it never clips into walls)
export const vmScene = new THREE.Scene();
const vmCam = new THREE.PerspectiveCamera(62, 16 / 9, 0.01, 10);
vmScene.add(new THREE.HemisphereLight(0xdfe8ff, 0x6a5040, 1.6));
vmScene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
vmScene.environmentIntensity = 0.7;
const vmSun = new THREE.DirectionalLight(0xffe2b8, 1.8);
vmSun.position.set(-0.6, 1, 0.5);
vmScene.add(vmSun);
export const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(960, 540, { type: THREE.HalfFloatType }));
composer.addPass(new RenderPass(scene, camera));
// ambient occlusion: soft contact shadows where things meet the ground and each other
export const gtao = new GTAOPass(scene, camera, 960, 540);
gtao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 12 });
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
gtao.blendIntensity = 0.85;
{
  // see-through things (glows, smoke, sprites) must not cast ambient occlusion, or they leave dark boxes
  const base = gtao.render.bind(gtao),
    hidden = [];
  gtao.render = (...args) => {
    scene.traverseVisible(o => {
      if (o.isSprite || o.isPoints || o.isLine || (o.material && !Array.isArray(o.material) && (o.material.transparent || o.material.alphaTest > 0)))
        hidden.push(o);
    });
    for (const o of hidden) o.visible = false;
    base(...args);
    for (const o of hidden) o.visible = true;
    hidden.length = 0;
  };
}
composer.addPass(gtao);
export const vmPass = new RenderPass(vmScene, vmCam);
vmPass.clear = false;
vmPass.clearDepth = true;
composer.addPass(vmPass);
export const bloom = new UnrealBloomPass(new THREE.Vector2(960, 540), 0.22, 0.35, 0.985);
composer.addPass(bloom);
composer.addPass(new OutputPass());
// colour grade, vignette, film grain, a touch of lens fringing, and the low-health desaturation
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uLow: { value: 0 },
    uGrain: { value: 0.035 },
    uRes: { value: new THREE.Vector2(960, 540) },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime, uLow, uGrain; uniform vec2 uRes; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06 - uLow * 0.85);                     // saturation (drains when you're hurt)
      c = (c - 0.5) * 1.07 + 0.5;                                  // contrast
      c += vec3(0.014, 0.008, -0.012) * smoothstep(0.4, 1.0, l);   // warm sunlit highlights
      c += vec3(-0.012, 0.006, 0.004) * (1.0 - smoothstep(0.0, 0.35, l)); // deep green-teal shade
      float vig = smoothstep(0.85, 0.2, r2 * 2.2);
      c *= mix(0.82, 1.0, vig);
      c = mix(c, c * vec3(1.0, 0.35, 0.3), uLow * (1.0 - vig) * 0.8);   // red edges at low health
      c += (h(vUv * uRes + fract(uTime) * 91.7) - 0.5) * uGrain;    // grain
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`,
};
export const grade = new ShaderPass(GradeShader);
composer.addPass(grade);
export const smaa = new SMAAPass(960, 540);
composer.addPass(smaa);
export function resize() {
  const w = window.innerWidth,
    h = window.innerHeight;
  renderer.setSize(w, h, false);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  composer.setSize(w, h);
  const pr = renderer.getPixelRatio();
  grade.uniforms.uRes.value.set(w * pr, h * pr);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  vmCam.aspect = w / h;
  vmCam.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
