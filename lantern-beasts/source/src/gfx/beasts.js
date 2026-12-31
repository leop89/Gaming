// The six fighters. Each returns a skeleton and one skinned mesh.
import { Mesh, sdf, ell, cap, skin } from './mesh.js';
import { V, Q } from './math.js';
import { B } from './rig.js';
const mixc = (a, b, t) => V.mix(a, b, Math.max(0, Math.min(1, t)));
const S = [1, -1], L = (s, l, r) => (s > 0 ? l : r);
export const CELL = 0.026;
const FUR = 0.13, CLOTH = 0.2, HIDE = 0.45;

function limbs(r, o) {
  const P = [];
  for (const s of S) {
    const sh = [s * r.sh[0], r.sh[1], r.sh[2]], d = V.norm([s * r.armDir[0], r.armDir[1], r.armDir[2]]), el = V.add(sh, V.mul(d, r.arm[0])), wr = V.add(sh, V.mul(d, r.arm[0] + r.arm[1]));
    P.push(cap(L(s, 3, 5), sh, el, o.ar[0], o.ar[1], o.arm, 0.07), cap(L(s, 4, 6), el, wr, o.ar[1], o.ar[2], o.arm2 || o.arm, 0.05));
    if (o.hand) P.push(ell(L(s, 4, 6), V.add(wr, V.mul(d, o.hand * 0.55)), [o.hand, o.hand * 1.05, o.hand * 0.95], o.handC, 0.05));
    const hj = [s * r.hip[0], r.hip[1], r.hip[2]], kn = V.add(hj, [0, -r.leg[0], 0]), an = V.add(kn, [0, -r.leg[1], 0]);
    P.push(cap(L(s, 7, 10), hj, kn, o.lg[0], o.lg[1], o.leg, 0.08), cap(L(s, 8, 11), kn, an, o.lg[1], o.lg[2], o.leg2 || o.leg, 0.05));
    if (o.foot) P.push(ell(L(s, 9, 12), [an[0], o.foot[1] * 0.92, an[2] + o.foot[2] * 0.45], o.foot, o.footC, 0.05));
  }
  return P;
}
// Eyes sit on the skin wherever the head shape happens to be
function eyes(m, P, c, dir, r, iris, o = {}) {
  m.bone = 2; r *= 1.32; const dark = V.mul(iris, 0.32);
  for (const s of S) {
    const d = V.norm([s * dir[0], dir[1], dir[2]]), at = skin(P, c, d), q = Q.fromTo([0, 0, 1], V.norm([d[0] * (o.turn ?? 0.75), d[1] * 0.4, d[2]])), tilt = Q.mul(q, Q.axis(0, 0, 1, s * 0.2));
    const put = (x, y, z) => V.add(at, Q.rot(q, [x * s * r, y * r, z * r])), sz = (x, y, z) => [x * r, y * r, z * r];
    m.ball(put(0, 0, -0.3), sz(1.16, (o.tall ?? 1) * 0.94, 0.68), o.white || [0.98, 0.96, 0.92], 0.05, tilt, 16);
    m.ball(put(-0.1, 0, 0.12), sz(0.62, 0.8, 0.32), dark, 0.05, q, 14); m.ball(put(-0.1, -0.12, 0.17), sz(0.52, 0.62, 0.3), iris, 1.22, q, 14); m.ball(put(-0.12, 0.02, 0.3), sz(o.slit ?? 0.24, 0.44, 0.2), [0.02, 0.015, 0.03], 0.05, q, 10);
    m.ball(put(0.14, 0.32, 0.42), sz(0.2, 0.22, 0.08), [1, 1, 1], 2, q, 8); m.ball(put(-0.32, -0.36, 0.38), sz(0.09, 0.1, 0.06), [1, 1, 1], 1.7, q, 6);
    const b = o.brow ?? 0.32, a0 = put(-1.12, 0.1 + b * 0.1, 0.32), a1 = put(-0.25, 0.62, 0.46), a2 = put(0.75, 0.86 + b * 0.5, 0.2), a3 = put(1.55, 1.05 + b * 1.1, -0.35); // lash line sweeping up and out
    m.tube([a0, a1, a2, a3], [0.1 * r, 0.24 * r, 0.24 * r, 0.02 * r], [0.03, 0.02, 0.035], 0.05, 7); const lid = Q.mul(q, Q.axis(0, 0, 1, s * b)); m.ball(put(0, 0.78, -0.1), sz(1.32, 0.46, 0.8), o.lid || [0.1, 0.07, 0.1], 0.05, lid, 12);
    m.tube([put(-1.3, 0.72, 0.5), put(-0.2, 1.22 + b * 0.3, 0.55), put(1.5, 1.95 + b * 0.9, -0.1)], [0.26 * r, 0.24 * r, 0.03 * r], o.browC || [0.05, 0.03, 0.05], 0.05, 7);
  }
}
// Big swept locks: thick at the root, pinched to a point
function lock(m, a, dir, len, w, col, tip, bend = [0, -0.25, 0], g = 0.3) {
  const d = V.norm(dir), pt = (t) => V.add(V.add(a, V.mul(d, len * t)), V.mul(bend, len * t * t)); m.tube([V.sub(a, V.mul(d, w * 0.4)), pt(0.18), pt(0.45), pt(0.75), pt(1)], [w * 0.75, w, w * 0.78, w * 0.4, 0.002], (t) => mixc(col, tip, (t - 0.45) * 1.8), g, 7, false);
}
// Shoulder guard, sitting on the upper arm
function pauldron(m, r, s, col, edge, u = 1, layers = 3) {
  const sh = [s * r.sh[0], r.sh[1], r.sh[2]], d = V.norm([s, -0.45, 0]); m.bone = L(s, 3, 5);
  for (let k = 0; k < layers; k++) { const c = V.add(sh, V.add(V.mul(d, (0.02 + k * 0.062) * u), [0, (0.055 - k * 0.012) * u, 0])), q = Q.axis(0, 0, 1, -s * (0.5 + k * 0.18)); m.ball(c, [0.125 * u, 0.06 * u, (0.145 - k * 0.01) * u], col, 0.75, q, 14); m.ball(V.add(c, V.mul([s * 0.6, -0.8, 0], 0.012 * u)), [0.13 * u, 0.048 * u, 0.152 * u], edge, 0.9, q, 14); }
}
// Scarf: a collar and two long tails streaming behind
function scarf(m, r, col, u = 1, len = 0.75) {
  m.bone = 1; const n = r.neck, y = n[1] - 0.02 * u; for (const k of [0, 1]) m.tube(Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * 6.283; return [Math.sin(a) * (0.125 + k * 0.012) * u, y - k * 0.045 * u + Math.cos(a) * -0.018 * u, n[2] - 0.02 + Math.cos(a) * 0.12 * u]; }), Array(13).fill(0.036 * u), V.mul(col, 1 - k * 0.12), 0.05, 7);
  for (const s of S) { const pts = []; for (let i = 0; i <= 9; i++) { const t = i / 9; pts.push([s * (0.05 + t * 0.13) * u, y + (0.0 - t * 0.12 + Math.sin(t * 6 + s) * 0.05) * u, n[2] - (0.12 + t * len) * u]); } for (let i = 0; i < 9; i++) { const w = (q) => (0.045 + 0.05 * q) * u, a = pts[i], b = pts[i + 1], up = (p, k) => [p[0], p[1] + k, p[2]]; for (const f of [0, 1]) { const Z = [up(a, w(i / 9)), up(b, w((i + 1) / 9)), up(b, -w((i + 1) / 9)), up(a, -w(i / 9))]; f ? m.quad(Z[3], Z[2], Z[1], Z[0], col, 0.05) : m.quad(...Z, V.mul(col, 0.8), 0.05); } } }
}
const glow = (m, pts, rad, a, b, k = 2.4) => m.tube(pts, rad, (t) => mixc(a, b, t), 1 + (k - 1) * 0.62, 7);
const claws = (m, r, bones, n, w, len, col, y) => { for (const s of S) { m.bone = L(s, ...bones); for (let k = 0; k < n; k++) { const x = s * r.hip[0] + (k - (n - 1) / 2) * w; m.cone([x, y, r.hip[2] + len.z], [x * 1.02, y * 0.35, r.hip[2] + len.z + len.l], len.r, 0.006, col, 0.8, 6); } } };
const wrist = (r, s, k = 1) => { const d = V.norm([s * r.armDir[0], r.armDir[1], r.armDir[2]]); return { p: V.add([s * r.sh[0], r.sh[1], r.sh[2]], V.mul(d, r.arm[0] + r.arm[1] * k)), d }; };

