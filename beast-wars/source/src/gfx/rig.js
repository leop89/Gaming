// Skeleton solver. A pose says where hands and feet should be; elbows and knees follow.
// Model space: +Z is forward, +Y is up, the fighter's left is +X. Feet stand on y = 0.
import { V, Q, M } from './math.js';
export const B = { hips: 0, chest: 1, head: 2, uaL: 3, faL: 4, uaR: 5, faR: 6, thL: 7, shL: 8, ftL: 9, thR: 10, shR: 11, ftR: 12, t1: 13, t2: 14, exL: 15, exR: 16, jaw: 17 };
// name: [offset, defaults]
export const POSE = { hip: [0, [0, 0, 0]], hipR: [3, [0, 0, 0]], ch: [6, [0, 0, 0]], hd: [9, [0, 0, 0]],
  hL: [12, [0.25, -0.75, 0.2]], hR: [15, [0.25, -0.75, 0.2]], fL: [18, [0.05, 0, 0.1, 0]], fR: [22, [0.05, 0, -0.1, 0]],
  root: [26, [0, 0, 0]], ry: [29, [0]], tail: [30, [0, 0]], ex: [32, [0, 0]], jaw: [34, [0]] };
export const PLEN = 35;
export function pose(o = {}, base = null) {
  const p = new Float32Array(PLEN); if (base) p.set(base); else for (const k in POSE) p.set(POSE[k][1], POSE[k][0]);
  for (const k in o) { if (!POSE[k]) throw new Error('pose: ' + k); p.set(Array.isArray(o[k]) ? o[k] : [o[k]], POSE[k][0]); } return p;
}
export const blend = (a, b, t) => { for (let i = 0; i < PLEN; i++) a[i] += (b[i] - a[i]) * t; return a; };
export const mixPose = (o, a, b, t) => { for (let i = 0; i < PLEN; i++) o[i] = a[i] + (b[i] - a[i]) * t; return o; };

function limb(from, to, l1, l2, pole) {
  let d = V.sub(to, from), n = V.len(d) || 1e-4; const max = (l1 + l2) * 0.995, min = Math.abs(l1 - l2) + 0.02; const u = V.mul(d, 1 / n); n = Math.min(max, Math.max(min, n));
  const c = (l1 * l1 + n * n - l2 * l2) / (2 * l1 * n), s = Math.sqrt(Math.max(0, 1 - c * c)); let pv = V.sub(pole, V.mul(u, V.dot(pole, u))); pv = V.norm(V.len(pv) < 1e-3 ? [0, 0, 1] : pv);
  const mid = V.add(from, V.add(V.mul(u, c * l1), V.mul(pv, s * l1))); return { mid, end: V.add(from, V.mul(u, n)) };
}

export function solve(r, p, out) {
  const g = (k, i) => p[POSE[k][0] + i], H = r.hips[1], up = [0, 1, 0];
  const rootQ = Q.euler(g('root', 0), g('root', 1), g('root', 2)), piv = [0, H, 0], ry = g('ry', 0) * H;
  const place = (b, q, at, bind) => { const w = V.add(V.add(piv, Q.rot(rootQ, V.sub(at, piv))), [0, ry, 0]); M.rigid(out, b * 16, Q.mul(rootQ, q), w, bind); };
  const hq = Q.euler(g('hipR', 0), g('hipR', 1), g('hipR', 2)), hp = V.add(r.hips, V.mul([g('hip', 0), g('hip', 1), g('hip', 2)], H));
  const cq = Q.mul(hq, Q.euler(g('ch', 0), g('ch', 1), g('ch', 2))), cp = V.add(hp, Q.rot(hq, V.sub(r.chest, r.hips)));
  const np = V.add(cp, Q.rot(cq, V.sub(r.neck, r.chest))), nq = Q.mul(cq, Q.euler(g('hd', 0), g('hd', 1), g('hd', 2)));
  place(0, hq, hp, r.hips); place(1, cq, cp, r.chest); place(2, nq, np, r.neck);
  place(17, Q.mul(nq, Q.euler(g('jaw', 0), 0, 0)), V.add(np, Q.rot(nq, V.sub(r.jaw || r.neck, r.neck))), r.jaw || r.neck);
  for (const s of [1, -1]) {
    const L = s > 0, h = L ? 'hL' : 'hR', al = r.arm[0] + r.arm[1], ad = V.norm([s * r.armDir[0], r.armDir[1], r.armDir[2]]), sb = [s * r.sh[0], r.sh[1], r.sh[2]];
    const sp = V.add(cp, Q.rot(cq, V.sub(sb, r.chest))), ht = V.add(sp, Q.rot(cq, V.mul([s * g(h, 0), g(h, 1), g(h, 2)], al)));
    const a = limb(sp, ht, r.arm[0], r.arm[1], Q.rot(cq, [s * 0.7, -0.5, -0.75])), base = Q.rot(cq, ad), eb = V.add(sb, V.mul(ad, r.arm[0]));
    const q1 = Q.mul(Q.fromTo(base, V.norm(V.sub(a.mid, sp))), cq), q2 = Q.mul(Q.fromTo(Q.rot(q1, ad), V.norm(V.sub(a.end, a.mid))), q1);
    place(L ? 3 : 5, q1, sp, sb); place(L ? 4 : 6, q2, a.mid, eb);
    const f = L ? 'fL' : 'fR', ll = r.leg[0] + r.leg[1], jb = [s * r.hip[0], r.hip[1], r.hip[2]], jp = V.add(hp, Q.rot(hq, V.sub(jb, r.hips)));
    const ft = [s * (r.hip[0] + g(f, 0) * ll), r.ankle + g(f, 1) * ll, r.hip[2] + g(f, 2) * ll], k = limb(jp, ft, r.leg[0], r.leg[1], [s * 0.25, 0, r.knee ?? 1]);
    const dn = [0, -1, 0], kb = V.add(jb, [0, -r.leg[0], 0]), ab = V.add(kb, [0, -r.leg[1], 0]);
    const t1 = Q.fromTo(dn, V.norm(V.sub(k.mid, jp))), t2 = Q.mul(Q.fromTo(Q.rot(t1, dn), V.norm(V.sub(k.end, k.mid))), t1);
    place(L ? 7 : 10, t1, jp, jb); place(L ? 8 : 11, t2, k.mid, kb); place(L ? 9 : 12, Q.euler(g(f, 3), s * 0.18, 0), k.end, ab);
    const xp = r.exOn === 2 ? [nq, np, r.neck] : [cq, cp, r.chest], xb = [s * r.ex[0], r.ex[1], r.ex[2]];
    place(L ? 15 : 16, Q.mul(xp[0], Q.mul(Q.axis(0, 1, 0, s * g('ex', 0)), Q.axis(0, 0, 1, s * g('ex', 1)))), V.add(xp[1], Q.rot(xp[0], V.sub(xb, xp[2]))), xb);
  }
  const t0 = V.add(hp, Q.rot(hq, V.sub(r.tail[0], r.hips))), tq = Q.mul(hq, Q.euler(g('tail', 0), g('tail', 1), 0));
  place(13, tq, t0, r.tail[0]); place(14, Q.mul(tq, Q.euler(g('tail', 0) * 0.8, g('tail', 1) * 1.2, 0)), V.add(t0, Q.rot(tq, V.sub(r.tail[1], r.tail[0]))), r.tail[1]);
  return out;
}
export const bonePoint = (m, b, v) => { const o = b * 16; return [0, 1, 2].map((i) => m[o + i] * v[0] + m[o + 4 + i] * v[1] + m[o + 8 + i] * v[2] + m[o + 12 + i]); };
