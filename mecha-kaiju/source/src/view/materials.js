// Shared textures and the surface used by every titan.
import * as THREE from 'three';
import { rng } from '../util.js';
const N = 256;
function tileNoise(seed, cells) { const R = rng(seed), g = Float32Array.from({ length: cells * cells }, R), s = (t) => t * t * (3 - 2 * t); return (u, v) => { const x = u * cells, y = v * cells, i = Math.floor(x), j = Math.floor(y), f = s(x - i), h = s(y - j), G = (a, b) => g[(a % cells) + (b % cells) * cells]; return (G(i, j) * (1 - f) + G(i + 1, j) * f) * (1 - h) + (G(i, j + 1) * (1 - f) + G(i + 1, j + 1) * f) * h; }; }
function cells(seed, n) { const R = rng(seed), p = Array.from({ length: n * n }, () => [R(), R()]); return (u, v) => { const x = u * n, y = v * n, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9; for (let q = -1; q < 2; q++) for (let w = -1; w < 2; w++) { const c = p[((i + w + n) % n) + ((j + q + n) % n) * n], d = Math.hypot(i + w + c[0] - x, j + q + c[1] - y); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; }; }
let detail; // R scales, G fur, B armour panels, A rough stone
export function detailTexture() {
  if (detail) return detail; const d = new Uint8Array(N * N * 4), c1 = cells(1, 14), c2 = cells(2, 30), a = tileNoise(3, 8), b = tileNoise(4, 20), c = tileNoise(5, 52), R = rng(8), P = []; 
  const split = (x, y, w, h, n) => { if (n && Math.max(w, h) > 0.13 && (n > 3 || R() < 0.8)) { const k = 0.35 + R() * 0.3; if (w > h) { split(x, y, w * k, h, n - 1); split(x + w * k, y, w * (1 - k), h, n - 1); } else { split(x, y, w, h * k, n - 1); split(x, y + h * k, w, h * (1 - k), n - 1); } } else P.push([x, y, w, h, R()]); }; split(0, 0, 1, 1, 6);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, i = (x + y * N) * 4, q = P.find((p) => u >= p[0] && u < p[0] + p[2] && v >= p[1] && v < p[1] + p[3]), e = Math.min(u - q[0], q[0] + q[2] - u, v - q[1], q[1] + q[3] - v) * N, bolt = Math.hypot(Math.min(u - q[0], q[0] + q[2] - u) * N - 6, Math.min(v - q[1], q[1] + q[3] - v) * N - 6) < 1.7;
    d[i] = 255 * Math.min(1, Math.pow(c1(u, v) * 1.7, 0.6) * 0.75 + c2(u, v) * 0.5); d[i + 1] = 255 * (0.25 * a(u, v) + 0.75 * tile1(u, v, a, c)); d[i + 2] = e < 1.3 ? 20 : bolt ? 235 : 150 + q[4] * 34 + c(u, v) * 14; d[i + 3] = 255 * (a(u, v) * 0.45 + b(u, v) * 0.33 + c(u, v) * 0.22); }
  detail = new THREE.DataTexture(d, N, N); detail.wrapS = detail.wrapT = THREE.RepeatWrapping; detail.minFilter = THREE.LinearMipmapLinearFilter; detail.magFilter = THREE.LinearFilter; detail.generateMipmaps = true; detail.anisotropy = 4; detail.needsUpdate = true; return detail;
}
function tile1(u, v, a, c) { const k = u + 0.05 * Math.sin(v * 6.283 * 2); return 0.5 * c(((k * 1) % 1 + 1) % 1, (v * 0.25) % 1 || 0) + 0.5 * Math.abs(Math.sin((k * 46 + a(u, v) * 3) * 3.1416)); }
export const shared = { uTime: { value: 0 }, uFlash: { value: 0 }, uWet: { value: 1 } };

