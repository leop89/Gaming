// The festival crowd. They sway, cheer, gasp, duck, run from danger and throw gifts in.
import { Mesh, sdf, ell, cap } from './mesh.js';
import { V } from './math.js';
import { rng, clamp, dampAngle, damp } from '../util.js';
import { pose, solve, blend, PLEN, POSE } from './rig.js';
import { TIERS } from './arena.js';
const SKIN = [[0.93, 0.72, 0.56], [0.78, 0.53, 0.36], [0.55, 0.34, 0.22], [0.36, 0.22, 0.15], [0.87, 0.63, 0.45]], HAIR = [[0.08, 0.06, 0.06], [0.24, 0.13, 0.07], [0.62, 0.6, 0.58], [0.45, 0.2, 0.08]];
const CLOTH = [[0.16, 0.3, 0.42], [0.58, 0.2, 0.14], [0.78, 0.62, 0.34], [0.28, 0.36, 0.22], [0.44, 0.24, 0.4], [0.72, 0.68, 0.6], [0.2, 0.18, 0.26]];

function person(k, R) {
  const child = k % 7 === 5, h = child ? 1.15 : 1.55 + R() * 0.3, w = (child ? 0.85 : 0.9 + R() * 0.45) * (h / 1.7), u = h / 1.7, pick = (a) => a[Math.floor(R() * a.length)], sk = SKIN[k % 5], hair = HAIR[Math.floor(R() * 4)], top = CLOTH[k % 7], low = CLOTH[(k * 3 + 2) % 7], robe = k % 3 === 0, hs = child ? 1.18 : 1;
  const r = { hips: [0, 0.9 * u, 0], chest: [0, 1.18 * u, 0], neck: [0, 1.42 * u, 0], sh: [0.19 * w / u * u, 1.36 * u, 0], arm: [0.27 * u, 0.27 * u], armDir: [1, -1, 0], hip: [0.095 * w, 0.86 * u, 0], leg: [0.4 * u, 0.38 * u], ankle: 0.08 * u, tail: [[0, 0.8 * u, 0], [0, 0.8 * u, 0]], ex: [0, 1.2 * u, 0], exOn: 1 }, P = [];
  P.push(ell(0, [0, 0.93 * u, 0], [0.16 * w, 0.15 * u, 0.125 * w], robe ? top : low, 0.05), ell(1, [0, 1.2 * u, 0], [0.185 * w, 0.22 * u, 0.13 * w], top, 0.07), cap(1, [0, 1.36 * u, 0], [0, 1.5 * u, 0.01], 0.052 * u, 0.05 * u, sk, 0.02), ell(2, [0, 1.6 * u, 0.012], [0.09 * hs * u, 0.115 * hs * u, 0.1 * hs * u], sk, 0.02), ell(2, [0, 1.65 * u, -0.022], [0.099 * hs * u, 0.1 * hs * u, 0.1 * hs * u], hair, 0.015), ell(2, [0, 1.585 * u, 0.112 * hs * u], [0.014, 0.022, 0.016], sk, 0.015));
  if (k % 4 === 1) P.push(ell(2, [0, 1.76 * u, -0.05], [0.055, 0.05, 0.055], hair, 0.02)); if (k % 4 === 2) P.push(cap(2, [0, 1.62 * u, -0.08], [0, 1.38 * u, -0.12], 0.07, 0.035, hair, 0.03)); if (k % 5 === 3 && !child) P.push(ell(2, [0, 1.525 * u, 0.055], [0.062, 0.05, 0.05], hair, 0.015));
  if (robe) P.push(cap(0, [0, 0.9 * u, 0], [0, 0.42 * u, 0], 0.15 * w, 0.21 * w, top, 0.06));
  for (const s of [1, -1]) { const sh = [s * r.sh[0], r.sh[1], 0], d = V.norm([s, -1, 0]), el = V.add(sh, V.mul(d, r.arm[0])), wr = V.add(el, V.mul(d, r.arm[1])), L = s > 0; P.push(cap(L ? 3 : 5, sh, el, 0.06 * w, 0.05 * u, top, 0.04), cap(L ? 4 : 6, el, V.mix(el, wr, 0.6), 0.05 * u, 0.055 * u, top, 0.02), cap(L ? 4 : 6, V.mix(el, wr, 0.6), wr, 0.032 * u, 0.028 * u, sk, 0.01), ell(L ? 4 : 6, V.add(wr, V.mul(d, 0.035)), [0.042 * u, 0.042 * u, 0.03 * u], sk, 0.02));
    const hj = [s * r.hip[0], r.hip[1], 0], kn = V.add(hj, [0, -r.leg[0], 0]), an = V.add(kn, [0, -r.leg[1], 0]); P.push(cap(L ? 7 : 10, hj, kn, 0.085 * w, 0.062 * u, low, 0.04), cap(L ? 8 : 11, kn, an, 0.062 * u, 0.045 * u, low, 0.03), ell(L ? 9 : 12, [an[0], 0.045 * u, 0.05 * u], [0.05 * u, 0.045 * u, 0.11 * u], [0.16, 0.1, 0.08], 0.02)); }
  const m = new Mesh(); sdf(m, P, 0.042, (p, c, n, b) => (b === 1 && Math.abs(p[0] - (p[1] - 1.2 * u) * 0.4) < 0.025 && n[2] > 0.3 ? [...V.mul(low, 1.2), 0.05] : [...c, 0.12]));
  m.bone = 2; for (const s of [1, -1]) { m.ball([s * 0.036 * hs * u, 1.61 * u, 0.098 * hs * u], [0.017, 0.012, 0.01], [0.95, 0.93, 0.9], 0.8, null, 8); m.ball([s * 0.036 * hs * u, 1.61 * u, 0.106 * hs * u], [0.008, 0.01, 0.006], [0.05, 0.03, 0.03], 0.8, null, 6); m.ball([s * 0.036 * hs * u, 1.634 * u, 0.1 * hs * u], [0.022, 0.006, 0.008], hair, 0.1, null, 6); } m.ball([0, 1.545 * u, 0.098 * hs * u], [0.024, 0.006, 0.008], [0.5, 0.2, 0.18], 0.2, null, 6);
  if (k % 6 === 0) m.lathe([0, 1.68 * u, -0.01], [[0.25, -0.03], [0.255, -0.015], [0.13, 0.07], [0.02, 0.14], [0, 0.142]], (t, f) => V.mul([0.78, 0.6, 0.32], 0.8 + 0.2 * Math.sin(f * 30)), 0.05, 18);
  if (k % 6 === 4) m.tube([[0.11 * u, 1.68 * u, 0], [0.06, 1.695 * u, 0.09], [-0.06, 1.695 * u, 0.09], [-0.11 * u, 1.68 * u, 0], [0, 1.68 * u, -0.12], [0.11 * u, 1.68 * u, 0]], [0.018, 0.018, 0.018, 0.018, 0.018, 0.018], CLOTH[(k + 1) % 7], 0.05, 6);
  // Festival things, held up in the right hand
  { const d = V.norm([-1, -1, 0]), h0 = V.add([-r.sh[0], r.sh[1], 0], V.mul(d, r.arm[0] + r.arm[1] + 0.04)), up = V.mul(d, 1), c = CLOTH[(k + 5) % 7]; m.bone = 6; const at2 = (l, x = 0, z = 0) => V.add(h0, V.add(V.mul(up, l), [x, -x, z]));
    if (k % 7 === 1) { m.tube([at2(-0.2), at2(0.75)], [0.012, 0.01], [0.3, 0.2, 0.1], 0.1, 5); m.ball(at2(0.88), [0.13, 0.15, 0.13], [1, 0.45, 0.14], 1.9, null, 12); } if (k % 7 === 3) { m.tube([at2(-0.15), at2(1.05)], [0.012, 0.01], [0.3, 0.2, 0.1], 0.1, 5); m.fan(at2(0.82), [at2(1.05), at2(1.0, 0.16, 0.05), at2(0.8, 0.2, -0.03), at2(0.6, 0.16, 0.05), at2(0.58)], c, 0.05); }
    if (k % 7 === 5) m.fan(at2(0.04), Array.from({ length: 9 }, (_, i) => { const a = -0.9 + i * 0.225; return at2(0.04 + Math.cos(a) * 0.3, Math.sin(a) * 0.21); }), [0.9, 0.82, 0.62], 0.05); if (k % 7 === 6) { for (const z of [-0.5, 0.5]) m.ball(at2(0.05, 0, z * 0.2), [0.07, 0.07, 0.03], [0.75, 0.5, 0.18], 0.9, null, 10); } }
  m.bone = 0; m.tube([[0, 0.98 * u, 0], [0, 1.05 * u, 0]], [0.175 * w, 0.18 * w], CLOTH[(k + 4) % 7], 0.05, 14, false); return { rig: r, mesh: m, height: h };
}
const POS = {
  idle: pose({ hL: [0.12, -0.92, 0.12], hR: [0.12, -0.92, 0.12], fL: [0.05, 0, 0.03, 0], fR: [0.05, 0, -0.03, 0] }), clasp: pose({ hL: [-0.3, -0.45, 0.42], hR: [-0.3, -0.45, 0.42], fL: [0.05, 0, 0.03, 0], fR: [0.05, 0, -0.03, 0] }),
  cheer: pose({ hL: [0.3, 0.92, 0.1], hR: [0.3, 0.92, 0.1], hd: [-0.2, 0, 0], fL: [0.08, 0, 0, 0], fR: [0.08, 0, 0, 0] }), fist: pose({ hL: [0.1, 0.95, 0.2], hR: [0.15, -0.7, 0.25], ch: [-0.05, 0.25, 0], fL: [0.08, 0, 0.1, 0], fR: [0.08, 0, -0.1, 0] }),
  gasp: pose({ hL: [-0.25, 0.28, 0.38], hR: [-0.25, 0.28, 0.38], ch: [-0.12, 0, 0], hip: [0, 0, -0.05] }), duck: pose({ hip: [0, -0.5, -0.05], ch: [0.8, 0, 0], hd: [0.4, 0, 0], hL: [0.05, 0.42, 0.2], hR: [0.05, 0.42, 0.2], fL: [0.1, 0, 0.12, 0], fR: [0.1, 0, -0.12, 0.3] }),
  throwA: pose({ hR: [0.2, 0.6, -0.6], hL: [0.1, 0.1, 0.7], ch: [-0.15, -0.6, 0], fL: [0.05, 0, 0.3, 0], fR: [0.05, 0, -0.2, 0] }), throwB: pose({ hR: [-0.1, 0.5, 0.85], hL: [0.3, -0.7, -0.2], ch: [0.25, 0.6, 0], fL: [0.05, 0, 0.35, 0], fR: [0.05, 0, -0.25, 0.4] }),
};
export class Crowd {
  constructor(count = 150) {
    const R = rng(2024); this.models = Array.from({ length: 14 }, (_, k) => person(k, R)); this.r = rng(5); this.mood = 0; this.list = [];
    for (let i = 0; i < count; i++) { const t = i % 3, knot = Math.floor(i / 15) % 3 < 2 ? 0.45 : 0.1, g = (Math.floor(i / 15) + 0.5) / (count / 15), a = (g + (((i % 15) + 0.5) / 15 - 0.5) / (count / 15) * (1 - knot) + (R() - 0.5) * 0.008) * Math.PI * 2; this.list.push({ model: i % 14, tier: t, home: a, a, r: TIERS[t].r - 0.12, yaw: 0, nerve: R(), ph: R() * 9, state: 'idle', t: R() * 3, walk: 0, calm: R() < 0.5 ? 'idle' : 'clasp', cur: POS.idle.slice(), bones: new Float32Array(18 * 16) }); }
  }
  near(a, w) { return this.list.filter((p) => Math.abs(Math.atan2(Math.sin(p.a - a), Math.cos(p.a - a))) < w); }
  cheer(k) { for (const p of this.list) if (p.state === 'idle' && this.r() < k) { p.state = this.r() < 0.6 ? 'cheer' : 'fist'; p.t = 0.9 + this.r() * 1.5; } }
  gasp(k) { for (const p of this.list) if (p.state === 'idle' && this.r() < k) { p.state = 'gasp'; p.t = 0.6 + this.r() * 0.7; } }
  scare(x, z) { const a = Math.atan2(z, x); for (const p of this.near(a, 0.42)) { const run = p.nerve < 0.45; p.state = run ? 'run' : 'duck'; p.t = run ? 1.6 : 1 + p.nerve; p.dir = Math.sin(p.a - a) >= 0 ? 1 : -1; } }
  throwFrom(a) { const p = this.near(a, 0.6).filter((q) => q.state !== 'run').sort((x, y) => Math.abs(x.a - a) - Math.abs(y.a - a))[0]; if (!p) return null; p.state = 'throw'; p.t = 0.8; return [Math.cos(p.a) * p.r, TIERS[p.tier].y + 1.5, Math.sin(p.a) * p.r]; }
  update(dt, time, focus) {
    for (const p of this.list) {
      p.t -= dt; if (p.state === 'idle' && p.t < 0 && this.r() < dt * 0.22 * (0.4 + p.nerve)) { p.state = this.r() < 0.5 ? 'cheer' : 'fist'; p.t = 1 + this.r() * 2.5; } if (p.t < 0 && p.state !== 'idle') { p.state = p.state === 'run' ? 'back' : 'idle'; p.t = p.state === 'back' ? 6 : 1; }
      let v = 0; if (p.state === 'run') v = p.dir * 2.7; if (p.state === 'back') { const d = Math.atan2(Math.sin(p.home - p.a), Math.cos(p.home - p.a)); if (Math.abs(d) < 0.012) p.state = 'idle'; else v = Math.sign(d) * Math.min(1.2, Math.abs(d) * p.r * 2.5); }
      if (v) { const na = p.a + (v / p.r) * dt; for (const q of this.list) if (q !== p && q.tier === p.tier) { const d = Math.atan2(Math.sin(q.a - na), Math.cos(q.a - na)); if (Math.abs(d) * p.r < 0.75 && Math.sign(d) === Math.sign(v)) v = 0; } p.a += (v / p.r) * dt; p.walk += Math.abs(v) * dt; }
      const x = Math.cos(p.a) * p.r, z = Math.sin(p.a) * p.r, look = v ? Math.atan2(-Math.sin(p.a) * v, Math.cos(p.a) * v) : Math.atan2(focus[0] - x, focus[2] - z); p.yaw = dampAngle(p.yaw, look, 7, dt); p.x = x; p.z = z; p.y = TIERS[p.tier].y;
      const base = p.state === 'throw' ? (p.t > 0.45 ? POS.throwA : POS.throwB) : v || p.state === 'back' || p.state === 'run' ? (v ? POS.idle : POS.gasp) : p.state === 'idle' ? POS[p.calm] : POS[p.state]; blend(p.cur, base, 1 - Math.exp(-(p.state === 'throw' ? 16 : 9) * dt));
      const o = this.o || (this.o = new Float32Array(PLEN)); o.set(p.cur); const s = Math.sin(time * 1.7 + p.ph); o[POSE.ch[0] + 2] += s * 0.1; o[POSE.hip[0]] += s * 0.035; o[POSE.hd[0] + 2] -= s * 0.08; p.hop = p.state === 'idle' ? Math.max(0, Math.sin(time * 5 + p.ph * 3)) * 0.02 : 0;
      if (p.state === 'cheer' || p.state === 'fist') { p.hop = Math.abs(Math.sin(time * 7 + p.ph)) * 0.09; o[POSE.hL[0] + 1] -= Math.abs(Math.cos(time * 7 + p.ph)) * 0.2; }
      if (v) { const ph = p.walk * 4.4; for (const [k, q] of [[POSE.fL[0], 0], [POSE.fR[0], Math.PI]]) { o[k + 1] = Math.max(0, -Math.sin(ph + q)) * 0.22; o[k + 2] = Math.cos(ph + q) * 0.36; } o[POSE.hL[0] + 2] = -Math.cos(ph) * 0.5; o[POSE.hR[0] + 2] = Math.cos(ph) * 0.5; o[POSE.ch[0]] += 0.16; o[POSE.hip[0] + 1] -= 0.05; }
      solve(this.models[p.model].rig, o, p.bones);
    }
  }
}