// Athletic anatomy laid over a skeleton. u scales it, z is how far forward the chest sits.
function muscle(r, col, { u = 1, z = 0.2, m = FUR, abs = col, bulk = 1 } = {}) {
  const P = [], w = r.sh[0], top = r.sh[1], add = (x) => P.push({ ...x, m });
  for (const s of S) {
    const sh = [s * w, top, r.sh[2]], d = V.norm([s * r.armDir[0], r.armDir[1], r.armDir[2]]), el = V.add(sh, V.mul(d, r.arm[0])), on = (a, k, o) => V.add(V.add(a, V.mul(d, k)), o), b = bulk * u;
    add(cap(1, [s * w * 0.8, top + 0.035 * u, -0.03 * u], [s * 0.05 * u, r.neck[1] + 0.02 * u, r.neck[2] - 0.05 * u], 0.07 * b, 0.065 * b, col, 0.05));
    add(ell(1, [s * w * 0.46, top - 0.085 * u, z * 0.72], [w * 0.5, 0.1 * u, 0.1 * b], col, 0.022));
    add(ell(1, [s * w * 0.74, r.chest[1] - 0.02 * u, -0.02], [0.1 * b, 0.2 * u, 0.13 * b], col, 0.05));
    add(ell(1, [s * w * 0.45, top - 0.04 * u, -z * 0.7], [w * 0.42, 0.15 * u, 0.09 * b], col, 0.03));
    const y0 = r.hips[1] + 0.06 * u, y1 = top - 0.2 * u; for (let k = 0; k < 3; k++) add(ell(k < 2 ? 0 : 1, [s * 0.052 * u, y0 + ((y1 - y0) * k) / 2, z * (0.76 + k * 0.03)], [0.052 * u, 0.047 * u, 0.05 * u], abs, 0.014));
    add(ell(0, [s * 0.15 * u, (y0 + y1) / 2 - 0.02 * u, z * 0.45], [0.055 * u, 0.13 * u, 0.09 * u], col, 0.03));
    add(ell(L(s, 3, 5), on(sh, 0.035 * u, [0, 0.015 * u, 0]), [0.115 * b, 0.12 * b, 0.115 * b], col, 0.022));
    add(ell(L(s, 3, 5), on(sh, r.arm[0] * 0.56, [0, 0.01, 0.045 * u]), [0.068 * b, 0.085 * b, 0.06 * b], col, 0.022)); add(ell(L(s, 3, 5), on(sh, r.arm[0] * 0.52, [0, 0, -0.05 * u]), [0.064 * b, 0.092 * b, 0.058 * b], col, 0.022));
    add(ell(L(s, 4, 6), on(el, r.arm[1] * 0.27, [0, 0.005, 0.012]), [0.076 * b, 0.092 * b, 0.074 * b], col, 0.025));
    add(ell(L(s, 8, 11), [s * r.hip[0], r.hip[1] - r.leg[0] - r.leg[1] * 0.28, -0.035 * u], [0.066 * b, 0.12 * u, 0.066 * b], col, 0.03));
  }
  return P;
}
// Loose fighting trousers, tied at the waist and gathered below the knee
function trousers(r, col, sash, { u = 1, cuff = 0.55, w = 0.2 } = {}) {
  const P = [ell(0, [0, r.hips[1] - 0.03 * u, 0], [w * 1.12, 0.15 * u, w], col, 0.05)], Y = r.hips[1] + 0.06 * u;
  for (const s of S) { const h = [s * r.hip[0], r.hip[1], 0], k = [h[0], h[1] - r.leg[0], 0], a = [h[0], k[1] - r.leg[1] * cuff, 0]; P.push(cap(L(s, 7, 10), h, k, 0.135 * u, 0.112 * u, col, 0.03), cap(L(s, 8, 11), k, V.mix(k, a, 0.8), 0.112 * u, 0.122 * u, col, 0.04), cap(L(s, 8, 11), V.mix(k, a, 0.85), a, 0.1 * u, 0.082 * u, col, 0.02)); }
  P.push(ell(0, [0, Y, 0], [w * 1.12, 0.05 * u, w * 1.04], sash, 0.012)); return P.map((x) => ({ ...x, m: CLOTH }));
}
// Hanging sash ends and cloth wraps round the forearms and shins
function wraps(m, r, sash, cloth, { u = 1, z = 0.2, arm = 0.075, shin = 0.07 } = {}) {
  const y = r.hips[1] + 0.05 * u; m.bone = 0; m.ball([0.07 * u, y, z * 1.02], [0.045 * u, 0.04 * u, 0.03 * u], sash, 0.1);
  for (const [x, l] of [[0.045, 0.34], [0.1, 0.27]]) m.tube([[x * u, y, z * 1.05], [x * u * 1.1, y - l * 0.5 * u, z * 1.22], [x * u * 1.25, y - l * u, z * 1.18]], [0.02 * u, 0.034 * u, 0.028 * u], sash, 0.1, 8);
  for (const s of S) { for (let k = 0; k < 6; k++) { const w = wrist(r, s, 0.42 + k * 0.095); m.bone = L(s, 4, 6); m.tube([V.sub(w.p, V.mul(w.d, 0.019 * u)), w.p, V.add(w.p, V.mul(w.d, 0.019 * u))], [arm * u, (arm + 0.008) * u, arm * u], cloth.map((c) => c * (k % 2 ? 0.88 : 1)), 0.05, 14, false); }
    if (shin) for (let k = 0; k < 4; k++) { const yy = r.ankle + (0.02 + k * 0.034) * u; m.bone = L(s, 8, 11); m.tube([[s * r.hip[0], yy - 0.018 * u, 0], [s * r.hip[0], yy, 0], [s * r.hip[0], yy + 0.018 * u, 0]], [shin * u, (shin + 0.007) * u, shin * u], cloth.map((c) => c * (k % 2 ? 0.88 : 1)), 0.05, 14, false); } }
}
const folds = (p, c, m) => { if (Math.abs(m - CLOTH) > 0.035) return null; const f = 0.8 + 0.2 * Math.sin(Math.atan2(p[2], Math.abs(p[0]) - 0.13) * 5 + p[1] * 13 + Math.sin(p[1] * 19) * 1.6); return [c[0] * f, c[1] * f, c[2] * f, CLOTH]; };

