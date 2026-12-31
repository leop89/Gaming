// Decides the pose of a fighter from what it is doing. Every pose is original, keyed by hand.
import { MOVES, BEAM, TIMES } from '../config.js';
import { pose, blend, mixPose, PLEN, POSE } from './rig.js';
import { smooth, clamp } from '../util.js';
const G = { hL: [0.05, 0.05, 0.62], hR: [0.0, -0.08, 0.42], fL: [0.12, 0, 0.26, 0], fR: [0.16, 0, -0.3, 0], hip: [0, -0.1, 0], ch: [0.12, -0.42, 0], hipR: [0, -0.15, 0], hd: [-0.05, 0.5, 0] };
const S = pose(G), P = (o) => pose(o, S);
// Each strike: [wind-up, contact]. Lead hand is the left; kicks use f = [out, up, forward, ankle].
const STRIKES = {
  jab: [P({ hL: [0.2, -0.1, 0.25], ch: [0.05, 0.1, 0] }), P({ hL: [-0.18, 0.1, 1], ch: [0.2, -0.85, 0], hd: [0, 0.85, 0], hip: [0, -0.12, 0.2], fL: [0.1, 0, 0.5, 0] })],
  cross: [P({ hR: [0.35, 0.05, -0.2], ch: [0.05, -0.8, 0] }), P({ hR: [-0.25, 0.12, 1], hL: [0.3, -0.2, 0.2], ch: [0.25, 0.75, 0], hipR: [0, 0.35, 0], hd: [0, -0.75, 0], hip: [0, -0.14, 0.24], fL: [0.12, 0, 0.5, 0] })],
  hook: [P({ hL: [0.9, 0.1, 0.1], ch: [0, 0.55, 0] }), P({ hL: [-0.55, 0.15, 0.75], ch: [0.15, -1.15, 0.1], hipR: [0, -0.45, 0], hd: [0, 1.1, 0], hip: [0, -0.16, 0.22], fL: [0.15, 0, 0.45, 0] })],
  upper: [P({ hR: [0.15, -0.85, -0.1], hip: [0, -0.3, 0.05], ch: [0.4, -0.7, 0], hd: [-0.4, 0.6, 0] }), P({ hR: [-0.1, 0.92, 0.5], ch: [-0.35, 0.55, 0], hipR: [-0.1, 0.4, 0], hd: [0.2, -0.5, 0], hip: [0, 0.04, 0.2], fR: [0.1, 0.06, -0.1, 0.6] })],
  sweep: [P({ hL: [0.3, 0.6, -0.1], hR: [0.3, 0.6, -0.1], ch: [-0.3, 0, 0], hip: [0, -0.05, -0.05] }), P({ hL: [-0.1, -0.35, 0.95], hR: [-0.1, -0.35, 0.95], ch: [0.55, 0, 0], hd: [-0.45, 0, 0], hip: [0, -0.24, 0.22], fL: [0.2, 0, 0.5, 0] })],
  kick: [P({ fR: [0, 0.55, 0.15, 0.3], hipR: [-0.1, 0.1, 0] }), P({ fR: [-0.12, 0.95, 1.0, -1.1], hipR: [-0.45, 0.35, 0], ch: [-0.25, 0.15, 0], hd: [0.45, -0.4, 0], hip: [0, 0.03, 0.12], hL: [0.5, -0.2, 0.2], hR: [0.5, -0.5, -0.2], fL: [0, 0, -0.05, 0] })],
  high: [P({ fL: [0.1, 0.5, 0, 0.4], hipR: [0, -0.6, 0], ch: [0, 0.2, 0] }), P({ fL: [-0.1, 1.45, 0.95, -0.9], hipR: [-0.6, -0.55, 0.1], ch: [-0.35, 0.3, 0], hd: [0.7, 0.2, 0], hip: [0, 0.06, 0.05], hL: [0.6, -0.5, -0.1], hR: [0.6, 0, 0.3], fR: [0, 0, 0, 0] })],
  butt: [P({ ch: [-0.4, 0, 0], hd: [-0.3, 0, 0], hip: [0, -0.08, -0.1], hL: [0.5, -0.3, -0.2], hR: [0.5, -0.3, -0.2] }), P({ ch: [0.75, 0, 0], hipR: [0.35, 0, 0], hd: [0.35, 0, 0], hip: [0, -0.16, 0.36], hL: [0.5, -0.5, -0.35], hR: [0.5, -0.5, -0.35], fL: [0.15, 0, 0.6, 0], fR: [0.15, 0, -0.5, 0.4] })],
  wing: [P({ ex: [0.9, 0.3], hL: [0.6, 0.3, 0], hR: [0.6, 0.3, 0], ch: [-0.2, 0, 0] }), P({ ex: [-1.35, -0.1], hL: [0, 0, 0.9], hR: [0, 0, 0.9], ch: [0.35, 0, 0], hip: [0, -0.05, 0.25], hd: [-0.2, 0, 0], fL: [0.1, 0, 0.45, 0] })],
  spin: [P({ root: [0, -0.9, 0], hL: [0.7, 0, 0], hR: [0.7, 0, 0], hip: [0, -0.18, 0] }), P({ root: [0, 6.28, 0], hR: [0.1, 0.1, 0.95], hL: [0.9, 0, 0.1], hip: [0, -0.06, 0.15], ch: [0.1, 0.4, 0] })],
  trip: [P({ hip: [0, -0.3, 0], fR: [0.35, 0.05, -0.35, 0.3], ch: [0.35, -0.3, 0], hL: [0.3, -0.5, 0.4] }), P({ hip: [0, -0.46, 0.02], root: [0, 0.5, 0], fR: [-0.1, 0.08, 1.05, -0.5], fL: [0.12, 0, -0.1, 0], ch: [0.1, 0.3, -0.2], hL: [0.7, -0.5, -0.2], hR: [0.6, -0.8, -0.1], hd: [0, -0.4, 0] })],
  spike: [P({ hL: [-0.05, 0.98, -0.1], hR: [-0.05, 0.98, -0.1], ch: [-0.55, 0, 0], hipR: [-0.2, 0, 0], fL: [0.1, 0.35, -0.2, 0.5], fR: [0.1, 0.3, -0.3, 0.5] }), P({ hL: [-0.12, -0.55, 0.85], hR: [-0.12, -0.55, 0.85], ch: [0.85, 0, 0], hipR: [0.35, 0, 0], hd: [-0.4, 0, 0], fL: [0.1, 0.3, 0.2, 0.3], fR: [0.1, 0.4, -0.2, 0.5] })],
};
const STYLE = {
  quillow: { q1: 'jab', q2: 'cross', q3: 'kick', q4: 'spin', heavy: 'butt', smash: 'upper' }, vesper: { q1: 'jab', q2: 'cross', q3: 'high', q4: 'wing', heavy: 'wing', smash: 'spin' },
  brackjaw: { q1: 'jab', q2: 'cross', q3: 'butt', q4: 'upper', heavy: 'sweep', smash: 'butt' }, skirl: { q1: 'kick', q2: 'high', q3: 'kick', q4: 'spin', heavy: 'high', smash: 'sweep' },
  tallowmane: { q1: 'jab', q2: 'cross', q3: 'upper', q4: 'butt', heavy: 'butt', smash: 'kick' }, harrow: { q1: 'jab', q2: 'hook', q3: 'cross', q4: 'butt', heavy: 'sweep', smash: 'upper' },
};
for (const k in STYLE) Object.assign(STYLE[k], { rush: 'cross', lift: 'upper', sweep: 'trip', a1: 'jab', a2: 'kick', spike: 'spike' });
STYLE.brackjaw.rush = 'butt'; STYLE.harrow.rush = 'butt'; STYLE.skirl.a2 = 'high'; STYLE.vesper.rush = 'wing'; STYLE.tallowmane.a2 = 'butt';
// The signature rush: which blows it is built from, and what it ends on
const RUSH = { quillow: ['jab', 'cross', 'kick', 'cross', 'jab', 'kick', 'cross', 'spin'], vesper: ['high', 'wing', 'jab', 'cross', 'high', 'jab', 'cross', 'wing'], brackjaw: ['cross', 'hook', 'cross', 'hook', 'butt', 'hook', 'cross', 'sweep'], skirl: ['kick', 'high', 'kick', 'high', 'kick', 'high', 'kick', 'spin'], tallowmane: ['jab', 'upper', 'jab', 'cross', 'butt', 'jab', 'cross', 'upper'], harrow: ['butt', 'hook', 'cross', 'butt', 'hook', 'cross', 'hook', 'sweep'] };
function flurry(out, f) {
  const m = MOVES.flurry, b = m.multi, n = Math.min(f.beats || 0, b.length - 1), l = RUSH[f.def.id], prev = n ? b[n - 1] : 0, k = clamp((f.t - prev) / (b[n] - prev), 0, 1);
  if (f.beats >= b.length) { const e = clamp((f.t - b[7] - 4) / 14, 0, 1); mixPose(out, STRIKES[l[7]][1], S, smooth(e)); if (l[7] === 'spin') out[POSE.root[0] + 1] = Math.PI * 2; return out; }
  const from = n ? STRIKES[l[n - 1]][1] : S, [w, c] = STRIKES[l[n]]; if (k < 0.45) mixPose(out, from, w, k / 0.45); else mixPose(out, w, c, (k - 0.45) / 0.55);
  if (n && l[n - 1] === 'spin') out[POSE.root[0] + 1] = 0; if (!f.grounded) { out[POSE.fL[0] + 1] += 0.18; out[POSE.fR[0] + 1] += 0.22; } return out;
}
const A = {
  guard: P({ hL: [-0.3, 0.22, 0.45], hR: [-0.3, 0.12, 0.4], ch: [0.28, 0, 0], hip: [0, -0.2, -0.02], hd: [0.1, 0, 0], hipR: [0, 0, 0], ex: [-0.8, 0] }),
  gather: P({ hL: [0.3, -0.5, 0.25], hR: [0.3, -0.5, 0.25], ch: [-0.08, 0, 0], hipR: [0, 0, 0], hip: [0, -0.24, 0], hd: [-0.2, 0, 0], fL: [0.3, 0, 0.05, 0], fR: [0.3, 0, -0.05, 0], jaw: 0.3 }),
  roar: P({ hL: [0.75, 0.35, 0.1], hR: [0.75, 0.35, 0.1], ch: [-0.4, 0, 0], hipR: [0, 0, 0], hip: [0, -0.1, 0.05], hd: [-0.45, 0, 0], fL: [0.32, 0, 0.05, 0], fR: [0.32, 0, -0.05, 0], jaw: 0.55, ex: [0.3, 0.3] }),
  rise: P({ hL: [0.1, 0.1, 0.5], hip: [0, 0.02, 0], fL: [0.05, 0.42, 0.18, 0.4], fR: [0.05, 0.16, -0.2, 0.7] }), fall: P({ hL: [0.55, 0.2, 0.3], hR: [0.6, 0.15, 0.1], fL: [0.12, 0.25, 0.2, 0.2], fR: [0.12, 0.15, -0.15, 0.4] }),
  dashF: P({ root: [0.42, 0, 0], ch: [0.25, 0, 0], hd: [-0.55, 0, 0], hipR: [0, 0, 0], hL: [0.25, -0.45, -0.7], hR: [0.25, -0.45, -0.7], fL: [0.05, 0.1, 0.35, 0.2], fR: [0.05, 0.22, -0.6, 0.9] }),
  dashB: P({ root: [-0.28, 0, 0], hd: [0.2, 0.3, 0], hL: [0.2, 0, 0.7], hR: [0.2, -0.1, 0.6], fL: [0.05, 0.08, 0.5, -0.2], fR: [0.05, 0.2, 0.15, 0] }),
  hitA: P({ ch: [-0.35, 0.6, 0.15], hd: [-0.4, 0.55, 0.2], hip: [0, -0.08, -0.14], hL: [0.5, -0.4, 0.2], hR: [0.6, -0.3, 0.1], jaw: 0.4, fR: [0.18, 0, -0.45, 0] }), hitB: P({ ch: [0.35, -0.5, -0.15], hd: [0.35, -0.5, -0.1], hip: [0, -0.16, -0.16], hL: [0.3, -0.6, 0.3], hR: [0.25, -0.5, 0.4], jaw: 0.4, fR: [0.18, 0, -0.45, 0] }),
  fly: P({ root: [-1.05, 0, 0], ry: 0.05, ch: [0.35, 0, 0], hd: [0.3, 0, 0], hipR: [0.3, 0, 0], hL: [0.4, 0.3, 0.7], hR: [0.5, 0.2, 0.6], fL: [0.12, 0.3, 0.6, 0.2], fR: [0.14, 0.2, 0.42, 0.3], jaw: 0.4, ex: [-0.5, 0] }),
  lie: P({ root: [-1.52, 0, 0], ry: -0.66, hip: [0, 0, 0], ch: [0.05, 0.1, 0], hd: [0.1, 0.4, 0], hipR: [0, 0, 0], hL: [0.85, -0.3, -0.1], hR: [0.8, 0.35, -0.12], fL: [0.12, 0.02, 0.15, 0.3], fR: [0.2, 0.0, 0.02, 0.4], ex: [0.3, 0] }),
  crouch: P({ hip: [0, -0.42, 0], ch: [0.55, 0, 0], hd: [-0.3, 0, 0], hL: [0.25, -0.9, 0.35], hR: [0.25, -0.5, 0.5] }),
  aim: P({ hL: [0.05, -0.3, -0.25], hR: [0.0, -0.3, -0.35], ch: [0.1, -0.75, 0], hipR: [0, -0.3, 0], hd: [0, 0.95, 0], hip: [0, -0.24, -0.05], fL: [0.15, 0, 0.45, 0], fR: [0.2, 0, -0.45, 0] }),
  fire: P({ hL: [-0.12, 0.08, 0.98], hR: [-0.12, 0.08, 0.98], ch: [0.15, 0, 0], hipR: [0, 0, 0], hd: [-0.05, 0, 0], hip: [0, -0.22, 0.08], fL: [0.15, 0, 0.48, 0], fR: [0.2, 0, -0.5, 0], jaw: 0.4 }),
  shot: P({ hL: [-0.05, 0.12, 0.98], hR: [0.35, -0.4, -0.2], ch: [0.1, -0.75, 0], hd: [0, 0.75, 0] }), shot2: P({ hR: [-0.05, 0.12, 0.98], hL: [0.35, -0.4, -0.1], ch: [0.1, 0.6, 0], hd: [0, -0.55, 0] }),
  blink: P({ hL: [-0.2, -0.1, 0.3], hR: [-0.2, -0.1, 0.3], ch: [0.1, 0, 0], hip: [0, -0.05, 0], hipR: [0, 0, 0], hd: [0.1, 0, 0] }),
  cheer: P({ hL: [0.25, 0.95, 0.1], hR: [0.3, -0.6, 0.2], ch: [-0.15, 0.1, 0], hipR: [0, 0, 0], hip: [0, 0, 0], hd: [-0.25, 0, 0], fL: [0.12, 0, 0.05, 0], fR: [0.12, 0, -0.05, 0], jaw: 0.4 }),
  slump: P({ hip: [0, -0.18, 0], ch: [0.5, 0, 0], hd: [0.4, 0, 0], hL: [0.15, -0.85, 0.35], hR: [0.15, -0.85, 0.35], hipR: [0, 0, 0] }),
};
const tmp = new Float32Array(PLEN);
export const newView = () => ({ cur: S.slice(), st: '', from: S.slice(), age: 0, sway: 0, lean: 0, lagX: 0 });

