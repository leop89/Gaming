// The companion at your heels. Each kind helps in its own way.
import { TUNE } from '../tune.js';
import { push, keepAshore } from './nav.js';
const tmp = { x: 0, z: 0 };
export const ORDER = ['pip', 'blot', 'skitter', 'moth', 'hulk'];
export function stepFriend(g, input, dt) {
  const f = g.friend, p = g.player, F = TUNE.friends[f.kind]; f.t += dt; f.shot -= dt;
  if (input.swap) {
    const have = ORDER.filter(k => g.friends.has(k));
    if (have.length > 1) { f.kind = have[(have.indexOf(f.kind) + 1) % have.length]; g.emit('swap', { kind: f.kind, x: f.x, z: f.z }); } else g.emit('nope');
  }
  const bx = p.x - p.ax * 1.15 - p.az * 0.5, bz = p.z - p.az * 1.15 + p.ax * 0.5, d = Math.hypot(bx - f.x, bz - f.z); let x = 0, z = 0;
  if (d > 14) { f.x = p.x; f.z = p.z; }
  if (d > 0.5) { if (g.nav.clear(f.x, f.z, bx, bz)) { x = (bx - f.x) / d; z = (bz - f.z) / d; } else if (g.nav.dir(g.playerField[0], f.x, f.z, tmp)) { x = tmp.x; z = tmp.z; } }
  const sp = Math.min(8, d * 3), k = 1 - Math.exp(-9 * dt); f.vx += (x * sp - f.vx) * k; f.vz += (z * sp - f.vz) * k; f.x += f.vx * dt; f.z += f.vz * dt;
  push(g.solids, f, 0.25); keepAshore(f, 0.98);
  const v = Math.hypot(f.vx, f.vz); f.moving = v > 0.5; f.walk = (f.walk || 0) + v * dt * 1.6; if (f.moving) f.face = Math.atan2(f.vz, f.vx);
  f.y = f.kind === 'moth' ? 1.1 + Math.sin(f.t * 3) * 0.12 : 0;
  if (g.over) return;
  if (f.kind === 'pip' && f.shot <= 0) {
    let b = null, bd = F.range; for (const e of g.gloams) { const q = Math.hypot(e.x - f.x, e.z - f.z); if (!e.calm && e.rise <= 0 && q < bd && g.nav.clear(f.x, f.z, e.x, e.z)) { bd = q; b = e; } }
    if (b) { f.shot = F.every; const l = bd || 1; f.face = Math.atan2(b.z - f.z, b.x - f.x); f.puff = g.t; g.sparks.push({ x: f.x, z: f.z, y: 0.6, dx: (b.x - f.x) / l, dz: (b.z - f.z) / l, dy: 0, free: false, d: 5, dmg: F.dmg, by: 'pip', id: g.id++ }); g.emit('pip', { x: f.x, z: f.z }); }
  } else if (f.kind === 'blot') { for (const l of g.lamps) if (l.light < 100 && Math.hypot(l.x - f.x, l.z - f.z) < F.range) { g.feedLamp(l, F.mend * dt); f.mending = g.t; } }
}
