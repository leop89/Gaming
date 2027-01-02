// The prize-giving: the first three on blocks by the start line, with fireworks over the harbour.
import * as THREE from 'three';
import { Race } from '../sim/race.js';
import { Car } from '../sim/car.js';
import { plainLit } from './road.js';
import { P } from './sparks.js';
const SPOT = [[0, 1.5, 0], [-3.3, 1.0, 0.25], [3.3, 0.7, 0.35], [6.2, 0, 2.6]], COL = ['#ffd21f', '#dfe4ea', '#d98a4a'];
export class Podium {
  constructor(scene, track) { // blocks are built once and hidden
    this.track = track; this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g); this.s = track.start + 24; const c = track.point(this.s, -1); this.at = new THREE.Vector3(c.x, c.y, c.z); this.g.position.copy(this.at); this.g.rotation.y = track.yaw(this.s) + Math.PI;
    SPOT.slice(0, 3).forEach(([x, h, z], i) => { const k = document.createElement('canvas'); k.width = 256; k.height = 128; const q = k.getContext('2d'); q.fillStyle = COL[i]; q.fillRect(0, 0, 256, 128); q.fillStyle = '#12182a'; q.font = 'italic 900 130px "Barlow Condensed", sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(i + 1, 124, 72); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; const plain = plainLit({ color: COL[i], roughness: 0.5 }), dark = plainLit({ color: '#1d2640', roughness: 0.7 }), b = new THREE.Mesh(new THREE.BoxGeometry(3.1, h, 4.6), [plain, plain, dark, dark, plainLit({ map: t, roughness: 0.5 }), plain]); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; this.g.add(b); });
  }
  // A stand-in race holding only the cars on show; nothing in it moves by the rules.
  race(rows) { const r = new Race({ track: this.track.id, solo: true }), me = rows.find((q) => q.you), show = rows.slice(0, 3); if (me && me.place > 3) show.push(me); r.cars = show.map((q, i) => new Car(this.track, q.who, i, () => {})); r.human = null; r.focus = r.cars[0]; r.order = [...r.cars]; r.brains = []; r.time = 9; r.items.boxes = []; r.hazards.list = []; r.items.bolts = []; r.parade = true; const y = this.g.rotation.y; r.cars.forEach((c, i) => { const [x, h, z] = SPOT[i]; c.x = this.at.x + Math.cos(y) * x + Math.sin(y) * z; c.z = this.at.z - Math.sin(y) * x + Math.cos(y) * z; c.y = this.at.y + h; c.yaw = y; c.s = this.s; c.d = 0; c.base = h; c.emit = () => {}; }); this.g.visible = true; this.boom = 0.3; this.n = 0; return r; }
  update(dt, views, fx, play, cam) {
    if (!this.g.visible) return; views.forEach((v, i) => { if (i < 3 && v.actor.left < 0.2) v.actor.act('cheer', 2 + i * 0.4); }); this.boom -= dt; if (this.boom > 0) return; this.boom = 0.35 + Math.random() * 0.75; this.n++; const a = cam.position, f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), side = new THREE.Vector3(-f.z, 0, f.x), q = a.clone().addScaledVector(f, 52).addScaledVector(side, (Math.random() - 0.35) * 46); q.y = a.y + 15 + Math.random() * 11; const c = [[7, 1.2, 0.8], [7, 4.5, 0.6], [0.8, 2.6, 7], [1, 6, 1.8], [6, 1.2, 6]][this.n % 5];
    for (let i = 0; i < 64; i++) { const u = Math.random() * 2 - 1, t = Math.random() * 6.283, s = Math.sqrt(1 - u * u), k = 13 + Math.random() * 2; fx.sparks.add(P.spark, q.x, q.y, q.z, s * Math.cos(t) * k, u * k, s * Math.sin(t) * k, { size: 0.17, life: 1.4, color: c, gravity: 6, drag: 1.1, stretch: 0.05 }); } fx.sparks.add(P.flame, q.x, q.y, q.z, 0, 0, 0, { size: 3, grow: 9, life: 0.22, color: c, alpha: 0.7 }); for (let i = 0; i < 9; i++) fx.sparks.add(P.smoke, q.x, q.y, q.z, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, { size: 1, grow: 2.4, life: 1.8, color: c.map((v) => 0.25 + Math.min(1, v * 0.16)), alpha: 0.45, drag: 1.6, gravity: 0.6 }); play('firework'); if (this.n % 3 === 1) fx.confetti(this.at.x, this.at.y + 7, this.at.z, 60);
  }
  hide() { this.g.visible = false; }
}
