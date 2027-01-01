// One titan: movement, strikes, guard, grabs, being hit. Talks to the rest of the game through g (the Game).
import { T, MOVES } from '../tune.js';
import { TITANS } from './titans.js';
import { ground, near, gapTo } from './world.js';
import { clamp, wrap, damp } from '../util.js';
const FREE = { idle: 1, block: 1, beam: 1 }, BUSY_HIT = { ko: 1, held: 1, down: 1, rise: 1, signature: 1, arrive: 1 };
const CHAIN = { l1: 'l2', l2: 'l3' };
export class Fighter {
  constructor(id, kind, team, x, z, o = {}) {
    Object.assign(this, { id, kind, def: TITANS[kind], team, x, z, y: ground(x, z), vx: 0, vy: 0, vz: 0, face: o.face || 0, name: TITANS[kind].name });
    Object.assign(this, { dealt: o.dealt || 1, taken: o.taken || 1, human: !!o.human });
    this.max = this.def.hp * (o.hp || 1); this.hp = this.max; this.en = 100; this.fury = 0; this.guard = 100;
    Object.assign(this, { st: 'idle', t: 0, freeze: 0, inv: 0, move: null, hits: new Set(), combo: 0, comboT: 0, got: 0, gotT: 0, target: null, carry: null, other: null, beam: null, shotT: 0, restT: 0, buf: null, bufT: 0, grabT: 0, air: false, hover: false, mash: 0, blockedT: 0, walk: 0, perkRegen: 1, out: false });
    this.stats = { dealt: 0, taken: 0, kos: 0, best: 0, smashed: 0 };
  }
  get r() { return this.def.r; }
  get h() { return this.def.h; }
  get mid() { return this.y + this.h * 0.55; }
  go(st) { if (this.st === 'beam' && st !== 'beam') this.beam = null; this.st = st; this.t = 0; }
  say(g, t, o) { g.ev.push({ t, who: this.id, x: this.x, y: this.mid, z: this.z, ...o }); }
  facing(x, z) { return Math.abs(wrap(Math.atan2(x - this.x, z - this.z) - this.face)); }
  turnTo(a, k, dt) { this.face = wrap(this.face + clamp(wrap(a - this.face), -k * dt, k * dt)); }
  aim(x, z) { this.face = Math.atan2(x - this.x, z - this.z); }

  tick(g, i, dt) {
    if (this.freeze > 0) { this.freeze -= dt; this.remember(i); return; }
    this.t += dt; this.inv = Math.max(0, this.inv - dt); this.shotT -= dt; this.grabT -= dt; this.restT -= dt;
    if ((this.comboT -= dt) < 0) this.combo = 0; if ((this.gotT -= dt) < 0) this.got = 0;
    if (this.st !== 'beam' && this.restT < 0) this.en = Math.min(100, this.en + T.energy.regen * this.perkRegen * dt);
    if (this.st !== 'block') this.guard = Math.min(100, this.guard + T.guard.regen * dt);
    this.remember(i); this.bufT -= dt; if (this.bufT < 0) this.buf = null;
    (this['on_' + this.st] || this.on_idle).call(this, g, i, dt);
    this.physics(g, dt);
  }
  remember(i) { for (const k of ['signature', 'grab', 'dash', 'heavy', 'light', 'jump']) if (i[k]) { this.buf = k; this.bufT = 0.24; break; } }
  take(k) { if (this.buf === k) { this.buf = null; return true; } return false; }

  drive(i, dt, k = 1) {
    const s = T.move.walk * this.def.speed * k * (this.y < -0.9 && !this.air ? T.move.water : 1), m = Math.min(1, Math.hypot(i.mx, i.mz)), a = this.air ? T.move.airAccel : T.move.accel;
    this.vx = damp(this.vx, i.mx * s, a, dt); this.vz = damp(this.vz, i.mz * s, a, dt); this.walk = Math.hypot(this.vx, this.vz); return m;
  }
  coast(k, dt) { this.vx = damp(this.vx, 0, k, dt); this.vz = damp(this.vz, 0, k, dt); }

