import { TUNE } from '../tune.js';
import { inSolid } from './nav.js';
const TALL = new Set(['house', 'mill', 'lamp', 'tree', 'post', 'stall', 'crate']);
function sparkHits(g, s) {
  for (const e of g.gloams) {
    if (e.calm || e.rise > 0.6) continue;
    if (s.free && Math.abs(s.y - (e.y + e.h / 2)) > e.h / 2 + 0.55) continue;
    if ((e.x - s.x) ** 2 + (e.z - s.z) ** 2 < (e.r + TUNE.spark.r) ** 2) { g.stats.hits++; g.hitGloam(e, s.dmg, s.dx, s.dz, s.by); return true; }
  }
  for (const v of g.villagers) if (v.snared && (v.x - s.x) ** 2 + (v.z - s.z) ** 2 < 0.5) { v.free(g); return true; }
  const b = s.y < 0.02 ? { tag: 'ground' } : inSolid(g.solids, s.x, s.z, 0.05);
  if (!b || !(TALL.has(b.tag) || b.tag === 'ground' || s.y < 0.9 && s.free)) return false;
  if (b.tag === 'crate' && s.free && s.y > 0.95) return false; // flies over the top
  if (b.tag === 'lamp') {
    const l = g.lamps.find(q => Math.hypot(q.x - s.x, q.z - s.z) < 1.2);
    if (l && !s.by) { const fed = g.feedLamp(l, TUNE.lamp.perSpark * s.dmg); g.emit(fed ? 'feed' : 'tink', { x: s.x, z: s.z, y: s.y, lamp: l }); }
  } else if (b.tag === 'crate') {
    const c = g.crates.find(q => q.s === b); c.hp -= s.dmg; c.hitT = g.t; g.emit('crate', { x: s.x, z: s.z, y: s.y });
    if (c.hp <= 0) { c.s.on = false; g.opened(c.x, c.z); g.stats.crates++; g.emit('smash', { x: c.x, z: c.z }); g.drop(c.x, c.z); }
  } else if (!(b.tag === 'stall' && s.free && s.y > 1 && s.y < 2)) g.emit('tink', { x: s.x, z: s.z, y: Math.max(0.05, s.y) });
  else return false;
  return true;
}
function burst(g, f) {
  const F = TUNE.flare; g.emit('burst', { x: f.x, z: f.z });
  g.gloams.forEach(e => { if (e.calm) return; const d = Math.hypot(e.x - f.x, e.z - f.z); if (d < F.radius + e.r) g.hitGloam(e, F.dmg, (e.x - f.x) / (d || 1), (e.z - f.z) / (d || 1), 'flare'); });
  g.lamps.forEach(l => { if (Math.hypot(l.x - f.x, l.z - f.z) < F.radius) g.feedLamp(l, 25); });
  g.villagers.forEach(v => { if (v.snared && Math.hypot(v.x - f.x, v.z - f.z) < F.radius) v.free(g); });
  g.crates.forEach(c => { if (c.s.on && Math.hypot(c.x - f.x, c.z - f.z) < F.radius) { c.s.on = false; c.hp = 0; g.opened(c.x, c.z); g.stats.crates++; g.emit('smash', { x: c.x, z: c.z }); g.drop(c.x, c.z); } });
  g.orbs = g.orbs.filter(o => Math.hypot(o.x - f.x, o.z - f.z) > F.radius);
}
export function stepShots(g, dt) {
  const S = TUNE.spark;
  g.sparks = g.sparks.filter(s => {
    if (!s.free) { // seen from above, height is only for looks: drift toward whatever is ahead
      let y = 0.8, bd = 4; for (const e of g.gloams) { const d = Math.hypot(e.x - s.x, e.z - s.z); if (!e.calm && d < bd) { bd = d; y = Math.min(2, e.y + e.h * 0.5); } }
      s.y += (y - s.y) * Math.min(1, dt * 14);
    } else { s.dy -= 1.5 * dt; s.y += s.dy * dt; }
    const L = S.speed * dt, n = Math.ceil(L / 0.2);
    for (let i = 0; i < n; i++) { s.x += s.dx * L / n; s.z += s.dz * L / n; s.d += L / n; if (sparkHits(g, s)) return false; }
    return s.d < S.range;
  });
  g.flares = g.flares.filter(f => {
    f.t += dt; const k = Math.min(1, f.t / f.T); f.x = f.x0 + (f.x1 - f.x0) * k; f.z = f.z0 + (f.z1 - f.z0) * k; f.y = 1.2 * (1 - k) + 6 * k * (1 - k) * 0.7 + 0.15;
    if (k >= 1) { burst(g, f); return false; } return true;
  });
  const O = TUNE.orb;
  g.orbs = g.orbs.filter(o => {
    o.x += o.dx * O.speed * dt; o.z += o.dz * O.speed * dt; o.life -= dt; o.y += (0.9 - o.y) * dt * 1.5;
    const p = g.player;
    if (Math.hypot(o.x - p.x, o.z - p.z) < O.r + p.r) { if (g.hurtPlayer(O.dmg, o.x - o.dx, o.z - o.dz)) { g.emit('orbhit', { x: o.x, z: o.z }); return false; } if (p.dashT <= 0) return false; }
    const b = inSolid(g.solids, o.x, o.z); if (b && TALL.has(b.tag)) { g.emit('orbhit', { x: o.x, z: o.z, wall: true }); return false; }
    return o.life > 0;
  });
  g.slams = g.slams.filter(s => (s.t -= dt) > 0);
}