function quillow() {
  const r = { hips: [0, 0.88, 0], chest: [0, 1.2, 0], neck: [0, 1.45, 0.03], sh: [0.265, 1.36, 0], arm: [0.29, 0.28], armDir: [1, -0.85, 0.05], hip: [0.125, 0.82, 0], leg: [0.38, 0.35], ankle: 0.09, tail: [[0, 0.86, -0.18], [0, 0.76, -0.34]], ex: [0.13, 1.76, 0], exOn: 2 };
  const plum = [0.4, 0.19, 0.25], cream = [0.8, 0.66, 0.46], bark = [0.13, 0.08, 0.075], moss = [0.24, 0.31, 0.2], rust = [0.55, 0.17, 0.08], linen = [0.72, 0.63, 0.5], m = new Mesh();
  const P = [ell(0, [0, 0.93, 0], [0.18, 0.18, 0.14], plum, 0.08), ell(1, [0, 1.2, 0], [0.24, 0.23, 0.17], plum, 0.1), cap(1, [0, 1.4, 0], [0, 1.56, 0.04], 0.1, 0.09, plum, 0.06), ell(2, [0, 1.65, 0.05], [0.155, 0.15, 0.165], plum, 0.05), ell(2, [0, 1.7, 0.13], [0.12, 0.045, 0.07], plum, 0.03), cap(2, [0, 1.615, 0.14], [0, 1.585, 0.32], 0.09, 0.043, cream, 0.045), ell(2, [0, 1.545, 0.17], [0.07, 0.035, 0.09], cream, 0.03),
    ...S.map((s) => ell(2, [s * 0.095, 1.6, 0.11], [0.055, 0.05, 0.06], cream, 0.04)), ...S.map((s) => ell(L(s, 15, 16), [s * 0.14, 1.79, -0.01], [0.045, 0.062, 0.026], bark, 0.02)), cap(13, [0, 0.86, -0.13], [0, 0.72, -0.34], 0.06, 0.03, bark),
    ...limbs(r, { ar: [0.085, 0.062, 0.05], arm: plum, arm2: bark, hand: 0.066, handC: bark, lg: [0.12, 0.08, 0.055], leg: plum, leg2: bark, foot: [0.078, 0.055, 0.145], footC: bark }), ...muscle(r, plum, { z: 0.185, abs: cream }), ...trousers(r, moss, rust, { w: 0.17 })];
  sdf(m, P, CELL, (p, c, n, b, k) => folds(p, c, k) || (n[2] > 0.3 && Math.abs(p[0]) < 0.15 && p[1] < 1.4 && p[1] > 0.95 && p[2] > 0.08 ? [...mixc(cream, plum, Math.abs(p[0]) * 5.5), FUR] : null));
  for (let i = 0; i < 230; i++) { // swept-back pine quills from brow to waist
    const u = (i * 0.618) % 1, k = i / 230, y = 1.0 + k * 0.8, head = y > 1.52, a = -Math.PI / 2 + (u - 0.5) * (head ? 2.5 : 2.1), rad = head ? 0.15 * Math.sqrt(Math.max(0.08, 1 - ((y - 1.65) / 0.16) ** 2)) : 0.17;
    const d = V.norm([Math.cos(a) * 0.75, head ? 0.35 : -0.25, Math.sin(a) * 1.15]), at = [Math.cos(a) * rad * (head ? 1 : 1.15), y, Math.sin(a) * rad * 0.95 + (head ? 0.05 : 0)], len = (head ? 0.25 : 0.2) + 0.1 * Math.sin(i * 2.4) ** 2; m.bone = head ? 2 : y > 1.12 ? 1 : 0; const g = mixc([0.07, 0.24, 0.13], [0.24, 0.42, 0.13], u);
    m.tube([at, V.add(at, V.mul(d, len * 0.55)), V.add(at, V.add(V.mul(d, len), [0, -0.05, 0]))], [0.019, 0.013, 0.002], (t) => mixc(g, [0.72, 0.52, 0.2], t ** 4), 0.47, 5, false);
  }
  m.bone = 2; m.ball([0, 1.6, 0.36], [0.03, 0.024, 0.022], [0.04, 0.03, 0.04], 0.95); eyes(m, P, [0, 1.65, 0.05], [0.46, 0.13, 1], 0.034, [0.85, 0.5, 0.12], { lid: plum, brow: 0.42 });
  wraps(m, r, rust, linen, { z: 0.175, arm: 0.083, shin: 0.08 }); claws(m, r, [9, 12], 3, 0.045, { z: 0.19, l: 0.05, r: 0.012 }, bark, 0.04); scarf(m, r, rust, 1, 0.8); for (const s of S) pauldron(m, r, s, [0.17, 0.11, 0.08], moss, 0.95);
  m.bone = 2; for (let k = 0; k < 9; k++) { const x = (k - 4) / 4; lock(m, [x * 0.1, 1.77 - Math.abs(x) * 0.05, 0.02], [x * 0.55, 0.5 - Math.abs(x) * 0.15, -1], 0.42 - Math.abs(x) * 0.1, 0.042, [0.05, 0.16, 0.1], [0.45, 0.42, 0.14]); } const F = new Mesh(); { const m = F; m.bone = 1; for (let k = 0; k < 13; k++) { const a = Math.PI * (0.04 + 0.92 * k / 12), l = k % 2 ? 0.62 : 0.82, o = [Math.cos(a) * 0.36, 1.22 + Math.sin(a) * 0.3, -0.32], d = V.norm([Math.cos(a), Math.sin(a), -0.25]); glow(m, [o, V.add(o, V.mul(d, l * 0.5)), V.add(o, V.mul(d, l))], [0.012, 0.03, 0.002], [0.25, 0.75, 0.2], [1, 0.75, 0.2], 1.9); } } return { rig: r, mesh: m, form: F, face: [0, 1.63, 0.08] };
}

