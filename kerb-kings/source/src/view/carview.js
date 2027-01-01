// What a car looks like while it drives: lean, squash, spinning wheels, a driver who reacts.
import * as THREE from 'three';
import { paintMaterial } from './paint.js';
import { drawLivery } from './livery.js';
import { plainLit } from './road.js';
const lerp = (a, b, t) => a + (b - a) * t, ang = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
const KEYS = ['x', 'y', 'z', 'yaw', 'slide', 'v', 'steer'];
const UP = new THREE.Vector3(0, 1, 0), F = new THREE.Vector3(), R = new THREE.Vector3(), U = new THREE.Vector3(), M = new THREE.Matrix4();
let blob; function blobTexture() { if (blob) return blob; const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.filter = 'blur(9px)'; g.fillStyle = '#000'; g.beginPath(); g.roundRect(13, 14, 38, 100, 10); g.fill(); return (blob = new THREE.CanvasTexture(c)); }
function plateMaterial(w) { const c = document.createElement('canvas'); c.width = 256; c.height = 72; const g = c.getContext('2d'); g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, 256, 72); g.fillStyle = '#1f5fd0'; g.fillRect(0, 0, 26, 72); g.fillStyle = '#15171c'; g.font = 'italic 800 62px "Barlow Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${w.name.toUpperCase()} ${w.number}`, 141, 39); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return plainLit({ map: t, roughness: 0.5 }); }
const shieldMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, k: { value: 1 } }, vertexShader: 'varying vec3 n,v,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: 'varying vec3 n,v,p;uniform float t,k;void main(){float f=pow(1.-abs(dot(n,v)),2.2);float s=smoothstep(.86,1.,sin(p.y*16.-t*6.))*.3;vec3 c=mix(vec3(.1,1.2,2.2),vec3(1.6,2.4,2.8),f);gl_FragColor=vec4(c,(f*.85+s*.35+.05)*k);}' });

