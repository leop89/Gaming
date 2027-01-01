// Six neighbours. Some run indoors, some hide, some help.
import { TUNE } from '../tune.js';
import { DOORS, STALLS, WELL, BENCHES } from './layout.js';
import { push, keepAshore } from './nav.js';
const tmp = { x: 0, z: 0 };
export const PEOPLE = [
  { name: 'Marrow', way: 'help', home: 1, spot: [5.6, -3.3], speed: 2.4, r: 0.36 },   // innkeeper
  { name: 'Odile', way: 'run', home: 0, spot: [-1.2, -1.2], speed: 3.0, r: 0.3 },     // schoolteacher
  { name: 'Bram', way: 'help', home: 4, spot: [-7.6, 3.9], speed: 2.1, r: 0.4 },      // boatwright
  { name: 'Tansy', way: 'run', home: 5, spot: [2.6, 4.4], speed: 3.7, r: 0.26 },      // young courier
  { name: 'Hollis', way: 'hide', home: 2, spot: [-3.4, 6.6], speed: 1.5, r: 0.3 },    // beekeeper, walks with a stick
  { name: 'Ines', way: 'hide', home: 3, spot: [8.6, 1.4], speed: 2.7, r: 0.32 },      // weaver
];
const HIDE = [[STALLS[1].x, STALLS[1].z - 1.3], [WELL.x + 0.2, WELL.z - 1.6], [BENCHES[0].x, BENCHES[0].z - 0.9], [STALLS[0].x, STALLS[0].z - 1.3]];
export function makeVillagers(g) {
  return PEOPLE.map((q, i) => ({
    ...q, i, x: q.spot[0], z: q.spot[1], vx: 0, vz: 0, face: Math.PI / 2, walk: 0, t: g.rand() * 5, state: 'idle', inside: false, snared: false, cower: false, cool: 6 + g.rand() * 10,
    goal: { x: q.spot[0], z: q.spot[1] }, field: null, free(gg) { this.snared = false; this.grace = 6; this.state = 'run'; setGoal(gg, this, DOORS[this.home]); gg.stats.freed++; gg.addScore(TUNE.score.freed, this.x, this.z); gg.emit('freed', { x: this.x, z: this.z, name: this.name }); },
  }));
}
function setGoal(g, v, p) { const x = p.x ?? p[0], z = p.z ?? p[1]; if (v.goal.x === x && v.goal.z === z && v.field) return; v.goal = { x, z }; v.field = g.nav.field(x, z, 0); }
function walk(g, v, sp, dt) {
  const D = Math.hypot(v.goal.x - v.x, v.goal.z - v.z); let x = 0, z = 0;
  if (D > 0.45) {
    if (!v.field) v.field = g.nav.field(v.goal.x, v.goal.z, 0);
    if (g.nav.clear(v.x, v.z, v.goal.x, v.goal.z)) { x = (v.goal.x - v.x) / D; z = (v.goal.z - v.z) / D; } else if (g.nav.dir(v.field, v.x, v.z, tmp)) { x = tmp.x; z = tmp.z; }
  }
  const k = 1 - Math.exp(-8 * dt); v.vx += (x * sp - v.vx) * k; v.vz += (z * sp - v.vz) * k;
  const ox = v.x, oz = v.z; v.x += v.vx * dt; v.z += v.vz * dt; push(g.solids, v, v.r); keepAshore(v, 0.95);
  const m = Math.hypot(v.x - ox, v.z - oz); v.walk += m * 1.3; v.moving = m > 0.4 * dt; if (v.moving) v.face = Math.atan2(v.vz, v.vx);
  return D <= 0.5;
}
function idle(g, v, dt) {
  if (v.inside) { v.inside = false; const d = DOORS[v.home]; v.x = d.x; v.z = d.z; setGoal(g, v, v.spot); }
  v.cower = false;
  if (walk(g, v, v.speed * 0.5, dt)) {
    if ((v.pause = (v.pause ?? 3) - dt) <= 0) { v.pause = 3 + g.rand() * 5; const a = g.rand() * 6.3, r = 1 + g.rand() * 1.6; const x = v.spot[0] + Math.cos(a) * r, z = v.spot[1] + Math.sin(a) * r; if (g.nav.clear(v.x, v.z, x, z)) setGoal(g, v, [x, z]); }
    if (Math.hypot(g.player.x - v.x, g.player.z - v.z) < 4) v.face = Math.atan2(g.player.z - v.z, g.player.x - v.x);
  }
}
function threat(g, v) { let b = null, bd = 6; for (const e of g.gloams) { if (e.calm) continue; const d = Math.hypot(e.x - v.x, e.z - v.z); if (d < bd) { bd = d; b = e; } } return [b, bd]; }
function toss(g, v) {
  const p = g.player, d = Math.hypot(p.x - v.x, p.z - v.z); if (d > 8 || d < 1.2) return false;
  const k = p.hp < 60 ? 'honeycake' : undefined, a = Math.atan2(p.z - v.z, p.x - v.x), r = Math.max(0.8, d - 1.6);
  const it = g.drop(v.x + Math.cos(a) * r, v.z + Math.sin(a) * r, k); if (it) { it.fx = v.x; it.fz = v.z; it.fly = 0.6; }
  v.face = a; v.wave = 0.8; g.emit('toss', { x: v.x, z: v.z, name: v.name }); return true;
}
export function stepVillagers(g, dt) {
  const danger = g.waveState === 'fight' && !g.over;
  for (const v of g.villagers) {
    v.t += dt; v.cool -= dt; v.wave = Math.max(0, (v.wave || 0) - dt); v.grace = (v.grace || 0) - dt;
    if (v.snared) { v.moving = false; v.vx = v.vz = 0; if (!danger) v.free(g); continue; }
    if (!danger) { if (v.state !== 'idle') { v.state = 'idle'; setGoal(g, v, v.spot); } idle(g, v, dt); continue; }
    if (v.inside) continue;
    const [e, d] = threat(g, v);
    if (e && d < e.r + v.r + 0.25 && v.grace <= 0 && e.kind !== 'moth') { v.snared = true; g.emit('snared', { x: v.x, z: v.z, name: v.name }); continue; }
    if (v.state === 'idle') { v.state = v.way; if (v.way === 'run') setGoal(g, v, DOORS[v.home]); else if (v.way === 'hide') setGoal(g, v, HIDE[v.i % 4]); }
    if (v.state === 'run') { v.cower = false; if (walk(g, v, v.speed, dt)) { v.inside = true; g.emit('door', { x: v.x, z: v.z }); } }
    else if (v.state === 'hide') { v.cower = walk(g, v, v.speed, dt); if (e && d < 2.2) { v.state = 'run'; setGoal(g, v, DOORS[v.home]); } }
    else { // helpers stay out, back away from trouble, and throw supplies
      if (e && d < 3.4) { if ((v.think = (v.think || 0) - dt) <= 0) { v.think = 0.5; const l = d || 1; setGoal(g, v, [v.x + (v.x - e.x) / l * 3.5, v.z + (v.z - e.z) / l * 3.5]); } } else if (!e) setGoal(g, v, v.spot);
      walk(g, v, v.speed, dt); if (v.cool <= 0 && toss(g, v)) v.cool = 17 + g.rand() * 8;
    }
  }
  const all = g.villagers.filter(v => !v.inside); // people don't walk through each other
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), m = a.r + b.r; if (d < m && d > 1e-4) { const s = (m - d) / d / 2; a.x -= dx * s; a.z -= dz * s; b.x += dx * s; b.z += dz * s; } }
  const p = g.player; for (const v of all) { const dx = v.x - p.x, dz = v.z - p.z, d = Math.hypot(dx, dz), m = v.r + p.r; if (d < m && d > 1e-4) { v.x += dx / d * (m - d); v.z += dz / d * (m - d); push(g.solids, v, v.r); } }
}