function vesper() {
  const r = { hips: [0, 0.78, 0], chest: [0, 1.08, 0], neck: [0, 1.3, 0.02], sh: [0.18, 1.18, 0.03], arm: [0.29, 0.29], armDir: [1, -0.9, 0.1], hip: [0.1, 0.74, 0], leg: [0.34, 0.33], ankle: 0.07, tail: [[0, 0.75, -0.12], [0, 0.6, -0.26]], ex: [0.07, 1.16, -0.16], exOn: 1 };
  const rose = [0.52, 0.31, 0.34], ivory = [0.93, 0.84, 0.76], ink = [0.17, 0.13, 0.28], m = new Mesh();
  const P = [ell(0, [0, 0.78, -0.01], [0.16, 0.19, 0.15], rose, 0.09), ell(1, [0, 1.08, 0], [0.175, 0.2, 0.15], rose, 0.09), ell(1, [0, 1.24, 0.02], [0.25, 0.115, 0.22], ivory, 0.05), ell(2, [0, 1.47, 0.04], [0.19, 0.18, 0.175], rose, 0.05), ell(2, [0, 1.41, 0.13], [0.11, 0.09, 0.1], ivory, 0.06), ell(13, [0, 0.68, -0.17], [0.12, 0.13, 0.16], ivory, 0.08), ell(14, [0, 0.55, -0.29], [0.085, 0.13, 0.1], ink, 0.07), ...muscle(r, rose, { u: 0.78, z: 0.165, bulk: 0.86 }), ...trousers(r, [0.3, 0.25, 0.42], [0.72, 0.48, 0.2], { u: 0.78, w: 0.145 }),
    ...limbs(r, { ar: [0.065, 0.05, 0.05], arm: rose, arm2: ink, hand: 0.062, handC: ink, lg: [0.1, 0.062, 0.05], leg: rose, leg2: ink, foot: [0.065, 0.05, 0.13], footC: ink })];
  sdf(m, P, CELL * 0.85, (p, c, n, b, k) => folds(p, c, k) || ((b === 13 || b === 14) && Math.sin(p[1] * 60) > 0.35 ? [...ink, FUR] : null));
  for (let i = 0; i < 46; i++) { const a = i * 2.399, k = i / 46, at = [Math.cos(a) * 0.21, 1.2 + k * 0.09, Math.sin(a) * 0.18 + 0.02]; m.bone = 1; m.cone(at, V.add(at, [Math.cos(a) * 0.1, -0.05 + k * 0.05, Math.sin(a) * 0.1]), 0.042, 0.004, mixc(ivory, rose, (i % 3) * 0.2), 0.05, 5); }
  for (const s of S) {
    m.bone = L(s, 15, 16); const o = [s * 0.07, 1.16, -0.16], wing = (rim, a, b, e) => { const pts = rim.map(([x, y]) => [s * x, y, -0.17 - x * 0.12]);
      m.fan(o, pts, (t, u) => (t ? mixc(b, a, 0.5 + 0.5 * Math.sin(u * 40)) : a), 0.06);
      const cen = pts.reduce((q, p) => V.add(q, p), [0, 0, 0]).map((v) => v / pts.length), c2 = V.mix(cen, o, e); // the eye-spot
      for (const f of [1, -1]) for (const [q, col, g, z] of [[0.13, ink, 0.2, 0.012], [0.1, [0.95, 0.72, 0.4], 0.2, 0.018], [0.062, ink, 0.6, 0.024], [0.03, [0.86, 0.66, 1], 2.1, 0.03]]) m.ball(V.add(c2, [0, 0, f * z]), [q, q * 1.15, 0.006], col, g, Q.axis(0, 1, 0, s * 0.12), 14); };
    const curve = (pts) => { const out = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 5; k++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)], t = k / 5; out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } out.push(pts.at(-1)); return out; };
    wing(curve([[0.1, 1.22], [0.45, 1.72], [0.95, 1.98], [1.16, 1.82], [1.04, 1.5], [0.9, 1.28], [0.6, 1.1], [0.1, 1.1]]), rose, ivory, 0.02); wing(curve([[0.1, 1.12], [0.6, 1.1], [0.82, 0.84], [0.7, 0.56], [0.52, 0.42], [0.46, 0.6], [0.28, 0.7], [0.08, 1.02]]), [0.42, 0.28, 0.48], rose, 0.05);
    m.tube([o, [s * 0.5, 1.72, -0.23], [s * 1.0, 1.96, -0.29]], [0.022, 0.016, 0.006], ink, 0.3, 6);
    m.bone = 2; const base = [s * 0.07, 1.62, 0.1], tip = [s * 0.32, 1.95, 0.22], mid = [s * 0.17, 1.82, 0.1]; m.tube([base, mid, tip], [0.014, 0.011, 0.004], ink, 0.3, 6);
    for (let k = 1; k < 9; k++) { const t = k / 9, at = t < 0.5 ? V.mix(base, mid, t * 2) : V.mix(mid, tip, t * 2 - 1), ln = 0.1 * Math.sin(t * 3); for (const z of S) m.cone(at, V.add(at, [s * -0.01 + z * ln * 0.75, ln * 0.55, z * ln * 0.3]), 0.009, 0.002, ivory, 0.1, 4); }
  }
  eyes(m, P, [0, 1.47, 0.04], [0.55, 0.12, 1], 0.075, [0.5, 0.28, 0.75], { white: [0.12, 0.08, 0.2], slit: 0.42, tall: 1.2, lid: rose, brow: 0.15 }); m.bone = 1; for (const s of S) m.tube([[s * 0.2, 1.24, 0.1], [s * 0.1, 1.14, 0.19], [0, 1.1, 0.21]], [0.018, 0.018, 0.018], [0.78, 0.55, 0.22], 0.9, 6); m.ball([0, 1.09, 0.22], [0.045, 0.055, 0.025], [0.72, 0.5, 1], 1.8, null, 12);
  m.bone = 2; for (let k = 0; k < 7; k++) { const x = (k - 3) / 3; lock(m, [x * 0.11, 1.62 - Math.abs(x) * 0.04, 0.02], [x * 0.8, 0.35, -1], 0.36, 0.045, [0.17, 0.12, 0.3], [0.6, 0.42, 0.75]); } const F = new Mesh(); { const m = F; for (const s of S) { m.bone = L(s, 15, 16); for (let k = 0; k < 5; k++) { const a = 1.15 - k * 0.42, l = 1.5 - k * 0.13, o = [s * 0.1, 1.16, -0.24], tip = [s * (0.1 + Math.cos(a) * l), 1.16 + Math.sin(a) * l, -0.42], mid = [s * (0.1 + Math.cos(a + 0.16) * l * 0.55), 1.16 + Math.sin(a + 0.16) * l * 0.55, -0.32]; glow(m, [o, mid, tip], [0.014, 0.05, 0.002], [0.5, 0.35, 1], [0.95, 0.7, 1], 1.8); m.ball(tip, 0.035, [0.95, 0.75, 1], 2.4, null, 8); } } } return { rig: r, mesh: m, form: F, face: [0, 1.46, 0.08] };
}