  on_idle(g, i, dt) {
    const m = this.drive(i, dt), foe = this.target;
    const close = foe && Math.hypot(foe.x - this.x, foe.z - this.z) < 28;
    if (close && (m < 0.1 || i.lock)) this.turnTo(Math.atan2(foe.x - this.x, foe.z - this.z), T.move.turn, dt); else if (m > 0.1) this.turnTo(Math.atan2(i.mx, i.mz), T.move.turn, dt);
    if (i.block && !this.air && !this.carry) return this.go('block');
    this.fly(i, dt); this.act(g, i);
  }
  fly(i, dt) {
    this.hover = false;
    if (this.air && this.def.fly && i.jumpHold && this.en > 2 && this.vy < 2 && !this.carry) { this.hover = true; this.restT = 0.3; this.en -= T.move.hoverCost * dt; this.vy = damp(this.vy, this.y < ground(this.x, this.z) + 11 ? T.move.hover * 0.6 : 0, 6, dt); }
  }
  act(g, i) {
    if (this.carry) { if (this.take('light') || this.take('heavy') || this.take('grab')) this.go('toss'); return; }
    if (this.take('signature')) { if (this.fury >= 100) return this.startSignature(g); this.say(g, 'empty', { what: 'fury' }); }
    if (this.take('jump') && !this.air) { this.vy = T.move.jump * (this.def.fly ? 1.05 : 1); this.air = true; this.say(g, 'jump'); return; }
    if (this.take('dash')) return this.startDash(g, i);
    if (this.take('grab') && !this.air && this.grabT <= 0) return this.go('grab');
    if (this.take('light')) return this.strike(g, this.air ? 'air' : 'l1');
    if (this.take('heavy')) return this.strike(g, this.air ? 'slam' : 'heavy');
    if (i.beam && this.shotT <= 0) this.def.ranged.kind === 'beam' ? this.startBeam(g) : this.shoot(g);
  }
  startDash(g, i) {
    if (this.en < T.dash.cost) return this.say(g, 'empty', { what: 'energy' });
    const m = Math.hypot(i.mx, i.mz), a = m > 0.2 ? Math.atan2(i.mx, i.mz) : this.face; this.en -= T.dash.cost; this.restT = T.energy.rest; this.inv = T.dash.inv; this.dashA = a;
    this.vx = Math.sin(a) * T.dash.speed; this.vz = Math.cos(a) * T.dash.speed; this.go('dash'); this.say(g, 'dash', { a });
  }
  on_dash(g, i, dt) {
    const s = T.dash.speed * this.def.speed ** 0.5; this.vx = Math.sin(this.dashA) * s; this.vz = Math.cos(this.dashA) * s; if (this.air) this.vy = Math.max(this.vy, -2);
    if (this.t > 0.08 && (this.take('light') || this.take('heavy'))) { this.face = this.dashA; return this.strike(g, this.air ? 'air' : 'tackle'); }
    if (this.t > T.dash.time) { this.vx *= 0.35; this.vz *= 0.35; this.go('idle'); }
  }
  on_block(g, i, dt) {
    this.drive(i, dt, 0.32); const f = this.target; if (f) this.turnTo(Math.atan2(f.x - this.x, f.z - this.z), T.move.turn, dt);
    if (this.take('dash')) return this.startDash(g, i); if (this.take('grab')) return this.go('grab'); if (this.take('heavy')) return this.strike(g, 'sweep');
    if (!i.block) this.go('idle');
  }

