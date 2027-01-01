// Shared materials. Sprites carry their own surface directions, so real lamps light them.
import * as THREE from 'three';
export const shared = { time: { value: 0 }, hero: { value: new THREE.Vector3(0, 0, 20) }, cut: { value: 1 }, yaw: { value: 0 }, lean: { value: 0 } };
export function tex(d, repeat = false, mip = false) {
  const t = new THREE.DataTexture(d.data, d.w, d.h, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter;
  t.generateMipmaps = mip; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = mip ? 4 : 1; t.needsUpdate = true; return t;
}
export function sheetTex(s) { const map = tex({ data: s.col, w: s.W, h: s.H }), nor = tex({ data: s.nor, w: s.W, h: s.H }); nor.colorSpace = THREE.NoColorSpace; return { ...s, map, nor, col: null }; }
const SPRITE_LIGHT = `#include <normal_fragment_maps>
  normal = normalize(normal + (viewMatrix * vec4(0.,1.,0.,0.)).xyz * .42 + vec3(0.,0.,.12));`;
const GLOW = `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * texture2D(normalMap, vNormalMapUv).a * 1.7;`;
export function spriteMat(sheet) { // one per character, so each can flash and change frame alone
  const u = { uFrame: { value: new THREE.Vector4(0, 0, 1, 1) }, uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uFade: { value: 1 } };
  const m = new THREE.MeshLambertMaterial({ map: sheet.map, normalMap: sheet.nor, alphaTest: 0.5, side: THREE.DoubleSide }); m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uFrame;').replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv = uv*uFrame.zw+uFrame.xy; vNormalMapUv = vMapUv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uFlash; uniform float uFade;').replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n if (uFade < 1. && fract(sin(dot(floor(vMapUv*vec2(textureSize(map,0))),vec2(12.9,78.2)))*43758.5) > uFade) discard;')
      .replace('#include <normal_fragment_maps>', SPRITE_LIGHT).replace('#include <emissivemap_fragment>', GLOW).replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, uFlash.rgb, uFlash.a);\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => 'sprite'; return m;
}
export function plantMat(sheet, sway) { // instanced billboards that turn to the camera and move in the wind
  const m = new THREE.MeshLambertMaterial({ map: sheet.map, normalMap: sheet.nor, alphaTest: 0.5, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { time: shared.time, yaw: shared.yaw, hero: shared.hero, cut: shared.cut, lean: shared.lean });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aFrame; uniform float time, yaw, lean;').replace('#include <uv_vertex>', '#include <uv_vertex>\n vMapUv = uv*aFrame.zw+aFrame.xy; vNormalMapUv = vMapUv;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal = vec3(sin(yaw),0.,cos(yaw));')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n float ph = instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.5; float w = sin(time*1.6+ph)*.6+sin(time*2.9+ph*2.)*.4;
        float px = position.x + w*${sway.toFixed(3)}*position.y*position.y; transformed = vec3(cos(yaw)*px - sin(yaw)*position.y*lean, position.y, -sin(yaw)*px - cos(yaw)*position.y*lean);`);
    s.fragmentShader = cutaway(s.fragmentShader).replace('#include <normal_fragment_maps>', SPRITE_LIGHT).replace('#include <emissivemap_fragment>', GLOW);
  }; m.customProgramCacheKey = () => 'plant' + sway; return m;
}
const cutaway = f => f.replace('#include <common>', '#include <common>\nuniform vec3 hero; uniform float cut;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
  if (cut > 0. && vViewPosition.z < hero.z - .9) { float d = length(-vViewPosition.xy/vViewPosition.z - hero.xy/hero.z)*hero.z; vec2 g = mod(floor(gl_FragCoord.xy/2.), 2.); float th = (g.x+g.y*2.+.5 - (g.x*g.y)*3.)/4.; if (d < 1.9 + th*.9) { if (th < cut*.8) discard; } }`);
export function solidMat(map, opt = {}) { // buildings: parts between the camera and the player turn see-through
  const m = new THREE.MeshLambertMaterial({ map, vertexColors: true, ...opt });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { hero: shared.hero, cut: shared.cut }); s.fragmentShader = cutaway(s.fragmentShader); }; m.customProgramCacheKey = () => 'solid' + !!map; return m;
}
export function glowMat() {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { hero: shared.hero, cut: shared.cut }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vViewPosition;').replace('#include <fog_vertex>', '#include <fog_vertex>\n vViewPosition = -mvPosition.xyz;'); s.fragmentShader = cutaway(s.fragmentShader).replace('uniform vec3 hero;', 'varying vec3 vViewPosition; uniform vec3 hero;'); };
  m.customProgramCacheKey = () => 'glow'; return m;
}