function brackjaw() {
  const r = { hips: [0, 0.68, 0], chest: [0, 1.08, 0.02], neck: [0, 1.36, 0.16], sh: [0.44, 1.22, 0.05], arm: [0.32, 0.34], armDir: [1, -0.95, 0.08], hip: [0.25, 0.6, 0], leg: [0.24, 0.24], ankle: 0.12, tail: [[0, 0.62, -0.42], [0, 0.6, -0.62]], ex: [0.2, 1.66, 0.12], exOn: 2, jaw: [0, 1.36, 0.26] };
  const slate = [0.27, 0.34, 0.39], pale = [0.67, 0.66, 0.6], deep = [0.13, 0.2, 0.28], shell = [0.76, 0.7, 0.6], m = new Mesh();
  const P = [ell(0, [0, 0.76, 0], [0.34, 0.3, 0.28], slate, 0.12), ell(1, [0, 1.1, 0], [0.43, 0.33, 0.3], slate, 0.14), ...muscle(r, slate, { u: 1.45, z: 0.33, m: HIDE, abs: pale, bulk: 1.12 }), ...trousers(r, [0.33, 0.27, 0.2], [0.6, 0.45, 0.22], { u: 1.35, w: 0.31, cuff: 0.4 }), ell(2, [0, 1.5, 0.18], [0.27, 0.23, 0.25], slate, 0.12), ell(2, [0, 1.46, 0.46], [0.25, 0.16, 0.22], slate, 0.09), ell(17, [0, 1.3, 0.42], [0.245, 0.095, 0.23], pale, 0.03),
    ...S.map((s) => ell(2, [s * 0.11, 1.56, 0.6], [0.075, 0.06, 0.07], slate, 0.05)), ...S.map((s) => ell(L(s, 15, 16), [s * 0.25, 1.68, 0.1], [0.05, 0.085, 0.04], deep, 0.03)), cap(13, [0, 0.62, -0.36], [0, 0.6, -0.56], 0.12, 0.07, slate), ell(14, [0, 0.62, -0.66], [0.19, 0.035, 0.13], deep, 0.05),
    ...limbs(r, { ar: [0.17, 0.12, 0.11], arm: slate, hand: 0.13, handC: deep, lg: [0.19, 0.14, 0.12], leg: slate, foot: [0.17, 0.11, 0.21], footC: deep })];
  sdf(m, P, CELL * 1.1, (p, c, n, b, k) => { const f = folds(p, c, k); if (f) return f; if (b < 2 && n[2] > 0.3 && Math.abs(p[0]) < 0.17 && p[1] < 1.12 && p[1] > 0.4) return [...mixc(pale, slate, Math.abs(p[0]) * 4), 0.45]; return [...mixc(c, deep, Math.max(0, n[1]) * 0.45 * (Math.sin(p[0] * 19 + Math.sin(p[2] * 13) * 2) > 0.1 ? 1 : 0.3)), 0.5]; });
  const barn = (bone, from, dir, sz) => { m.bone = bone; const q = P.filter((x) => x.bone === bone), at = skin(q, from, dir), d = V.norm(dir); m.tube([V.sub(at, V.mul(d, 0.03)), V.add(at, V.mul(d, sz * 0.5)), V.add(at, V.mul(d, sz * 0.85))], [sz, sz * 0.8, sz * 0.52], (t) => mixc(shell, [0.5, 0.42, 0.4], t), 0.2, 9); m.ball(V.add(at, V.mul(d, sz * 0.82)), [sz * 0.42, sz * 0.42, sz * 0.42], [0.1, 0.42, 0.46], 0.9, null, 8); };
  for (let i = 0; i < 30; i++) { const a = -Math.PI / 2 + (((i * 0.618) % 1) - 0.5) * 2.7, y = -0.1 + (i / 30) * 1.0; barn(i % 3 ? 1 : 0, i % 3 ? [0, 1.1, 0] : [0, 0.75, 0], [Math.cos(a), y, Math.sin(a)], 0.05 + 0.05 * Math.sin(i * 1.7) ** 2); }
  for (const s of S) { for (let k = 0; k < 6; k++) barn(L(s, 3, 5), [s * 0.45, 1.22, 0.05], [s * (0.6 + 0.2 * k % 0.5), 0.9 - k * 0.12, Math.sin(k * 2.1) * 0.8], 0.05 + 0.016 * (k % 3));
    m.bone = 17; m.tube([[s * 0.19, 1.3, 0.5], [s * 0.27, 1.38, 0.6], [s * 0.27, 1.56, 0.66], [s * 0.22, 1.68, 0.63]], [0.05, 0.048, 0.032, 0.005], (t) => mixc([0.66, 0.52, 0.36], [0.97, 0.92, 0.8], t * 1.6), 0.8, 8);
    m.bone = 2; m.ball([s * 0.11, 1.585, 0.665], [0.026, 0.02, 0.014], [0.04, 0.05, 0.07], 0.6, null, 8); const w = wrist(r, s, 0.55); m.bone = L(s, 4, 6); for (let k = -1; k < 2; k++) m.tube([V.add(w.p, V.mul(w.d, k * 0.065 - 0.028)), V.add(w.p, V.mul(w.d, k * 0.065)), V.add(w.p, V.mul(w.d, k * 0.065 + 0.028))], [0.135, 0.155, 0.135], [0.5, 0.39, 0.25], 0.15, 12, false); }
  eyes(m, P, [0, 1.52, 0.2], [0.72, 0.42, 1], 0.055, [0.1, 0.72, 0.72], { lid: deep, brow: 0.45 }); claws(m, r, [9, 12], 3, 0.105, { z: 0.27, l: 0.07, r: 0.042 }, shell, 0.07); for (const s of S) pauldron(m, r, s, [0.5, 0.36, 0.16], [0.78, 0.6, 0.28], 1.6, 2); m.bone = 1; m.tube([[0.38, 1.38, 0.12], [0.16, 1.16, 0.34], [-0.1, 0.96, 0.33], [-0.3, 0.84, 0.22]], [0.035, 0.035, 0.035, 0.035], [0.28, 0.17, 0.1], 0.2, 7); m.lathe([0.1, 1.06, 0.33], [[0.075, 0], [0.075, 0.025], [0.05, 0.03], [0, 0.03]], [0.78, 0.58, 0.22], 0.95, 14);
  m.bone = 2; for (let k = 0; k < 6; k++) lock(m, [0, 1.71 - k * 0.055, 0.22 - k * 0.075], [0, 1 - k * 0.12, -0.6 - k * 0.12], 0.3 - Math.abs(k - 2) * 0.025, 0.06, [0.1, 0.26, 0.32], [0.3, 0.7, 0.72], [0, 0, -0.3]); const F = new Mesh(); { const m = F; m.bone = 2; for (let k = 0; k < 7; k++) { const o = [0, 1.72 - k * 0.06, 0.24 - k * 0.09]; glow(m, [o, V.add(o, [0, 0.28 - k * 0.02, -0.14]), V.add(o, [0, 0.42 - k * 0.03, -0.42])], [0.05, 0.05, 0.002], [0.05, 0.5, 0.75], [0.6, 1, 1], 1.8); } for (const s of S) { m.bone = L(s, 4, 6); for (let k = 0; k < 4; k++) { const w = wrist(r, s, 0.25 + k * 0.17), o = V.add(w.p, [0, 0.02, -0.12]); glow(m, [o, V.add(o, [s * 0.06, 0.08, -0.16]), V.add(o, [s * 0.04, 0.22, -0.32])], [0.04, 0.035, 0.002], [0.05, 0.5, 0.75], [0.6, 1, 1], 1.8); } } } return { rig: r, mesh: m, form: F, face: [0, 1.48, 0.24] };
}

