// Places houses, trees, boats, crowds and everything else, never on the road and never overlapping.
import * as THREE from 'three';
import { mulberry } from '../sim/race.js';
import { inland as harbour } from './land.js';
import { walled } from './road.js';
import { shared } from './sun.js';
import { dress } from './dressing.js';
import { showpieces } from './showpieces.js';
import { buildCity } from './city.js';
const COLS = ['#e3122c', '#1565ff', '#ffc21a', '#12a150', '#ff7a1a', '#ffffff', '#7b3fe4', '#16c3d8', '#ff4fa0', '#22252c'].map((c) => new THREE.Color(c));
export class Scatter {
  constructor(track, land, models, mats, amount, look) { Object.assign(this, { track, land, models, mats, amount, look }); this.inland = track.home ? harbour : (x, z) => (land.height(x, z) > 0.5 ? 50 : -1); this.sy = track.get('y', track.start) - 0.05; this.rnd = mulberry(77); this.list = {}; this.solid = []; this.spots = []; this.group = new THREE.Group(); }
  put(name, x, y, z, yaw = 0, scale = 1, color = null, lean = 0) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(lean, yaw, 0, 'YXZ')), Array.isArray(scale) ? new THREE.Vector3(...scale) : new THREE.Vector3(scale, scale, scale)); (this.list[name] ||= []).push({ m, x, y, z, yaw, color, size: Array.isArray(scale) ? 1 : scale }); }
  road(x, z) { const r = this.land.road(x, z); return { ...r, edge: r.dist - (r.d > 0 ? this.track.get('wallR', r.s) : this.track.get('wallL', r.s)) }; }
  free(x, z, r) { return this.solid.every((o) => Math.hypot(o[0] - x, o[1] - z) > o[2] + r); }
  take(x, z, r, shade = 0.5) { this.solid.push([x, z, r]); this.spots.push([x, z, r * 1.15, shade]); }
  home(x, z, yaw, k = null, near = false) {
    const i = k ?? Math.floor(this.rnd() * 5), r = [5.6, 5.2, 6.9, 5.4, 6.2][i]; if (!this.free(x, z, r) || this.road(x, z).edge < r - (near ? 1.6 : 0) || this.inland(x, z) < r + 1) return false;
    let lo = 1e9, hi = -1e9; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const h = this.land.height(x + a * r * 0.75, z + b * r * 0.75); lo = Math.min(lo, h); hi = Math.max(hi, h); } if (hi - lo > 5.2) return false;
    this.put('house_' + i, x, Math.max(lo + 0.05, hi - 1.3), z, yaw); this.take(x, z, r, 0.35); return true;
  }
  town() {
    const t = this.track, [a, b] = t.town;
    for (const side of [-1, 1]) for (let s = a - 6; s < b + 4; s += 1.5) for (const k of [Math.floor(this.rnd() * 5)]) { const r = [4.4, 4.4, 4.9, 4.4, 4.9][k], w = side > 0 ? t.get('wallR', s) : t.get('wallL', s), p = t.point(s, side * (w + r + 1.3)); this.home(p.x, p.z, Math.atan2(-p.tx * 0 + p.tz * side, -p.tx * side), k, true); }
    for (let i = 0; i < 1500; i++) { const x = 20 + this.rnd() * 260, z = -285 + this.rnd() * 250; if (this.road(x, z).edge < 7) continue; const r = this.road(x, z); this.home(x, z, Math.round((t.yaw(r.s) + (r.d > 0 ? -1 : 1) * Math.PI / 2) / 0.26) * 0.26); }
    for (let x = -150; x < 130; x += 3) this.home(x, -42 - this.rnd() * 4, 0); for (let i = 0; i < 260; i++) this.home(-215 + this.rnd() * 330, -62 - this.rnd() * 60, (this.rnd() - 0.5) * 0.3);
  }
  landmarks() {
    const L = this.land; this.take(92, -98, 11, 0.3); this.put('church', 92, L.height(92, -98) + 0.4, -98, 0.25); this.take(-352, 42, 5, 0.3); const lx = -338, lz = 50; this.put('lighthouse', lx, L.height(lx, lz), lz);
    const g = this.track.point(this.track.start + 1.2, 0); this.put('gantry', g.x, g.y, g.z, this.track.yaw(this.track.start));
    for (const [x, z, k, h, c] of [[-60, 120, 1, 46, 0], [150, 150, 1.1, 70, 2], [-210, 130, 0.9, 38, 4], [-420, -20, 1.15, 60, 7], [40, -330, 1.2, 120, 8], [-180, -60, 0.95, 64, 3]]) this.put('balloon', x, h, z, c, k, COLS[c]);
    for (const [x, z, a] of [[-256, 12, 2.7], [-270, 2, 2.9], [-262, -16, 1.1], [-246, -8, 2.8], [-262, 92, 1.2], [-214, 110, 2.1], [-120, 62, 1.5], [-60, 90, 1.9], [10, 58, 1.2], [70, 84, 2.2], [120, 52, 1.7], [-30, 150, 0.6], [180, 120, 2.4], [-330, 120, 1.0], [-420, 40, 0.3], [-440, -90, 0.1]]) this.put('yacht', x, -0.05, z, a, 1);
    this.yachts = this.list.yacht.map((o, i) => ({ x: o.x, z: o.z, yaw: [2.7, 2.9, 1.1, 2.8, 1.2, 2.1, 1.5, 1.9, 1.2, 2.2, 1.7, 0.6, 2.4, 1, 0.3, 0.1][i] })); delete this.list.yacht;
  }
  paddock(front = true) { // grandstands, crowd, palms, lamps and café tables along the harbour front
    const t = this.track, dens = this.amount; for (const x of [-52, -24, 4, 32]) { const s = t.near(x, 0), w = t.get('wallL', s), z = -w - 1.2; this.put('stand', x, this.sy, z); this.take(x, z - 4, 9, 0.35); this.take(x - 7, z - 4, 6, 0.4); this.take(x + 7, z - 4, 6, 0.4);
      for (let r = 0; r < 8; r++) for (let k = 0; k < 37; k++) if (this.rnd() < 0.74 * dens) this.put('fan_' + Math.floor(this.rnd() * 3), x - 11.5 + k * 0.62, this.sy + 1.3 + r * 0.55 - 0.15, z - r * 0.95 - 0.35, (this.rnd() - 0.5) * 0.7, 0.92 + this.rnd() * 0.14, COLS[Math.floor(this.rnd() * 10)]); }
    if (front) for (let x = -112; x < 130; x += 15) { const s = t.near(x, 0), z = t.point(s, t.get('wallR', s) + 2.0).z; this.put('palm_' + (Math.abs(x) % 2), x, this.sy - 0.25, z, this.rnd() * 6, 0.95 + this.rnd() * 0.2); this.spots.push([x, z, 1.3, 0.5]); this.put('lamp', x + 7.5, this.sy - 0.05, z + 0.4, Math.PI); if (x % 2) this.put('parasol', x + 3.8, this.sy - 0.05, z + 1.2, this.rnd() * 3, 1, COLS[Math.floor(this.rnd() * 5)]); }
    if (!t.level.void) for (const [a, b, side] of [[60, 190, -1], [t.len - 105, t.len - 4, -1], [20, 190, 1], [t.land + 4, t.land + 60, 1], [t.land + 4, t.land + 60, -1], [t.lip - 44, t.lip - 4, -1], [t.town[0], t.town[1], 1], [t.town[0], t.town[1], -1]]) for (let s = a; s < b; s += 0.9) { if (this.rnd() > 0.34 * dens) continue; const w = side > 0 ? t.get('wallR', s) : t.get('wallL', s), d = side * (w + 1.0 + this.rnd() * (s > 380 && s < 620 ? 0.15 : 0.7)), p = t.point(s, d); if (!this.free(p.x, p.z, 0.2) && s < 200) continue; this.put('fan_' + Math.floor(this.rnd() * 3), p.x, p.y - 0.05, p.z, Math.atan2(-p.tz * -side, p.tx * -side) + (this.rnd() - 0.5) * 0.6, 0.92 + this.rnd() * 0.14, COLS[Math.floor(this.rnd() * 10)]); }
  }
  barriers() {
    const t = this.track;
    for (const side of [-1, 1]) for (let s = 0; s < t.len; s += 4) { if (walled(t, s + 2, side) !== 'armco' || walled(t, s + 4, side) !== 'armco' || walled(t, s, side) !== 'armco') continue; const w = side > 0 ? t.get('wallR', s + 2) : t.get('wallL', s + 2), p = t.point(s + 2, side * (w + 0.12)), a = t.point(s, side * w), b = t.point(s + 4, side * (side > 0 ? t.get('wallR', s + 4) : t.get('wallL', s + 4))), yaw = Math.atan2(-(b.z - a.z), b.x - a.x) + (side > 0 ? 0 : Math.PI), len = Math.hypot(b.x - a.x, b.z - a.z); this.put('armco', p.x, p.y - 0.05, p.z, yaw + Math.PI * 0, [len / 4 * 1.01, 1, 1]); if (t.get('curve', s - 4) * -side > 0.016 && s % 8 === 0) { /* tyre walls on the outside of tight bends */ } }
    for (const side of [-1, 1]) for (let s = 200; s < t.lip - 60; s += 3.2) { const c = t.get('curve', s - 6); if (c * side > -0.0165 || walled(t, s, side) === 'gallery') continue; const w = side > 0 ? t.get('wallR', s) : t.get('wallL', s), p = t.point(s, side * (w - 0.18)); this.put('tyres', p.x, p.y - 0.03, p.z, Math.atan2(-p.tz, p.tx)); }
  }
  green() {
    const L = this.land, R = this.rnd, far = (x, z, r) => this.free(x, z, r) && this.inland(x, z) > 4;
    for (let i = 0; i < 2600; i++) { const x = -400 + R() * 700, z = -460 + R() * 500, e = this.road(x, z).edge; if (e < 4.5 || !far(x, z, 2.2) || L.slope(x, z) > 0.75 || (z > -58 && x > -112 && x < 190)) continue; const town = x > 10 && z > -260, k = R(); if (k < (town ? 0.10 : 0.34)) { this.put('pine_' + (i % 2), x, L.height(x, z) - 0.2, z, R() * 6.28, 0.8 + R() * 0.55); this.take(x, z, 2.6, 0.45); } else if (k < 0.42) { this.put('cypress_' + (i % 2), x, L.height(x, z) - 0.1, z, R() * 6.28, 0.75 + R() * 0.5); this.take(x, z, 1.3, 0.4); } else if (k < 0.72) { const s = 0.7 + R() * 1.1; this.put('bush_' + (R() < 0.26 ? 1 : 0), x, L.height(x, z) - 0.1, z, R() * 6.28, s); this.spots.push([x, z, 1.3 * s, 0.45]); } }
    for (const [s0, s1, side] of [[640, 800, 1], [900, 1010, -1]]) for (let s = s0; s < s1; s += 8.5) { const t = this.track, p = t.point(s, side * ((side > 0 ? t.get('wallR', s) : t.get('wallL', s)) + 3.4)); if (this.road(p.x, p.z).edge < 2 || !this.free(p.x, p.z, 1)) continue; this.put('cypress_' + (Math.round(s) % 2), p.x, L.height(p.x, p.z) - 0.1, p.z, R() * 6, 0.85 + R() * 0.3); this.take(p.x, p.z, 1.3, 0.4); }
    { const t = this.track, [g0, g1] = t.gallery; for (let s = g0 - 8; s < g1 + 8; s += 2.1) { const a = t.point(s, -(t.get('wallL', s) + 0.5)), b = t.point(s, t.get('wallR', s) + 0.9); if (R() < 0.75) this.put(R() < 0.6 ? 'bush_1' : 'bush_0', a.x, a.y + 6.3, a.z, R() * 6, 0.75 + R() * 0.5); if (R() < 0.35) this.put('bush_1', b.x, b.y + 6.9, b.z, R() * 6, 0.55 + R() * 0.3); } } // flowers spill over the gallery
    for (let i = 0; i < 420; i++) { const x = -236 + R() * 120, z = -60 + R() * 86, e = this.road(x, z).edge; if (e < 2.5 || !far(x, z, 1)) continue; const k = R(), s = 0.6 + R(); this.put(k < 0.3 ? 'bush_1' : 'bush_0', x, L.height(x, z) - 0.1, z, R() * 6, s); this.spots.push([x, z, 1.3 * s, 0.45]); }
    for (let i = 0; i < 5200 * this.amount; i++) { const t = this.track, s = R() * t.len, side = R() < 0.5 ? -1 : 1, w = side > 0 ? t.get('wallR', s) : t.get('wallL', s); if (walled(t, s, side) !== 'armco') continue; const inside = R() < 0.35, half = t.get('half', s), d = inside ? half + 1.5 + R() * Math.max(0, w - half - 2.2) : w + 0.6 + R() ** 2 * 9, p = t.point(s, side * d), y = d > w + 1 ? L.height(p.x, p.z) : p.y; if (this.inland(p.x, p.z) < 2 || !this.free(p.x, p.z, 0.3)) continue; const k = R(); if (!inside && k < 0.12) { this.put('bush_' + (R() < 0.4 ? 1 : 0), p.x, y - 0.1, p.z, R() * 6, 0.45 + R() * 0.6); } else this.put('tuft_0', p.x, y - 0.06, p.z, R() * 6, (inside ? 0.38 : 0.7) + R() * 0.5); }
    for (let i = 0; i < 1500; i++) { const x = -400 + R() * 660, z = -300 + R() * 400, e = this.inland(x, z); if (e < -7 || e > 3.5 || this.road(x, z).edge < 3 || (z > 0 && x > -150 && x < 165 && e > -0.5)) continue; const s = 0.7 + R() ** 3 * 3.2; this.put('rock_' + (i % 3), x, L.height(x, z) * 0.5 - 0.1, z, R() * 6, [s, s * (0.7 + R() * 0.5), s], null, R() * 0.5); }
  }
  // Group by 130 m squares so whole squares off screen cost nothing.
  build() {
    showpieces(this); if (this.track.home) { this.landmarks(); this.paddock(); this.town(); this.barriers(); this.green(); } else { dress(this); this.yachts = this.list.yacht || []; delete this.list.yacht; }
    for (const [name, all] of Object.entries(this.list)) for (const part of [name, name + '_leaf']) {
      const geo = this.models[part]; if (!geo) continue; const cells = {}; for (const o of all) (cells[`${Math.floor(o.x / 130)},${Math.floor(o.z / 130)}`] ||= []).push(o);
      const mat = part.endsWith('_leaf') ? this.mats.leaf : name.startsWith('fan') ? this.mats.fan : name === 'balloon' || name === 'parasol' || name === 'board' ? this.mats.tint : this.mats.world;
      for (const c of Object.values(cells)) { const m = new THREE.InstancedMesh(geo, mat, c.length); c.forEach((o, i) => { m.setMatrixAt(i, o.m); if (o.color) m.setColorAt(i, o.color); }); m.computeBoundingSphere(); m.receiveShadow = true; m.userData.still = name !== 'balloon'; m.userData.small = /tuft|fan|rock|bush|parasol|fern|pumpkin|grave|crystal|loop|berry|half|strawberry/.test(name); this.group.add(m); const far = this.models[part + '_far']; if (far) { const f = new THREE.InstancedMesh(far, mat, c.length); f.instanceMatrix = m.instanceMatrix; f.boundingSphere = m.boundingSphere; f.receiveShadow = true; f.visible = false; m.userData.twin = f; this.group.add(f); } }
    }
    if (this.city) this.group.add(buildCity(this.track, this.land, this.rnd, (...a) => this.take(...a), (...a) => this.free(...a), (...a) => this.road(...a))); this.shade(); return this.group;
  }
  shade() { // soft dark patches on the ground under everything that stands on it
    const n = 1024, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), b = shared.uShadeBox.value.set(this.land.box[0], this.land.box[2], Math.max(this.land.box[1] - this.land.box[0], this.land.box[3] - this.land.box[2]), Math.max(this.land.box[1] - this.land.box[0], this.land.box[3] - this.land.box[2])), k = n / b.z; g.fillStyle = '#fff'; g.fillRect(0, 0, n, n);
    for (const [x, z, r, d] of this.spots) { const X = (x - b.x) * k, Y = (z - b.y) * k, R = (r + 2) * k, q = g.createRadialGradient(X, Y, R * 0.25, X, Y, R); q.addColorStop(0, `rgba(0,0,0,${1 - d})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(X - R, Y - R, 2 * R, 2 * R); }
    const t = new THREE.CanvasTexture(c); t.flipY = false; shared.uShade.value = t;
  }
}
