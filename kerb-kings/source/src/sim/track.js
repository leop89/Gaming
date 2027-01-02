import { levelById } from './levels.js';
// The circuit: a closed curve with height, width, walls and the harbour jump.
// d is the sideways distance from the middle of the road; right is positive.
const PORTO = [ // x, z, height, half width
  [-118, 0, 3, 8.5], [0, 0, 3, 9], [112, -2, 3, 9], [172, -22, 4, 8.5], [202, -72, 7.5, 8], [182, -126, 12.5, 7.5],
  [124, -146, 17, 7.5], [72, -138, 20, 7.5], [32, -164, 23, 7.5], [20, -214, 26.5, 7.5], [-26, -244, 29, 8], [-76, -224, 30, 8],
  [-98, -176, 29, 7.5], [-142, -150, 28, 7.5], [-192, -168, 28.5, 8], [-244, -188, 27, 8], [-298, -164, 23, 8], [-332, -106, 18, 8],
  [-346, -42, 13, 8], [-338, 14, 9.5, 8.5], [-302, 42, 7.5, 9], [-250, 44, 5, 9.5], [-198, 36, 3.6, 9.5], [-154, 10, 3, 9],
];
const STEP = 2;
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

function sampleCurve(PTS) {
  const fine = [], n = PTS.length;
  for (let i = 0; i < n; i++) for (let k = 0; k < 64; k++) {
    const p = [PTS[(i + n - 1) % n], PTS[i], PTS[(i + 1) % n], PTS[(i + 2) % n]];
    fine.push([0, 1, 2, 3].map((c) => cr(p[0][c], p[1][c], p[2][c], p[3][c], k / 64)));
  }
  const at = [0];
  for (let i = 1; i <= fine.length; i++) { const a = fine[i - 1], b = fine[i % fine.length]; at.push(at[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  return { fine, at, len: at[fine.length] };
}

export class Track {
  constructor(id = 'porto') {
    this.level = levelById[id] || levelById.porto; this.id = this.level.id; this.home = this.id === 'porto';
    const { fine, at, len } = sampleCurve(this.level.pts || PORTO), n = Math.round(len / STEP);
    this.n = n; this.len = len; this.step = len / n;
    for (const k of ['x', 'z', 'y', 'half', 'tx', 'tz', 'curve', 'bank', 'wallL', 'wallR', 'line']) this[k] = new Float32Array(n);
    for (let i = 0, j = 0; i < n; i++) {
      const s = i * this.step; while (at[j + 1] < s) j++;
      const a = fine[j], b = fine[(j + 1) % fine.length], t = (s - at[j]) / (at[j + 1] - at[j]);
      this.x[i] = a[0] + (b[0] - a[0]) * t; this.z[i] = a[1] + (b[1] - a[1]) * t;
      const base = (this.level.pts || PORTO)[0][2]; this.y[i] = base + (a[2] + (b[2] - a[2]) * t - base) * (this.level.hills || 1); this.half[i] = a[3] + (b[3] - a[3]) * t;
    }
    this.shape(); this.marks(); this.edges(); this.raceLine(); this.stunts();
  }
  wrap(i) { return ((i % this.n) + this.n) % this.n; }
  blur(a, r) { const o = new Float32Array(this.n); for (let i = 0; i < this.n; i++) { let t = 0; for (let k = -r; k <= r; k++) t += a[this.wrap(i + k)]; o[i] = t / (2 * r + 1); } return o; }
  shape() {
    const { n } = this, c = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = this.wrap(i - 1), b = this.wrap(i + 1), dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a], l = Math.hypot(dx, dz);
      this.tx[i] = dx / l; this.tz[i] = dz / l;
    }
    for (let i = 0; i < n; i++) { // positive curve bends right
      const a = this.wrap(i - 1), b = this.wrap(i + 1);
      c[i] = (this.tx[a] * this.tz[b] - this.tz[a] * this.tx[b]) / (2 * this.step);
    }
    this.curve = this.blur(c, 3); this.y = this.blur(this.y, 5);
    const soft = this.blur(c, 9); for (let i = 0; i < n; i++) this.bank[i] = Math.max(-0.1, Math.min(0.1, -soft[i] * 2.6)) * (this.home ? 1 : (this.level.bank || 4.4) / 2.6);
  }
  near(x, z) { let best = 1e9, k = 0; for (let i = 0; i < this.n; i++) { const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2; if (d < best) { best = d; k = i; } } return k * this.step; }
  // Everything a new track needs, worked out from its shape: jump, boosts, item rows, nuts.
  plan() {
    const L = this.level; this.start = this.near(20, 0); this.lip = Math.round(this.near(...L.lip) / this.step) * this.step; const g = L.gap || 42; this.land = this.lip + Math.round(g / this.step) * this.step; this.gallery = [-999, -999]; this.town = [-999, -999];
    const calm = (a, b) => { let best = 9, at = a; for (let s = a; s < b; s += 4) { let m = 0; for (let k = -8; k <= 22; k += 6) m = Math.max(m, Math.abs(this.get('curve', s + k))); if (m < best - 1e-4) { best = m; at = s; } } return at; }, clear = (s) => s < this.lip - 70 || s > this.land + 30;
    this.pads = [[this.lip - 25, 0, 9]]; const n = L.boosts || 2, from = this.start + 130; for (let i = 0; i < n + 2; i++) { const a = from + (this.len - from - 60) * i / (n + 2), s = calm(a, a + (this.len - from) / (n + 2) - 50); if (clear(s)) this.pads.push([s, i % 2 ? 3.2 : -3.2, 3.2]); }
    this.pads = this.pads.map(([s, d, w]) => ({ s, d, w, len: 9 })); this.boxRows = [this.start + 76]; for (const f of [0.34, 0.56, 0.78]) { let s = this.len * f; while (!clear(s) || this.pads.some((p) => Math.abs(p.s - s) < 24)) s += 10; this.boxRows.push(s); } this.boxRows.push(this.land + 46);
    this.bolts = []; for (let i = 0; i < 9; i++) { const s = this.start + 30 + (this.len - 200) * i / 9; if (!clear(s + 15) || !clear(s - 30)) continue; const c = this.get('curve', s + 12), d = Math.abs(c) > 0.008 ? Math.sign(c) * 4.2 : i % 2 ? 4 : -4; for (let k = 0; k < 6; k++) this.bolts.push([s + k * 5, Math.abs(c) > 0.008 ? d : d * (1 - k / 2.5)]); }
    this.hazards = (L.hazards || []).map(([kind, x, z], i) => ({ kind, s: this.near(x, z), phase: i * 2.1 }));
  }
  marks() { // named places, in metres from the start line
    if (!this.home) { this.plan(); return this.ramp(); } this.hazards = [];
    this.start = this.near(20, 0); this.lip = this.near(-284, 43.5); this.land = this.lip + 42 - (42 % this.step);
    this.gallery = [this.near(-322, -128), this.near(-345, -28)];
    this.town = [this.near(196, -100), this.near(20, -200)];
    this.pads = [[this.lip - 25, 0, 9], [this.near(-60, 0), -3.5, 3.2], [this.near(-172, -160), 3.5, 3.2], [this.near(160, -140), -3, 3], [this.near(-50, -240), 0, 3.2]].map(([s, d, w]) => ({ s, d, w, len: 9 }));
    this.boxRows = [this.near(92, 0), this.near(52, -148), this.near(-118, -160), this.near(-262, -184), this.land + 42];
    const bolts = []; const run = (s, n, d0, d1) => { for (let i = 0; i < n; i++) bolts.push([s + i * 5, d0 + (d1 - d0) * i / (n - 1)]); };
    run(this.near(50, 0), 6, 4, 4); run(this.near(190, -50), 7, -5, -5); run(this.near(100, -144), 6, 3, -3); run(this.near(10, -230), 6, -4, -4);
    run(this.near(-88, -200), 6, 4, 4); run(this.near(-210, -176), 6, 0, 4); run(this.near(-340, -70), 7, -4, 4); run(this.near(-160, 14), 6, -4, 2);
    this.bolts = bolts; this.ramp();
  }
  ramp() {
    const lipI = Math.round(this.lip / this.step), flat = this.y[this.wrap(lipI)];
    for (let k = -14; k <= 0; k++) { const t = (k + 14) / 14; this.y[this.wrap(lipI + k)] = this.y[this.wrap(lipI + k)] * (1 - t) + flat * t + 4.1 * t * t; }
    for (let i = lipI - 24; i < lipI + Math.round((this.land - this.lip) / this.step) + 23; i++) this.bank[this.wrap(i)] *= 0;
  }
  edges() { // how far each side is open before the barrier
    for (let i = 0; i < this.n; i++) {
      const s = i * this.step, h = this.half[i], c = this.curve[i], inTown = s > this.town[0] && s < this.town[1], gal = s > this.gallery[0] - 14 && s < this.gallery[1] + 14, jump = s > this.lip - 40 && s < this.land + 30;
      let l = inTown ? 2.2 : 5.5, r = l;
      if (!this.home) { l = r = { snow: 4.5, rocks: 4.5, rail: 2.4, stone: 3, iron: 3.4, sugar: 3.6, wall: 3 }[this.level.edge] ?? 5; if (c < -0.012) l += 1.2; if (c > 0.012) r += 1.2; }
      if (gal) l = r = 1.6; else if (jump) l = r = 0.9; else if (this.home) { if (c < -0.012) l += 1.5; if (c > 0.012) r += 1.5; }
      if (s < 190 || s > this.len - 110) { l = 3.2; r = 2.4; }
      this.wallL[i] = h + l; this.wallR[i] = h + r;
    }
    this.wallL = this.blur(this.wallL, 5); this.wallR = this.blur(this.wallR, 5);
  }
  raceLine() { // relax a string inside the road until it is as straight as it can be
    const { n } = this, off = new Float32Array(n), px = new Float32Array(n), pz = new Float32Array(n);
    for (let pass = 0; pass < 900; pass++) {
      for (let i = 0; i < n; i++) { px[i] = this.x[i] - this.tz[i] * off[i]; pz[i] = this.z[i] + this.tx[i] * off[i]; }
      for (let i = 0; i < n; i++) {
        const g = 4, a = this.wrap(i - g), b = this.wrap(i + g), mx = (px[a] + px[b]) / 2 - px[i], mz = (pz[a] + pz[b]) / 2 - pz[i];
        const lim = this.half[i] - 2.2; off[i] = Math.max(-lim, Math.min(lim, off[i] + 0.45 * (-this.tz[i] * mx + this.tx[i] * mz)));
      }
    }
    this.line = this.blur(off, 3);
  }
  get(name, s) { const f = s / this.step, i = Math.floor(f), t = f - i, a = this[name]; return a[this.wrap(i)] * (1 - t) + a[this.wrap(i + 1)] * t; }
  mod(s) { return ((s % this.len) + this.len) % this.len; }
  gap(a, b) { let d = this.mod(a - b); return d > this.len / 2 ? d - this.len : d; }
  inGap(s) { const m = this.mod(s); return m > this.lip && m < this.land; }
  point(s, d = 0) { const tx = this.get('tx', s), tz = this.get('tz', s); return { x: this.get('x', s) - tz * d, z: this.get('z', s) + tx * d, tx, tz, y: this.height(s, d) }; }
  height(s, d) { return this.get('y', s) + this.get('bank', s) * d; }
  ground(s, d) { return this.inGap(s) ? -60 : this.height(s, d) + this.kick(s, d); }
  // Stunt ramps: wedges on one side of the road, clear of everything else, where the road runs straight for long enough to land.
  stunts() {
    const far = (s, list, n) => list.every((q) => Math.abs(this.gap(q, s)) > n), all = []; this.kicks = [];
    for (let s = this.start + 105; s < this.len - 110; s += 4) { if (s > this.lip - 115 && s < this.land + 75) continue; let m = 0; for (let k = -6; k <= 40; k += 4) m = Math.max(m, Math.abs(this.get('curve', s + k))); if (m < 0.0155 && far(s + 6, this.pads.map((p) => p.s), 22) && far(s + 20, this.hazards.map((h) => h.s), 42)) all.push([m, s]); }
    for (const [, s] of all.sort((a, b) => a[0] - b[0])) if (this.kicks.length < 3 && far(s, this.kicks.map((k) => k.s), 190)) this.kicks.push({ s, len: 12, h: 1.45, w: 2.5, d: 0 });
    this.kicks.sort((a, b) => a.s - b.s).forEach((k, i) => { const c = this.get('curve', k.s + 22); k.d = (Math.abs(c) > 0.003 ? Math.sign(c) : i % 2 ? -1 : 1) * (this.get('half', k.s) - 4.6); });
    const mid = (this.lip + this.land) / 2; this.hoop = { s: mid, y: this.get('y', this.lip) + 3.7, r: 3.1, sweep: 4.2 };
  }
  hoopAt(time) { return Math.sin(time * 0.9) * this.hoop.sweep; }
  kick(s, d) {
    for (const k of this.kicks) { const a = this.gap(s, k.s); if (a < 0 || a > k.len) continue; const t = a / k.len, side = Math.min(1, (k.w + 0.5 - Math.abs(d - k.d)) * 2); return side > 0 ? k.h * t * (0.35 + 0.65 * t) * side : 0; }
    return 0;
  }
  yaw(s) { return Math.atan2(this.get('tx', s), this.get('tz', s)); }
  // Where a world position sits on the track, looking only near the last known place.
  project(x, z, hint) {
    const c = Math.round(hint / this.step); let best = 1e9, k = c;
    for (let i = c - 9; i <= c + 9; i++) { const j = this.wrap(i), e = (this.x[j] - x) ** 2 + (this.z[j] - z) ** 2; if (e < best) { best = e; k = i; } }
    let s = k * this.step;
    for (let q = 0; q < 2; q++) { const tx = this.get('tx', s), tz = this.get('tz', s); s += (x - this.get('x', s)) * tx + (z - this.get('z', s)) * tz; }
    const tx = this.get('tx', s), tz = this.get('tz', s);
    return { s: this.mod(s), d: -(x - this.get('x', s)) * tz + (z - this.get('z', s)) * tx };
  }
}
export { smooth };