function locomote(out, f, time, spd, run) {
  out.set(S); const k = POSE, b = Math.sin(time * 2.6 + f.index * 2);
  out[k.hip[0] + 1] += b * 0.012; out[k.ch[0]] += b * 0.03; out[k.hL[0] + 1] += b * 0.03; out[k.hR[0] + 1] -= b * 0.025; out[k.tail[0] + 1] = Math.sin(time * 1.9) * 0.25;
  if (spd < 0.25) return out;
  const fwd = f.v.x * f.dir.x + f.v.z * f.dir.z, side = -f.v.x * f.dir.z + f.v.z * f.dir.x, a = clamp(spd / f.def.speed, 0, 1), len = f.def.height * 0.62, ph = (f.stepDist / len) * Math.PI, dx = side / spd, dz = fwd / spd;
  for (const [o, s, q] of [[k.fL[0], 1, 0], [k.fR[0], -1, Math.PI]]) {
    const c = Math.cos(ph + q), up = Math.max(0, -Math.sin(ph + q)) * 0.3 * a; // foot stays planted for half the cycle, then lifts and swings through
    out[o] = 0.1 - s * dx * c * 0.42 * a; out[o + 1] = up; out[o + 2] = (s > 0 ? 0.08 : -0.1) * (1 - Math.abs(dz)) + dz * c * 0.52 * a; out[o + 3] = up * 1.6 * (dz > 0 ? 1 : -0.4);
  }
  out[k.hip[0] + 1] += -0.03 + Math.abs(Math.sin(ph)) * 0.05 * a; out[k.ch[0]] += dz * 0.22 * a; out[k.ch[0] + 1] += Math.cos(ph) * 0.18 * a; out[k.hL[0] + 2] -= Math.cos(ph) * 0.22 * a; out[k.hR[0] + 2] += Math.cos(ph) * 0.22 * a; out[k.hipR[0] + 2] = -dx * 0.12 * a;
  return out;
}
function strike(out, f) {
  const m = MOVES[f.move], n = f.move === 'chase1' ? 'upper' : f.move === 'chase2' ? 'spike' : STYLE[f.def.id][f.move], [w, c] = STRIKES[n], t = f.t;
  const s0 = m.startup * 0.6, s1 = m.startup + 1, s2 = m.startup + m.active + 3, end = m.startup + m.active + m.recover;
  if (t < s0) mixPose(out, S, w, smooth(t / s0)); else if (t < s1) { const k = clamp((t - s0) / (s1 - s0), 0, 1); mixPose(out, w, c, k * k * (2 - k)); } else if (t < s2) out.set(c); else { mixPose(out, c, S, smooth((t - s2) / (end - s2))); if (n === 'spin') out[POSE.root[0] + 1] = Math.PI * 2; }
  if (!f.grounded) { out[POSE.fL[0] + 1] += 0.18; out[POSE.fR[0] + 1] += 0.22; } return out;
}
// Returns [target pose, how quickly to reach it]
function target(f, time, spd) {
  const o = tmp;
  switch (f.st) {
    case 'atk': return [f.move === 'flurry' ? flurry(o, f) : strike(o, f), 60];
    case 'dash': return [f.dashDir > 0 ? A.dashF : A.dashB, 26]; case 'guard': return [A.guard, 34]; case 'gather': o.set(A.gather); o[POSE.hip[0]] = Math.sin(time * 55) * 0.006; return [o, 14];
    case 'stun': return [f.hurtSide > 0 ? A.hitA : A.hitB, 40]; case 'blink': return [A.blink, 40]; case 'win': return [A.cheer, 7];
    case 'air': o.set(A.fly); o[POSE.root[0]] = -0.55 - clamp(f.t / 26, 0, 1) * 0.75 ; o[POSE.root[0] + 2] = Math.sin(f.t * 0.16) * 0.2; return [o, 24];
    case 'ko': return [f.grounded ? A.lie : A.fly, f.grounded ? 14 : 20]; case 'down': return [A.lie, 20]; case 'rise': return [f.t < 11 ? A.crouch : S, 13];
    case 'beam': return f.t < BEAM.charge ? [A.aim, 13] : f.t < BEAM.charge + BEAM.fire ? [A.fire, 45] : [S, 9];
    case 'clash': o.set(A.fire); o[POSE.hip[0]] = Math.sin(time * 60) * 0.008; o[POSE.hip[0] + 1] = -0.26; return [o, 30];
    case 'kindle': return [f.t < 30 ? A.gather : A.roar, f.t < 30 ? 14 : 34];
    case 'blast': if (f.t < TIMES.blast - 1) return [A.aim, 22]; return [f.blasts % 2 ? A.shot : A.shot2, 48];
    default: if (!f.grounded) return [f.v.y > 0 ? A.rise : A.fall, 14]; return [locomote(o, f, time, spd), 20];
  }
}
export function animate(view, f, time, dt) {
  const spd = Math.hypot(f.v.x, f.v.z), [t, k] = target(f, time, spd);
  if (f.st !== view.st || f.move !== view.mv) { // keep a finished turn from unwinding backwards
    const y = POSE.root[0] + 1; view.cur[y] = Math.abs(view.cur[y]) > 3.2 ? view.cur[y] - Math.PI * 2 : view.cur[y]; view.st = f.st; view.mv = f.move;
  }
  blend(view.cur, t, 1 - Math.exp(-k * dt)); const fwd = f.v.x * f.dir.x + f.v.z * f.dir.z; view.lagX += (fwd * 0.06 - view.lagX) * Math.min(1, dt * 7);
  const out = view.out || (view.out = new Float32Array(PLEN)); out.set(view.cur); out[POSE.tail[0]] += clamp(view.lagX, -0.6, 0.8);
  const fl = f.def.id === 'vesper' ? 1 : 0.18, sp = f.grounded ? 2.4 : 11; view.sway += dt * sp; if (f.st !== 'atk') { out[POSE.ex[0]] += (Math.sin(view.sway) * (f.grounded ? 0.16 : 0.6) - (f.st === 'dash' ? 0.7 : 0) + 0.15) * fl; } return out;
}
export const PORTRAIT = S; export { A as POSES };