  strike(g, name) {
    const f = this.target; this.move = MOVES[name]; this.rep = this.move.heavy && name === this.lastMove && g.time - this.lastAt < 2.6 ? (this.rep || 0) + 1 : this.move.heavy || g.time - (this.lastAt || 0) > 2.6 ? 0 : Math.max(0, (this.rep || 0) - 1); this.lastMove = name; this.lastAt = g.time; this.moveName = name; this.hits.clear(); this.go('strike'); this.chained = false; this.landed = false;
    if (f) { const d = Math.hypot(f.x - this.x, f.z - this.z); if (d < 16 && (this.human ? this.facing(f.x, f.z) < 2.4 : true) && name !== 'tackle') this.aim(f.x, f.z); this.lungeK = clamp((d - f.r - this.r - 0.9) / 3, 0, 1); } else this.lungeK = 0.7;
    if (name === 'slam') { this.vy = this.y < ground(this.x, this.z) + 2 ? 7 : 2; }
    this.say(g, 'swing', { move: name });
  }
  on_strike(g, i, dt) {
    const m = this.move, L = m.lunge * (this.moveName === 'tackle' ? 1 : this.lungeK); if (this.moveName === 'slam') return this.slam(g, dt);
    if (this.t < m.t1) { const k = this.t > m.t0 * 0.4 ? 1 : 0.15; this.vx = damp(this.vx, Math.sin(this.face) * L * k, 20, dt); this.vz = damp(this.vz, Math.cos(this.face) * L * k, 20, dt); } else this.coast(9, dt);
    if (this.t >= m.t0 && this.t <= m.t1 + dt) this.land(g, m);
    if (this.t > m.next) { const n = CHAIN[this.moveName]; if (this.take('light')) return this.strike(g, this.air ? 'air' : n || 'l1'); if (this.take('heavy')) return this.strike(g, this.air ? 'slam' : this.moveName === 'l2' || this.moveName === 'l1' ? 'upper' : this.moveName === 'l3' ? 'sweep' : 'heavy'); if (this.landed && this.buf === 'signature') return this.act(g, i); }
    if (this.t > m.dur) this.go('idle');
  }
  slam(g, dt) {
    if (this.hits.has('floor')) { this.coast(12, dt); if (this.t > 0.55) this.go('idle'); return; }
    if (this.t > 0.22) this.vy = Math.min(this.vy, -30);
    if (!this.air && this.t > 0.1) { this.hits.add('floor'); this.t = 0; g.blast(this, this.x, this.z, MOVES.slam.reach, MOVES.slam.dmg * this.def.power, { kb: 14, launch: 9 }); this.say(g, 'slam', { y: this.y }); }
  }
  land(g, m) {
    const sx = Math.sin(this.face), sz = Math.cos(this.face);
    for (const f of g.fighters) {
      if (f === this || this.hits.has(f.id) || f.out || f.st === 'ko' || !g.foes(this, f)) continue;
      const d = Math.hypot(f.x - this.x, f.z - this.z) - f.r - this.r; if (d > m.reach || Math.abs(f.y - this.y) > Math.max(this.h, f.h) * 0.85 || (d > 0.2 && this.facing(f.x, f.z) > m.arc)) continue;
      this.hits.add(f.id);
      if (g.hurt(this, f, { dmg: m.dmg * this.def.power * Math.max(T.stale.floor, 1 - this.rep * T.stale.step), kb: m.kb, launch: m.launch || 0, heavy: m.heavy, dx: m.arc > 3 ? f.x - this.x : sx, dz: m.arc > 3 ? f.z - this.z : sz, move: this.moveName })) { this.landed = true; this.freeze = m.heavy ? T.hit.stopHeavy : T.hit.stopLight; }
    }
    if (!this.hits.has('city')) { this.hits.add('city'); const px = this.x + sx * (this.r + m.reach * 0.6), pz = this.z + sz * (this.r + m.reach * 0.6); near(g.world, px, pz, 2.6, (b) => { if (gapTo(b, px, pz) < 2.2 && this.y < b.y + b.h) g.wreck(b, m.dmg * (m.heavy ? 1.7 : 1.1) * this.def.power, this); }); }
  }

  mouth() { const k = this.def.my || (this.def.boss ? 0.8 : 0.84), m = this.def.mz ? this.def.mz * this.def.scale : this.r + 0.35, s = Math.sin(this.face), c = Math.cos(this.face); return [this.x + s * m, this.y + this.h * k, this.z + c * m]; }
  shoot(g) {
    const d = this.def.ranged; if (this.en < d.cost) { if (this.shotT < -0.5) { this.shotT = 0.5; this.say(g, 'empty', { what: 'energy' }); } return; }
    const f = this.target, far = f ? Math.hypot(f.x - this.x, f.z - this.z) : 99; if (f && far < 50 && this.facing(f.x, f.z) < 2.2) this.aim(f.x, f.z);
    this.en -= d.cost; this.restT = T.energy.rest; this.shotT = d.every; const [x, y, z] = this.mouth(), lead = far / d.speed;
    const tx = f && far < 50 ? f.x + f.vx * lead * 0.6 : this.x + Math.sin(this.face) * 30, tz = f && far < 50 ? f.z + f.vz * lead * 0.6 : this.z + Math.cos(this.face) * 30, ty = f && far < 50 ? f.mid : this.y + 2;
    g.fire(this, d.bolt, x, y - 1, z, tx, ty, tz, { dmg: d.dmg * this.def.power, speed: d.speed, r: d.r, arc: d.arc, bounce: d.bounce, pull: d.pull });
    this.go('shoot'); this.say(g, 'shoot', { bolt: d.bolt });
  }
  on_shoot(g, i, dt) { const d = this.def.ranged, w = Math.min(0.34, d.every * 0.8); this.drive(i, dt, 0.5); this.fly(i, dt); if (this.t > w) { this.go('idle'); } }

