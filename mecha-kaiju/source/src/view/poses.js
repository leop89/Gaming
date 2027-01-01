// What the body does for each state. Hands are [out, up, forward] from the shoulder in arm lengths; angles in radians.
// A strike goes windup -> blow -> back to guard, in step with the timings in tune.js.
const P = (o) => o;
export const GUARD = {
  fists: P({ L: [0.12, -0.3, 0.68], R: [0.08, -0.42, 0.55], lean: 0.12, twist: -0.2 }),
  blade: P({ L: [0.06, -0.42, 0.55], R: [0.2, -0.3, 0.56], lean: 0.1, twist: 0.3, blade: 0.35 }),
  lance: P({ L: [0.15, -0.35, 0.6], R: [0.3, -0.55, 0.3], lean: 0.1, twist: 0.3 }),
  saws: P({ L: [0.35, -0.55, 0.55], R: [0.35, -0.62, 0.5], lean: 0.2, twist: 0 }),
  claws: P({ L: [0.3, -0.68, 0.45], R: [0.3, -0.72, 0.4], lean: 0.12, twist: 0 }),
  pincers: P({ L: [0.35, 0.05, 0.7], R: [0.35, -0.05, 0.65], lean: 0.05, twist: 0 }),
  wings: P({ L: [0, 0, 0], R: [0, 0, 0], lean: 0.1, twist: 0 }),
};
const both = (v) => ({ L: v, R: v });
export const STRIKES = {
  l1: [{ R: [0.35, -0.1, -0.3], twist: -0.75, lean: 0, jaw: 0.3, wing: 0.9 }, { R: [-0.28, 0.02, 1.02], L: [0.3, -0.35, 0.2], twist: 0.75, lean: 0.28, fwd: 0.5, jaw: 0.8, wing: -0.8, drop: 0.15 }],
  l2: [{ L: [0.35, -0.1, -0.3], twist: 0.75, lean: 0, jaw: 0.3, wing: 0.9 }, { L: [-0.28, 0.02, 1.02], R: [0.3, -0.35, 0.2], twist: -0.75, lean: 0.28, fwd: 0.5, jaw: 0.8, wing: -0.8, drop: 0.15 }],
  l3: [{ R: [0.95, 0.3, -0.35], twist: -1.1, lean: -0.12, drop: 0.2, jaw: 0.5, wing: 1.2 }, { R: [-0.6, -0.05, 0.85], L: [0.6, -0.3, -0.2], twist: 1.15, lean: 0.35, fwd: 0.6, drop: 0.35, jaw: 1, wing: -1 }],
  heavy: [{ ...both([0.12, 0.95, -0.3]), lean: -0.55, drop: -0.1, fwd: -0.35, jaw: 1, wing: 1.3, twist: 0 }, { ...both([-0.05, -0.45, 0.9]), lean: 0.75, drop: 0.65, fwd: 0.6, jaw: 0.5, wing: -1, twist: 0 }],
  upper: [{ R: [0.2, -0.98, -0.1], twist: -0.7, lean: 0.45, drop: 0.8, wing: -0.6, jaw: 0.2 }, { R: [-0.1, 0.9, 0.5], L: [0.3, -0.5, 0.2], twist: 0.6, lean: -0.4, drop: -0.15, fwd: 0.5, jaw: 1, wing: 1.2 }],
  tackle: [{ L: [-0.15, -0.35, 0.45], R: [0.3, -0.5, -0.1], twist: -0.9, lean: 0.45, drop: 0.45, wing: 0.6 }, { L: [-0.2, -0.2, 0.55], R: [0.4, -0.4, -0.3], twist: -1, lean: 0.65, drop: 0.35, fwd: 0.5, jaw: 0.6, wing: 0.6 }],
  sweep: [{ ...both([0.9, 0, 0.1]), lean: 0.2, drop: 0.5, twist: -0.6, wing: 0.3 }, { ...both([1, 0.05, 0.2]), lean: 0.3, drop: 0.55, twist: 0.4, spin: 1, jaw: 0.8, wing: 0.2 }],
  air: [{ R: [0.3, 0.7, -0.2], twist: -0.6, lean: -0.2, wing: 1.2 }, { R: [-0.15, -0.5, 0.85], twist: 0.6, lean: 0.5, jaw: 0.9, wing: -0.9 }],
  grab: [{ ...both([0.75, 0, 0.45]), lean: -0.05, drop: 0.1 }, { ...both([-0.08, -0.05, 0.98]), lean: 0.35, fwd: 0.5, drop: 0.2, jaw: 1, wing: -0.5 }],
};
// the same strikes with a sword: cuts, not punches
export const CUTS = {
  l1: [{ R: [0.75, 0.55, -0.15], L: [0.3, -0.4, 0.3], twist: -0.85, lean: -0.05, blade: -0.2 }, { R: [-0.55, -0.35, 0.72], L: [0.45, -0.4, -0.1], twist: 0.85, lean: 0.3, fwd: 0.5, drop: 0.2, blade: 1 }],
  l2: [{ R: [-0.62, 0.15, 0.4], L: [0.2, -0.3, 0.3], twist: 0.95, lean: 0.05, blade: 0.4 }, { R: [0.85, 0.05, 0.55], L: [0.5, -0.4, -0.1], twist: -0.7, lean: 0.25, fwd: 0.5, drop: 0.25, blade: 1 }],
  l3: [{ R: [0.35, -0.2, -0.55], L: [0.1, -0.2, 0.6], twist: -1.1, lean: 0.1, drop: 0.4, blade: 0.9 }, { R: [-0.05, 0, 1.04], L: [0.5, -0.4, -0.4], twist: 0.95, lean: 0.4, fwd: 0.85, drop: 0.45, blade: 1 }],
  heavy: [{ R: [0.1, 0.95, -0.2], L: [-0.1, 0.9, -0.1], lean: -0.45, drop: -0.1, fwd: -0.35, twist: 0, blade: -0.45 }, { R: [-0.02, -0.5, 0.85], L: [-0.05, -0.55, 0.75], lean: 0.75, drop: 0.7, fwd: 0.6, twist: 0, blade: 1 }],
  upper: [{ R: [0.3, -0.95, -0.2], twist: -0.8, lean: 0.45, drop: 0.8, blade: 0.9 }, { R: [-0.15, 0.92, 0.45], L: [0.3, -0.5, 0.2], twist: 0.6, lean: -0.35, drop: -0.15, fwd: 0.5, blade: 0.8 }],
  sweep: [{ R: [0.9, 0.05, 0.1], L: [0.5, -0.5, 0.2], lean: 0.2, drop: 0.55, twist: -0.6, blade: 1 }, { R: [1, 0.05, 0.2], L: [0.8, -0.1, -0.1], lean: 0.3, drop: 0.6, twist: 0.4, spin: 1, blade: 1 }],
};
const wobble = (t, s, a) => Math.sin(t * s) * a;
export function stance(f, t, time, b) { // returns [pose, how fast to get there]
  const G = GUARD[f.def.style], T = f.t, boss = f.def.boss; let p = { ...G, drop: 0.28, fwd: 0, tilt: 0, jaw: 0, head: 0, wing: 0.25, pitch: 0, spin: 0, lift: 0 }, k = 10;
  const use = (o, kk = 14) => { p = { ...p, ...o }; k = kk; };
  switch (f.st) {
    case 'strike': case 'grab': { const name = f.st === 'grab' ? 'grab' : f.moveName;
      if (name === 'slam') { f.hits.has('floor') ? use({ ...both([0.1, -0.75, 0.75]), lean: 0.75, drop: 0.95, jaw: 1, wing: -0.9 }, 30) : use({ ...both([0.12, 0.95, -0.2]), lean: -0.4, jaw: 1, wing: 1.3, drop: -0.1 }, 16); break; }
      const [A, B] = f.def.style === 'blade' && CUTS[name] || STRIKES[name], m = f.st === 'grab' ? { t0: 0.14, t1: 0.3, dur: 0.5 } : f.move; if (T < m.t0 * 0.72) use(A, 15); else if (T < m.t1 + (m.dur - m.t1) * 0.35) use(B, 34); else k = 9; if (B.spin && T > m.t0 * 0.6) p.spin = Math.min(1, (T - m.t0 * 0.6) / (m.t1 - m.t0 * 0.6)) % 1; break; }
    case 'block': f.def.style === 'blade' ? use({ R: [-0.1, 0.1, 0.62], L: [-0.3, 0.25, 0.6], lean: 0.25, drop: 0.5, head: 0.15, twist: 0.1, blade: -0.25 }, 20) : use({ ...both([-0.22, 0.05, 0.55]), lean: 0.3, drop: 0.5, head: 0.25, wing: -1.1, twist: 0 }, 20); break;
    case 'dash': use({ ...both([0.35, -0.5, -0.35]), lean: 0.55, drop: 0.45, head: -0.3, wing: 0.9 }, 18); break;
    case 'beam': f.beam ? use({ ...both([0.65, -0.55, -0.2]), lean: 0.3, drop: 0.55, jaw: 1, head: -0.15, fwd: 0.15, wing: 0.8, tilt: wobble(time, 55, 0.008) }, 20) : use({ ...both([0.5, -0.4, 0.1]), lean: -0.35, drop: 0.3, jaw: 0.5, head: -0.25, wing: 1.1 }, 9); break;
    case 'shoot': use({ R: [-0.1, 0.05, 1], L: [0.3, -0.4, 0.2], twist: 0.5, lean: 0.2, jaw: 0.9, wing: -0.3 }, 30); break;
    case 'lift': use({ ...both([0.1, 0.5, 0.8]), lean: 0.1, drop: 0.5, jaw: 0.6 }, 14); break;
    case 'toss': T < 0.18 ? use({ ...both([0.1, 0.9, -0.35]), lean: -0.45, jaw: 1 }, 18) : use({ ...both([0.05, 0.05, 1]), lean: 0.5, fwd: 0.4, drop: 0.3 }, 30); break;
    case 'holding': T > 0.6 ? use({ ...both([0, 0.35, 1]), lean: 0.4, fwd: 0.5, jaw: 1 }, 30) : use({ ...both([0.02, Math.min(0.7, T * 1.6), 0.75]), lean: -0.1 - T * 0.3, jaw: 0.7 }, 14); break;
    case 'held': use({ ...both([0.7, 0.4 + wobble(time, 21, 0.3), 0.2]), pitch: -0.25, lean: wobble(time, 17, 0.2), dangle: 1, jaw: 1 }, 14); break;
    case 'hit': use({ ...both([0.6, -0.15, 0.25]), lean: -0.5, twist: f.id % 2 ? 0.5 : -0.5, head: -0.45, jaw: 1, fwd: -0.3, drop: 0.3, wing: 0.7 }, 26); break;
    case 'dizzy': use({ ...both([0.35, -0.85, 0.15]), lean: 0.35 + wobble(time, 3, 0.12), tilt: wobble(time, 4.2, 0.22), head: 0.5, jaw: 0.5, drop: 0.55, wing: -0.5 }, 7); break;
    case 'launched': case 'ko': { const grounded = !f.air && T > 0.2; if (boss && f.st === 'ko') { use({ ...both([0.6, -0.6, 0.3]), pitch: 0, lean: 0.7, drop: Math.min(5.5, T * 1.6), head: 0.7, jaw: 1, tilt: 0.15, sink: 1 }, 3); break; } use({ L: [0.75, 0.55, 0.55], R: [0.55, 0.2, 0.8], pitch: grounded ? -1.5 : -1.2, lean: grounded ? -0.1 : 0.45, twist: grounded ? 0 : 0.35 * (f.id % 2 ? 1 : -1), dangle: grounded ? 0.8 : 1, head: -0.4, jaw: 1, wing: 0.9, flat: grounded ? 1 : 0, drop: 0 }, grounded ? 14 : 9); break; }
    case 'down': use({ ...both([0.9, -0.1, 0.1]), pitch: -1.5, flat: 1, dangle: 0.9, head: -0.3, jaw: 0.5, wing: 0.6, drop: 0 }, 14); break;
    case 'rise': use({ ...both([0.5, -0.7, 0.5]), lean: 0.55, drop: 0.9, head: -0.2, jaw: 0.8 }, 7); break;
    case 'recover': use({ ...both([0.4, -0.6, 0.35]), lean: 0.25, drop: 0.4 }, 8); break;
    case 'arrive': use(T < 1 ? { ...both([0.6, -0.6, 0.1]), lean: 0.35, drop: 0.6 } : { ...both([0.95, 0.15, 0.25]), lean: -0.2, jaw: 1, head: -0.08, wing: 1.2, blade: 0.2 }, 7); break;
    case 'signature': signature(f, T, time, use); break;
    default: if (f.air) use({ ...both([0.7, -0.3, 0.1]), lean: f.hover ? 0.3 : 0.1, dangle: f.vy < -4 ? 0.5 : 0.75, wing: f.hover ? wobble(time, 9, 1) : f.vy > 0 ? -0.7 : 0.8 }, 10); else { const w = Math.min(1, f.walk / 7); p.lean += w * 0.16; p.wing = 0.25 + wobble(time, 1.7, 0.12); if (w > 0.15) { const s = b.swing * w; p.L = [G.L[0] + 0.1, G.L[1] - 0.15, G.L[2] - 0.1 + s * 0.3]; p.R = [G.R[0] + 0.1, G.R[1] - 0.15, G.R[2] - 0.1 - s * 0.3]; p.twist = G.twist - s * 0.16; p.tilt = -s * 0.05; } else { const q = wobble(time + f.id, 1.6, 1); p.L = [G.L[0], G.L[1] + q * 0.03, G.L[2]]; p.R = [G.R[0], G.R[1] + q * 0.03, G.R[2]]; p.drop += q * 0.05; } }
  }
  if (f.carry && f.st !== 'toss') { p.L = p.R = [0.12, 0.85, 0.3]; p.lean = Math.min(p.lean, 0.05); }
  return [p, k];
}
function signature(f, T, time, use) {
  const s = f.def.signature.kind; if (s === 'nova') T < 0.95 ? use({ ...both([0.15, 0.3 + T * 0.65, 0.2 - T * 0.3]), lean: -0.2 - T * 0.35, drop: 0.3 - T * 0.3, jaw: T, head: -0.4, tilt: wobble(time, 45, 0.02 * T), wing: 1.3 }, 8) : use({ ...both([0.15, -0.8, 0.65]), lean: 0.75, drop: 1, jaw: 1, wing: -1 }, 34);
  else if (s === 'barrage') use({ L: [0.5, -0.5, 0.2], R: [0.1, 0.98, 0.15], lean: -0.25, head: -0.5, jaw: 1, wing: 1.1 + wobble(time, 12, 0.3), drop: 0.1, blade: 1 }, 12);
  else if (!f.sigN) use({ ...both([0.6, 0.1, 0.3]), lean: 0.5, drop: 0.5, jaw: 1, wing: 0.9 }, 14);
  else { const n = Math.floor(T / 0.11), last = f.sigN > f.def.signature.n; use(last ? STRIKES.upper[1] : STRIKES[n % 2 ? 'l1' : 'l2'][1], 42); }
}