function skirl() {
  const r = { hips: [0, 1.0, 0], chest: [0, 1.28, 0.02], neck: [0, 1.42, 0.06], sh: [0.19, 1.36, 0], arm: [0.33, 0.36], armDir: [1, -0.85, 0], hip: [0.1, 0.94, 0], leg: [0.42, 0.44], ankle: 0.08, knee: -1, tail: [[0, 0.98, -0.18], [0, 0.88, -0.42]], ex: [0.05, 1.9, 0.02], exOn: 2 };
  const white = [0.74, 0.72, 0.67], ink = [0.1, 0.12, 0.16], red = [0.75, 0.13, 0.1], horn = [0.32, 0.28, 0.24], sea = [0.16, 0.36, 0.36], m = new Mesh();
  const P = [ell(0, [0, 1.02, -0.05], [0.19, 0.19, 0.24], white, 0.1), ell(1, [0, 1.26, 0], [0.2, 0.2, 0.19], white, 0.1), cap(1, [0, 1.36, 0.05], [0, 1.55, 0.08], 0.12, 0.075, white, 0.08), cap(2, [0, 1.55, 0.08], [0, 1.78, 0.04], 0.075, 0.068, ink, 0.05), ell(2, [0, 1.87, 0.07], [0.11, 0.105, 0.135], white, 0.05), ell(13, [0, 0.98, -0.26], [0.13, 0.1, 0.17], white, 0.09), ...muscle(r, white, { u: 0.86, z: 0.18, bulk: 0.88 }), ...trousers(r, [0.13, 0.27, 0.3], red, { u: 0.86, w: 0.17, cuff: 0.12 }),
    ...limbs(r, { ar: [0.075, 0.055, 0.045], arm: white, arm2: ink, hand: 0.055, handC: ink, lg: [0.115, 0.042, 0.034], leg: white, leg2: horn, foot: null })];
  sdf(m, P, CELL * 0.85, (p, c, n, b, k) => folds(p, c, k) || (b === 2 && p[1] > 1.93 ? [...red, 0.2] : b === 2 && p[1] > 1.79 && p[1] < 1.9 && Math.abs(p[0]) > 0.055 ? [...ink, 0.15] : null));
  const feather = (o, d, len, w, a, b, n = [0, 0, 1]) => { d = V.norm(d); const s = V.norm(V.cross(d, n)), rim = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * 2 - 1, l = 1 - Math.abs(t) ** 2.4; rim.push(V.add(o, V.add(V.mul(d, len * (0.12 + 0.88 * l)), V.mul(s, w * t * (0.55 + 0.6 * (1 - Math.abs(t))))))); } m.fan(o, rim, (t, u) => (t ? mixc(a, b, Math.sin(u * Math.PI) * 1.2 - 0.1) : a), 0.2); };
  for (const s of S) {
    const sh = [s * 0.19, 1.36, 0], d = V.norm([s, -0.85, 0]), dn = V.norm([-0.35 * s, -1, -0.25]);
    for (let k = 0; k < 13; k++) { const t = k / 12, onF = t > 0.45; m.bone = L(s, onF ? 4 : 3, onF ? 6 : 5); const at = V.add(sh, V.mul(d, 0.08 + t * 0.62)), dir = V.norm(V.mix(dn, V.add(d, [0, -0.3, -0.1]), t * 0.85)); feather(V.add(at, [0, 0, -0.03 - (k % 2) * 0.012]), dir, 0.3 + t * 0.26, 0.062, t > 0.3 ? white : white, t > 0.25 ? ink : [0.75, 0.75, 0.74]); }
    m.bone = 2; for (let k = 0; k < 3; k++) feather([s * 0.03, 1.94, -0.03], [s * (0.12 + k * 0.1), 0.45 - k * 0.3, -1], 0.24 + k * 0.05, 0.03, red, ink, [0, 1, 0.4]);
    m.bone = L(s, 9, 12); const hx = s * 0.1; m.ball([hx, 0.07, 0], [0.04, 0.045, 0.04], horn, 0.4, null, 8);
    for (const [tx, tz] of [[0, 0.21], [0.11, 0.16], [-0.11, 0.16], [0, -0.12]]) { m.tube([[hx, 0.06, 0], [hx + tx * 0.6, 0.035, tz * 0.6], [hx + tx, 0.02, tz]], [0.03, 0.024, 0.016], horn, 0.4, 7); m.cone([hx + tx, 0.022, tz], [hx + tx * 1.25, 0.008, tz * 1.28], 0.016, 0.003, ink, 0.8, 5); }
  }
  m.bone = 14; for (let k = 0; k < 9; k++) { const a = (k - 4) * 0.17; feather([Math.sin(a) * 0.09, 0.97, -0.34], [Math.sin(a) * 1.1, -0.75, -0.8], 0.44 - Math.abs(k - 4) * 0.025, 0.06, white, k % 2 ? ink : sea, [0, 1, -0.6]); }
  m.bone = 2; m.tube([[0, 1.875, 0.18], [0, 1.865, 0.33], [0, 1.84, 0.5], [0, 1.81, 0.6]], [0.045, 0.032, 0.018, 0.004], (t) => mixc([0.85, 0.65, 0.25], ink, t * 0.9), 0.7, 8); m.bone = 17; r.jaw = [0, 1.84, 0.16]; m.tube([[0, 1.845, 0.17], [0, 1.835, 0.33], [0, 1.815, 0.52]], [0.032, 0.02, 0.004], [0.62, 0.45, 0.2], 0.7, 7);
  wraps(m, r, red, white, { u: 0.86, z: 0.2, arm: 0.001, shin: 0 });
  eyes(m, P, [0, 1.87, 0.07], [0.95, 0.12, 0.85], 0.034, [0.9, 0.62, 0.1], { lid: ink, turn: 1, brow: 0.35 }); m.bone = 1; for (const s of S) m.tube([[s * 0.19, 1.4, 0.05], [s * 0.1, 1.24, 0.17], [-s * 0.05, 1.08, 0.18]], [0.03, 0.034, 0.03], [0.09, 0.24, 0.28], 0.1, 8); for (const s of S) pauldron(m, r, s, [0.09, 0.24, 0.28], [0.82, 0.63, 0.28], 0.72, 2);
  m.bone = 2; for (let k = 0; k < 5; k++) { const x = (k - 2) / 2; lock(m, [x * 0.035, 1.95, -0.02], [x * 0.35, 0.55 - Math.abs(x) * 0.2, -1], 0.55 - Math.abs(x) * 0.12, 0.03, red, [0.98, 0.5, 0.2], [0, -0.15, 0]); } const F = new Mesh(); { const m = F; m.bone = 14; for (let k = 0; k < 7; k++) { const x = (k - 3) / 3, pts = []; for (let i = 0; i <= 7; i++) { const t = i / 7; pts.push([x * (0.06 + t * 0.95), 0.98 + t * (0.85 - Math.abs(x) * 0.35) + Math.sin(t * 5 + k) * 0.06, -0.32 - t * 0.85]); } glow(m, pts, [0.012, 0.022, 0.028, 0.03, 0.028, 0.024, 0.016, 0.002], [0.2, 0.85, 0.5], [0.85, 1, 0.7], 1.75); m.ball(pts[6], 0.05, [0.7, 1, 0.75], 2.1, null, 8); } } return { rig: r, mesh: m, form: F, face: [0, 1.82, 0.12] };
}