  startBeam(g) { if (this.en < T.beam.min) { this.shotT = 0.5; return this.say(g, 'empty', { what: 'energy' }); } this.go('beam'); this.beam = null; this.tickT = 0; this.say(g, 'beamCharge', { beam: this.def.ranged.beam }); }
  on_beam(g, i, dt) {
    this.coast(6, dt); this.fly(i, dt); const f = this.target; if (f) this.turnTo(Math.atan2(f.x - this.x, f.z - this.z), this.beam ? 1.5 : 9, dt); else if (Math.hypot(i.mx, i.mz) > 0.2) this.turnTo(Math.atan2(i.mx, i.mz), 1.8, dt);
    if (this.t < T.beam.windup) return; if (!this.beam) { this.say(g, 'beamFire', { beam: this.def.ranged.beam }); this.beam = { len: 1 }; }
    this.en -= T.beam.drain * dt; this.restT = T.energy.rest * 1.6; g.castBeam(this, dt);
    if (this.en <= 0 || (!i.beam && this.t > T.beam.windup + 0.3 && !this.beam?.clash)) { this.shotT = 0.5; this.say(g, 'beamEnd'); this.go('idle'); }
  }

  startSignature(g) { this.fury = 0; const f = this.target; if (f) this.aim(f.x, f.z); this.go('signature'); this.inv = 0.9; this.sigN = 0; this.hits.clear(); this.say(g, 'signature', { kind: this.def.signature.kind, label: this.def.signature.label }); }
  on_signature(g, i, dt) {
    const s = this.def.signature, P = this.def.power, f = this.target; this.inv = Math.max(this.inv, 0.1);
    if (s.kind === 'nova') { this.coast(8, dt); if (this.t > 1 && !this.sigN) { this.sigN = 1; g.blast(this, this.x, this.z, s.range, s.dmg * P, { kb: 22, launch: 12, nova: true }); this.say(g, 'nova', { y: this.y, range: s.range }); } if (this.t > 1.75) this.go('idle'); }
    else if (s.kind === 'barrage') { this.coast(8, dt); const k = Math.floor((this.t - 0.6) / 0.1); while (this.sigN < Math.min(s.n, k)) { const a = this.sigN * 2.4, d = this.sigN % 3 ? 1.5 + (this.sigN % 5) * 1.4 : 0, tx = f ? f.x : this.x + Math.sin(this.face) * 12, tz = f ? f.z : this.z + Math.cos(this.face) * 12; g.strikes.push({ who: this, x: tx + Math.cos(a) * d, z: tz + Math.sin(a) * d, t: 0.32, dmg: s.dmg * P }); this.sigN++; } if (this.t > 0.9 + s.n * 0.1) this.go('idle'); }
    else this.rush(g, s, P, f, dt);
  }
  rush(g, s, P, f, dt) {
    if (!this.sigN) { if (!f || f.st === 'ko') { this.coast(8, dt); if (this.t > 0.7) this.go('idle'); return; }
      const d = Math.hypot(f.x - this.x, f.z - this.z) - f.r - this.r; if (this.t < 0.35) return this.coast(10, dt); this.aim(f.x, f.z); this.vx = Math.sin(this.face) * 34; this.vz = Math.cos(this.face) * 34; this.vy = Math.max(this.vy, (f.y - this.y) * 3);
      if (d < 2.2) { this.sigN = 1; this.t = 0; } else if (this.t > 1.35) this.go('idle'); return; }
    this.coast(16, dt); if (f && this.sigN <= s.n && this.t > this.sigN * 0.11) { const last = this.sigN === s.n; this.sigN++; this.aim(f.x, f.z); g.hurt(this, f, { dmg: s.dmg * P * (last ? 2.2 : 1), kb: last ? 20 : 1, launch: last ? 11 : 0, heavy: last, dx: Math.sin(this.face), dz: Math.cos(this.face), move: 'rush', pierce: true }); if (!last && f.st !== 'ko') { f.vx = this.vx; f.vz = this.vz; } }
    if (this.t > s.n * 0.11 + 0.5) this.go('idle');
  }

