// Stunt ramps on the road, the swinging hoop over the big jump, and the giant crown over the line.
import * as THREE from 'three';
import { plainLit } from './road.js';
import { P } from './sparks.js';
function arrows() { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#ffc21a'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#12182a'; for (let i = -1; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 72 + 62); g.lineTo(64, i * 72 + 14); g.lineTo(128, i * 72 + 62); g.lineTo(128, i * 72 + 96); g.lineTo(64, i * 72 + 48); g.lineTo(0, i * 72 + 96); g.fill(); } g.fillStyle = '#e3122c'; g.fillRect(0, 0, 9, 256); g.fillRect(119, 0, 9, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export class Stunts {
  constructor(scene, models, track, fx) {
    Object.assign(this, { scene, t: track, fx }); const top = plainLit({ map: arrows(), roughness: 0.45 }), side = plainLit({ color: 0xe3122c, roughness: 0.4, side: THREE.DoubleSide });
    for (const k of track.kicks) this.ramp(k, top, side);
    const g = this.ring = new THREE.Group(), R = track.hoop.r + 0.55; this.gold = plainLit({ color: 0xffb52b, roughness: 0.25, metalness: 0.3, emissive: 0xff8a1a, emissiveIntensity: 1.1 }); g.add(new THREE.Mesh(new THREE.TorusGeometry(R, 0.34, 14, 56), this.gold)); const star = new THREE.OctahedronGeometry(0.62); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, m = new THREE.Mesh(star, this.gold); m.position.set(Math.cos(a) * (R + 0.7), Math.sin(a) * (R + 0.7), 0); m.scale.set(0.7, 0.7, 0.5); g.add(m); }
    this.flash = 0; scene.add(g); const c = this.crown = new THREE.Mesh(models.world.crown, models.mats.world), p = track.point(track.start + 1, 0); c.position.set(p.x, p.y + 19, p.z); this.cy = p.y + 15.5; scene.add(c);
  }
  ramp(k, top, side) {
    const t = this.t, n = 8, P_ = [], U = [], I = [], sp = [], si = [], at = (a, d) => { const p = t.point(k.s + a * k.len, k.d + d); return [p.x, p.y + 0.03 + k.h * a * (0.35 + 0.65 * a), p.z, p.y - 0.1]; };
    for (let i = 0; i <= n; i++) { const a = i / n; for (const d of [-k.w, k.w]) { const q = at(a, d); P_.push(q[0], q[1], q[2]); U.push(d > 0 ? 1 : 0, a * 1.5); sp.push(q[0], q[1], q[2], q[0], q[3], q[2]); } if (i) { const b = i * 2; I.push(b - 2, b - 1, b, b - 1, b + 1, b); const c = i * 4; si.push(c - 4, c - 3, c, c - 3, c + 1, c, c - 2, c + 2, c - 1, c - 1, c + 2, c + 3); } } const e = n * 4; si.push(e, e + 1, e + 2, e + 1, e + 3, e + 2);
    const mk = (pos, ix, uv, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const flat = uv ? g : g.toNonIndexed(); flat.computeVertexNormals(); const o = new THREE.Mesh(flat, m); o.receiveShadow = true; this.scene.add(o); }; top.side = THREE.DoubleSide; mk(P_, I, U, top); mk(sp, si, null, side);
  }
  hit() { this.flash = 1; }
  update(dt, time, race, cam) {
    const t = this.t, h = t.hoop, d = t.hoopAt(Math.max(0, race.time)), p = t.point(h.s, d); this.flash = Math.max(0, this.flash - dt * 2.2); this.ring.position.set(p.x, h.y, p.z); this.ring.rotation.set(0, t.yaw(h.s), time * 0.9); this.ring.scale.setScalar(1 + this.flash * 0.35); this.gold.emissiveIntensity = 1 + Math.sin(time * 5) * 0.25 + this.flash * 5; if (!dt) return;
    this.crown.rotation.set(Math.sin(time * 0.6) * 0.09, time * 0.5, Math.cos(time * 0.5) * 0.09); this.crown.position.y = this.cy + Math.sin(time * 0.9) * 0.6; const near = (x, z, r) => Math.abs(x - cam.position.x) + Math.abs(z - cam.position.z) < r;
    for (const k of t.kicks) for (const e of [-1, 1]) { const q = t.point(k.s + k.len, k.d + e * (k.w + 0.5)); if (near(q.x, q.z, 75) && Math.random() < dt * 26) this.fx.sparks.add(P.flame, q.x, q.y + 0.3, q.z, 0, 5 + Math.random() * 2, 0, { size: 0.42, grow: 0.3, life: 0.4, color: Math.random() < 0.5 ? [5, 1.8, 0.2] : [4, 0.8, 0.1], alpha: 0.85, gravity: 2 }); }
  }
}
