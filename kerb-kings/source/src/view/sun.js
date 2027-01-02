// One sun. Scenery shadows are drawn once into a big map; cars get a small live map.
import * as THREE from 'three';
export const SUN = new THREE.Vector3(-0.46, 0.60, 0.62).normalize();
export const shared = { uFar: { value: null }, uFarM: { value: new THREE.Matrix4() }, uFarOn: { value: 0 }, uTime: { value: 0 }, uCheer: { value: new THREE.Vector4(0, 0, 0, 0) }, uShade: { value: null }, uShadeBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uHaze: { value: new THREE.Color(0.50, 0.66, 0.84) }, uHazeK: { value: 0.00085 }, uGlowC: { value: new THREE.Color(0.5, 0.34, 0.16) }, uSunW: { value: SUN }, uSunC: { value: new THREE.Color(1, 1, 1) }, uSnow: { value: 0 }, uGrA: { value: new THREE.Vector4() }, uRkA: { value: new THREE.Vector4() }, uCrack: { value: 0 }, uRoad: { value: new THREE.Color(0.66, 0.67, 0.7) }, uWet: { value: 0 }, uLine: { value: new THREE.Vector4(0.82, 0.81, 0.77, 0) }, uCamW: { value: new THREE.Matrix4() } };
const FAR_GLSL = `
uniform highp sampler2DShadow uFar; uniform mat4 uFarM; uniform float uFarOn; uniform mat4 uCamW; uniform vec3 uHaze,uGlowC,uSunW; uniform float uHazeK;
float farSun(vec3 vp, vec3 vn){ if(uFarOn<.5) return 1.; vec3 w=(uCamW*vec4(vp,1.)).xyz+(uCamW*vec4(vn,0.)).xyz*.22; vec4 q=uFarM*vec4(w,1.); vec3 p=q.xyz*.5+.5; if(p.x<=0.||p.x>=1.||p.y<=0.||p.y>=1.) return 1.; p.z-=.0009; float t=0.; const float e=.00034;
 t+=texture(uFar,p); t+=texture(uFar,p+vec3(e,e*.4,0.)); t+=texture(uFar,p+vec3(-e*.4,e,0.)); t+=texture(uFar,p+vec3(-e,-e*.4,0.)); t+=texture(uFar,p+vec3(e*.4,-e,0.)); return t*.2; }
`;
// Adds the scenery shadow and distance haze to any lit three.js material.
export function patchSun(shader) {
  Object.assign(shader.uniforms, { uFar: shared.uFar, uFarM: shared.uFarM, uFarOn: shared.uFarOn, uCamW: shared.uCamW, uHaze: shared.uHaze, uHazeK: shared.uHazeK, uGlowC: shared.uGlowC, uSunW: shared.uSunW, uTime: shared.uTime });
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\n' + FAR_GLSL)
    .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= farSun( -vViewPosition, normal );'))
    .replace('#include <fog_fragment>', `{ if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e4)) gl_FragColor.rgb=uHaze*.25; gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(40.)); float hd=length(vViewPosition); vec3 hv=(uCamW*vec4(normalize(-vViewPosition),0.)).xyz; float hz=1.-exp(-max(0.,hd-30.)*uHazeK);  gl_FragColor.rgb=mix(gl_FragColor.rgb,uHaze+uGlowC*pow(max(0.,dot(hv,uSunW)),6.),hz); }`);
}
// Until the real one is drawn, a tiny empty shadow map keeps every shader valid.
let blank = null;
export function blankShadow(renderer) {
  if (blank) { shared.uFar.value = blank; shared.uFarOn.value = 0; return; } const d = blank = new THREE.DepthTexture(4, 4, THREE.FloatType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
  const rt = new THREE.WebGLRenderTarget(4, 4, { depthTexture: d }); renderer.setRenderTarget(rt); renderer.clear(); renderer.setRenderTarget(null); shared.uFar.value = d; shared.uFarOn.value = 0;
}
export function setMood(k) {
  SUN.set(...k.sun).normalize(); shared.uHaze.value.setRGB(...k.haze); shared.uHazeK.value = k.hazeK; shared.uGlowC.value.setRGB(...k.glow); shared.uSnow.value = k.snow; shared.uGrA.value.set(...k.grass); shared.uRkA.value.set(...k.rock); shared.uCrack.value = k.crack; shared.uRoad.value.setRGB(...k.road); shared.uWet.value = k.wet; shared.uLine.value.set(...k.line); shared.uSunC.value.set(k.sunCol).multiplyScalar(k.sunPow / 4.6);
}
export class Sun {
  constructor(scene, quality, look) {
    this.scene = scene; const l = this.light = new THREE.DirectionalLight(look.sunCol, look.sunPow); l.castShadow = true;
    l.shadow.mapSize.setScalar(quality.carShadow); const c = l.shadow.camera; c.left = c.bottom = -24; c.right = c.top = 24; c.near = 1; c.far = 160; l.shadow.bias = -0.0010; l.shadow.normalBias = 0.045; l.shadow.radius = 2.2;
    scene.add(l, l.target, new THREE.HemisphereLight(...look.hemi)); // warm light bounced off walls and stone
  }
  follow(p) { const l = this.light, k = 48 / l.shadow.mapSize.x; l.target.position.set(Math.round(p.x / k) * k, p.y, Math.round(p.z / k) * k); l.position.copy(l.target.position).addScaledVector(SUN, 80); l.target.updateMatrixWorld(); }
  // Draw every still thing once from the sun's side.
  bake(renderer, size, box) {
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 1600), mid = box.getCenter(new THREE.Vector3()); cam.position.copy(mid).addScaledVector(SUN, 800); cam.lookAt(mid); cam.updateMatrixWorld();
    const v = new THREE.Vector3(), b = new THREE.Box3(), inv = cam.matrixWorldInverse;
    for (let i = 0; i < 8; i++) b.expandByPoint(v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(inv));
    Object.assign(cam, { left: b.min.x, right: b.max.x, bottom: b.min.y, top: b.max.y, near: Math.max(1, -b.max.z - 20), far: -b.min.z + 20 }); cam.updateProjectionMatrix();
    const depth = new THREE.DepthTexture(size, size, THREE.FloatType); depth.compareFunction = THREE.LessEqualCompare; depth.minFilter = depth.magFilter = THREE.LinearFilter;
    const rt = new THREE.WebGLRenderTarget(size, size, { depthTexture: depth, format: THREE.RedFormat }), swap = [], hide = [], plain = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    this.scene.traverse((o) => { if (!o.isMesh) return; if (!o.userData.still) { if (o.visible) { hide.push(o); o.visible = false; } return; } swap.push([o, o.material]); o.material = o.material.userData.leaf || plain; });
    const old = [renderer.shadowMap.autoUpdate, this.scene.background]; renderer.shadowMap.autoUpdate = false; this.scene.background = null;
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(this.scene, cam); renderer.setRenderTarget(null);
    [renderer.shadowMap.autoUpdate, this.scene.background] = old; for (const [o, m] of swap) o.material = m; for (const o of hide) o.visible = true;
    shared.uFar.value = depth; shared.uFarM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); shared.uFarOn.value = 1; this.far?.dispose(); this.far = rt;
  }
}
