// Puts the picture together and owns the renderer, the light and the quality levels.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { makeGround, makeSea, makeSky } from './ground.js';
import { City, see } from './city.js';
import { Extras } from './extras.js';
import { Particles, Debris, Beams, Rain } from './fx.js';
import { Props } from './props.js';
import { Rig } from './rig.js';
import { Effects } from './effects.js';
import { Camera } from './camera.js';
import { bodyOf } from './bodies.js';
import { shared, titanMaterial } from './materials.js';
export const QUALITY = { low: { px: 0.7, shadow: 1024, bloom: false, rain: 0.35, fx: 0.45, hi: false }, medium: { px: 1, shadow: 1536, bloom: true, rain: 0.7, fx: 0.75, hi: false }, high: { px: 1.5, shadow: 2048, bloom: true, rain: 1, fx: 1, hi: true } };
const GRADE = { uniforms: { tDiffuse: { value: null }, uHurt: { value: 0 }, uTime: shared.uTime, uPunch: { value: 0 }, uLow: { value: 0 } }, vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `varying vec2 vU; uniform sampler2D tDiffuse; uniform float uHurt, uTime, uPunch, uLow; vec3 aces(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  void main() { vec2 d = vU - .5; float r = dot(d, d); vec3 c; if (uPunch > .01) { vec2 o = d * uPunch * .009; c = vec3(texture2D(tDiffuse, vU + o).r, texture2D(tDiffuse, vU).g, texture2D(tDiffuse, vU - o).b); } else c = texture2D(tDiffuse, vU).rgb; c = aces(c * 1.05); c = pow(c, vec3(1. / 2.2)); float l = dot(c, vec3(.3, .6, .1)); c = mix(vec3(l), c, 1.12); c += (vec3(-.012, .006, .02)) * (1. - l) + vec3(.022, .008, -.016) * l; c *= 1. - r * .72; c = mix(c, c * vec3(1.1, .3, .22), clamp(uHurt * r * 3.2, 0., .75)); c += (fract(sin(dot(vU * 917. + uTime, vec2(12.99, 78.2))) * 43758.5) - .5) * .022; gl_FragColor = vec4(c, 1.); }` };
export class Stage {
  constructor(canvas) { this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; this.r.toneMapping = THREE.NoToneMapping; this.cam = new Camera(); this.q = QUALITY.medium; this.auto = 1; this.time = 0; this.env(); }
  env() { const p = new THREE.PMREMGenerator(this.r), s = new THREE.Scene(); s.add(makeSky()); this.envTex = p.fromScene(s, 0.02, 0.1, 900).texture; p.dispose(); }
  load(game) { // builds the island for a new match
    if (this.scene) this.clear(); const s = this.scene = new THREE.Scene(), w = game.world; this.game = game; s.environment = this.envTex; s.environmentIntensity = 0.75; s.fog = new THREE.FogExp2('#5c5b5a', 0.0078); this.grounds ||= {}; const g = this.grounds[this.q.hi] ||= makeGround(w, this.q.hi); this.sky ||= makeSky(); this.sea ||= makeSea(); this.city = new City(w); this.extras = new Extras(w, game.crowd); this.fx = new Particles(); this.debris = new Debris(); this.beams = new Beams(); this.rain = new Rain(1600); this.props = new Props(w); this.rigs = new Map(); this.hurt = 0; this.punch = 0;
    const sun = this.sun = new THREE.DirectionalLight('#ffb27a', 3.9); sun.castShadow = true; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 10, far: 190 }); this.fill = new THREE.HemisphereLight('#8fa9bb', '#39312b', 0.95); this.lamps = [0, 1].map(() => new THREE.PointLight('#fff', 0, 34, 1.7));
    s.add(this.sky, this.sea.mesh, g, this.city.root, this.extras.root, this.debris.mesh, this.props.root, this.fx.mesh, this.beams.root, this.rain.mesh, sun, sun.target, this.fill, ...this.lamps); this.effects = new Effects(this, game); this.cam.fresh = true; this.cam.trauma = 0; shared.uFlash.value = 0; this.setQuality(this.q); this.compose();
  }
  clear() { this.extras.decals.material.map.dispose(); this.scene.remove(this.sky, this.sea.mesh, ...Object.values(this.grounds)); this.scene.traverse((o) => { if (o.isMesh || o.isLineSegments) { if (!o.isSkinnedMesh) o.geometry.dispose(); if (o.skeleton) o.skeleton.dispose(); if (o.isInstancedMesh) o.dispose(); } if (o.isLight && o.shadow?.map) o.shadow.map.dispose(); }); }
  setQuality(q) { this.q = q; if (!this.sun) return; const m = this.sun.shadow; if (m.mapSize.x !== q.shadow) { m.mapSize.set(q.shadow, q.shadow); m.map?.dispose(); m.map = null; } this.rain.mesh.geometry.setDrawRange(0, Math.floor(1600 * q.rain) * 2); this.fx.budget = q.fx; this.size(); if (this.composer) this.compose(); }
  compose() { this.composer?.passes.forEach((p) => p.dispose?.()); this.composer?.dispose(); const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: this.q.hi ? 4 : this.q.bloom ? 2 : 0 }), c = this.composer = new EffectComposer(this.r, t); c.addPass(new RenderPass(this.scene, this.cam.cam)); if (this.q.bloom) { this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.55, 1.05); c.addPass(this.bloom); } this.grade = new ShaderPass(GRADE); c.addPass(this.grade); this.size(); }
  size() { const w = window.innerWidth, h = window.innerHeight, px = Math.min(window.devicePixelRatio || 1, 2) * 0 + Math.min(this.q.px, Math.max(1, window.devicePixelRatio || 1) * (this.q.px < 1 ? this.q.px : 1)) * this.auto; this.r.setPixelRatio(px); this.r.setSize(w, h, false); this.composer?.setPixelRatio(px); this.composer?.setSize(w, h); this.cam.cam.aspect = w / h; this.cam.cam.updateProjectionMatrix(); }
  rig(f) { let r = this.rigs.get(f); if (!r) { const b = bodyOf(f.kind), m = titanMaterial(b); r = new Rig(b, m); r.u = m.userData.u; if (this.game.o.two && f.id === 2 && this.game.fighters[0].kind === f.kind) m.color.set('#7fa2ff'); r.onStep = (x, z, v, q) => this.effects.step(x, z, v, q); this.rigs.set(f, r); this.scene.add(r.root); } return r; }
  draw(dt, real = dt) {
    const g = this.game; this.time += dt; shared.uTime.value = this.time; this.beams.start(); for (const f of g.fighters) { const r = this.rig(f); r.root.visible = !f.out; if (f.out) continue; r.update(f, f.freeze > 0 ? dt * 0.05 : dt); const hp = f.hp / f.max; r.u.uHit.value = Math.max(0, r.u.uHit.value - real * 6); r.u.uWound.value += (Math.max(0, 0.62 - hp) * 0.85 - r.u.uWound.value) * Math.min(1, dt * 3); r.u.uGlow.value = f.st === 'ko' ? Math.max(0.05, 1 - f.t * 0.5) : f.st === 'signature' || f.st === 'beam' ? 1.7 + Math.sin(this.time * 30) * 0.4 : 1 + 0.5 * (f.fury >= 100 ? 0.6 + 0.5 * Math.sin(this.time * 6) : 0); if (f.freeze > 0) { r.root.position.x += Math.sin(this.time * 400) * 0.06; } }
    this.effects.tick(dt); this.city.tick(dt, this.time); this.extras.tick(dt, this.time); this.props.tick(g, this.rigs, this.time); this.fx.tick(dt); this.debris.tick(dt); this.beams.tick(dt); this.sea.tick(dt); this.light(); const u = this.grade.uniforms; this.hurt = Math.max(0, this.hurt - real * 1.4); this.punch = Math.max(0, this.punch - real * 4); u.uHurt.value = Math.max(this.hurt, this.lowHp || 0); u.uPunch.value = this.punch * this.cam.shakeK; this.composer.render(real);
  }
  light() { const a = this.focus || this.cam.look, s = this.sun, k = 60 / this.q.shadow * 4, x = Math.round(a.x / k) * k, z = Math.round(a.z / k) * k; s.target.position.set(x, 0, z); s.position.set(x - 84, 46, z - 12); }
  hideFor(...l) { see.uSee.value.forEach((v, i) => { const f = l[i]; v.set(f ? f.x : 0, f ? f.y + f.h * 0.5 : -500, f ? f.z : 0); }); }
}
