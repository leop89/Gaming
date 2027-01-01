// The renderer, lights, cameras and picture effects.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { TILES, groundTexture } from '../art/tiles.js';
import { treeSheet, smallSheet } from '../art/props.js';
import { rng } from '../sim/game.js';
import { LAMPS } from '../sim/layout.js';
import { shared, tex, sheetTex, solidMat, glowMat } from './mats.js';
import { buildVillage, buildPlants, CHIMNEYS } from './village.js';
import { buildGround, buildWater, buildSky, Hours, groundY } from './nature.js';
import { Particles } from './sparks.js';
import { Actors } from './actors.js';
import { effects } from './effects.js';
const FINAL = { uniforms: { tDiffuse: { value: null }, px: { value: new THREE.Vector2() }, tilt: { value: 1 }, hurt: { value: 0 }, dim: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse; uniform vec2 px; uniform float tilt, hurt, dim;
  void main(){ float b = tilt*smoothstep(.2,.52,abs(u.y-.47))*2.6; vec3 c = texture2D(tDiffuse,u).rgb;
    if (b > .15) { c *= .2; for (int i=1;i<5;i++){ float o = float(i)*b*.75, w = .2-.0*float(i); c += .5*w*(texture2D(tDiffuse,u+vec2(px.x*o,px.y*o*.5)).rgb+texture2D(tDiffuse,u-vec2(px.x*o*.5,-px.y*o)).rgb); } }
    float v = length((u-.5)*vec2(1.05,.95)); c *= 1.-smoothstep(.42,.95,v)*.5; c = mix(c, c*vec3(1.35,.5,.42)+vec3(.18,0.,0.), hurt*smoothstep(.2,.75,v)); c *= 1.-dim*.45;
    c = max(c,0.); c = c/(1.+max(vec3(0.),c-.75)*.55); c = mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-.055, step(.0031308,c)); c = mix(c, c*c*(3.-2.*c), .22); gl_FragColor = vec4(c,1.); }` };
export const QUALITY = { low: { px: 1, bloom: false, shadow: 0, lights: 2, fx: 0.55 }, medium: { px: 1.25, bloom: true, shadow: 1024, lights: 4, fx: 0.85 }, high: { px: 2, bloom: true, shadow: 2048, lights: 4, fx: 1 } };
const wait = () => new Promise(r => setTimeout(r, 0)), smooth = t => t * t * (3 - 2 * t);
export class Stage {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.r.shadowMap.type = THREE.PCFShadowMap; this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(0x56587c, 32, 95); this.cam = new THREE.PerspectiveCamera(32, 1, 0.1, 320); this.scene.add(this.cam);
    this.view = { yaw: 0, lean: 0, fp: 0 }; this.look = { yaw: 0, pitch: 0 }; this.focus = new THREE.Vector3(0, 0, 1); this.shakeT = 0; this.shakeA = 0; this.hurt = 0; this.kick = 0; this.scaleRes = 1; this.wantFp = false; this.flashes = []; this.hero = new THREE.Vector3();
  }
  async build(progress) {
    const S = this.scene, rand = rng(42); this.moon = new THREE.DirectionalLight(0xffffff, 1.5); this.moon.position.set(-15, 24, 13); const c = this.moon.shadow.camera; c.left = -30; c.right = 30; c.top = 26; c.bottom = -26; c.near = 1; c.far = 70; this.moon.shadow.bias = -0.0006; this.moon.shadow.normalBias = 0.05; this.moon.castShadow = true; this.fill = new THREE.HemisphereLight(0xffffff, 0x444444, 1.3); S.add(this.moon, this.moon.target, this.fill);
    progress(0.1, 'Laying the cobbles'); await wait(); buildGround(S, groundTexture(1300, 1100, 52, 44)); progress(0.45, 'Raising the roofs'); await wait();
    const t = {}; for (const k in TILES) t[k] = tex(TILES[k](), true, true); this.mats = { ...Object.fromEntries(Object.entries(t).map(([k, m]) => [k, solidMat(m, k === 'cloth' ? { side: THREE.DoubleSide } : {})])), iron: solidMat(null), dark: solidMat(null), glow: glowMat() }; Object.assign(this, buildVillage(S, this.mats));
    progress(0.6, 'Planting the willows'); await wait(); buildPlants(S, sheetTex(treeSheet()), sheetTex(smallSheet()), rand); this.water = buildWater(S); this.sky = buildSky(S); this.hours = new Hours(S, this.sky, this.water, this.moon, this.fill);
    progress(0.75, 'Waking the neighbours'); await wait(); this.fx = new Particles(S); this.actors = new Actors(S, this.mats, this.fx); this.cam.add(this.actors.hands);
    this.flames = LAMPS.map(l => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), new THREE.MeshBasicMaterial({ color: 0xffffff })); m.position.set(l.x, 3.5, l.z); S.add(m); const p = new THREE.PointLight(0xffa850, 60, 15, 1.7); p.position.set(l.x, 3.9, l.z); S.add(p); return { m, p, k: 1 }; });
    this.lantern = new THREE.PointLight(0xffb860, 9, 8, 1.6); this.flash = new THREE.PointLight(0xffc870, 0, 11, 1.6); S.add(this.lantern, this.flash); progress(0.95, 'Lighting the lamps'); await wait();
  }
  setQuality(name) {
    this.qName = name; const q = this.q = QUALITY[name]; this.r.shadowMap.enabled = q.shadow > 0; this.moon.castShadow = q.shadow > 0; if (q.shadow) { this.moon.shadow.mapSize.set(q.shadow, q.shadow); this.moon.shadow.map?.dispose(); this.moon.shadow.map = null; } this.r.shadowMap.autoUpdate = false; this.r.shadowMap.needsUpdate = true; this.fx.scale = q.fx; this.flash.visible = name !== 'low'; this.scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
    this.composer?.dispose(); this.composer = null; if (q.bloom) { const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: name === 'high' ? 4 : 0 }); this.composer = new EffectComposer(this.r, rt); this.composer.addPass(new RenderPass(this.scene, this.cam)); this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.42, 0.55, 0.86); this.composer.addPass(this.bloom); this.final = new ShaderPass(FINAL); this.composer.addPass(this.final); } this.resize();
  }
  resize() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, this.q.px) * this.scaleRes; this.r.setPixelRatio(pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; if (this.composer) { this.composer.setPixelRatio(pr); this.composer.setSize(w, h); this.final.uniforms.px.value.set(1.4 / w, 1.4 / h); } }
  reset(g) { this.actors.reset(g); this.focus.set(g.player.x, 0, g.player.z); this.fx.list.length = 0; this.hours.set(0); this.look.yaw = 0; this.look.pitch = 0; this.hurt = 0; this.r.shadowMap.needsUpdate = true; }
  shake(a, t = 0.25) { if (this.noShake) return; this.shakeA = Math.max(a, this.shakeT > 0 ? this.shakeA : 0); this.shakeT = Math.max(this.shakeT, t); this.shakeD = t; }
  onEvent(e, g) { effects[e.type]?.(this, e, g); }
  light(x, y, z, power, life = 0.12, color = 0xffc870) { if (power < this.flash.intensity) return; this.flash.position.set(x, y, z); this.flash.color.set(color); this.flash.intensity = power; this.flashLife = life; }
  camera(g, dt, o) {
    const p = g.player, v = this.view; v.fp += Math.sign((this.wantFp ? 1 : 0) - v.fp) * Math.min(Math.abs((this.wantFp ? 1 : 0) - v.fp), dt / 0.45); const k = smooth(v.fp), cam = this.cam, ez = 1 - Math.exp(-7 * dt), tall = innerHeight > innerWidth;
    if (o.menu) { const t = performance.now() / 1000; this.focus.lerp(V.set(Math.sin(t * 0.07) * 6, 0, 1.5 + Math.cos(t * 0.05) * 2.5), 1 - Math.exp(-dt)); } else { const lead = o.touch ? 1.2 : 1.7; this.focus.lerp(V.set(p.x + p.ax * lead, 0, p.z + p.az * lead * 0.7), ez); }
    const pitch = 0.74, boss = this.bossK = (this.bossK || 0) + ((g.gloams.some(e => e.kind === 'snuffer' && !e.calm) && !o.menu ? 1 : 0) - (this.bossK || 0)) * (1 - Math.exp(-1.5 * dt)), dist = boss * 4.5 + (o.menu ? 23 : tall ? 29 : o.touch ? 18.5 : 20.5); A.set(this.focus.x, this.focus.y + 0.9 + Math.sin(pitch) * dist, this.focus.z - boss * 1.6 + Math.cos(pitch) * dist); QA.setFromEuler(E.set(-pitch, 0, 0));
    const bob = p.moving && !this.noShake ? Math.sin(p.walk * Math.PI) * 0.035 : 0; B.set(p.x, (g.over === 'hurt' ? 0.7 : 1.48) + bob, p.z); QB.setFromEuler(E.set(this.look.pitch + this.kick * 0.02, this.look.yaw, 0)); cam.position.lerpVectors(A, B, k); cam.quaternion.slerpQuaternions(QA, QB, k); cam.fov = 32 + (o.fov - 32) * k; cam.updateProjectionMatrix();
    if (this.shakeT > 0) { this.shakeT -= dt; const s = this.shakeA * Math.max(0, this.shakeT / this.shakeD) * (1 - k * 0.6); cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s; }
    v.yaw = this.look.yaw * k; v.lean = 0.4 * (1 - k); cam.updateMatrixWorld(); shared.yaw.value = v.yaw; shared.lean.value = 0.42 * (1 - k); shared.cut.value = o.menu ? 0 : 1 - k; this.hero.set(p.x, 0.9, p.z).applyMatrix4(cam.matrixWorldInverse); shared.hero.value.set(this.hero.x, this.hero.y, -this.hero.z);
    const h = this.actors.hands; h.visible = v.fp > 0.6 && !o.menu; if (h.visible) { const hh = 2 * Math.tan(cam.fov * Math.PI / 360) * 0.5, s = hh * 0.86 * Math.min(1, cam.aspect * 0.8); h.scale.set(s, s, 1); const sway = Math.sin(p.walk * Math.PI) * 0.012, up = (1 - k) * 0.4 + this.kick * 0.03; h.position.set(Math.min(hh * cam.aspect / 2 - s * 0.42, hh * 0.62) + sway, -hh / 2 + s * 0.34 - Math.abs(sway) - up, -0.5); h.userData.map.offset.x = g.t - p.shotT < 0.09 ? 0.5 : 0; }
  }
  frame(g, dt, o) {
    shared.time.value += dt; this.camera(g, dt, o); const T = shared.time.value; this.actors.sync(g, this.view, dt); this.kick *= Math.exp(-14 * dt); this.hurt *= Math.exp(-3.2 * dt);
    this.hours.toward(g.over === 'dawn' ? 4 : g.over === 'dark' ? 3 : [0, 0.6, 1.2, 1.8, 2.4, 3][Math.min(5, g.wave)], dt * (g.over === 'dawn' ? 2.2 : 1));
    g.lamps.forEach((l, i) => { const f = this.flames[i], want = l.lit ? 0.3 + 0.7 * l.light / 100 : 0; f.k += (want - f.k) * (1 - Math.exp(-6 * dt)); const hit = g.t - l.hitT < 0.3, fl = 1 + Math.sin(T * 11 + i * 2) * 0.05 + (hit ? Math.sin(T * 47) * 0.25 : 0), b = Math.max(0.001, f.k * fl); f.m.scale.set(b, b * 1.5, b); f.m.rotation.y = T * 2; f.m.material.color.setRGB(2.6, 1.6, 0.62); f.p.intensity = 62 * f.k * fl; f.p.distance = 15; this.water.lamps.value[i].z = f.k;
      if (l.lit && Math.random() < dt * 5) this.fx.add(l.x + (Math.random() - 0.5) * 0.4, 3.7, l.z, { color: 0xffb040, size: 0.09, vy: 1.2, life: 0.9 }); if (l.light < 55 && Math.random() < dt * 9) this.fx.add(l.x, 4.4, l.z, { color: 0x4a4658, solid: 0.7, size: 0.2, end: 0.55, vy: 1.1, vx: 0.35, life: 1.6 }); });
    const far = this.flames.map(f => f.p).sort((a, b) => (a.position.x - this.focus.x) ** 2 + (a.position.z - this.focus.z) ** 2 - (b.position.x - this.focus.x) ** 2 - (b.position.z - this.focus.z) ** 2); far.forEach((l, i) => { l.visible = i < this.q.lights; });
    const p = g.player, nearLamp = g.lamps.reduce((m, l) => Math.max(m, l.lit ? 1 - Math.hypot(l.x - p.x, l.z - p.z) / 9 : 0), 0); this.lantern.position.set(p.x + p.ax * 0.5, 1.0, p.z + p.az * 0.5 + 0.9); this.lantern.intensity = (8 - nearLamp * 4) * (1 + Math.sin(T * 9) * 0.04); if (this.flash.intensity > 0) this.flash.intensity *= Math.exp(-dt / (this.flashLife || 0.1)); this.sailGroup.rotation.z -= dt * 0.35; this.ambient(dt, T); this.fx.step(dt); this.sky.mesh.position.copy(this.cam.position);
    if (this.composer) { const u = this.final.uniforms; u.tilt.value = this.q.px > 1.3 || !o.touch ? 1 - this.view.fp : 0; u.hurt.value = Math.min(1, this.hurt + (p.hp < 30 && !g.over && !o.menu ? 0.35 + Math.sin(T * 5) * 0.12 : 0)); u.dim.value = o.dim ? 1 : 0; this.composer.render(dt); } else this.r.render(this.scene, this.cam);
  }
  ambient(dt, T) {
    if (Math.random() < dt * 5) { const c = CHIMNEYS[Math.floor(Math.random() * CHIMNEYS.length)]; this.fx.add(c[0], c[1], c[2], { color: 0x8a86a0, solid: 0.26, size: 0.2, end: 0.6, vy: 0.9, vx: 0.35 + Math.random() * 0.2, life: 3.2 }); }
    if (Math.random() < dt * 9 && this.hours.at < 3.6) { const x = this.focus.x + (Math.random() - 0.5) * 30, z = this.focus.z + (Math.random() - 0.5) * 22; this.fx.add(x, 0.4 + Math.random() * 1.8, z, { color: 0xd8f070, size: 0.075, end: 0.06, vx: Math.sin(T + x) * 0.4, vz: Math.cos(T + z) * 0.4, vy: 0.12, life: 3.4 }); }
    if (Math.random() < dt * 3) this.fx.add(this.focus.x + (Math.random() - 0.5) * 34, 3 + Math.random() * 3, this.focus.z - 8 + Math.random() * 18, { color: 0x6f9a56, solid: 0.9, size: 0.12, end: 0.1, vx: 0.9, vy: -0.55, vz: 0.25, life: 5, floor: true });
  }
  groundAt(sx, sy, out) { V.set(sx / innerWidth * 2 - 1, 1 - sy / innerHeight * 2, 0.5).unproject(this.cam).sub(this.cam.position); const t = (0.8 - this.cam.position.y) / V.y; out.x = this.cam.position.x + V.x * t; out.z = this.cam.position.z + V.z * t; return t > 0; }
  screenOf(x, y, z, out) { V.set(x, y, z).applyMatrix4(this.cam.matrixWorldInverse); const behind = V.z > 0; V.applyMatrix4(this.cam.projectionMatrix); out.x = (V.x * 0.5 + 0.5) * innerWidth; out.y = (0.5 - V.y * 0.5) * innerHeight; out.behind = behind; return out; }
}
const V = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), QA = new THREE.Quaternion(), QB = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ');
export { groundY };
