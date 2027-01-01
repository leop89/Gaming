import { TUNE } from '../tune.js';
import { push, keepAshore } from './nav.js';
const P = TUNE.player;
export const makePlayer = (x, z) => ({
  x, z, vx: 0, vz: 0, r: P.r, hp: P.hp, oil: TUNE.oil.max, oilWait: 0, cool: 0, dashT: 0, dashCool: 0, dx: 0, dz: 1,
  ax: 0, az: 1, face: Math.PI / 2, grace: 0, hurtT: -9, shotT: -9, flares: TUNE.flare.charges, flareCool: 0, walk: 0,
  buff: { oilflask: 0, triplewick: 0, quickboots: 0 },
});
export function hurtPlayer(g, d, x, z) {
  const p = g.player; if (p.grace > 0 || p.dashT > 0 || g.over) return false;
  if (g.friend.kind === 'hulk') d *= TUNE.friends.hulk.guard;
  p.hp = Math.max(0, p.hp - d * g.D.hurt); p.grace = P.hurtGrace; p.hurtT = g.t;
  const l = Math.hypot(p.x - x, p.z - z) || 1; p.vx += (p.x - x) / l * 7; p.vz += (p.z - z) / l * 7;
  g.emit('hurt', { x, z, d }); return true;
}
function assist(g, x, z, cone) { // nudge the shot toward something it was nearly pointed at
  const p = g.player; let best = null, score = cone;
  const look = (t, bias) => {
    const dx = t.x - p.x, dz = t.z - p.z, L = Math.hypot(dx, dz); if (L > TUNE.spark.range || L < 0.3) return;
    const off = Math.abs(Math.atan2(x * dz - z * dx, x * dx + z * dz)) + bias;
    if (off < score) { score = off; best = [dx / L, dz / L]; }
  };
  g.gloams.forEach(e => { if (!e.calm) look(e, 0); });
  g.lamps.forEach(l => { if (l.light < 99) look(l, cone * 0.45); });
  return best || [x, z];
}
function shoot(g, input) {
  const p = g.player, S = TUNE.spark;
  if (p.buff.oilflask > 0) p.dry = false; else { if (p.dry && p.oil >= TUNE.oil.restart) p.dry = false; if (p.dry || p.oil < S.cost) { if (!p.dry) g.emit('dry'); p.dry = true; return; } p.oil -= S.cost; }
  p.oilWait = TUNE.oil.delay; p.cool = S.every; p.shotT = g.t; g.stats.shots++;
  let [ax, az] = input.free ? [p.ax, p.az] : assist(g, p.ax, p.az, input.touch ? S.assistTouch : S.assist);
  const n = p.buff.triplewick > 0 ? 3 : 1;
  for (let i = 0; i < n; i++) {
    const a = n === 1 ? 0 : (i - 1) * 0.16, c = Math.cos(a), s = Math.sin(a), dx = ax * c - az * s, dz = ax * s + az * c;
    const up = input.free ? Math.tan(input.pitch || 0) : 0;
    g.sparks.push({ x: p.x + dx * 0.5, z: p.z + dz * 0.5, y: input.free ? 1.3 : 1.0, dx, dz, dy: up * S.speed, free: !!input.free, d: 0, dmg: S.dmg, id: g.id++ });
  }
  g.emit('shot', { x: p.x + ax * 0.6, z: p.z + az * 0.6 });
}
export function stepPlayer(g, input, dt) {
  const p = g.player; let mx = input.mx || 0, mz = input.mz || 0; const m = Math.hypot(mx, mz); if (m > 1) { mx /= m; mz /= m; }
  if (input.ax || input.az) { const l = Math.hypot(input.ax, input.az); p.ax = input.ax / l; p.az = input.az / l; }
  for (const k in p.buff) if (p.buff[k] > 0 && (p.buff[k] -= dt) <= 0) { p.buff[k] = 0; g.emit('buffend', { kind: k }); }
  p.cool -= dt; p.grace -= dt; p.dashCool -= dt; p.oilWait -= dt;
  if (p.oilWait <= 0) p.oil = Math.min(TUNE.oil.max, p.oil + TUNE.oil.regen * dt);
  if (p.flares < TUNE.flare.charges && (p.flareCool -= dt) <= 0) { p.flares++; p.flareCool = TUNE.flare.cool; g.emit('flareready'); }
  if (input.dash && p.dashCool <= 0) {
    const useAim = m < 0.1; p.dx = useAim ? p.ax : mx / Math.hypot(mx, mz); p.dz = useAim ? p.az : mz / Math.hypot(mx, mz);
    p.dashT = P.dashTime; p.dashCool = P.dashCool; g.emit('dash', { x: p.x, z: p.z });
  }
  if (p.dashT > 0) { p.dashT -= dt; p.vx = p.dx * P.dashSpeed; p.vz = p.dz * P.dashSpeed; if (p.dashT <= 0) { p.vx *= 0.4; p.vz *= 0.4; } }
  else {
    const sp = P.speed * (p.buff.quickboots > 0 ? TUNE.items.quickboots.speed : 1), k = 1 - Math.exp(-P.accel * dt);
    p.vx += (mx * sp - p.vx) * k; p.vz += (mz * sp - p.vz) * k;
  }
  p.x += p.vx * dt; p.z += p.vz * dt; push(g.solids, p, p.r); keepAshore(p, 0.97);
  const v = Math.hypot(p.vx, p.vz), was = Math.floor(p.walk); p.walk += v * dt * 1.15;
  if (v > 1 && Math.floor(p.walk) !== was) g.emit('step', { x: p.x, z: p.z });
  p.moving = v > 0.6; p.face = Math.atan2(p.az, p.ax);
  if (input.fire && p.cool <= 0) shoot(g, input);
  if (input.flare) {
    if (p.flares > 0) {
      if (p.flares === TUNE.flare.charges) p.flareCool = TUNE.flare.cool;
      p.flares--; p.shotT = g.t; const F = TUNE.flare, R = Math.max(2, Math.min(F.range, input.reach || 6)), T = R / F.speed + 0.15;
      g.flares.push({ x0: p.x, z0: p.z, x1: p.x + p.ax * R, z1: p.z + p.az * R, x: p.x, z: p.z, y: 1.2, t: 0, T, id: g.id++ });
      g.emit('flare', { x: p.x, z: p.z });
    } else g.emit('nope');
  }
}
