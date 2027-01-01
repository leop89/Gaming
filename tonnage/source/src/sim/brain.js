// Thinks for a titan and hands back the same button presses a person would make.
import { T } from '../tune.js';
import { clamp } from '../util.js';
export class Brain {
  constructor(f, g, skill) { this.f = f; this.g = g; this.k = skill; this.wait = 0; this.plan = 'close'; this.hold = {}; this.side = g.R() < 0.5 ? 1 : -1; this.str = 0; this.stuck = 0; this.tapT = 0; }
  think(dt) {
    const { f, g } = this, i = { mx: 0, mz: 0, lock: true }; if (f.st === 'held') { if ((this.tapT -= dt) < 0) { this.tapT = 0.13 + this.k.think * 0.25; i.light = true; } return i; }
    let t = f.target; if (!t) return i; const far0 = Math.hypot(t.x - f.x, t.z - f.z);
    let gx = t.x, gz = t.z; const site = far0 > 46 && f.def.side !== 'mech' && f.team !== 1 ? this.site() : null; if (site) { gx = site.x; gz = site.z; }
    const dx = gx - f.x, dz = gz - f.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, gap = d - f.r - (site ? Math.max(site.w, site.d) / 2 : t.r);
    if ((this.wait -= dt) <= 0) { this.wait = this.k.think * (0.6 + g.R() * 0.8); this.decide(i, site, t, gap); }
    this.react(i, t, gap, dt); this.steer(i, ux, uz, gap, dt);
    for (const k of Object.keys(this.hold)) if ((this.hold[k] -= dt) > 0) i[k] = true; else delete this.hold[k];
    return i;
  }
  site() { let best = null, bd = 60; for (const b of this.g.world.buildings) if (b.type === 'landmark' && b.alive) { const d = Math.hypot(b.x - this.f.x, b.z - this.f.z); if (d < bd) { bd = d; best = b; } } return best; }
  decide(i, site, t, gap) {
    const { f, g, k } = this, r = g.R(); if (site) { if (gap < 2.2) i[r < 0.5 ? 'light' : 'heavy'] = true; return; }
    if (t.st === 'down' || t.st === 'rise' || t.st === 'arrive' || t.st === 'ko') { this.plan = gap < 4 ? 'circle' : 'close'; return; }
    if (f.carry) { i.light = true; return; }
    if (f.fury >= 100 && gap < (f.def.signature.range || 14) * 0.7 && r < k.aggro) { i.signature = true; return; }
    if (gap < 2.3) { this.plan = 'close'; if (r > k.aggro) { this.plan = 'circle'; return; }
      if (f.st === 'strike') { i[g.R() < 0.72 ? 'light' : 'heavy'] = true; return; }
      const q = g.R(); if (t.st === 'block' && q < 0.45) i.grab = true; else if (q < 0.62) i.light = true; else if (q < 0.84) i.heavy = true; else if (q < 0.92) i.grab = true; else { this.hold.block = 0.3; } return; }
    const shoot = gap > 5 && gap < 30 && f.en > 35; if (shoot && r < 0.16 + k.aggro * 0.16) { this.hold.beam = f.def.ranged.kind === 'beam' ? 0.7 + g.R() * 1.3 : f.def.ranged.every * (1 + g.R() * 4); return; }
    if (r > 0.93 && gap > 7 && gap < 24) { i.grab = true; return; } if (r > 0.86 && gap > 4 && f.en > 40) { i.dash = true; return; } if (r > 0.82 && gap < 9 && gap > 3) { i.jump = true; this.slam = 0.5; return; }
    this.plan = r < k.aggro ? 'close' : 'circle'; if (r < 0.03) this.side *= -1;
  }
  react(i, t, gap, dt) {
    const { f, g, k } = this; if (this.slam > 0 && (this.slam -= dt) <= 0) i.heavy = true;
    const danger = (t.st === 'strike' && t.t < 0.12 && gap < 3.4) || (t.st === 'beam' && t.t < 0.4 && gap > 4) || g.shots.some((s) => s.by !== f && g.foes(s.by, f) && Math.hypot(s.x - f.x, s.z - f.z) < 7);
    if (danger && !this.seen) { this.seen = true; const r = g.R() - (t.rep || 0) * T.stale.guard; if (r < k.guard) this.hold.block = 0.35 + g.R() * 0.4; else if (r < k.guard * 1.35 && f.en > 30) { i.dash = true; this.dodge = true; } } if (!danger) this.seen = false;
  }
  steer(i, ux, uz, gap, dt) {
    const { f } = this; let s = 0, c = 0; const want = this.plan === 'circle' ? 3.6 : 0.5; c = clamp((gap - want) * 0.8, -0.8, 1); if (this.plan === 'circle' && gap < 7) s = this.side * 0.75;
    if (this.dodge && i.dash) { s = this.side; c = -0.2; this.dodge = false; }
    if (f.blocked && gap > 2) { this.stuck += dt; if (this.stuck > 0.25) { if (this.stuck % 0.5 < dt) i.heavy = true; s = this.side * 0.6; } if (this.stuck > 1.1 && this.stuck % 0.9 < dt) i.jump = true; if (this.stuck > 2.5) { this.stuck = 0; this.side *= -1; } } else this.stuck = Math.max(0, this.stuck - dt * 2);
    this.mark = (this.mark || 0) - dt; if (this.mark < 0) { const m = this.at || [1e3, 0]; if (gap > 3 && f.st === 'idle' && Math.hypot(f.x - m[0], f.z - m[1]) < 1.5) { this.free = 1.1; this.side *= -1; i.jump = true; } this.at = [f.x, f.z]; this.mark = 1.6; }
    if (this.free > 0) { this.free -= dt; s = this.side; c = 0.5; if (!f.air) i.heavy = true; }
    if (this.stuck > 0.25 && f.blocked) { f.face = Math.atan2(f.blocked.x - f.x, f.blocked.z - f.z); }
    i.mx = ux * c + uz * s; i.mz = uz * c - ux * s; const m = Math.hypot(i.mx, i.mz); if (m > 1) { i.mx /= m; i.mz /= m; }
    if (f.def.fly && f.air && gap > 6) i.jumpHold = true;
  }
}