  on_grab(g, i, dt) {
    this.coast(10, dt); const f = this.target; if (this.t < 0.14) { if (f && Math.hypot(f.x - this.x, f.z - this.z) < 14) this.aim(f.x, f.z); return; }
    if (this.t < 0.14 + dt * 1.5) {
      for (const o of g.fighters) if (o !== this && g.foes(this, o) && !o.def.boss && !o.out && !BUSY_HIT[o.st] && o.inv <= 0 && Math.hypot(o.x - this.x, o.z - this.z) < this.r + o.r + T.grab.reach && Math.abs(o.y - this.y) < 3 && this.facing(o.x, o.z) < 1.2) { o.drop(g); o.go('held'); o.other = this; o.mash = 0; this.other = o; this.go('holding'); this.say(g, 'grabbed', { of: o.id }); return; }
      const c = g.pickUp(this); if (c) { this.carry = c; this.go('lift'); this.say(g, 'lift', { item: c }); return; }
      this.grabT = T.grab.cool; this.say(g, 'swing', { move: 'grab' });
    }
    if (this.t > 0.5) this.go('idle');
  }
  on_lift(g, i, dt) { this.coast(10, dt); if (this.t > 0.42) this.go('idle'); }
  on_holding(g, i, dt) {
    const o = this.other; this.coast(8, dt); if (!o || o.st !== 'held') { this.other = null; return this.go('idle'); }
    const m = Math.hypot(i.mx, i.mz); if (m > 0.3) this.turnTo(Math.atan2(i.mx, i.mz), 7, dt);
    const k = this.r + o.r * 0.7; o.x = this.x + Math.sin(this.face) * k; o.z = this.z + Math.cos(this.face) * k; o.y = this.y + Math.min(1, this.t * 3) * this.h * 0.3; o.vx = o.vz = o.vy = 0; o.face = wrap(this.face + Math.PI); o.air = true;
    if (o.mash >= T.grab.escape) { o.go('idle'); o.inv = 0.4; o.other = this.other = null; this.stagger(g, 0.6); this.say(g, 'escape', { of: o.id }); return; }
    if (this.t > T.grab.hold) { this.other = null; o.other = null; o.st = 'idle'; const s = T.grab.speed; g.hurt(this, o, { dmg: T.grab.dmg * this.def.power, kb: s, launch: 8.5, heavy: true, dx: Math.sin(this.face), dz: Math.cos(this.face), move: 'throw', pierce: true }); this.say(g, 'throw'); this.go('recover'); this.dur = 0.35; }
  }
  on_held(g, i) { if (i.light || i.heavy || i.dash || i.grab || i.jump) this.mash++; if (!this.other || this.other.other !== this) { this.other = null; this.go('idle'); } }
  on_toss(g, i, dt) {
    this.coast(9, dt); const f = this.target; if (this.t < 0.2 && f && Math.hypot(f.x - this.x, f.z - this.z) < 60 && this.facing(f.x, f.z) < 2.4) this.aim(f.x, f.z);
    if (this.t > 0.2 && this.carry) { const c = this.carry, far = f ? Math.hypot(f.x - this.x, f.z - this.z) : 24, ok = f && far < 60; this.carry = null; const [x, , z] = this.mouth(); g.fire(this, c.kind, x, this.y + this.h * 1.05, z, ok ? f.x + f.vx * far / 40 : this.x + Math.sin(this.face) * 24, ok ? f.mid : 0, ok ? f.z + f.vz * far / 40 : this.z + Math.cos(this.face) * 24, { dmg: c.dmg * this.def.power, speed: 32, r: c.r * this.def.scale, arc: true, heavy: true, boom: c.boom }); this.say(g, 'shoot', { bolt: 'toss' }); }
    if (this.t > 0.5) this.go('idle');
  }
  drop(g) { if (this.carry) { this.say(g, 'dropItem', { item: this.carry }); this.carry = null; } if (this.other && this.st === 'holding') { const o = this.other; o.other = null; this.other = null; if (o.st === 'held') o.go('idle'); } this.beam = null; }