export function titanMaterial(body) { // reads the pictures baked in Blender: colour, shape + shade, and glow / roughness / metal
  const u = { uOrm: { value: body.orm }, uDetail: { value: detailTexture() }, uHit: { value: 0 }, uGlow: { value: 1 }, uWound: { value: 0 }, uHot: { value: new THREE.Color(body.glow) }, ...shared };
  const m = new THREE.MeshStandardMaterial({ map: body.col, normalMap: body.nor, normalScale: new THREE.Vector2(1.15, 1.15), roughness: 1, metalness: 1, envMapIntensity: body.mech ? 1.25 : 1 }); m.userData.u = u; m.customProgramCacheKey = () => 'titan' + body.mech;
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest; uniform sampler2D uOrm, uDetail; uniform float uHit, uGlow, uWound, uTime, uWet; uniform vec3 uHot; vec3 orm; float tAo, gr;')
      .replace('#include <map_fragment>', `#include <map_fragment>
      orm = texture2D(uOrm, vMapUv).rgb; tAo = texture2D(normalMap, vNormalMapUv).b; gr = texture2D(uDetail, vRest.xy * .23 + vRest.z * .17).a * .6 + texture2D(uDetail, vRest.zy * .71 + vRest.x * .3).a * .4; diffuseColor.rgb *= mix(.55, 1., tAo) * 1.5;
      float hurt = smoothstep(1.02 - uWound, 1.1 - uWound, gr + .28) * (1. - step(.1, orm.r)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.025, .02, .018), hurt * .8);`)
      .replace('#include <roughnessmap_fragment>', 'vec3 upW = inverseTransformDirection(normalize(vNormal), viewMatrix); float roughnessFactor = clamp(orm.g, .1, 1.); roughnessFactor = mix(roughnessFactor, roughnessFactor * .6, uWet * clamp(upW.y * .7 + .35, 0., 1.)); roughnessFactor = clamp(roughnessFactor * (.62 + .8 * gr), .08, 1.); roughnessFactor = mix(roughnessFactor, .95, hurt);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = orm.b * (1. - hurt);')
      .replace('#include <normal_fragment_maps>', 'vec3 mapN = vec3(texture2D(normalMap, vNormalMapUv).xy * 2. - 1., 0.); mapN.z = sqrt(clamp(1. - dot(mapN.xy, mapN.xy), .05, 1.)); mapN.xy *= normalScale; normal = normalize(tbn * mapN);' + (body.mech ? '' : ' { vec3 q = vRest * 1.9; float e = .012, h0 = texture2D(uDetail, q.xy + q.z * .37).a + texture2D(uDetail, q.zy * 1.7 + q.x * .41).r * .6; float hx = texture2D(uDetail, q.xy + q.z * .37 + vec2(e, 0.)).a + texture2D(uDetail, q.zy * 1.7 + q.x * .41 + vec2(e, 0.)).r * .6, hy = texture2D(uDetail, q.xy + q.z * .37 + vec2(0., e)).a + texture2D(uDetail, q.zy * 1.7 + q.x * .41 + vec2(0., e)).r * .6; normal = normalize(normal + tbn * vec3(h0 - hx, h0 - hy, 0.) * .55 * (1. - smoothstep(18., 45., length(vViewPosition)))); }'))
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.indirectDiffuse *= tAo; reflectedLight.indirectSpecular *= tAo * tAo; reflectedLight.directDiffuse *= mix(.6, 1., tAo); { float wrap = .5 + .5 * dot(normal, normalize(vViewPosition)); reflectedLight.indirectDiffuse += diffuseColor.rgb * (1. - .7 * metalnessFactor) * vec3(.3, .36, .44) * wrap * tAo; } reflectedLight.directSpecular *= tAo;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += map2(vMapUv) * orm.r * 4.2 * uGlow * (.85 + .25 * sin(uTime * 1.9 + vRest.y * 1.7)); totalEmissiveRadiance += uHot * hurt * smoothstep(.06, 0., abs(gr - .5)) * 1.6 * step(.02, uWound);
      { float fr = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 3.5); totalEmissiveRadiance += vec3(1., .78, .55) * fr * .3 * tAo * clamp(upW.y + .6, 0., 1.); totalEmissiveRadiance += vec3(1., .86, .7) * uHit * (.05 + fr * .32); }`)
      .replace('void main() {', 'vec3 map2(vec2 p) { return texture2D(map, p).rgb; }\nvoid main() {'); };
  return m;
}
