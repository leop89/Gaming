// Dresses the ten extra tracks: plants and stones everywhere, then each place's own landmarks.
import * as THREE from 'three';
import { walled } from './road.js';
const FENCE = { posts: 'posts', fence: 'fence', rocks: 'rocks', iron: 'iron', armco: 'armco', sugar: 'sugar' }, TAU = Math.PI * 2;
export function dress(S) {
  const k = S.look, t = S.track, g = t.point(t.start + 1.2, 0); S.put('gantry', g.x, g.y, g.z, t.yaw(t.start)); S.extra = { spin: [], glow: [] }; if (THINGS[k.things]) THINGS[k.things](S, t); edges(S, t); (k.plants || []).forEach((p) => grow(S, t, ...p));
}
function edges(S, t) {
  const name = FENCE[t.level.edge];
  if (name) for (const side of [-1, 1]) for (let s = 0; s < t.len; s += 4) { if ([0, 2, 4].some((o) => walled(t, s + o, side) !== t.level.edge)) continue; const W = side > 0 ? 'wallR' : 'wallL', a = t.point(s, side * (t.get(W, s) + 0.1)), b = t.point(s + 4, side * (t.get(W, s + 4) + 0.1)), yaw = Math.atan2(-(b.z - a.z), b.x - a.x) + (side > 0 ? 0 : Math.PI), len = Math.hypot(b.x - a.x, b.z - a.z); S.put(name, (a.x + b.x) / 2, (a.y + b.y) / 2 - 0.05, (a.z + b.z) / 2, yaw, [len / 4 * 1.01, 1, 1]); }
  if (!['rail', 'snow'].includes(t.level.edge)) for (const side of [-1, 1]) for (let s = 200; s < t.len - 130; s += 3.2) { if (t.get('curve', s - 6) * side > -0.019 || walled(t, s, side) !== t.level.edge) continue; const p = t.point(s, side * (t.get(side > 0 ? 'wallR' : 'wallL', s) - 0.18)); S.put('tyres', p.x, p.y - 0.03, p.z, Math.atan2(-p.tz, p.tx)); }
}
function grow(S, t, name, kinds, count, o) { // count is for a full-detail world
  const L = S.land, R = S.rnd, B = L.box, tint = (o.tint || []).map((c) => new THREE.Color(c)), far = o.far || 260; let n = Math.round(count * (far < 60 ? S.amount : 0.6 + 0.4 * S.amount)), tries = n * 7;
  while (n > 0 && tries-- > 0) {
    let x, z; if (far < 60) { const s = R() * t.len, side = R() < 0.5 ? -1 : 1, p = t.point(s, side * (t.get(side > 0 ? 'wallR' : 'wallL', s) + o.near + R() ** 1.6 * (far - o.near))); x = p.x; z = p.z; } else { x = B[0] - 90 + R() * (B[1] - B[0] + 180); z = B[2] - 90 + R() * (B[3] - B[2] + 180); }
    const e = S.road(x, z); if (e.edge < o.near || (o.solid && !S.free(x, z, o.solid * 0.9)) || !S.free(x, z, 0.6)) continue; const y = L.height(x, z); if (y < 0.7 || (t.gap(e.s, t.lip) > -6 && t.gap(e.s, t.land) < 6) || L.slope(x, z) > (name === 'rock' ? 1.4 : 0.8)) continue; if (z > -34 && z < 30 && Math.abs(x - 8) < 150 && o.solid) continue;
    const sc = o.scale[0] + R() * (o.scale[1] - o.scale[0]), id = kinds > 1 ? `${name}_${Math.floor(R() * kinds)}` : name === 'tuft' ? 'tuft_0' : name; const yaw = o.face ? t.yaw(e.s) + (e.d > 0 ? Math.PI / 2 : -Math.PI / 2) + (R() - 0.5) * 0.8 : R() * TAU; S.put(id, x, y - 0.1, z, yaw, name === 'rock' ? [sc, sc * (0.6 + R() * 0.6), sc] : sc, tint.length ? tint[Math.floor(R() * tint.length)] : null); if (o.solid) S.take(x, z, o.solid * sc, 0.45); else if (sc > 0.9 && name !== 'tuft') S.spots.push([x, z, sc, 0.55]); n--;
  }
}
// Puts something beside the road at s, its front to the track. off is measured from the barrier.
function beside(S, t, name, s, side, off, r, o = {}) { const p = t.point(s, side * (t.get(side > 0 ? 'wallR' : 'wallL', s) + off)); if (S.road(p.x, p.z).edge < r - 0.5 || !S.free(p.x, p.z, r)) return null; const y = o.y ?? (r > 12 ? Math.min(...[0, 1, 2, 3, 4, 5].map((a) => S.land.height(p.x + Math.cos(a * 1.047) * r * 0.85, p.z + Math.sin(a * 1.047) * r * 0.85))) : S.land.height(p.x, p.z)); if (y < 0.5 && !o.any) return null; const yaw = Math.atan2(p.tz * side, -p.tx * side) + (o.turn || 0); S.put(name, p.x, y + (o.up || 0), p.z, yaw, o.scale || 1, o.color || null); if (r > 0.5) S.take(p.x, p.z, r, o.shade ?? 0.4); return { ...p, y, yaw }; }
const along = (t, step, f) => { for (let s = 205; s < t.len - 120; s += step) if (!(s > t.lip - 50 && s < t.land + 36)) f(s); };
const THINGS = {
  cove(S, t) {
    S.paddock(); along(t, 27, (s) => { const side = S.rnd() < 0.5 ? -1 : 1; beside(S, t, 'hut_' + (S.rnd() < 0.5 ? 0 : 1), s, side, 7 + S.rnd() * 9, 5.4, { up: 0.2 }); }); const C = ['#ff4fa0', '#1565ff', '#ffc21a', '#16c3d8', '#ffffff'];
    along(t, 9, (s) => { const side = S.rnd() < 0.5 ? -1 : 1, k = S.rnd(); if (k < 0.34) beside(S, t, 'board', s, side, 2.2 + S.rnd() * 2, 0.4, { color: new THREE.Color(C[Math.floor(S.rnd() * 5)]), up: -0.2, turn: S.rnd() }); else if (k < 0.6) beside(S, t, 'parasol', s, side, 4 + S.rnd() * 6, 2, { color: new THREE.Color(C[Math.floor(S.rnd() * 5)]) }); });
    for (const [x, z, a] of [[330, 150, 1], [300, 260, 2], [160, 320, 0.4], [-60, 330, 1.7], [-220, 260, 2.3], [-420, 120, 0.9], [-400, 10, 1.2], [60, -90, 1.5]]) S.put('yacht', x, 0, z, a); for (const [x, z, r] of [[420, 260, 34], [-470, 200, 42], [200, 430, 30], [-150, 420, 26]]) S.put('island', x, -3, z, r, [r, r * 0.9, r]); for (const [x, z, h, c] of [[40, 90, 40, '#ff4fa0'], [-240, 70, 54, '#16c3d8']]) S.put('balloon', x, h, z, 0, 1, new THREE.Color(c));
  },
  harvest(S, t) {
    S.paddock(false); S.mills = []; for (const [s, side, off] of [[330, 1, 24], [690, -1, 30], [960, 1, 26], [1290, 1, 28], [480, -1, 22]]) { const p = beside(S, t, 'mill', s, side, off, 7); if (p) S.mills.push(p); } for (const [s, side] of [[250, -1], [420, 1], [820, 1], [1100, -1], [1230, -1], [1390, 1]]) beside(S, t, 'barn', s, side, 15, 9.5, { turn: Math.PI / 2 * Math.floor(S.rnd() * 2) });
    along(t, 11, (s) => { const k = S.rnd(), side = S.rnd() < 0.5 ? -1 : 1; if (k < 0.45) beside(S, t, 'bale', s, side, 3 + S.rnd() * 14, 1.5, { turn: S.rnd() * 6, up: 1.05 }); else if (k < 0.55) beside(S, t, 'scarecrow', s, side, 4 + S.rnd() * 7, 0.8); }); for (const [x, z, h, c] of [[60, -90, 46, '#ff7a1a'], [-210, -90, 60, '#ffc21a'], [200, -300, 70, '#e3122c']]) S.put('balloon', x, h, z, 0, 1, new THREE.Color(c));
  },
  thunder(S, t) {
    S.paddock(false); const stand = (s, side) => { const p = t.point(s, side * (t.get(side > 0 ? 'wallR' : 'wallL', s) + 1.4)); if (!S.free(p.x, p.z, 9)) return; const yaw = Math.atan2(p.tz * side, -p.tx * side), y = p.y - 0.05; S.put('stand', p.x, y, p.z, yaw); S.take(p.x - Math.sin(yaw) * 4, p.z - Math.cos(yaw) * 4, 11, 0.4); for (let r = 0; r < 8; r++) for (let k = 0; k < 37; k++) if (S.rnd() < 0.34 * S.amount) { const lx = -11.5 + k * 0.62, lz = -r * 0.95 - 0.35; S.put('fan_' + Math.floor(S.rnd() * 3), p.x + Math.cos(yaw) * lx + Math.sin(yaw) * lz, y + 1.15 + r * 0.55, p.z - Math.sin(yaw) * lx + Math.cos(yaw) * lz, yaw, 1, new THREE.Color(['#e3122c', '#1565ff', '#ffc21a', '#ffffff', '#ff7a1a'][Math.floor(S.rnd() * 5)])); } };
    for (let s = 250; s < t.len - 130; s += 27.5) if (s < t.lip - 60 || s > t.land + 50) { const c = t.get('curve', s); stand(s, c > 0 ? -1 : 1); } for (let s = t.lip - 30; s < t.land + 40; s += 27.5) { const p = t.point(s, 42); S.take(p.x, p.z, 1, 1); }
    for (let s = 20; s < t.len; s += 118) for (const side of [-1]) beside(S, t, 'flood', s, side, 22, 2, { any: true }); beside(S, t, 'control', t.start + 90, -1, 26, 6); for (let i = 0; i < 7; i++) { const m = t.point(t.lip + 4.5 + i * 5.6, 0); S.put('bus_' + i % 3, m.x, 0.9, m.z, t.yaw(t.lip) + Math.PI / 2, [1.15, 1.15, 1.6]); }
  },
  frost(S, t) {
    S.paddock(false); along(t, 34, (s) => { const side = S.rnd() < 0.5 ? -1 : 1; beside(S, t, 'chalet', s, side, 8 + S.rnd() * 8, 7.4, { up: 0.1 }); }); S.lift = []; for (let i = 0; i < 7; i++) { const x = 130 - i * 52, z = -62 - i * 9; if (S.road(x, z).edge < 4) continue; const y = S.land.height(x, z); S.put('pylon', x, y, z, 0.17 + Math.PI / 2); S.lift.push([x, y + 15.6, z]); S.take(x, z, 2, 0.5); } for (const [x, z, h, c] of [[-60, -110, 96, '#1565ff'], [140, -290, 110, '#e3122c']]) S.put('balloon', x, h, z, 0, 1, new THREE.Color(c));
  },
  canyon(S, t) {
    S.paddock(false); for (const [s, k] of [[262, 1.0], [1150, 1.05]]) { const p = t.point(s, 0); S.put('arch', p.x, p.y, p.z, t.yaw(s), k); for (const d of [-15, 15]) { const q = t.point(s, d); S.take(q.x, q.z, 5, 0.3); } } for (let i = 0; i < 46; i++) { const s = S.rnd() * t.len, side = S.rnd() < 0.5 ? -1 : 1, k = Math.floor(S.rnd() * 3); beside(S, t, 'butte_' + k, s, side, [26, 19, 34][k] + S.rnd() * 70, [22, 15, 30][k], { scale: 0.8 + S.rnd() * 0.5, turn: S.rnd() * 6, shade: 0.25, up: -3 }); }
    along(t, 9.6, (s) => { if (s > 400 && s < 520 || s > 1240 && s < 1330) for (const side of [-1, 1]) beside(S, t, 'saloon_' + Math.floor(S.rnd() * 3), s, side, 3.4, 4.3, { up: 0.1 }); }); for (const [s, side] of [[540, 1], [900, -1], [1350, 1]]) beside(S, t, 'tower', s, side, 7, 3);
  },
  neon(S, t) { S.paddock(false); S.city = true; },
  temple(S, t) {
    S.paddock(false); for (const [x, z, a] of [[90, -50, 0], [-170, -210, 0.3], [70, -400, 2.9], [-400, -120, 1.5]]) { if (S.road(x, z).edge < 24) continue; S.put('pyramid', x, S.land.height(x, z) + 0.5, z, a); S.take(x, z, 29, 0.3); } along(t, 46, (s) => beside(S, t, 'idol', s, S.rnd() < 0.5 ? -1 : 1, 4.5, 2.4, { scale: 1 + S.rnd() * 0.5 }));
    along(t, 8.5, (s) => { const side = S.rnd() < 0.5 ? -1 : 1, k = S.rnd(); if (k < 0.4) beside(S, t, S.rnd() < 0.5 ? 'column_0' : 'column_1', s, side, 2.6 + S.rnd() * 5, 1.1); else if (k < 0.75) beside(S, t, 'torch', s, side, 1.1, 0.4); });
  },
  hollow(S, t) {
    S.paddock(false); for (const [x, z, a] of [[-180, 120, 2.6], [150, 260, 3.5], [-60, -70, 0]]) { if (S.road(x, z).edge < 20) continue; S.put('manor', x, S.land.height(x, z) + 0.8, z, a, 1.5); S.take(x, z, 22, 0.3); } along(t, 19, (s) => beside(S, t, 'lamp', s, S.rnd() < 0.5 ? -1 : 1, 1.3, 0.5));
  },
  magma(S, t) { S.paddock(false); },
  snack(S, t) { // everything is breakfast, and everything is huge
    S.paddock(false); const over = (name, s, r) => { const p = t.point(s, 0), q = [t.point(s, -19), t.point(s, 19)]; S.put(name, p.x, p.y - 0.1, p.z, t.yaw(s)); for (const o of q) S.take(o.x, o.z, r, 0.4); return p; }; over('cereal', t.near(-178, 0), 12); S.donutAt = t.land + 88; over('donut', S.donutAt, 9); over('donut', t.near(20, -256), 9);
    const big = [['pancakes', 17], ['milk', 12], ['mug_0', 13], ['toaster', 20], ['jam', 9], ['egg', 15], ['half', 8], ['strawberry', 6], ['mug_1', 13], ['strawberry', 6], ['half', 8]]; for (const [x, z, n, a] of [[170, -95, 'pancakes', 0], [-150, -90, 'mug_0', 2.2], [-165, -270, 'toaster', 0.5], [150, -300, 'milk', 2.6]]) { const r = big.find((b) => b[0] === n)[1]; if (S.road(x, z).edge > r - 2) { S.put(n, x, S.land.height(x, z) - 0.3, z, a, n === 'toaster' ? 1.3 : 1.25); S.take(x, z, r * 1.25, 0.3); } }
    let i = 0; along(t, 15.5, (s) => { const [n, r] = big[i++ % big.length], side = i % 2 ? 1 : -1; beside(S, t, n, s, side, r + 1.5 + S.rnd() * 9, r, { turn: (S.rnd() - 0.5) * 1.1, up: n === 'egg' ? 0.5 : -0.3, scale: 0.9 + S.rnd() * 0.35, shade: 0.3 }) || beside(S, t, 'strawberry', s, -side, 7 + S.rnd() * 6, 5.5, { turn: S.rnd() * 6, up: -0.4 }); });
    for (const [x, z, a, k] of [[60, -60, 1.3, 1], [-90, -60, 1.8, 1.1], [-120, -180, 0.4, 1]]) if (S.road(x, z).edge > 26) { S.put('fork', x, S.land.height(x, z) + 1.2, z, a, k); S.take(x, z, 14, 0.5); }
  },
  orbit(S, t) {
    const d = t.point(t.start - 20, -t.get('wallL', t.start) - 1); for (const x of [-36, -6, 24]) S.put('deck', x + 4, S.sy, d.z + 0.3, 0); S.paddock(false); for (let s = 10; s < t.len; s += 31) for (const side of [-1, 1]) { if (s > t.lip - 4 && s < t.land + 4) continue; const p = t.point(s, side * (t.get(side > 0 ? 'wallR' : 'wallL', s) + 1.0)); if (Math.abs(p.x) < 60 && p.z < 0 && Math.abs(p.z) < 20) continue; S.put('beacon', p.x, p.y - 0.2, p.z); }
    S.put('station', -60, 60, 130, 0.5, 1.7); S.put('station', 420, -60, -160, 1.9, 1.3); for (const [x, y, z, a] of [[120, 46, 90, 1], [-280, 70, 130, 2], [30, 30, -120, 0.4], [-430, 40, 330, 2.2]]) S.put('satellite', x, y, z, a, 1.8); for (let i = 0; i < 150; i++) { const a = S.rnd() * TAU, R = 190 + S.rnd() * 420, k = 2 + S.rnd() ** 3 * 26, x = -60 + Math.cos(a) * R, z = 160 + Math.sin(a) * R, y = -90 + S.rnd() * 200; if (S.road(x, z).dist < 40 + k) continue; S.put('asteroid', x, y, z, S.rnd() * 6, [k, k * (0.6 + S.rnd() * 0.5), k], null, S.rnd() * 3); }
  },
};