function tallowmane() {
  const r = { hips: [0, 0.76, 0], chest: [0, 1.08, 0.02], neck: [0, 1.34, 0.06], sh: [0.27, 1.22, 0.03], arm: [0.29, 0.3], armDir: [1, -0.9, 0.1], hip: [0.16, 0.7, 0], leg: [0.3, 0.3], ankle: 0.1, tail: [[0, 0.8, -0.27], [0, 0.88, -0.42]], ex: [0.18, 1.52, 0.05], exOn: 2 };
  const wax = [0.74, 0.63, 0.46], drip = [0.98, 0.91, 0.76], coal = [0.13, 0.1, 0.11], brass = [0.7, 0.46, 0.17], m = new Mesh();
  const P = [ell(0, [0, 0.82, 0], [0.19, 0.2, 0.15], wax, 0.09), ell(1, [0, 1.1, 0], [0.25, 0.23, 0.18], wax, 0.1), ...muscle(r, wax, { z: 0.195, u: 0.98, bulk: 1.02 }), ...trousers(r, [0.4, 0.11, 0.11], [0.66, 0.44, 0.15], { w: 0.18, u: 0.95 }), cap(1, [0, 1.22, 0.03], [0, 1.38, 0.08], 0.2, 0.15, wax, 0.1), ell(2, [0, 1.53, 0.1], [0.17, 0.17, 0.18], coal, 0.06), cap(2, [0, 1.49, 0.2], [0, 1.41, 0.41], 0.115, 0.08, coal, 0.06), ell(2, [0, 1.66, 0.04], [0.15, 0.09, 0.15], wax, 0.05),
    ...S.map((s) => cap(L(s, 15, 16), [s * 0.16, 1.55, 0.05], [s * 0.36, 1.48, 0.03], 0.045, 0.02, coal, 0.03)), cap(17, [0, 1.36, 0.36], [0, 1.2, 0.36], 0.05, 0.015, wax, 0.04), cap(13, [0, 0.82, -0.23], [0, 0.95, -0.38], 0.07, 0.04, wax),
    ...limbs(r, { ar: [0.13, 0.085, 0.075], arm: wax, arm2: coal, hand: 0.08, handC: coal, lg: [0.13, 0.085, 0.06], leg: wax, leg2: coal, foot: null })];
  for (let i = 0; i < 18; i++) { const a = i * 2.399, low = 0, y = 1.27, R = 0.225, x = Math.cos(a) * R, z = Math.sin(a) * R * 0.88; P.push(cap(low ? 0 : 1, [x * 0.95, y, z * 0.95], [x * 1.13, y - 0.17 - 0.12 * Math.sin(i * 3.1) ** 2, z * 1.13], 0.05, 0.034, drip, 0.045)); }
  sdf(m, P, CELL * 0.92, (p, c, n, b, k) => folds(p, c, k) || [...c, b === 1 && p[1] > 1.14 && Math.hypot(p[0], p[2]) > 0.25 && c[0] > 0.6 ? 0.55 : FUR]);
  for (const s of S) {
    m.bone = 2; const h = [[s * 0.09, 1.68, 0.05], [s * 0.15, 1.82, 0.0], [s * 0.2, 1.98, -0.03], [s * 0.2, 2.14, 0.0]]; m.tube(h, [0.062, 0.058, 0.05, 0.043], (t) => mixc([0.85, 0.35, 0.18], drip, t * 1.5), 0.6, 10);
    for (let k = 0; k < 5; k++) { const a = k * 1.26, x = h[3][0] + Math.cos(a) * 0.042, z = Math.sin(a) * 0.042; m.cone([x, 2.14, z], [x * 1.01, 2.05 - 0.05 * (k % 3), z * 1.05 - 0.015], 0.015, 0.012, drip, 0.6, 6); }
    m.cone([h[3][0], 2.14, 0], [h[3][0], 2.18, 0], 0.007, 0.005, coal, 0.1, 5); m.tube([[h[3][0], 2.16, 0], [h[3][0], 2.21, 0], [h[3][0], 2.28, 0.005], [h[3][0], 2.37, 0.01]], [0.012, 0.036, 0.026, 0.002], (t) => mixc([1, 0.78, 0.35], [1, 0.42, 0.1], t), 3, 8);
    m.bone = L(s, 9, 12); for (const k of S) m.tube([[s * 0.16 + k * 0.03, 0.13, 0], [s * 0.16 + k * 0.036, 0.06, 0.03], [s * 0.16 + k * 0.04, 0.0, 0.055]], [0.045, 0.052, 0.055], coal, 0.7, 8);
    const w = wrist(r, s, 0.8); m.bone = L(s, 4, 6); m.tube([V.sub(w.p, V.mul(w.d, 0.06)), w.p, V.add(w.p, V.mul(w.d, 0.06))], [0.088, 0.098, 0.088], brass, 0.95, 12, false);
  }
  wraps(m, r, [0.6, 0.4, 0.14], [0.3, 0.27, 0.25], { z: 0.185, arm: 0.104, shin: 0 }); m.bone = 1; m.tube([[-0.2, 1.27, 0.15], [-0.11, 1.2, 0.25], [0, 1.17, 0.29], [0.11, 1.2, 0.25], [0.2, 1.27, 0.15]], [0.016, 0.016, 0.016, 0.016, 0.016], brass, 0.95, 6); m.lathe([0, 1.05, 0.3], [[0.07, 0], [0.06, 0.03], [0.042, 0.085], [0.015, 0.11], [0, 0.112]], brass, 0.95, 14); m.ball([0, 1.05, 0.3], 0.022, coal, 0.5);
  eyes(m, P, [0, 1.54, 0.1], [0.72, 0.18, 1], 0.048, [1.0, 0.55, 0.12], { lid: coal, slit: 0.62, white: [0.98, 0.8, 0.45], brow: 0.3 }); for (const s of S) pauldron(m, r, s, [0.42, 0.1, 0.1], brass, 1.05); m.bone = 2; for (let k = 0; k < 13; k++) { const a = Math.PI * (0.02 + 0.96 * k / 12); for (const h of [0, 1]) lock(m, [Math.cos(a) * 0.12, 1.66 - h * 0.13, -0.05 - Math.sin(a) * 0.08], [Math.cos(a) * 0.9, 0.12 - h * 0.35, -Math.sin(a) - 0.3], 0.36 - h * 0.04, 0.045, wax, [1, 0.62, 0.3], [0, -0.3, 0], 0.4); } const F = new Mesh(); { const m = F; m.bone = 2; for (let k = 0; k < 7; k++) { const a = Math.PI * (k / 6), x = Math.cos(a) * 0.27, y = 1.98 + Math.sin(a) * 0.22, o = [x, y, -0.14]; m.cone([x, y - 0.13, -0.14], o, 0.026, 0.022, [1, 0.85, 0.6], 1.2, 8); glow(m, [o, V.add(o, [0, 0.07, 0]), V.add(o, [x * 0.12, 0.2, -0.02]), V.add(o, [x * 0.2, 0.36, -0.04])], [0.012, 0.045, 0.032, 0.002], [1, 0.8, 0.35], [1, 0.3, 0.05], 2.6); } for (const s of S) { m.bone = L(s, 4, 6); const w = wrist(r, s, 1.05); for (let k = 0; k < 4; k++) { const a = k * 1.57, o = V.add(w.p, [Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05]); glow(m, [o, V.add(o, [Math.cos(a) * 0.06, 0.1, Math.sin(a) * 0.06]), V.add(o, [0, 0.26, -0.05])], [0.035, 0.035, 0.002], [1, 0.7, 0.3], [1, 0.25, 0.05], 2.2); } } } return { rig: r, mesh: m, form: F, face: [0, 1.56, 0.12] };
}

