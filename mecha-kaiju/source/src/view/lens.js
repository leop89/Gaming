// A film camera for the finished picture: far things soften, fast camera moves smear a little. High quality only.
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
const VERT = 'varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const FRAG = /* glsl */`varying vec2 vU; uniform sampler2D tDiffuse, tDepth; uniform mat4 uBack, uPrev; uniform vec2 uPx; uniform float uNear, uFar, uFocus, uBlur, uSoft;
  float ok(float v) { return v > 0. && v < 1e4 ? min(v, 40.) : 0.; } vec3 tap(vec2 p) { vec3 c = texture2D(tDiffuse, clamp(p, 0., 1.)).rgb; return vec3(ok(c.r), ok(c.g), ok(c.b)); }
  float far_(vec2 p) { float d = texture2D(tDepth, clamp(p, 0., 1.)).r; return uNear * uFar / (uFar - d * (uFar - uNear)); }
  float soft(float z) { return clamp((z - uFocus * 1.9) / (uFocus * 5. + 40.), 0., 1.) + clamp((uFocus * .42 - z) / (uFocus * .3), 0., 1.) * .9; }
  void main() {
    float d = texture2D(tDepth, vU).r, z = far_(vU); vec3 c = tap(vU); vec2 v = vec2(0.);
    if (uBlur > 0.) { vec4 w = uBack * vec4(vU * 2. - 1., d * 2. - 1., 1.); vec4 q = uPrev * vec4(w.xyz / w.w, 1.); if (q.w > 0.) { v = (vU - (q.xy / q.w * .5 + .5)) * uBlur * smoothstep(uFocus * .55, uFocus * 1.3, z); float l = length(v); v *= min(1., .018 / max(l, 1e-5)); if (l > .0012) { float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.2))) * 43758.5); vec3 s = vec3(0.); for (int i = 0; i < 7; i++) s += tap(vU - v * (float(i) + n - 3.) / 7.); c = s / 7.; } } }
    float k = soft(z) * uSoft; if (k > .04) { vec3 s = c; float t = 1.; for (int i = 0; i < 14; i++) { float a = float(i) * 2.4, r = sqrt(float(i) + .5) / 3.8; vec2 p = vU + vec2(cos(a), sin(a)) * r * k * uPx * 4.2; float w = step(.03, soft(far_(p))); s += tap(p) * w; t += w; } c = s / t; }
    gl_FragColor = vec4(c, 1.); }`;
export class Lens extends Pass {
  constructor(cam) { super(); this.cam = cam; this.prev = new THREE.Matrix4(); this.first = true; this.u = { tDiffuse: { value: null }, tDepth: { value: null }, uBack: { value: new THREE.Matrix4() }, uPrev: { value: this.prev }, uPx: { value: new THREE.Vector2() }, uNear: { value: 0.3 }, uFar: { value: 900 }, uFocus: { value: 15 }, uBlur: { value: 0.45 }, uSoft: { value: 1 } }; this.mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false }); this.quad = new FullScreenQuad(this.mat); }
  focus(d) { this.u.uFocus.value += (d - this.u.uFocus.value) * 0.12; }
  render(r, write, read, dt) { const c = this.cam, u = this.u, now = (this.now ||= new THREE.Matrix4()).multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); if (this.first) { this.prev.copy(now); this.first = false; } u.tDiffuse.value = read.texture; u.tDepth.value = read.depthTexture; u.uBack.value.copy(now).invert(); u.uPx.value.set(1 / read.width, 1 / read.height).multiplyScalar(Math.max(1, read.height / 900)); u.uNear.value = c.near; u.uFar.value = c.far; u.uBlur.value = this.amount * Math.min(1.5, 0.0167 / Math.max(dt, 0.004)); r.setRenderTarget(this.renderToScreen ? null : write); this.quad.render(r); this.prev.copy(now); }
  dispose() { this.mat.dispose(); this.quad.dispose(); }
}
