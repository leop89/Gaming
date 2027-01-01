// People, cars and the defence force. People keep to pavements and cars to roads, so nobody walks through anything.
import { T } from '../tune.js';
import { ground, height } from './world.js';
import { damp, wrap } from '../util.js';
const W = T.world;
export class Crowd {
  constructor(g, R) {
    this.g = g; this.R = R; const { roadsX, roadsZ } = g.world; this.nx = roadsX.length; this.nz = roadsZ.length;
    this.people = []; this.cars = []; this.tanks = []; this.helis = [];
    for (let i = 0; i < 220; i++) this.people.push(this.place({ kind: i % 9 === 0 ? 'help' : i % 4 === 0 ? 'hide' : 'run', off: (R() < 0.5 ? 1 : -1) * (1.25 + R() * 0.3), v: 0.9 + R() * 0.7, seed: R(), out: 0 }));
    for (let i = 0; i < 90; i++) this.cars.push(this.place({ off: -0.55, v: 2.2 + R() * 1.6, seed: R(), out: 0 }));
    for (let i = 0; i < 5; i++) this.tanks.push(this.place({ off: -0.55, v: 2, seed: R(), cool: 2 + R() * 3, aim: 0, out: 0 }));
    for (let i = 0; i < 3; i++) this.helis.push({ x: -20 + i * 20, y: 15 + i, z: 40, a: i * 2, cool: 2 + i, seed: R(), face: 0, out: 0 });
  }
  place(o) { o.i = Math.floor(this.R() * this.nx); o.j = Math.floor(this.R() * this.nz); o.k = this.R(); this.turn(o); this.at(o); return o; }
  turn(o, threat) { // choose the next crossing, away from danger
    const { roadsX, roadsZ } = this.g.world, opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => roadsX[o.i + a] !== undefined && roadsZ[o.j + b] !== undefined); let best = opts[Math.floor(this.R() * opts.length)];
    if (threat) { let bd = -1; for (const p of opts) { const d = Math.hypot(roadsX[o.i + p[0]] - threat.x, roadsZ[o.j + p[1]] - threat.z) + this.R() * 4; if (d > bd) { bd = d; best = p; } } }
    o.di = best[0]; o.dj = best[1];
  }
  at(o) { const { roadsX, roadsZ } = this.g.world, x0 = roadsX[o.i], z0 = roadsZ[o.j], x1 = roadsX[o.i + o.di], z1 = roadsZ[o.j + o.dj]; o.tx = x0 + (x1 - x0) * o.k - o.dj * o.off; o.tz = z0 + (z1 - z0) * o.k + o.di * o.off; if (o.x === undefined) { o.x = o.tx; o.z = o.tz; } o.face = Math.atan2(o.di, o.dj); }
  walk(o, v, dt, threat) { o.k += v * dt / W.pitch; if (o.k >= 1) { o.i += o.di; o.j += o.dj; o.k = 0; this.turn(o, threat); } this.at(o); o.x = damp(o.x, o.tx, 6, dt); o.z = damp(o.z, o.tz, 6, dt); }
  flip(o) { o.i += o.di; o.j += o.dj; o.di *= -1; o.dj *= -1; o.k = 1 - o.k; }
  tick(dt) {
    const F = this.g.fighters.filter((f) => !f.out); const close = (o) => { let b = null, bd = 1e9; for (const f of F) { const d = Math.hypot(f.x - o.x, f.z - o.z); if (d < bd) { bd = d; b = f; } } return [b, bd]; };
    for (const p of this.people) { if (p.out > 0) { if ((p.out -= dt) <= 0) { delete p.x; this.place(p); } continue; } const [f, d] = close(p); if (d < f.r * 0.62 && f.y < ground(p.x, p.z) + 1) { p.out = 14 + p.seed * 10; continue; }
      if (d < 22 && p.kind === 'hide' && p.k > 0.4 && p.k < 0.6) { p.out = 9; continue; } if (d < 16 && !p.scared) { p.scared = 3; const ahead = Math.hypot(p.x + p.di - f.x, p.z + p.dj - f.z) < d; if (ahead) this.flip(p); } p.scared = Math.max(0, (p.scared || 0) - dt); p.wave = p.kind === 'help' && d < 26 && d > 9; this.walk(p, p.wave ? 0 : p.scared ? 2.3 * p.v : p.v * 0.7, dt, d < 26 ? f : null); }
    for (const c of this.cars) { if (c.out > 0) { if ((c.out -= dt) <= 0) { delete c.x; this.place(c); } continue; } const [f, d] = close(c); if (d < f.r && f.y < ground(c.x, c.z) + 1) { c.out = 20; this.g.ev.push({ t: 'car', x: c.x, y: 0.7, z: c.z }); continue; } if (d < 14 && !c.scared) { c.scared = 3; if (Math.hypot(c.x + c.di - f.x, c.z + c.dj - f.z) < d) this.flip(c); } c.scared = Math.max(0, (c.scared || 0) - dt); this.walk(c, c.scared ? c.v * 1.9 : c.v, dt, d < 24 ? f : null); }
    this.army(dt, close);
  }
  army(dt, close) { // shoots at monsters, never at the mech that is defending the city
    const g = this.g, prey = g.fighters.filter((f) => g.living(f) && f.def.side !== 'mech' && f.st !== 'arrive'); const pick = (o) => prey.reduce((b, f) => { const d = Math.hypot(f.x - o.x, f.z - o.z); return d < (b ? b[1] : T.army.range * 1.4) ? [f, d] : b; }, null);
    for (const o of this.tanks) { if (o.out > 0) { if ((o.out -= dt) <= 0) { delete o.x; this.place(o); } continue; } const [f, d] = close(o), t = pick(o); if (d < f.r && f.y < 2) { o.out = 30; g.ev.push({ t: 'car', x: o.x, y: 0.8, z: o.z, tank: true }); continue; } this.walk(o, t && t[1] < 20 ? 0.3 : 2, dt, t && t[1] < 10 ? t[0] : null); this.shoot(o, t, 0.9, dt); }
    for (const o of this.helis) { const t = pick(o), c = t ? t[0] : g.me; o.a += dt * 0.35; const r = 19 + o.seed * 6, tx = c.x + Math.cos(o.a) * r, tz = c.z + Math.sin(o.a) * r; o.px = o.x; o.pz = o.z; o.x = damp(o.x, tx, 0.7, dt); o.z = damp(o.z, tz, 0.7, dt); let roof = Math.max(height(o.x, o.z), 0) + 13; for (const b of g.world.buildings) if (b.alive && b.h > 7 && Math.hypot(b.x - o.x, b.z - o.z) < 5) roof = Math.max(roof, b.y + b.h + 2); o.y = damp(o.y, roof + o.seed * 3, 1.5, dt); o.face = wrap(o.face + wrap(Math.atan2(c.x - o.x, c.z - o.z) - o.face) * Math.min(1, dt * 2)); this.shoot(o, t, o.y, dt); }
  }
  shoot(o, t, y, dt) { if (!t) return; o.aim = Math.atan2(t[0].x - o.x, t[0].z - o.z); if ((o.cool -= dt) > 0 || t[1] > T.army.range) return; o.cool = T.army.every * (0.7 + this.R() * 0.8); const f = t[0]; if (f.inv <= 0 && f.hp > T.army.shell + 1) f.hp -= T.army.shell; this.g.ev.push({ t: 'shell', x: o.x, y, z: o.z, tx: f.x + (this.R() - 0.5) * f.r, ty: f.mid + this.R(), tz: f.z + (this.R() - 0.5) * f.r }); }
}
