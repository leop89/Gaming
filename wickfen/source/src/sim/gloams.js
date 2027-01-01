// The creatures of the dark: what each one wants and how it goes about it.
import { TUNE } from '../tune.js';
import { push } from './nav.js';
const tmp = { x: 0, z: 0 };
export function spawnGloam(g, kind, x, z) {
  const T = TUNE.gloams[kind], boss = kind === 'snuffer', hp = T.hp * (boss ? g.D.boss : 1);
  const e = {
    id: g.id++, kind, T, x, z, vx: 0, vz: 0, y: T.fly || 0, r: T.r, h: T.h, hp, max: hp, big: T.r > 0.6, rise: 1, t: g.rand() * 9,
    state: 'go', st: 0, cool: 1 + g.rand(), stun: 0, hitT: -9, face: 0, calm: 0, lamp: null, walk: g.rand() * 4, stuck: 0, side: g.rand() < 0.5 ? -1 : 1, orb: 1.5 + g.rand() * 2,
  };
  g.gloams.push(e); g.emit('spawn', { kind, x, z }); return e;
}
export function hitGloam(g, e, d, dx, dz, by) {
  if (e.calm) return;
  e.hp -= d; e.hitT = g.t; const m = e.T.mass; e.vx += dx * 5 / m; e.vz += dz * 5 / m;
  if (m <= 1) { e.stun = Math.max(e.stun, 0.16); if (e.state !== 'go') { e.state = 'go'; e.cool = 0.5; } }
  g.emit('hit', { kind: e.kind, x: e.x, z: e.z, y: e.y + e.h * 0.55, dx, dz, dead: e.hp <= 0 });
  if (e.hp > 0) return;
  e.calm = 0.001; g.bumpCombo(); g.addScore(e.T.pts, e.x, e.z); g.stats.calmed++; g.calmedBy[e.kind]++;
  g.emit('calm', { kind: e.kind, x: e.x, z: e.z, h: e.h });
  const need = TUNE.befriend[e.kind];
  if (need && !g.friends.has(e.kind) && g.calmedBy[e.kind] >= need) { g.friends.add(e.kind); g.emit('befriend', { kind: e.kind }); }
  if (g.rand() < TUNE.drops.chance) g.drop(e.x, e.z);
}
function pickLamp(g, e) {
  let best = null, bd = 1e8;
  for (const l of g.lamps) {
    if (!l.lit) continue;
    const crowd = g.gloams.reduce((n, o) => n + (o !== e && !o.calm && o.lamp === l ? 1 : 0), 0);
    const d = g.nav.dist(g.lampFields[+e.big][l.i], e.x, e.z) + crowd * 4; if (d < bd) { bd = d; best = l; }
  }
  return best;
}
const begin = (e, s, t) => { e.state = s; e.st = t; };
function steer(g, e, tx, tz, field, speed, dt, jitter = 0) {
  const D = Math.hypot(tx - e.x, tz - e.z); let x, z;
  if (D < 9 && g.nav.clear(e.x, e.z, tx, tz, +e.big)) { x = (tx - e.x) / (D || 1); z = (tz - e.z) / (D || 1); }
  else if (field && g.nav.dir(field, e.x, e.z, tmp)) { x = tmp.x; z = tmp.z; } else { x = (tx - e.x) / (D || 1); z = (tz - e.z) / (D || 1); }
  if (jitter) { const a = Math.sin(e.t * 5) * jitter, c = Math.cos(a), s = Math.sin(a);[x, z] = [x * c - z * s, x * s + z * c]; }
  if (e.stuck > 0.2) e.recentre = 0.45; // blocked: step back to the middle of open ground, then carry on
  if (e.recentre > 0) { e.recentre -= dt; if (g.nav.open(e.x, e.z, tmp, +e.big)) { x = tmp.x; z = tmp.z; } else e.recentre = 0; }
  const k = 1 - Math.exp(-7 * dt); e.vx += (x * speed - e.vx) * k; e.vz += (z * speed - e.vz) * k; e.want = speed;
}
const brake = (e, dt, k = 8) => { const f = Math.exp(-k * dt); e.vx *= f; e.vz *= f; e.want = 0; };
const near = (g, e) => Math.hypot(g.player.x - e.x, g.player.z - e.z);

