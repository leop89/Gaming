// An automatic player used by the 100-game run. Skill varies so runs end in different ways.
export function botInput(g, b) {
  const p = g.player, r = b.rand; b.t = (b.t || 0) - 1 / 60;
  if (b.t <= 0) { b.t = 0.12 + r() * 0.2; b.wob = (r() - 0.5) * b.sloppy; }
  const alive = g.gloams.filter(e => !e.calm && e.rise <= 0.3); let e = null, bd = 1e9;
  for (const q of alive) { const d = Math.hypot(q.x - p.x, q.z - p.z) - (q.feeding ? 5 : 0); if (d < bd) { bd = d; e = q; } }
  const lamp = g.lamps.filter(l => l.light < (alive.length ? 45 : 95)).sort((a, c) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(c.x - p.x, c.z - p.z))[0];
  const goal = e && (!lamp || bd < 6) ? e : lamp || e, item = g.items.find(i => Math.hypot(i.x - p.x, i.z - p.z) < 5), out = { mx: 0, mz: 0 }, d = { x: 0, z: 0 };
  if (!goal) return item ? { mx: item.x - p.x, mz: item.z - p.z } : out;
  const D = Math.hypot(goal.x - p.x, goal.z - p.z), los = g.nav.clear(p.x, p.z, goal.x + (p.x - goal.x) / D * 1.4, goal.z + (p.z - goal.z) / D * 1.4), want = goal === lamp ? 4 : 5;
  const a = Math.atan2(goal.z - p.z, goal.x - p.x) + (b.wob || 0); out.ax = Math.cos(a); out.az = Math.sin(a);
  if (item && bd > 3) { const f = Math.hypot(item.x - p.x, item.z - p.z) || 1; out.mx = (item.x - p.x) / f; out.mz = (item.z - p.z) / f; }
  else if (D > want || !los) { if (b.goal !== goal || (b.ft = (b.ft || 0) - 1) < 0) { b.goal = goal; b.ft = 30; b.field = g.nav.field(goal.x, goal.z, 0, b.field); } if (g.nav.dir(b.field, p.x, p.z, d)) { out.mx = d.x; out.mz = d.z; } }
  else if (D < 3) { out.mx = -(goal.x - p.x) / D; out.mz = -(goal.z - p.z) / D; } else { out.mx = -Math.sin(a) * 0.7; out.mz = Math.cos(a) * 0.7; }
  out.fire = D < 13 && (los || D < 4); out.flare = r() < 0.004 * alive.length && D < 9; out.reach = D; out.dash = D < 1.8 && r() < 0.05 * b.dodge; out.swap = r() < 0.001;
  for (const s of g.slams) if (Math.hypot(s.x - p.x, s.z - p.z) < s.r + 0.5 && r() < 0.1 * b.dodge) { out.mx = p.x - s.x; out.mz = p.z - s.z; out.dash = true; }
  return out;
}
