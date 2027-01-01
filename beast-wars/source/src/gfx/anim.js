// Decides the pose of a fighter from what it is doing. Every pose is original, keyed by hand.
import { MOVES, BEAM, TIMES } from '../config.js'; import { FINISH, stepAt } from '../sim/finish.js';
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
  elbow: [P({ hR: [0.5, 0.3, -0.3], ch: [0, -0.7, 0], hip: [0, -0.1, -0.05] }), P({ hR: [-0.35, 0.28, 0.42], ch: [0.25, 1.05, 0], hipR: [0, 0.5, 0], hd: [0, -1.1, 0], hip: [0, -0.18, 0.32], fL: [0.1, 0, 0.58, 0], hL: [0.3, -0.3, 0.1] })],
  knee: [P({ hL: [-0.1, 0.5, 0.7], hR: [-0.1, 0.5, 0.7], hip: [0, -0.1, -0.1], ch: [-0.2, 0, 0], fR: [0.05, 0.1, -0.4, 0.5] }), P({ hL: [0.05, -0.1, 0.5], hR: [0.05, -0.1, 0.5], hip: [0, 0.06, 0.28], ch: [0.35, 0, 0], hipR: [-0.35, 0, 0], fR: [-0.05, 0.62, 0.52, 0.9], fL: [0, 0, -0.1, 0.5] })],
  back: [P({ root: [0, -0.4, 0], hL: [-0.3, 0.1, 0.4], ch: [0, 0.5, 0], hip: [0, -0.16, 0] }), P({ root: [0, 6.28, 0], hL: [0.75, 0.18, 0.72], hR: [0.5, -0.3, -0.3], ch: [0.1, -0.9, 0], hd: [0, 0.8, 0], hip: [0, -0.12, 0.2], fL: [0.12, 0, 0.4, 0] })],
  round: [P({ root: [0, 0.5, 0], fR: [0.5, 0.5, -0.2, 0.2], ch: [0, -0.4, 0], hip: [0, -0.06, 0] }), P({ root: [0, -0.35, 0], fR: [-0.35, 1.12, 0.95, -0.4], hipR: [-0.3, 0.3, 0.45], ch: [-0.15, 0.3, -0.35], hd: [0.2, -0.1, -0.2], hip: [0, 0.05, 0.1], hL: [0.3, 0.2, 0.4], hR: [0.8, -0.3, -0.5], fL: [0.05, 0, 0, 0.2] })],
  axe: [P({ fR: [-0.05, 1.75, 0.5, -0.5], hipR: [-0.6, 0.1, 0], ch: [-0.2, 0, 0], hd: [0.5, 0, 0], hip: [0, 0.08, 0], hL: [0.6, -0.3, 0], hR: [0.6, -0.3, 0] }), P({ fR: [-0.08, 0.5, 1.05, -0.9], hipR: [0.1, 0.2, 0], ch: [0.5, 0.1, 0], hd: [-0.2, 0, 0], hip: [0, -0.16, 0.2], hL: [0.7, -0.1, -0.3], hR: [0.7, -0.2, -0.3] })],
  drop: [P({ hip: [0, -0.1, 0], fL: [0.05, 0.5, 0.1, 0.3], fR: [0.05, 0.5, 0.1, 0.3], ch: [0.4, 0, 0], hL: [0.3, 0, 0.3], hR: [0.3, 0, 0.3] }), P({ root: [-1.15, 0, 0], ry: 0.15, fL: [-0.02, 0.18, 0.98, -0.3], fR: [-0.02, 0.1, 0.94, -0.3], hipR: [0.2, 0, 0], ch: [0.1, 0, 0], hd: [0.5, 0, 0], hL: [0.6, 0.2, -0.3], hR: [0.6, 0.2, -0.3] })],
  palms: [P({ hL: [0.25, -0.3, -0.2], hR: [0.25, -0.3, -0.2], hip: [0, -0.24, -0.1], ch: [0.1, 0, 0] }), P({ hL: [-0.12, 0.05, 1], hR: [-0.12, 0.05, 1], hip: [0, -0.26, 0.34], ch: [0.35, 0, 0], hd: [-0.25, 0, 0], fL: [0.15, 0, 0.7, 0], fR: [0.15, 0, -0.5, 0.4], jaw: 0.6 })],
  trip: [P({ hip: [0, -0.3, 0], fR: [0.35, 0.05, -0.35, 0.3], ch: [0.35, -0.3, 0], hL: [0.3, -0.5, 0.4] }), P({ hip: [0, -0.46, 0.02], root: [0, 0.5, 0], fR: [-0.1, 0.08, 1.05, -0.5], fL: [0.12, 0, -0.1, 0], ch: [0.1, 0.3, -0.2], hL: [0.7, -0.5, -0.2], hR: [0.6, -0.8, -0.1], hd: [0, -0.4, 0] })],
  spike: [P({ hL: [-0.05, 0.98, -0.1], hR: [-0.05, 0.98, -0.1], ch: [-0.55, 0, 0], hipR: [-0.2, 0, 0], fL: [0.1, 0.35, -0.2, 0.5], fR: [0.1, 0.3, -0.3, 0.5] }), P({ hL: [-0.12, -0.55, 0.85], hR: [-0.12, -0.55, 0.85], ch: [0.85, 0, 0], hipR: [0.35, 0, 0], hd: [-0.4, 0, 0], fL: [0.1, 0.3, 0.2, 0.3], fR: [0.1, 0.4, -0.2, 0.5] })],
};
const STYLE = {
  quillow: { q1: 'jab', q2: 'cross', q3: 'kick', q4: 'spin', heavy: 'butt', smash: 'upper' }, vesper: { q1: 'jab', q2: 'cross', q3: 'high', q4: 'wing', heavy: 'wing', smash: 'spin' },
  brackjaw: { q1: 'jab', q2: 'cross', q3: 'butt', q4: 'upper', heavy: 'sweep', smash: 'butt' }, skirl: { q1: 'kick', q2: 'high', q3: 'kick', q4: 'spin', heavy: 'high', smash: 'sweep' },
  tallowmane: { q1: 'jab', q2: 'cross', q3: 'upper', q4: 'butt', heavy: 'butt', smash: 'kick' }, harrow: { q1: 'jab', q2: 'hook', q3: 'cross', q4: 'butt', heavy: 'sweep', smash: 'upper' },
};
for (const k in STYLE) Object.assign(STYLE[k], { rush: 'cross', lift: 'upper', sweep: 'trip', a1: 'jab', a2: 'kick', a3: 'spin', spike: 'spike' });
STYLE.brackjaw.rush = 'butt'; STYLE.harrow.rush = 'butt'; STYLE.skirl.a2 = 'high'; STYLE.vesper.rush = 'wing'; STYLE.tallowmane.a2 = 'butt';
// Each string has three faces, so pressing the same button does not look the same twice
const ALT = {
  quillow: [{ q1: 'elbow', q2: 'back', q3: 'knee', q4: 'axe', heavy: 'palms', smash: 'round' }, { q1: 'cross', q2: 'kick', q3: 'round', q4: 'drop', heavy: 'axe', smash: 'knee' }],
  vesper: [{ q1: 'high', q2: 'round', q3: 'back', q4: 'axe', heavy: 'round', smash: 'wing' }, { q1: 'knee', q2: 'wing', q3: 'elbow', q4: 'drop', heavy: 'axe', smash: 'high' }],
  brackjaw: [{ q1: 'hook', q2: 'elbow', q3: 'palms', q4: 'sweep', heavy: 'palms', smash: 'upper' }, { q1: 'elbow', q2: 'hook', q3: 'knee', q4: 'butt', heavy: 'butt', smash: 'sweep' }],
  skirl: [{ q1: 'round', q2: 'kick', q3: 'axe', q4: 'drop', heavy: 'axe', smash: 'round' }, { q1: 'high', q2: 'back', q3: 'round', q4: 'spin', heavy: 'drop', smash: 'high' }],
  tallowmane: [{ q1: 'knee', q2: 'elbow', q3: 'round', q4: 'palms', heavy: 'palms', smash: 'axe' }, { q1: 'elbow', q2: 'back', q3: 'knee', q4: 'upper', heavy: 'axe', smash: 'butt' }],
  harrow: [{ q1: 'elbow', q2: 'hook', q3: 'knee', q4: 'palms', heavy: 'palms', smash: 'axe' }, { q1: 'hook', q2: 'back', q3: 'cross', q4: 'sweep', heavy: 'butt', smash: 'sweep' }],
};
// The signature rush: which blows it is built from, and what it ends on
const RUSH = { quillow: ['elbow', 'cross', 'knee', 'hook', 'round', 'jab', 'kick', 'spin'], vesper: ['high', 'wing', 'elbow', 'round', 'knee', 'jab', 'axe', 'wing'], brackjaw: ['hook', 'elbow', 'cross', 'knee', 'butt', 'hook', 'elbow', 'palms'], skirl: ['kick', 'high', 'round', 'kick', 'axe', 'high', 'round', 'drop'], tallowmane: ['elbow', 'upper', 'knee', 'cross', 'butt', 'elbow', 'round', 'upper'], harrow: ['butt', 'hook', 'elbow', 'knee', 'hook', 'cross', 'butt', 'sweep'] };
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
// Everyone stands their own way
const STAND = {
  quillow: S,
  vesper: P({ hL: [0.55, 0.12, 0.45], hR: [0.35, -0.5, 0.35], fL: [0.02, 0.06, 0.12, 0.5], fR: [0.12, 0, -0.2, 0], hip: [0, 0.0, 0], ch: [-0.04, -0.3, 0.06], hd: [0.05, 0.35, -0.08] }),
  brackjaw: P({ hL: [0.3, -0.25, 0.55], hR: [0.35, -0.3, 0.5], fL: [0.3, 0, 0.18, 0], fR: [0.3, 0, -0.2, 0], hip: [0, -0.16, 0], ch: [0.24, -0.15, 0], hipR: [0, 0, 0], hd: [-0.18, 0.15, 0] }),
  skirl: P({ hL: [0.75, 0.3, 0.2], hR: [0.8, -0.15, -0.2], fL: [0.02, 0.36, 0.22, 0.3], fR: [0.0, 0, -0.06, 0], hip: [0, 0.03, 0], ch: [0.05, -0.55, 0], hd: [0, 0.6, 0] }),
  tallowmane: P({ hL: [-0.05, -0.1, 0.7], hR: [0.15, -0.6, 0.0], fL: [0.1, 0, 0.32, 0], fR: [0.12, 0, -0.32, 0], hip: [0, -0.12, 0], ch: [0.05, -0.65, 0], hd: [0.08, 0.7, 0] }),
  harrow: P({ hL: [0.55, -0.55, 0.3], hR: [0.5, -0.45, 0.35], fL: [0.26, 0, 0.16, 0], fR: [0.28, 0, -0.2, 0], hip: [0, -0.05, 0], ch: [0.2, -0.1, 0], hipR: [0, 0, 0], hd: [-0.1, 0.1, 0] }),
};
// Poses for being dazed, for finishers, and for winning
const X = {
  dazed: P({ hL: [0.12, -0.92, 0.1], hR: [0.15, -0.9, 0.05], ch: [0.35, 0, 0], hd: [0.4, 0, 0], hip: [0, -0.14, -0.02], hipR: [0, 0, 0], fL: [0.16, 0, 0.1, 0], fR: [0.16, 0, -0.1, 0], jaw: 0.35, ex: [-0.4, 0] }),
  held: P({ hL: [0.5, 0.35, 0.3], hR: [0.5, 0.35, 0.3], ch: [-0.15, 0, 0], hd: [-0.35, 0, 0], hipR: [0, 0, 0], hip: [0, 0, 0], fL: [0.12, 0, 0, 0], fR: [0.12, 0, 0, 0], jaw: 0.55 }),
  spread: P({ hL: [0.95, 0.25, 0.05], hR: [0.95, 0.25, 0.05], ch: [-0.3, 0, 0], hipR: [0, 0, 0], hd: [-0.15, 0, 0], fL: [0.12, 0.16, 0.12, 0.4], fR: [0.12, 0.3, -0.2, 0.7], ex: [0.5, 0.35] }),
  stampUp: P({ fL: [0.05, 0.62, 0.35, 0.1], hipR: [-0.15, 0, 0], ch: [-0.1, 0.2, 0], hL: [0.5, 0.2, 0.2], hR: [0.5, -0.1, -0.2], fR: [0.02, 0, 0, 0], hip: [0, 0.02, -0.05] }),
  stampDown: P({ fL: [0.16, 0, 0.42, 0], hip: [0, -0.32, 0.12], ch: [0.35, 0, 0], hL: [0.35, -0.8, 0.35], hR: [0.4, -0.75, -0.2], fR: [0.16, 0, -0.35, 0.2] }),
  proud: P({ hL: [-0.32, -0.12, 0.42], hR: [-0.32, -0.02, 0.38], ch: [-0.12, 0, 0], hipR: [0, 0, 0], hip: [0, 0.01, 0], hd: [-0.12, 0.1, 0], fL: [0.16, 0, 0.03, 0], fR: [0.16, 0, -0.03, 0] }),
  bow: P({ hip: [0, -0.04, -0.12], hipR: [0.75, 0, 0], ch: [0.35, 0, 0], hd: [0.2, 0, 0], hL: [-0.15, -0.45, 0.3], hR: [0.7, -0.3, -0.3], fL: [0.06, 0, 0.05, 0], fR: [0.06, 0, -0.08, 0] }),
  snapUp: P({ hR: [0.15, 0.62, 0.45], hL: [0.2, -0.8, 0], ch: [-0.05, 0.25, 0], hipR: [0, 0, 0], hd: [0, -0.2, 0.1], hip: [0, 0, 0], fL: [0.1, 0, 0.1, 0], fR: [0.1, 0, -0.1, 0] }), snapDown: P({ hR: [0.35, 0.3, 0.62], hL: [0.2, -0.8, 0], ch: [0.05, 0.35, 0], hipR: [0, 0.1, 0], hd: [0.08, -0.35, 0.12], hip: [0, -0.02, 0], fL: [0.1, 0, 0.1, 0], fR: [0.1, 0, -0.1, 0] }),
  pullUp: P({ hL: [0.15, 0.95, 0.2], hR: [0.15, 0.95, 0.2], ch: [-0.35, 0, 0], hipR: [0, 0, 0], hd: [-0.5, 0, 0], hip: [0, 0.02, 0], fL: [0.2, 0, 0.1, 0], fR: [0.2, 0, -0.12, 0.2], jaw: 0.4 }), pullDown: P({ hL: [-0.05, -0.5, 0.7], hR: [-0.05, -0.5, 0.7], ch: [0.75, 0, 0], hipR: [0.2, 0, 0], hd: [-0.3, 0, 0], hip: [0, -0.32, 0.05], fL: [0.22, 0, 0.35, 0], fR: [0.22, 0, -0.35, 0.2], jaw: 0.5 }),
  swipeA: P({ hR: [0.95, 0.45, -0.1], hL: [0.1, 0, 0.5], ch: [-0.05, -0.95, 0], hipR: [0, -0.35, 0], hd: [0, 1.1, 0], hip: [0, -0.1, -0.05] }), swipeB: P({ hR: [-0.45, -0.15, 0.85], hL: [0.95, 0.2, -0.3], ch: [0.15, 1.05, 0], hipR: [0, 0.45, 0], hd: [0, -1.2, 0], hip: [0, -0.16, 0.12] }),
  wave: P({ hR: [0.45, 0.88, 0.1], hL: [0.15, -0.85, 0], ch: [-0.08, 0, 0.08], hipR: [0, 0, 0], hd: [-0.3, 0, 0.1], hip: [0, 0, 0], fL: [0.08, 0, 0.05, 0], fR: [0.08, 0, -0.05, 0] }),
};
X.up = P({ ch: [-0.75, 0.1, 0], hipR: [-0.25, 0, 0], hd: [-0.95, 0.1, 0.1], hip: [0, 0.03, -0.1], hL: [0.6, 0.15, 0.15], hR: [0.65, -0.05, 0.1], jaw: 0.7, fL: [0.08, 0.05, 0.25, 0.4], fR: [0.1, 0.02, -0.15, 0.5] }); X.gut = P({ ch: [0.75, 0, 0], hipR: [0.25, 0, 0], hd: [0.15, 0, 0], hip: [0, -0.1, -0.24], hL: [-0.1, -0.5, 0.45], hR: [-0.1, -0.55, 0.42], jaw: 0.6, fL: [0.1, 0.03, 0.2, 0.3], fR: [0.12, 0.05, -0.1, 0.4] }); X.turn = P({ hipR: [0, 0.8, 0], ch: [-0.1, 0.7, 0.25], hd: [-0.2, 0.7, 0.3], hip: [0, -0.1, -0.12], hL: [0.8, 0.1, 0.3], hR: [0.7, 0.3, -0.3], jaw: 0.4, fR: [0.25, 0, -0.35, 0] });
// How each beast throws itself forward: quills first, corkscrew, shoulder, blade-arm, horns, charge
const DASH = {
  quillow: P({ root: [0.75, 0, 0], ch: [0.5, 0, 0], hd: [-0.2, 0, 0], hip: [0, -0.1, 0], hL: [-0.1, -0.1, 0.4], hR: [-0.1, -0.1, 0.4], fL: [0.05, 0.35, 0.1, 0.5], fR: [0.05, 0.3, -0.2, 0.8] }), vesper: P({ root: [1.05, 0, 0], ry: 0.12, hL: [0.1, 0.6, -0.5], hR: [0.1, 0.6, -0.5], hd: [-0.8, 0, 0], fL: [0, 0.1, -0.5, 1], fR: [0, 0.14, -0.55, 1], ex: [-1.1, 0] }),
  brackjaw: P({ root: [0.35, 0, 0], ch: [0.35, 0.95, 0], hd: [-0.2, -0.8, 0], hip: [0, -0.14, 0.05], hL: [0.1, 0.1, 0.35], hR: [0.2, -0.4, -0.4], fL: [0.2, 0.05, 0.5, 0], fR: [0.2, 0.15, -0.55, 0.8] }), skirl: P({ root: [0.55, 0, 0], ch: [0.2, -0.8, 0], hd: [-0.45, 0.7, 0], hL: [-0.1, 0.25, 0.98], hR: [0.95, 0.35, -0.6], fL: [0, 0.1, 0.6, 0.1], fR: [0, 0.2, -0.85, 1] }),
  tallowmane: P({ root: [0.6, 0, 0], ch: [0.55, 0, 0], hd: [0.45, 0, 0], hL: [0.35, -0.4, -0.75], hR: [0.35, -0.4, -0.75], fL: [0.05, 0.1, 0.45, 0.2], fR: [0.05, 0.22, -0.6, 0.9] }), harrow: P({ root: [0.5, 0, 0], ch: [0.55, 0, 0], hd: [0.5, 0, 0], hL: [0.5, -0.7, 0.35], hR: [0.5, -0.7, 0.35], fL: [0.2, 0.05, 0.5, 0], fR: [0.2, 0.2, -0.5, 0.7], jaw: 0.6 }),
};
const WIN = { quillow: 'cheer', vesper: 'spread', brackjaw: 'proud', skirl: 'wave', tallowmane: 'snapDown', harrow: 'pullUp' };
// More ways to be beaten
X.kneel = P({ hip: [0, -0.52, 0], ch: [0.55, 0.1, 0.05], hd: [0.45, 0.1, 0], hipR: [0.1, 0, 0], hL: [0.15, -0.9, 0.3], hR: [0.2, -0.85, 0.25], fL: [0.12, 0, 0.3, 0], fR: [0.12, 0.02, -0.45, 1.2], jaw: 0.5 });
X.hang = P({ hip: [0, 0, 0], ch: [-0.35, 0, 0], hd: [-0.6, 0.15, 0.1], hipR: [-0.1, 0, 0], hL: [0.5, -0.75, -0.25], hR: [0.5, -0.75, -0.25], fL: [0.08, 0.04, -0.15, 0.8], fR: [0.1, 0.1, -0.28, 0.9], jaw: 0.75 });
X.crawl = P({ hip: [0, -0.56, -0.1], hipR: [0.9, 0, 0], ch: [0.35, 0, 0], hd: [-0.7, 0, 0], hL: [0.1, -0.35, 0.85], hR: [0.15, -0.75, 0.45], fL: [0.12, 0, -0.35, 1], fR: [0.12, 0, -0.75, 1], jaw: 0.5 });
X.burning = P({ hL: [0.55, 0.75, 0.2], hR: [0.65, 0.6, 0.1], ch: [-0.3, 0, 0], hd: [-0.55, 0, 0], hip: [0, -0.1, 0], hipR: [0, 0, 0], fL: [0.18, 0, 0.1, 0], fR: [0.18, 0, -0.1, 0], jaw: 0.9 });
X.stiff = P({ hL: [0.3, -0.5, 0.35], hR: [0.35, -0.3, 0.3], ch: [-0.12, 0.15, 0], hd: [-0.3, 0.1, 0], hip: [0, -0.06, 0], hipR: [0, 0, 0], fL: [0.14, 0, 0.1, 0], fR: [0.14, 0, -0.12, 0], jaw: 0.6 });
X.squeezeA = P({ hL: [0.35, 0.1, 0.75], hR: [0.35, 0.1, 0.75], ch: [-0.1, 0, 0], hipR: [0, 0, 0], hip: [0, -0.08, 0] }); X.squeezeB = P({ hL: [-0.28, 0.05, 0.6], hR: [-0.28, 0.05, 0.6], ch: [0.3, 0, 0], hipR: [0, 0, 0], hip: [0, -0.18, 0.05], hd: [-0.25, 0, 0], jaw: 0.6 });
const POSEOF = (n) => (n[1] === ':' ? STRIKES[n.slice(2)][n[0] === 'x' ? 1 : 0] : X[n] || A[n]);
function finisherPose(out, f, t) {
  const L = FINISH[f.def.id].poses; let i = 0; while (i < L.length - 1 && L[i + 1][0] <= t) i++;
  out.set(POSEOF(L[i][1])); if (f.def.id === 'vesper') out[POSE.ex[0]] += Math.sin(t * 0.9) * 0.6; if (L[i][1] === 'x:round') out[POSE.root[0] + 1] = -0.35; return out;
}
const tmp = new Float32Array(PLEN);
export const newView = () => ({ cur: S.slice(), vel: new Float32Array(PLEN), st: '', from: S.slice(), age: 0, sway: 0, lean: 0, lagX: 0 });

