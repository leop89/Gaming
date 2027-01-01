import { TUNE } from '../tune.js';
import { inSolid, keepAshore, push } from './nav.js';
const KINDS = Object.keys(TUNE.items), TOTAL = KINDS.reduce((s, k) => s + TUNE.items[k].weight, 0);
export function pickKind(r) { let n = r * TOTAL; for (const k of KINDS) if ((n -= TUNE.items[k].weight) < 0) return k; return KINDS[0]; }
export function dropItem(g, x, z, kind) {
  kind ||= pickKind(g.rand());
  const p = { x, z }; keepAshore(p, 0.9); // always on land, never inside something, always walkable
  let ok = !inSolid(g.solids, p.x, p.z, 0.45) && g.nav.dist(g.lampFields[0][0], p.x, p.z) < 1e8;
  for (let r = 0.5; !ok && r < 6; r += 0.4) for (let a = 0; a < 6.28 && !ok; a += 0.52) { const q = { x: x + Math.cos(a) * r, z: z + Math.sin(a) * r }; keepAshore(q, 0.9); if (!inSolid(g.solids, q.x, q.z, 0.45) && g.nav.dist(g.lampFields[0][0], q.x, q.z) < 1e8) { p.x = q.x; p.z = q.z; ok = true; } }
  if (!ok) return null;
  const it = { id: g.id++, kind, x: p.x, z: p.z, fx: x, fz: z, fly: 0.45, t: 0, life: TUNE.drops.life }; g.items.push(it); g.emit('drop', { kind, x: p.x, z: p.z }); return it;
}
export function useItem(g, kind) {
  const p = g.player, I = TUNE.items[kind];
  if (kind === 'honeycake') p.hp = Math.min(TUNE.player.hp, p.hp + I.heal);
  else if (kind === 'handbell') g.gloams.forEach(e => { if (!e.calm && Math.hypot(e.x - p.x, e.z - p.z) < I.radius) { e.stun = Math.max(e.stun, e.kind === 'snuffer' ? 1.2 : I.stun); g.hitGloam(e, I.dmg, 0, 0, 'bell'); } });
  else { p.buff[kind] = I.time; if (kind === 'oilflask') p.oil = TUNE.oil.max; }
  g.stats.items++; g.emit('pickup', { kind, x: p.x, z: p.z });
}
export function stepItems(g, dt) {
  const p = g.player, pull = g.friend.kind === 'skitter' ? TUNE.friends.skitter.range : 1.5;
  g.items = g.items.filter(it => {
    it.t += dt; it.life -= dt; if (it.fly > 0) { it.fly -= dt; return true; }
    const full = it.kind === 'honeycake' && p.hp >= TUNE.player.hp, dx = p.x - it.x, dz = p.z - it.z, d = Math.hypot(dx, dz);
    if (!full && d < pull && d > 0.1) { const v = Math.min(d, (pull > 2 ? 6 : 4) * dt); it.x += dx / d * v; it.z += dz / d * v; push(g.solids, it, 0.3); }
    if (!full && d < TUNE.drops.r && !g.over) { useItem(g, it.kind); return false; }
    return it.life > 0;
  });
}