export class CarView {
  constructor(car, models, scene, far = 24) {
    this.farAt = far; this.swap = [];
    this.car = car; this.models = models; this.now = {}; this.was = {}; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); scene.add(this.root); this.scene = scene;
    this.names = { get: (q) => Object.entries({ ...models.cars, ...models.folk }).find(([, v]) => v === q)?.[0], far: (n) => models.cars[n + '_far'] || models.folk[n + '_far'] };
    const R_ = car.who, g = models.cars['car_' + R_.body], u = this.u = g.userData; this.mat = paintMaterial({ livery: drawLivery(R_), colors: R_.paint }); this.glass = paintMaterial({ glass: true });
    const add = (geo, mat, to = this.body, cast = true) => { const o = new THREE.Mesh(geo, mat), name = this.names.get(geo); o.castShadow = cast; if (name) this.swap.push([o, geo, this.names.far(name)]); o.receiveShadow = true; to.add(o); return o; };
    add(g, this.mat); const gl = add(models.cars['glass_' + R_.body], this.glass, this.body, false); gl.renderOrder = 3;
    this.driver = new THREE.Group(); this.driver.position.set(...u.seat); this.body.add(this.driver); add(models.folk['body_' + R_.id], this.mat, this.driver); this.head = add(models.folk['head_' + R_.id], this.mat, this.driver); this.head.position.set(0, 0.42, 0.02);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.47, 0.13), plateMaterial(R_)), tail = { corsa: [1.70, 0.66], baron: [1.74, 0.47], hammer: [1.70, 0.73], pike: [1.42, 0.62], vanta: [1.74, 0.68], kaze: [1.69, 0.70] }[R_.body]; pl.position.set(0, tail[1], -tail[0] - 0.042); pl.rotation.y = Math.PI; this.body.add(pl); this.plate = pl;
    this.wheels = [[1, u.fy, u.r, 1], [-1, u.fy, u.r, 1], [1, u.ry, u.rr, 0], [-1, u.ry, u.rr, 0]].map(([x, z, r, front]) => { const k = new THREE.Group(), w = add(models.cars['wheel_' + u.rim], this.mat, k); k.position.set(x * 0.8, r, z); k.scale.setScalar(r); if (x > 0) w.rotation.y = Math.PI; this.root.add(k); return { k, w, r, front, side: x, spin: 0 }; });
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 5.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTexture(), transparent: true, depthWrite: false, opacity: 0.62, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.shadow.renderOrder = 1; scene.add(this.shadow);
    this.shield = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), shieldMat()); this.shield.scale.set(1.75, 1.35, 2.35); this.shield.position.y = 0.65; this.shield.visible = false; this.shield.renderOrder = 5; this.root.add(this.shield);
    this.squash = 0; this.squashV = 0; this.roll = 0; this.pitch = 0; this.turn = 0; this.nod = 0; this.trickA = 0; this.look = 0; this.snap(); this.snap();
  }
  snap() { const { now, was, car } = this; for (const k of KEYS) { was[k] = now[k] ?? car[k]; now[k] = car[k]; } } // called once per game step
  kick(v) { this.squashV += v; }
  // Simpler shapes once the car is small on screen.
  detail(cam) { const d = Math.hypot(this.root.position.x - cam.x, this.root.position.z - cam.z), far = this.light ? d > this.farAt - 2 : d > this.farAt; if (far === this.light) return; this.light = far; for (const [o, near, thin] of this.swap) if (thin) o.geometry = far ? thin : near; }
  draw(a, dt, time) {
    const { car, now, was, root } = this, t = car.track, jump = Math.hypot(now.x - was.x, now.z - was.z) > 6, q = jump ? 1 : a; root.visible = !(car.rescue > 0);
    const x = lerp(was.x, now.x, q), y = lerp(was.y, now.y, q), z = lerp(was.z, now.z, q), yaw = ang(was.yaw, now.yaw, q) - lerp(was.slide, now.slide, q), v = lerp(was.v, now.v, q), steer = lerp(was.steer, now.steer, q);
    this.at = { x, y, z, yaw, v }; root.position.set(x, y, z); this.tilt(yaw, dt); this.spring(dt, v, steer, time);
    for (const w of this.wheels) { w.spin += v * dt / w.r; w.w.rotation.x = (w.side > 0 ? -1 : 1) * w.spin; w.k.rotation.y = w.front ? -steer * 0.42 + (car.drift ? car.drift * 0.5 : 0) : 0; const g = car.air && car.airTime > 0.1 ? -0.10 : Math.sin(w.spin * 0.31 + w.side * 2 + w.front) * 0.006 * Math.min(1, v / 20); w.k.position.y += (w.r + g - w.k.position.y) * Math.min(1, dt * 18); }
    const gy = t.ground(car.s, car.d), h = Math.max(0, y - gy); this.shadow.visible = root.visible && gy > -50; this.shadow.position.set(x, gy + 0.035, z); this.shadow.quaternion.copy(this.flat || root.quaternion); this.shadow.material.opacity = 0.62 * Math.max(0, 1 - h / 4); this.shadow.scale.setScalar(1 + h * 0.12);
    this.shield.visible = car.airbag > 0; if (car.airbag > 0) { this.shield.material.uniforms.t.value = time; this.shield.material.uniforms.k.value = Math.min(1, car.airbag / 1.2) * (car.airbag < 1.5 ? 0.6 + 0.4 * Math.sin(time * 20) : 1); }
    const u = this.mat.userData.u; u.uBrake.value = car.input.brake > 0 && v > 1 ? 1 : 0; const c = car.comet > 0 ? 0.55 + 0.25 * Math.sin(time * 30) : 0; u.uFlash.value.setRGB(c * 1.4, c * 0.9, c * 0.15);
    if (car.safe > 0 && !car.spin && !car.comet && !car.airbag) root.visible = root.visible && Math.sin(time * 34) > -0.55;
  }
  tilt(yaw, dt) { // sit flat on the slope of the road; hang level in the air
    const c = this.car, t = c.track; F.set(Math.sin(yaw), 0, Math.cos(yaw)); U.copy(UP);
    if (!c.air && !t.inGap(c.s + 1.5) && !t.inGap(c.s - 1.5)) { const sl = (t.height(c.s + 1.4, c.d) - t.height(c.s - 1.4, c.d)) / 2.8, bk = t.get('bank', c.s), tx = t.get('tx', c.s), tz = t.get('tz', c.s); U.set(-sl * tx + bk * tz, 1, -sl * tz - bk * tx).normalize(); } else U.addScaledVector(F, -Math.max(-0.35, Math.min(0.35, c.vy * 0.022))).normalize();
    this.up = this.up ? this.up.lerp(U, Math.min(1, dt * 11)).normalize() : U.clone(); R.crossVectors(this.up, F).normalize(); F.crossVectors(R, this.up); M.makeBasis(R, this.up, F); this.root.quaternion.setFromRotationMatrix(M); this.flat = this.root.quaternion.clone();
  }
  spring(dt, v, steer, time) {
    const c = this.car; this.squashV += (-this.squash * 260 - this.squashV * 15) * dt; this.squash += this.squashV * dt; const s = Math.max(-0.28, Math.min(0.28, this.squash)); this.body.scale.set(1 - s * 0.45, 1 + s, 1 - s * 0.35);
    const acc = (v - (this.lastV ?? v)) / Math.max(dt, 1e-3); this.lastV = v; const wantR = (c.drift ? c.drift * 0.10 : steer * 0.055 * Math.min(1, v / 20)), wantP = Math.max(-0.07, Math.min(0.06, -acc * 0.0022)) - (c.boost > 0 && !c.air ? 0.045 : 0); this.roll += (wantR - this.roll) * Math.min(1, dt * 9); this.pitch += (wantP - this.pitch) * Math.min(1, dt * 8);
    let spinY = 0, tr = 0; if (c.spin > 0) { const k = 1 - c.spin / 1.15; spinY = (1 - (1 - k) ** 2.4) * Math.PI * 4; } if (c.trick && c.air) this.trickA = Math.min(1, this.trickA + dt * 1.9); else this.trickA = 0; if (this.trickA > 0) tr = (1 - (1 - this.trickA) ** 2) * Math.PI * 2 * c.trick;
    this.body.rotation.set(this.pitch, spinY, tr + this.roll); this.body.position.y = Math.sin(time * 41 + c.id) * 0.0035 + (this.trickA > 0 ? Math.sin(this.trickA * Math.PI) * 0.35 : 0);
    this.carry(spinY, tr); const wantT = -steer * 0.55 + (c.drift ? c.drift * 0.35 : 0) + this.look; this.turn += (wantT - this.turn) * Math.min(1, dt * 9); this.nod += ((c.spin > 0 ? 0.35 : c.boost > 0 ? -0.12 : 0) - this.nod) * Math.min(1, dt * 7); this.head.rotation.set(this.nod + Math.sin(time * 9 + c.id) * 0.012, this.turn, -this.turn * 0.25 - this.roll * 0.8); const puff = 1 + Math.max(-0.1, Math.min(0.14, -this.squash * 0.9)); this.head.scale.set(puff, 2 - puff, puff);
  }
  carry(spinY, tr) { // wheels follow the body through spins and tricks
    const on = spinY || tr; if (!on && !this.carried) return; this.carried = on; const b = this.body; if (!this.rig) { this.rig = new THREE.Group(); this.root.add(this.rig); for (const w of this.wheels) this.rig.add(w.k); } this.rig.rotation.set(0, spinY, tr); this.rig.position.y = on ? b.position.y : 0;
  }
  portrait(on) { this.shadow.visible = on; }
  free() { this.scene.remove(this.root, this.shadow); this.mat.userData.u.uLiv.value.dispose(); this.mat.dispose(); this.plate.material.map.dispose(); this.plate.material.dispose(); this.glass.dispose(); this.shadow.material.dispose(); this.shadow.geometry.dispose(); this.shield.geometry.dispose(); this.shield.material.dispose(); }
}