function harrow() {
  const r = { hips: [0, 1.0, 0], chest: [0, 1.5, 0.05], neck: [0, 1.85, 0.2], sh: [0.52, 1.72, 0.05], arm: [0.45, 0.45], armDir: [1, -0.95, 0.08], hip: [0.26, 0.92, 0], leg: [0.39, 0.39], ankle: 0.14, tail: [[0, 0.98, -0.34], [0, 0.72, -0.46]], ex: [0.24, 2.1, 0.16], exOn: 2, jaw: [0, 1.86, 0.36] };
  const umber = [0.36, 0.215, 0.135], mane = [0.18, 0.115, 0.095], moss = [0.27, 0.32, 0.1], bone = [0.8, 0.7, 0.53], iron = [0.24, 0.23, 0.25], m = new Mesh();
  const P = [ell(0, [0, 1.06, 0], [0.34, 0.31, 0.27], umber, 0.12), ell(1, [0, 1.5, 0], [0.5, 0.4, 0.34], umber, 0.16), ...muscle(r, umber, { u: 1.75, z: 0.38, bulk: 1.12 }), ...trousers(r, [0.42, 0.31, 0.18], [0.5, 0.1, 0.06], { u: 1.6, w: 0.32, cuff: 0.35 }), ell(1, [0, 1.8, -0.08], [0.42, 0.25, 0.32], mane, 0.12), ell(2, [0, 2.03, 0.26], [0.22, 0.22, 0.23], umber, 0.1), cap(2, [0, 1.98, 0.36], [0, 1.85, 0.62], 0.16, 0.125, umber, 0.08), ell(17, [0, 1.79, 0.5], [0.115, 0.065, 0.17], mane, 0.04), cap(17, [0, 1.76, 0.42], [0, 1.48, 0.4], 0.12, 0.03, mane, 0.06),
    ...S.map((s) => cap(L(s, 15, 16), [s * 0.2, 2.08, 0.18], [s * 0.42, 2.02, 0.14], 0.06, 0.025, umber, 0.04)), cap(13, [0, 1.0, -0.3], [0, 0.72, -0.44], 0.05, 0.035, umber), ell(14, [0, 0.6, -0.48], [0.075, 0.13, 0.075], mane, 0.05),
    ...limbs(r, { ar: [0.19, 0.14, 0.125], arm: umber, arm2: mane, hand: 0.155, handC: mane, lg: [0.24, 0.15, 0.11], leg: umber, leg2: mane, foot: null })];
  sdf(m, P, CELL * 1.2, (p, c, n, b, mm) => { const ff = folds(p, c, mm); if (ff) return ff; const k = Math.max(0, n[1]) * (0.5 + 0.5 * Math.sin(p[0] * 17 + Math.sin(p[2] * 15) * 2)); return b < 6 && b !== 2 ? [...mixc(c, moss, k * 0.9 - 0.3), FUR] : [...c, b === 2 && p[2] > 0.66 ? 0.5 : FUR]; });
  for (let i = 0; i < 70; i++) { const a = -Math.PI / 2 + (((i * 0.618) % 1) - 0.5) * 3.6, y = 1.62 + (i / 70) * 0.4, R = 0.42 - (y - 1.62) * 0.45, at = [Math.cos(a) * R, y, Math.sin(a) * R * 0.8 + 0.02]; m.bone = y > 1.9 ? 2 : 1; m.cone(at, V.add(at, [Math.cos(a) * 0.12, -0.2, Math.sin(a) * 0.12]), 0.055, 0.006, mixc(mane, i % 4 ? umber : moss, 0.6), 0.05, 5); }
  for (const s of S) {
    m.bone = 2; const main = [[s * 0.12, 2.2, 0.2], [s * 0.36, 2.34, 0.12], [s * 0.62, 2.48, 0.08], [s * 0.76, 2.76, 0.1], [s * 0.7, 3.02, 0.16]], bc = (t) => mixc([0.45, 0.33, 0.22], bone, t * 1.4); m.tube(main, [0.075, 0.065, 0.055, 0.04, 0.008], bc, 0.45, 9);
    for (const [i, d, l] of [[1, [0.1 * s, 0.6, 0.6], 0.34], [2, [0.3 * s, 0.8, 0.45], 0.36], [2, [0.9 * s, 0.05, 0.3], 0.3], [3, [0.8 * s, 0.35, -0.1], 0.28]]) m.tube([main[i], V.add(main[i], V.mul(d, l * 0.6)), V.add(main[i], V.add(V.mul(d, l), [0, l * 0.3, 0]))], [0.048, 0.034, 0.006], bc, 0.45, 7);
    for (const [x, y, z, k] of [[0.86, 2.4, 0.17, 1], [0.46, 2.18, 0.1, 0.8], [0.98, 2.68, 0.06, 0.75]]) { m.cone([s * x, y + 0.1, z], [s * x, y - 0.03, z], 0.006, 0.006, iron, 0.3, 4); m.lathe([s * x, y - 0.2 * k, z], [[0.035 * k, 0], [0.075 * k, 0.03 * k], [0.085 * k, 0.085 * k], [0.075 * k, 0.14 * k], [0.035 * k, 0.17 * k]], [1, 0.42, 0.16], 2.3, 12); for (const e of [0, 0.17]) m.lathe([s * x, y + (e - 0.215) * k, z], [[0, 0], [0.042 * k, 0], [0.042 * k, 0.018], [0, 0.018]], mane, 0.3, 8); }
    m.bone = L(s, 9, 12); for (const k of S) m.tube([[s * 0.26 + k * 0.05, 0.2, 0], [s * 0.26 + k * 0.062, 0.09, 0.05], [s * 0.26 + k * 0.068, 0.0, 0.085]], [0.08, 0.09, 0.095], [0.09, 0.07, 0.07], 0.7, 9);
    const w = wrist(r, s, 0.62); m.bone = L(s, 4, 6); m.tube([V.sub(w.p, V.mul(w.d, 0.13)), V.sub(w.p, V.mul(w.d, 0.1)), V.add(w.p, V.mul(w.d, 0.1)), V.add(w.p, V.mul(w.d, 0.13))], [0.16, 0.18, 0.17, 0.15], iron, 0.85, 14, false);
    m.bone = 1; m.tube([[s * 0.4, 1.86, 0.1], [s * 0.36, 1.66, 0.36], [s * 0.18, 1.42, 0.43], [0, 1.3, 0.42]], [0.04, 0.04, 0.04, 0.04], [0.4, 0.2, 0.1], 0.25, 7);
  }
  m.bone = 1; m.lathe([0, 1.17, 0.45], [[0.1, 0], [0.09, 0.05], [0.065, 0.14], [0.025, 0.185], [0, 0.188]], [0.66, 0.43, 0.16], 0.95, 16);
  m.bone = 2; m.tube([[-0.07, 1.83, 0.74], [-0.055, 1.77, 0.78], [0, 1.745, 0.79], [0.055, 1.77, 0.78], [0.07, 1.83, 0.74]], [0.014, 0.014, 0.014, 0.014, 0.014], [0.7, 0.46, 0.17], 0.95, 6); for (const s of S) m.ball([s * 0.06, 1.88, 0.725], [0.028, 0.024, 0.02], [0.03, 0.02, 0.02], 0.7, null, 8);
  eyes(m, P, [0, 2.03, 0.26], [0.85, 0.12, 0.9], 0.052, [1, 0.32, 0.1], { lid: mane, brow: 0.5, white: [0.98, 0.75, 0.4] }); for (const s of S) pauldron(m, r, s, iron, [0.62, 0.42, 0.16], 1.9, 3); m.bone = 1; for (let k = 0; k < 17; k++) { const a = -Math.PI / 2 + ((k - 8) / 8) * 1.75; lock(m, [Math.cos(a) * 0.33, 1.86, Math.sin(a) * 0.24 - 0.02], [Math.cos(a), -0.15, Math.sin(a)], 0.44, 0.085, mane, [0.62, 0.3, 0.14], [0, -0.55, 0], 0.2); }
  m.bone = 17; for (let k = 0; k < 5; k++) lock(m, [(k - 2) * 0.05, 1.7, 0.46], [(k - 2) * 0.16, -1, 0.12], 0.36 - Math.abs(k - 2) * 0.05, 0.05, mane, [0.62, 0.3, 0.14], [0, 0, -0.1], 0.2); const F = new Mesh(); { const m = F; m.bone = 2; for (const s of S) for (const [x, y, z, dx, dy, l] of [[0.36, 2.36, 0.1, 0.1, 1, 0.5], [0.62, 2.5, 0.08, 0.5, 1, 0.62], [0.76, 2.78, 0.1, 0.9, 0.7, 0.5], [0.72, 3, 0.14, 0.15, 1, 0.55]]) { const o = [s * x, y, z]; glow(m, [o, V.add(o, [s * dx * l * 0.4, dy * l * 0.45, 0]), V.add(o, [s * dx * l * 0.5, dy * l, -0.08])], [0.05, 0.07, 0.002], [1, 0.55, 0.2], [1, 0.12, 0.06], 2.3); } m.bone = 1; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + ((k - 4) / 4) * 1.3, o = [Math.cos(a) * 0.34, 1.9, Math.sin(a) * 0.28]; glow(m, [o, V.add(o, [Math.cos(a) * 0.12, 0.2, Math.sin(a) * 0.14]), V.add(o, [Math.cos(a) * 0.1, 0.46, Math.sin(a) * 0.3])], [0.06, 0.06, 0.002], [1, 0.5, 0.18], [0.95, 0.1, 0.05], 2); } } return { rig: r, mesh: m, form: F, face: [0, 2.05, 0.3] };
}
export const BEASTS = { quillow, vesper, brackjaw, skirl, tallowmane, harrow };