function drainLamp(g, e, dt) { // at the lamp already? then smother it
  const l = e.lamp; if (!l || Math.hypot(l.x - e.x, l.z - e.z) > TUNE.lamp.r + e.r + 0.45) return false;
  brake(e, dt); e.face = Math.atan2(l.z - e.z, l.x - e.x); e.feeding = true; g.damageLamp(l, e.T.lampDps * dt); return true;
}
const brains = {
  blot(g, e, dt, sp) {
    const d = near(g, e), p = g.player;
    if (e.state === 'wind') { brake(e, dt); e.face = Math.atan2(p.z - e.z, p.x - e.x); if (e.st <= 0) { begin(e, 'leap', 0.42); const l = d || 1; e.vx = (p.x - e.x) / l * 6; e.vz = (p.z - e.z) / l * 6; g.emit('leap', { x: e.x, z: e.z }); } return; }
    if (e.state === 'leap') { e.bite = true; if (e.st <= 0) { begin(e, 'go', 0); e.cool = 1.6; } return; }
    if (d < 1.9 && e.cool <= 0) return begin(e, 'wind', TUNE.windup.lunge);
    if ((d > 2.4 || e.stuck > 0.4) && drainLamp(g, e, dt)) return;
    const hop = 0.45 + 1.1 * Math.max(0, Math.sin(e.t * 6)); e.hop = Math.max(0, Math.sin(e.t * 6)) * 0.16;
    if (d < e.T.notice || !e.lamp) steer(g, e, p.x, p.z, g.playerField[0], sp * hop, dt); else steer(g, e, e.lamp.x, e.lamp.z, g.lampFields[0][e.lamp.i], sp * hop, dt);
  },
  skitter(g, e, dt, sp) {
    const p = g.player, d = near(g, e);
    if (e.state === 'wind') { brake(e, dt, 14); e.face = Math.atan2(p.z - e.z, p.x - e.x); if (e.st <= 0) { begin(e, 'leap', 0.34); const l = d || 1; e.vx = (p.x - e.x) / l * 9; e.vz = (p.z - e.z) / l * 9; } return; }
    if (e.state === 'leap') { e.bite = true; if (e.st <= 0) begin(e, 'flee', 0.9); return; }
    if (e.state === 'flee') { const l = d || 1; steer(g, e, e.x + (e.x - p.x) / l * 3, e.z + (e.z - p.z) / l * 3, null, sp * 0.8, dt, 0.7); if (e.st <= 0) { begin(e, 'go', 0); e.cool = 0.4; } return; }
    if (d < 2.3 && e.cool <= 0) return begin(e, 'wind', TUNE.windup.lunge * 0.7);
    steer(g, e, p.x, p.z, g.playerField[0], sp, dt, d > 3 ? 0.75 : 0.2);
  },
  moth(g, e, dt, sp) {
    const p = g.player, d = near(g, e); e.y = e.T.fly + Math.sin(e.t * 3) * 0.2; e.face = Math.atan2(p.z - e.z, p.x - e.x);
    if (e.state === 'wind') { brake(e, dt, 5); if (e.st <= 0) { begin(e, 'go', 0); orb(g, e, Math.atan2(p.z - e.z, p.x - e.x)); e.orb = e.T.orbEvery * (0.8 + g.rand() * 0.5); } return; }
    if ((e.orb -= dt) <= 0 && d < 10 && g.nav.clear(e.x, e.z, p.x, p.z)) return begin(e, 'wind', 0.5);
    if (d > e.T.keep + 1.2) steer(g, e, p.x, p.z, g.playerField[0], sp, dt, 0.3);
    else { const a = Math.atan2(e.z - p.z, e.x - p.x) + e.side * 0.5, R = e.T.keep; steer(g, e, p.x + Math.cos(a) * R, p.z + Math.sin(a) * R, null, sp * 0.75, dt); if (e.stuck > 0.4) { e.side *= -1; e.stuck = 0; } }
  },
  hulk(g, e, dt, sp) {
    const p = g.player, d = near(g, e);
    if (e.state === 'wind') { brake(e, dt); const l = d || 1; e.cx = (p.x - e.x) / l; e.cz = (p.z - e.z) / l; e.face = Math.atan2(e.cz, e.cx); if (e.st <= 0) { begin(e, 'charge', 1.05); g.emit('charge', { x: e.x, z: e.z }); } return; }
    if (e.state === 'charge') {
      const v = e.T.chargeSpeed; e.vx = e.cx * v; e.vz = e.cz * v; e.want = v; e.bite = true;
      for (const o of g.gloams) if (o !== e && !o.calm && o.T.mass < 2 && Math.hypot(o.x - e.x, o.z - e.z) < e.r + o.r + 0.15) { o.vx += e.cx * 9 + (o.x - e.x) * 6; o.vz += e.cz * 9 + (o.z - e.z) * 6; o.stun = 0.8; }
      if (e.bumped || e.st <= 0) { if (e.bumped) { g.emit('crash', { x: e.x, z: e.z }); e.stun = 1.3; } begin(e, 'go', 0); e.cool = 4.5; } return;
    }
    if (d < e.T.notice && d > 2 && e.cool <= 0 && g.nav.clear(e.x, e.z, p.x, p.z, 1)) { g.emit('roar', { x: e.x, z: e.z }); return begin(e, 'wind', TUNE.windup.charge); }
    if (d < 1.7 && e.cool < 3) e.bite = true;
    if (drainLamp(g, e, dt)) return;
    const l = e.lamp; if (l) steer(g, e, l.x, l.z, g.lampFields[1][l.i], sp, dt); else steer(g, e, p.x, p.z, g.playerField[1], sp, dt);
  },
  snuffer(g, e, dt, sp) {
    const p = g.player, d = near(g, e), rage = e.hp < e.max * 0.5;
    if (e.state === 'slam') { brake(e, dt); if (e.st <= 0) slam(g, e); return; }
    if (e.state === 'fan') { brake(e, dt); if (e.st <= 0) { const a = Math.atan2(p.z - e.z, p.x - e.x), n = rage ? 7 : 5; for (let i = 0; i < n; i++) orb(g, e, a + (i - (n - 1) / 2) * 0.24); begin(e, 'go', 0); e.cool = rage ? 1.7 : 2.5; } return; }
    if (e.state === 'call') { brake(e, dt); if (e.st <= 0) { const n = rage ? 3 : 2; for (let i = 0; i < n; i++) { const a = g.rand() * 6.3; g.spawn(i ? 'blot' : 'skitter', e.x + Math.cos(a) * 1.8, e.z + Math.sin(a) * 1.8).rise = 0.5; } begin(e, 'go', 0); e.cool = 2; } return; }
    if (!e.raged && rage) { e.raged = true; g.emit('rage', { x: e.x, z: e.z }); }
    if (e.cool <= 0 && d < 11) {
      if (d < 3.6) { e.sx = e.x + (p.x - e.x) * 0.6; e.sz = e.z + (p.z - e.z) * 0.6; g.slams.push({ x: e.sx, z: e.sz, r: TUNE.slam.radius, t: TUNE.windup.slam, T: TUNE.windup.slam }); g.emit('windslam', { x: e.x, z: e.z }); return begin(e, 'slam', TUNE.windup.slam); }
      if (g.rand() < 0.3 && g.gloams.length < 9) { g.emit('call', { x: e.x, z: e.z }); return begin(e, 'call', 0.8); }
      g.emit('windfan', { x: e.x, z: e.z }); return begin(e, 'fan', TUNE.windup.fan);
    }
    if (d > 5 && drainLamp(g, e, dt)) return;
    const hunt = d < 8 || !e.lamp, v = sp * (rage ? 1.35 : 1);
    if (hunt) { if (d > 2) steer(g, e, p.x, p.z, g.playerField[1], v, dt); else brake(e, dt); } else steer(g, e, e.lamp.x, e.lamp.z, g.lampFields[1][e.lamp.i], v, dt);
  },
};
function slam(g, e) {
  const S = TUNE.slam, p = g.player; g.emit('slam', { x: e.sx, z: e.sz });
  if (Math.hypot(p.x - e.sx, p.z - e.sz) < S.radius) g.hurtPlayer(S.dmg, e.sx, e.sz);
  g.gloams.forEach(o => { if (o !== e && Math.hypot(o.x - e.sx, o.z - e.sz) < S.radius) o.stun = 1; });
  begin(e, 'go', 0); e.cool = e.raged ? 1.6 : 2.6;
}
function orb(g, e, a) {
  g.orbs.push({ x: e.x + Math.cos(a) * 0.5, z: e.z + Math.sin(a) * 0.5, y: e.y + Math.min(2.6, e.h * 0.6), dx: Math.cos(a), dz: Math.sin(a), life: TUNE.orb.life, id: g.id++ });
  g.emit('orb', { x: e.x, z: e.z });
}
function stepOne(g, e, dt) {
  e.t += dt; e.cool -= dt; e.st -= dt; e.bite = false; e.feeding = false; e.hop = 0; e.want = 0;
  if (e.rise > 0) { e.rise -= dt * 1.3; }
  if (e.lamp && !e.lamp.lit) e.lamp = null;
  if (!e.lamp && e.T.seek === 'lamp') e.lamp = pickLamp(g, e);
  let sp = e.T.speed * (e.kind === 'snuffer' ? 1 : g.D.speed);
  if (g.friend.kind === 'moth' && near(g, e) < TUNE.friends.moth.range) { sp *= TUNE.friends.moth.slow; e.slowed = true; } else e.slowed = false;
  if (e.stun > 0) { e.stun -= dt; brake(e, dt, 5); } else brains[e.kind](g, e, dt, sp);
  const ox = e.x, oz = e.z; e.x += e.vx * dt; e.z += e.vz * dt;
  const rr = Math.min(e.r, 0.85); e.bumped = push(g.solids, e, rr);
  const went = Math.hypot(e.x - ox, e.z - oz); e.walk += went * (e.big ? 0.8 : 1.6);
  e.stuck = e.want > 0.5 && went < e.want * dt * 0.15 ? e.stuck + dt : Math.max(0, e.stuck - dt * 2); e.maxStuck = Math.max(e.maxStuck || 0, e.stuck);
  if (e.stuck > 1.2) { const a = g.rand() * 6.3; e.vx = Math.cos(a) * 3; e.vz = Math.sin(a) * 3; e.stun = 0.25; e.stuck = 0.6; }
  if (went > 0.004 && !e.feeding && e.kind !== 'moth') e.face = Math.atan2(e.vz, e.vx);
  if (e.bite && near(g, e) < e.r + g.player.r + 0.18) g.hurtPlayer(e.T.touch, e.x, e.z);
}
export function stepGloams(g, dt) {
  const L = g.gloams;
  for (const e of L) if (e.calm) { e.calm += dt; e.vx *= 0.9; e.vz *= 0.9; e.hop = Math.abs(Math.sin(e.calm * 7)) * 0.35; } else if (!g.over) stepOne(g, e, dt);
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { // give each other room
    const a = L[i], b = L[j]; if (a.calm || b.calm) continue;
    const dx = b.x - a.x, dz = b.z - a.z, m = a.r + b.r, d = Math.hypot(dx, dz); if (d >= m || d < 1e-5) continue;
    const s = (m - d) / d * 0.5, w = a.T.mass + b.T.mass, ka = b.T.mass / w * 2 * s, kb = a.T.mass / w * 2 * s; a.x -= dx * ka; a.z -= dz * ka; b.x += dx * kb; b.z += dz * kb; push(g.solids, a, Math.min(a.r, 0.85)); push(g.solids, b, Math.min(b.r, 0.85));
  }
  const p = g.player; // the player can't stand inside a creature
  for (const e of L) if (!e.calm && !e.T.fly && p.dashT <= 0) { const dx = p.x - e.x, dz = p.z - e.z, m = e.r + p.r - 0.08, d = Math.hypot(dx, dz); if (d < m && d > 1e-5) { const s = Math.min(m - d, 7 * dt) / d; p.x += dx * s; p.z += dz * s; } }
  push(g.solids, p, p.r);
  g.gloams = L.filter(e => e.calm < 1.5);
}