  stagger(g, d) { this.drop(g); this.go('recover'); this.dur = d; }
  on_recover(g, i, dt) { this.coast(7, dt); if (this.t > this.dur) this.go('idle'); }
  on_hit(g, i, dt) { this.coast(5, dt); if (this.t > this.dur) this.go('idle'); }
  on_dizzy(g, i, dt) { this.coast(7, dt); if (this.t > T.guard.broken) { this.guard = 100; this.go('idle'); } }
  on_launched(g, i, dt) { if (!this.air && this.t > 0.12) { const v = Math.hypot(this.vx, this.vz); this.say(g, 'crash', { y: this.y, v }); this.go('down'); } }
  on_down(g, i, dt) { this.coast(4.5, dt); if (this.hp > 0 && this.t > T.hit.downTime * (i.jump || i.dash ? 0.5 : 1)) { this.go('rise'); this.inv = T.hit.rise + 0.25; this.got = 0; } }
  on_rise(g, i, dt) { this.coast(8, dt); if (this.t > T.hit.rise) this.go('idle'); }
  on_ko(g, i, dt) { if (!this.air) this.coast(3, dt); }
  on_arrive(g, i, dt) { this.inv = 0.5; if (this.t > 1.6) this.go('idle'); }

  physics(g, dt) {
    if (this.st === 'held' || this.out) return; if (this.st === 'launched' || this.st === 'ko') this.hover = false; const fl = ground(this.x, this.z);
    if (this.air || this.y > fl + 0.35) { this.air = true; if (!this.hover) this.vy -= T.move.gravity * dt; } else this.vy = 0;
    this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt;
    const e = Math.hypot(this.x, this.z), E = T.world.edge; if (e > E) { this.x *= E / e; this.z *= E / e; }
    const f2 = ground(this.x, this.z); if (this.y <= f2 || !this.air) { if (this.air && this.vy < -6) this.say(g, 'landing', { y: f2, v: -this.vy, water: f2 < -0.5 }); this.air = false; this.y = f2; }
    this.bump(g);
  }
  // Low buildings are trodden flat, tall ones stand in the way, and a body thrown at one goes through it
  bump(g) {
    const sp = Math.hypot(this.vx, this.vz), flung = this.st === 'launched' || (this.st === 'ko' && this.air), ram = this.st === 'dash' || this.moveName === 'tackle' && this.st === 'strike' || (this.st === 'signature' && this.def.signature.kind === 'rush'); this.blocked = null;
    near(g.world, this.x, this.z, this.r + 1, (b) => {
      const dx = this.x - b.x, dz = this.z - b.z, gap = gapTo(b, this.x, this.z), R = this.r * T.stomp.girth; if (gap > R || this.y > b.y + b.h - 0.2) return;
      const top = b.y + b.h; if (this.y > b.y + 1 && this.vy < -5 && top - this.y < b.h * 0.5) { g.wreck(b, 400, this); this.vy *= 0.5; return; }
      if (b.h < (this.def.boss ? T.stomp.boss : T.stomp.low) || (b.type !== 'landmark' && this.def.boss)) { g.wreck(b, T.stomp.power * (sp > 1 ? 1 : 0.1), this); return; }
      if (flung && sp > T.crash.minSpeed) { const left = b.hp; g.wreck(b, T.crash.power * sp / 15, this.lastHit || this); if (this.st !== 'ko') { this.hp = Math.max(1, this.hp - T.crash.dmg * this.taken); this.say(g, 'through', { b: b.id }); } this.vx *= T.crash.slow; this.vz *= T.crash.slow; if (left <= T.crash.power) return; }
      else if (ram && !this.hits.has('b' + b.id)) { this.hits.add('b' + b.id); const left = b.hp; g.wreck(b, 75 * this.def.power, this); if (left < 75) return; }
      this.blocked = b; const px = b.w / 2 + R - Math.abs(dx), pz = b.d / 2 + R - Math.abs(dz); if (px < pz) this.x += Math.sign(dx || 1) * Math.min(px, 0.5); else this.z += Math.sign(dz || 1) * Math.min(pz, 0.5);
    });
    if (this.st !== 'dash' && this.st !== 'strike' && this.hits.size > 12) this.hits.clear();
    if (sp > 1 && !this.air) near(g.world, this.x, this.z, this.r, (t) => { if (Math.hypot(t.x - this.x, t.z - this.z) < this.r * 0.9) { t.alive = false; g.ev.push({ t: 'tree', id: t.id, x: t.x, y: t.y, z: t.z }); } }, true);
  }
}
export { FREE, BUSY_HIT };