function locomote(out, f, time, spd, run) {
  out.set(STAND[f.def.id] || S); const k = POSE, b = Math.sin(time * 3.3 + f.index * 2);
  // Hunched, breathing hard, teeth showing
  out[k.ch[0]] += 0.13; out[k.hd[0]] -= 0.12; out[k.hip[0] + 1] -= 0.035; out[k.jaw[0]] = 0.14 + b * 0.07;
  out[k.hip[0] + 1] += b * 0.034 - 0.02; out[k.ch[0]] += b * 0.07; out[k.hL[0] + 1] += b * 0.06; out[k.hR[0] + 1] -= b * 0.05; out[k.hL[0] + 2] += Math.cos(time * 3.3) * 0.05; out[k.hR[0] + 2] -= Math.cos(time * 3.3) * 0.05; out[k.fR[0] + 3] += 0.18 + b * 0.12; out[k.tail[0] + 1] = Math.sin(time * 1.9) * 0.25;
  // Weight shifts from foot to foot instead of freezing between breaths
  const sh = Math.sin(time * 1.3 + f.index * 1.7); out[k.hip[0]] += sh * 0.022; out[k.hipR[0] + 2] += sh * 0.03; out[k.ch[0] + 2] -= sh * 0.035; out[k.hd[0] + 1] += Math.sin(time * 0.7 + f.index) * 0.07;
  if (f.def.id === 'vesper') { out[k.hip[0] + 1] += Math.sin(time * 3.1) * 0.03; }
  if (spd < 0.25) return out; if (f.def.id === 'skirl' || f.def.id === 'vesper') mixPose(out, out, S, 0.6);
  const fwd = f.v.x * f.dir.x + f.v.z * f.dir.z, side = -f.v.x * f.dir.z + f.v.z * f.dir.x, a = clamp(spd / f.def.speed, 0, 1), len = f.def.height * 0.62, ph = (f.stepDist / len) * Math.PI, dx = side / spd, dz = fwd / spd;
  for (const [o, s, q] of [[k.fL[0], 1, 0], [k.fR[0], -1, Math.PI]]) {
    const c = Math.cos(ph + q), up = Math.max(0, -Math.sin(ph + q)) * 0.3 * a; // foot stays planted for half the cycle, then lifts and swings through
    out[o] = 0.1 - s * dx * c * 0.42 * a; out[o + 1] = up; out[o + 2] = (s > 0 ? 0.08 : -0.1) * (1 - Math.abs(dz)) + dz * c * 0.52 * a; out[o + 3] = up * 1.6 * (dz > 0 ? 1 : -0.4);
  }
  out[k.hip[0] + 1] += -0.03 + Math.abs(Math.sin(ph)) * 0.05 * a; out[k.ch[0]] += dz * 0.22 * a; out[k.ch[0] + 1] += Math.cos(ph) * 0.18 * a; out[k.hL[0] + 2] -= Math.cos(ph) * 0.22 * a; out[k.hR[0] + 2] += Math.cos(ph) * 0.22 * a; out[k.hipR[0] + 2] = -dx * 0.12 * a;
  return out;
}
// Which blow this is, by name
export const blow = (f) => f.move === 'flurry' ? RUSH[f.def.id][Math.min(7, f.beats || 0)] : f.move === 'chase1' ? 'upper' : f.move === 'chase2' ? 'spike' : (f.face3 ? ALT[f.def.id][f.face3 - 1][f.move] : null) || STYLE[f.def.id][f.move];
// What it does to whoever it lands on
export const REACT = { upper: 'up', high: 'up', axe: 'down', spike: 'down', butt: 'gut', knee: 'gut', kick: 'gut', drop: 'gut', palms: 'gut', hook: 'turn', round: 'turn', back: 'turn', spin: 'turn', elbow: 'turn', wing: 'turn', sweep: 'down', jab: 'head', cross: 'head' };
// The limb that lands: bone, and the joint it grows from. At the moment of contact it is drawn bigger than life
const LIMB = { jab: [4], hook: [4], back: [4], cross: [6], upper: [6], elbow: [6], spin: [6], palms: [4, 6], sweep: [4, 6], spike: [4, 6], wing: [4, 6], kick: [12], round: [12], axe: [12], trip: [12], knee: [11], high: [9], drop: [9, 12] };
export function stretch(f, r, m) {
  if (f.st !== 'atk') return; const mv = MOVES[f.move], L = LIMB[blow(f)]; if (!mv || !L) return; let d = f.t - mv.startup; if (f.move === 'flurry') { const b = mv.multi, i = Math.min(f.beats || 0, b.length - 1); d = Math.max(f.t - b[i], i ? (f.t - b[i - 1] < 2 ? 1 : -9) : -9); } const k = d < -2 || d > 5 ? 0 : d < 1 ? (d + 2) / 3 : 1 - (d - 1) / 4; if (k <= 0) return; const s = 1 + 0.5 * k;
  for (const b of L) { const q = b === 4 || b === 9 ? 1 : b === 11 ? -1 : -1, ad = Math.hypot(...r.armDir), c = b === 4 || b === 6 ? [q * (r.sh[0] + (r.armDir[0] / ad) * r.arm[0]), r.sh[1] + (r.armDir[1] / ad) * r.arm[0], r.sh[2] + (r.armDir[2] / ad) * r.arm[0]] : [q * r.hip[0], b === 11 ? r.hip[1] - r.leg[0] : r.ankle + 0.05, 0], o = b * 16; for (let i = 0; i < 3; i++) { m[o + 12 + i] += (m[o + i] * c[0] + m[o + 4 + i] * c[1] + m[o + 8 + i] * c[2]) * (1 - s); m[o + i] *= s; m[o + 4 + i] *= s; m[o + 8 + i] *= s; } }
}
function strike(out, f) {
  const m = MOVES[f.move], n = blow(f), [w, c] = STRIKES[n], t = f.t;
  const s0 = m.startup * 0.6, s1 = m.startup + 1, s2 = m.startup + m.active + 3, end = m.startup + m.active + m.recover;
  const idle = STAND[f.def.id]; if (t < s0) mixPose(out, idle, w, smooth(t / s0) * 1.12); else if (t < s1) { const k = clamp((t - s0) / (s1 - s0), 0, 1); mixPose(out, w, c, k * k * k * 1.08); } else if (t < s2) { const q = (t - s1) / (s2 - s1); mixPose(out, w, c, 1.13 - 0.13 * smooth(q)); } else { mixPose(out, c, idle, smooth((t - s2) / (end - s2))); if (n === 'spin' || n === 'back') out[POSE.root[0] + 1] = Math.PI * 2; }
  if (!f.grounded) { out[POSE.fL[0] + 1] += 0.18; out[POSE.fR[0] + 1] += 0.22; } return out;
}
// Returns [target pose, how quickly to reach it]
function target(f, time, spd) {
  const o = tmp;
  switch (f.st) {
    case 'atk': return [f.move === 'flurry' ? flurry(o, f) : strike(o, f), 60];
    case 'dash': o.set(f.dashDir > 0 ? DASH[f.def.id] || A.dashF : A.dashB); if (f.dashDir > 0 && f.def.id === 'vesper') o[POSE.root[0] + 2] = f.t * 0.42; if (f.dashDir < 0 && !f.grounded) o[POSE.root[0]] = -Math.min(1, f.t / 13) * 6.28; return [o, f.dashDir < 0 && !f.grounded ? 60 : 30];
    case 'run': { const ph = (f.stepDist / (f.def.height * 0.9)) * Math.PI; o.set(A.dashF); o[POSE.root[0]] = 0.5; for (const [k, q] of [[POSE.fL[0], 0], [POSE.fR[0], Math.PI]]) { o[k + 1] = Math.max(0, -Math.sin(ph + q)) * 0.5 + 0.02; o[k + 2] = Math.cos(ph + q) * 0.75; o[k + 3] = Math.max(0, -Math.sin(ph + q)); } return [o, 32]; }
    case 'sway': { const r = f.sideDir * (1 - Math.abs(f.t / 15 - 0.45)); o.set(A.blink); o[POSE.root[0] + 2] = r * 0.55; o[POSE.ch[0] + 2] = r * 0.3; o[POSE.hip[0] + 1] = -0.26; o[POSE.fL[0]] = 0.34; o[POSE.fR[0]] = 0.34; return [o, 42]; }
    case 'special': { const q = f.sp?.kind, c = f.t < 15; return [c ? (q === 'rain' || q === 'comet' ? X.pullUp : q === 'mines' ? A.crouch : q === 'orbit' ? A.gather : q === 'wave' ? X.pullUp : q === 'swarm' ? A.gather : A.aim) : q === 'rain' || q === 'wave' || q === 'comet' ? X.pullDown : q === 'mines' || q === 'orbit' ? X.spread : q === 'blades' ? X.swipeB : q === 'swarm' ? A.roar : A.fire, c ? 20 : 46]; } case 'guard': return [A.guard, 34]; case 'gather': o.set(A.gather); o[POSE.hip[0]] = Math.sin(time * 55) * 0.006; return [o, 14];
    case 'stun': { // snap to the blow, then sag; high, low and turning blows all read differently
      const v = { head: 0, down: 1, gut: 2, turn: 3, up: 4 }[f.react] ?? (f.hitN || 0) % 4, base = v === 0 ? A.hitA : v === 1 ? A.hitB : v === 2 ? X.gut : v === 4 ? X.up : X.turn, sag = clamp(f.t / 22, 0, 1); mixPose(o, base, STAND[f.def.id], sag * sag * 0.45); return [o, f.t < 5 ? 70 : 18]; }
    case 'dazed': o.set(X.dazed); o[POSE.hip[0]] += Math.sin(time * 2.3) * 0.09; o[POSE.ch[0] + 2] += Math.sin(time * 2.3 - 0.6) * 0.24; o[POSE.ch[0]] += Math.sin(time * 1.7) * 0.12; o[POSE.hd[0] + 2] += Math.sin(time * 2.3 - 1.3) * 0.38; o[POSE.hd[0]] += Math.cos(time * 2.3) * 0.2; o[POSE.fL[0] + 2] += Math.sin(time * 1.15) * 0.05; return [o, 9];
    case 'held': if (f.finPose && !f.calm) { const n = f.finPose, sh = n === 'burning' ? 0.3 : n === 'hang' ? 0.06 : n === 'stiff' ? 0 : 0.03; o.set(POSEOF(n)); if (n === 'dazed') o[POSE.ch[0] + 2] += Math.sin(time * 3) * 0.2; o[POSE.hL[0] + 1] += Math.sin(time * 27) * sh; o[POSE.hR[0] + 2] += Math.cos(time * 23) * sh; o[POSE.ch[0] + 1] += Math.sin(time * 19) * sh * 0.8; o[POSE.hd[0] + 2] += Math.sin(time * 16) * sh; return [o, f.finAge < 7 ? 62 : 24]; }
      o.set(f.calm ? X.bow : X.held); if (!f.calm) { o[POSE.hL[0] + 1] += Math.sin(time * 26) * 0.12; o[POSE.hR[0] + 1] += Math.cos(time * 24) * 0.12; } return [o, f.calm ? 7 : 22];
    case 'finisher': { finisherPose(o, f, f.finT || 0); const n = stepAt(FINISH[f.def.id].poses, f.finT || 0)[1]; return [o, n[0] === 'x' && n[1] === ':' ? 70 : /Down|B$/.test(n) ? 50 : 26]; } case 'blink': return [A.blink, 40]; case 'win': o.set(POSEOF(f.calm ? 'bow' : WIN[f.def.id])); o[POSE.hip[0] + 1] += Math.sin(time * 2.4) * 0.012; o[POSE.ch[0]] += Math.sin(time * 2.4) * 0.03; if (f.def.id === 'skirl') o[POSE.hR[0]] += Math.sin(time * 9) * 0.2; return [o, 8];
    case 'air': o.set(A.fly); o[POSE.root[0]] = -0.55 - clamp(f.t / 26, 0, 1) * 0.75 ; o[POSE.root[0] + 2] = Math.sin(f.t * 0.16) * 0.2; return [o, 24];
    case 'ko': return [f.grounded ? A.lie : A.fly, f.grounded ? 14 : 20]; case 'down': return [A.lie, 20]; case 'rise': return [f.t < 11 ? A.crouch : STAND[f.def.id], 13];
    case 'beam': return f.t < BEAM.charge ? [A.aim, 13] : f.t < BEAM.charge + BEAM.fire ? [A.fire, 45] : [S, 9];
    case 'clash': o.set(A.fire); o[POSE.hip[0]] = Math.sin(time * 60) * 0.008; o[POSE.hip[0] + 1] = -0.26; return [o, 30];
    case 'kindle': { const two = f.tier === 2, c = f.t < 30; o.set(c ? (two ? A.crouch : A.gather) : A.roar); if (c) { o[POSE.hip[0]] += Math.sin(time * 70) * (two ? 0.014 : 0.007); if (two) { o[POSE.hL[0] + 1] = -0.2; o[POSE.hR[0] + 1] = -0.2; } } else if (two) { o[POSE.ch[0]] -= 0.15; o[POSE.jaw[0]] = 0.85; o[POSE.hip[0] + 1] += 0.04; } return [o, c ? 14 : 38]; }
    case 'blast': if (f.t < TIMES.blast - 1) return [A.aim, 22]; return [f.blasts % 2 ? A.shot : A.shot2, 48];
    default: if (f.taunt) { o.set(A.roar); o[POSE.jaw[0]] = 0.75; o[POSE.ch[0] + 1] += Math.sin(time * 34) * 0.04; o[POSE.hd[0] + 1] += Math.sin(time * 41) * 0.05; return [o, 20]; } if (!f.grounded) return [f.v.y > 0 ? A.rise : A.fall, 14]; return [locomote(o, f, time, spd), 20];
  }
}
export function animate(view, f, time, dt) {
  const spd = Math.hypot(f.v.x, f.v.z), [t, k] = target(f, time, spd);
  if (f.st !== view.st || f.move !== view.mv) { // keep a finished turn from unwinding backwards
    const y = POSE.root[0] + 1; view.cur[y] = Math.abs(view.cur[y]) > 3.2 ? view.cur[y] - Math.PI * 2 : view.cur[y]; view.st = f.st; view.mv = f.move;
  }
  // Quick moves track closely; everything else swings past its mark and settles, like real weight
  if (k >= 38) { const q = 1 - Math.exp(-k * dt); for (let n = 0; n < PLEN; n++) { const was = view.cur[n]; view.cur[n] += (t[n] - was) * q; if (dt > 0) view.vel[n] = clamp((view.cur[n] - was) / dt, -14, 14) * 0.55; } }
  else { let left = Math.min(dt, 0.05); while (left > 1e-5) { const h = Math.min(left, 0.008); left -= h; const w = k * 0.82; for (let n = 0; n < PLEN; n++) { const z = n >= POSE.tail[0] ? 0.42 : n >= POSE.fL[0] && n < POSE.root[0] ? 1 : 0.66; view.vel[n] += ((t[n] - view.cur[n]) * w * w - view.vel[n] * 2 * z * w) * h; view.cur[n] += view.vel[n] * h; } } }
  const fwd = f.v.x * f.dir.x + f.v.z * f.dir.z; view.lagX += (fwd * 0.06 - view.lagX) * Math.min(1, dt * 7);
  const out = view.out || (view.out = new Float32Array(PLEN)); out.set(view.cur); out[POSE.tail[0]] += clamp(view.lagX, -0.6, 0.8);
  const fl = f.def.id === 'vesper' ? 1 : 0.18, sp = f.grounded ? 2.4 : 11; view.sway += dt * sp; if (f.st !== 'atk') { out[POSE.ex[0]] += (Math.sin(view.sway) * (f.grounded ? 0.16 : 0.6) - (f.st === 'dash' ? 0.7 : 0) + 0.15) * fl; } return out;
}
export const PORTRAIT = S; export { A as POSES };
