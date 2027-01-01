// One fighter: movement, states and the moves it can start. No drawing, no sound.
import { FPS, ARENA, FIGHT, MOVES, BEAM, TIMES } from '../config.js';
import { SPECIAL, SPECIALS, TIER2 } from '../specials.js';
import { clamp } from '../util.js';
const DT = 1 / FPS;
export const BUTTONS = ['jump', 'quick', 'heavy', 'blast', 'beam', 'kindle'];
export const emptyInput = () => ({ mx: 0, mz: 0, dash: 0, side: 0, guard: false, gather: false,
  jump: false, quick: false, heavy: false, blast: false, beam: false, kindle: false });

export class Fighter {
  constructor(def, index) {
    this.def = def; this.index = index;
    this.p = { x: index ? 3.2 : -3.2, y: 0, z: 0 }; this.prev = { ...this.p };
    this.v = { x: 0, y: 0, z: 0 };
    this.dir = { x: index ? -1 : 1, z: 0 };
    this.hp = def.hp; this.glow = FIGHT.startGlow; this.kindled = 0; this.boost = 0;
    this.st = 'free'; this.t = 0; this.move = null; this.hitDone = false; this.queued = null;
    this.buf = {}; this.grounded = true; this.hops = 1; this.dmgOut = 1;
    this.combo = 0; this.comboDmg = 0; this.chases = 0; this.blasts = 0;
    this.stun = 0; this.guardAge = 0; this.move01 = 0; this.stepDist = 0; this.hurtSide = 1; this.dashDir = 1;
    this.trail = []; this.easy = false; this.line = [];
    this.stats = { dealt: 0, bestCombo: 0, hits: 0, blinks: 0, beams: 0 };
  }
  get center() { return this.p.y + this.def.height * 0.55; }
  get speed() { return this.def.speed * (this.kindled > 0 ? (this.tier === 2 ? TIER2.speed : FIGHT.kindleSpeed) : 1); }
  set(st, t = 0) { this.st = st; if (st !== 'sway') this.evaded = false; this.t = t; this.hitDone = false; }
  get safe() { return (this.st === 'sway' && this.t < 11) || ['down', 'rise', 'blink', 'kindle', 'ko', 'win', 'clash', 'dazed', 'held', 'finisher'].includes(this.st); }
  get canAct() { return this.st === 'free' || this.st === 'dash' || this.st === 'gather' || this.st === 'guard'; }
  power() {
    return this.def.power * this.dmgOut * (this.kindled > 0 ? (this.tier === 2 ? TIER2.power : FIGHT.kindlePower) : 1) * (this.boost > 0 ? 1.3 : 1);
  }
  take(name) { if (this.buf[name] > 0) { this.buf[name] = 0; return true; } return false; }

  face(o) {
    const dx = o.p.x - this.p.x, dz = o.p.z - this.p.z, d = Math.hypot(dx, dz);
    if (d > 0.05) this.dir = { x: dx / d, z: dz / d };
  }

  // While the picture is frozen on impact, new presses count but nothing runs out
  readInput(inp, frozen) {
    this.remember(inp); const age = frozen ? 0 : 1; this.fresh = {}; if (inp.heavy) this.heavyDir = inp.mx; if (inp.blast) this.blastDir = inp.mx;
    for (const b of BUTTONS) { this.fresh[b] = !!inp[b]; this.buf[b] = inp[b] ? FIGHT.buffer : Math.max(0, (this.buf[b] || 0) - age); }
    this.guardAge = inp.guard ? this.guardAge + age : 0;
  }

  step(inp, foe, fight) {
    this.t++; if (this.dashed > 0) this.dashed--;
    if (this.boost > 0) this.boost -= DT;
    this.tickGlow(fight);
    const fn = this['do_' + this.st];
    if (fn) fn.call(this, inp, foe, fight);
    this.integrate(fight);
  }

  tickGlow(fight) {
    if (this.kindled > 0) {
      this.kindled -= DT; this.glow = Math.max(0, this.glow - (FIGHT.maxGlow / (this.tier === 2 ? TIER2.seconds : FIGHT.kindleSeconds)) * DT);
      if (this.kindled <= 0 || this.glow <= 0) { this.kindled = 0; this.tier = 0; fight.emit('kindleEnd', { who: this.index }); }
    } else if (this.st !== 'ko') this.addGlow(FIGHT.glowPassive * DT);
  }
  addGlow(n) { this.glow = clamp(this.glow + n * (n > 0 ? this.def.glow : 1), 0, FIGHT.maxGlow); }

  /* ---- states ---- */
  do_free(inp, foe, fight) {
    this.face(foe);
    if (this.tryActions(inp, foe, fight)) return;
    this.walk(inp, 1);
  }
  walk(inp, k) {
    const len = Math.max(1, Math.hypot(inp.mx, inp.mz)), s = (this.speed * k) / len;
    const back = inp.mx < 0 ? 0.8 : 1, d = this.dir;
    const tx = d.x * inp.mx * s * back - d.z * inp.mz * s * 0.85, tz = d.z * inp.mx * s * back + d.x * inp.mz * s * 0.85;
    const a = this.grounded ? 0.24 * (this.grip ?? 1) : 0.07;
    this.v.x += (tx - this.v.x) * a; this.v.z += (tz - this.v.z) * a;
  }
  tryActions(inp, foe, fight) {
    this.refuse(fight);
    if (this.glow >= this.kindleNeed && this.tier !== 2 && this.take('kindle')) return this.startKindle(fight);
    if (this.glow >= FIGHT.beamCost && this.take('beam')) return this.startBeam(fight);
    if (this.take('heavy')) {
      if (this.canChase(foe)) return this.startChase(foe, fight);
      return this.open(!this.grounded ? 'spike' : this.heavyDir > 0.5 ? 'lift' : this.heavyDir < -0.5 ? 'sweep' : 'heavy', fight);
    }
    if (this.take('quick')) return this.open(!this.grounded ? 'a1' : this.dashDir > 0 && this.dashed > 0 ? 'rush' : 'q1', fight);
    if (Math.abs(this.blastDir) > 0.5 && this.glow >= SPECIAL.cost && this.take('blast')) return this.startSpecial(this.blastDir > 0 ? 'f' : 'b', fight, 0);
    if (this.glow >= FIGHT.blastCost && this.take('blast')) return this.startBlast(fight);
    if (inp.guard && this.grounded) { this.set('guard'); fight.emit('guardUp', { who: this.index }); return true; }
    if (this.take('jump') && this.hops > 0) {
      this.hops--; this.v.y = this.def.jump * (this.grounded ? 1 : 0.85);
      fight.emit('jump', { who: this.index, air: !this.grounded }); this.grounded = false; this.set('free'); return true;
    }
    if (inp.side && !this.swayed) { this.sideDir = inp.side; this.swayed = this.grounded ? 0 : 1; this.set('sway'); fight.emit('sway', { who: this.index }); return true; }
    if (inp.dash && !(this.airDash && !this.grounded)) { this.airDash = !this.grounded; this.dashDir = inp.dash; this.dashed = 30; this.set('dash'); fight.emit('dash', { who: this.index }); return true; }
    if (inp.gather && this.grounded && !(this.kindled > 0) && this.glow < FIGHT.maxGlow) { this.set('gather'); fight.emit('gather', { who: this.index }); return true; }
    return false;
  }
  // Pressing a special without the glow for it gets a clear answer
  refuse(fight) {
    const need = { beam: FIGHT.beamCost, blast: FIGHT.blastCost, kindle: this.tier === 2 ? 0 : this.kindleNeed };
    for (const k in need) if (this.fresh?.[k] && this.glow < need[k]) { this.fresh[k] = false; this.buf[k] = 0; fight.emit('denied', { who: this.index, what: k }); }
  }
  get kindleNeed() { return this.kindled > 0 ? TIER2.glow : FIGHT.maxGlow - 0.5; }
  do_dash(inp, foe, fight) {
    this.face(foe);
    const d = Math.hypot(foe.p.x - this.p.x, foe.p.z - this.p.z), close = this.dashDir > 0 && d < this.def.radius + foe.def.radius + 0.7;
    if (this.t > 3 && this.tryActions({ ...inp, dash: 0 }, foe, fight)) return;
    const s = this.speed * TIMES.dashSpeed * this.dashDir * (close ? 0.1 : 1);
    this.v.x = this.dir.x * s; this.v.z = this.dir.z * s; if (!this.grounded) this.v.y = Math.max(this.v.y, 0.4);
    if (this.t > TIMES.dash || close) { if (this.dashDir > 0 && inp.mx > 0.5 && !close && this.grounded) { this.set('run'); fight.emit('run', { who: this.index }); } else this.set('free'); }
  }
  // Keep holding towards after a dash and it becomes a sprint
  do_run(inp, foe, fight) {
    this.face(foe); this.dashed = 12; const d = Math.hypot(foe.p.x - this.p.x, foe.p.z - this.p.z), s = this.speed * 2.05;
    if (this.tryActions({ ...inp, dash: 0 }, foe, fight)) return;
    const k = inp.mz * 0.35; this.v.x += ((this.dir.x - this.dir.z * k) * s - this.v.x) * 0.3; this.v.z += ((this.dir.z + this.dir.x * k) * s - this.v.z) * 0.3;
    if (inp.mx < 0.5 || d < this.def.radius + foe.def.radius + 0.6 || !this.grounded) this.set('free');
  }
  // A quick step into or out of the screen. Nothing can touch you for the first part of it
  do_sway(inp, foe, fight) {
    this.face(foe); const s = this.speed * 2.7 * (this.t < 10 ? 1 : 0.35) * this.sideDir; this.v.x = -this.dir.z * s; this.v.z = this.dir.x * s; if (!this.grounded) this.v.y = Math.max(this.v.y, 0.3);
    if (this.t > 9 && this.tryActions({ ...inp, side: 0 }, foe, fight)) return;
    if (this.t > 15) this.set('free');
  }
  startSpecial(way, fight, from) {
    this.glow -= SPECIAL.cost; this.sp = SPECIALS[this.def.id][way]; this.spWay = way; this.set('special', from); this.lock = { ...this.dir }; this.trail.push('special' + way.toUpperCase()); this.cast = false; fight.emit('special', { who: this.index, name: this.sp.name, kind: this.sp.kind }); return true;
  }
  do_special(inp, foe, fight) {
    this.face(foe); this.brake(0.2); if (!this.grounded) this.v.y = Math.max(this.v.y, 0.34);
    if (!this.cast && this.t >= SPECIAL.startup) { this.cast = true; fight.castSpecial(this, foe, this.sp); }
    if (this.t > SPECIAL.startup + SPECIAL.recover) this.set('free');
  }
  do_gather(inp, foe, fight) {
    this.face(foe); this.brake(0.25); const was = this.glow;
    if (this.t > 8) this.addGlow(FIGHT.glowGather * DT);
    if (was < FIGHT.maxGlow && this.glow >= FIGHT.maxGlow) fight.emit('glowFull', { who: this.index });
    if (this.tryActions({ ...inp, gather: false }, foe, fight)) return;
    if (!inp.gather) this.set('free');
  }
  do_guard(inp, foe) {
    this.face(foe); this.brake(0.3);
    if (this.stun > 0) this.stun--;
    else if (!inp.guard) this.set('free');
  }
  // First strike of a new string
  open(name, fight) { this.str = (this.str || 0) + 1; this.face3 = this.str % 3; this.trail = []; this.dashed = 0; return this.startMove(name, fight); }
  startMove(name, fight) {
    this.move = name; this.queued = null; this.set('atk');
    this.beats = 0; if (!name.startsWith('chase')) this.trail.push(name);
    if (name === 'flurry') { this.glow = Math.max(0, this.glow - FIGHT.flurryCost); fight.emit('signature', { who: this.index }); }
    this.lock = { ...this.dir }; fight.emit('swing', { who: this.index, move: name }); return true;
  }
  do_atk(inp, foe, fight) {
    const m = MOVES[this.move], d = Math.hypot(foe.p.x - this.p.x, foe.p.z - this.p.z);
    const want = this.def.radius + foe.def.radius + 0.35;
    if (this.t <= m.startup) {
      if (m.air && foe.st === 'air') this.v.y = Math.max(-14, Math.min(16, (foe.p.y - 0.1 - this.p.y) * 13)); else if (m.air) { this.v.y = this.move === 'spike' ? Math.max(this.v.y, 1) : Math.min(1.2, Math.max(this.v.y, 0.9)); if (this.p.y > foe.p.y + 1) this.v.y = -3; }
      const go = d > want && d < 4.2 ? Math.min((d - want) * 14, m.step * 1.35) : 0;
      this.v.x = this.lock.x * go; this.v.z = this.lock.z * go;
      if (!this.grounded) this.v.y = Math.max(this.v.y, 0.3);
    } else if (m.multi && d > want + 0.1) { this.face(foe); this.lock = { ...this.dir }; this.v.x = this.dir.x * 5; this.v.z = this.dir.z * 5; } else this.brake(0.3);
    if (m.multi) this.beat(m, foe, fight);
    else if (this.t > m.startup && this.t <= m.startup + m.active && !this.hitDone && fight.strike(this, foe, m)) this.hitDone = true;
    if (this.t > 2 && !this.queued) {
      if (m.multi && this.glow >= FIGHT.beamCost && this.take('beam')) this.queued = 'beam';
      if (m.multi) return void (this.t >= m.startup + m.active + m.recover && this.set('free'));
this.nextInLine(m);
    }
    const after = m.startup + m.active + (this.hitDone ? 2 : 5);
    if (this.queued === 'beam') { if (this.beats >= m.multi.length && this.t >= m.multi.at(-1) + 3) { this.queued = null; this.startBeam(fight); this.t = BEAM.charge - 24; } return; }
    if (this.queued === 'chase') { if (this.t >= after && this.canChase(foe)) { this.queued = null; return void this.startChase(foe, fight); } }
    else if (this.queued === 'blast') { if (this.t >= after) { this.queued = null; this.face(foe); return void (this.spDir && this.glow >= SPECIAL.cost ? this.startSpecial(this.spDir, fight, SPECIAL.cancel) : this.startBlast(fight)); } }
    else if (this.queued && this.t >= after) {
      const q = this.queued; this.queued = null; this.face(foe);
      if (q === 'heavy') { if (!MOVES[this.move].air && this.canChase(foe)) return void this.startChase(foe, fight); const h = this.followUp(); if (h) return void this.startMove(h, fight); }
      else return void this.startMove(q, fight);
    }
    if (this.hitDone && this.t >= after && this.glow >= FIGHT.beamCost && this.take('beam')) return void this.startBeam(fight);
    if (this.t >= m.startup + m.active + m.recover) this.set('free');
  }
  // Remembers up to two presses beyond the current one, in order, so quick fingers lose nothing
  remember(inp) {
    if (this.st !== 'atk') { this.line = []; return; }
    for (const b of ['quick', 'heavy', 'blast']) if (inp[b]) { const e = { b, up: inp.mx > 0.5, back: inp.mx < -0.5, age: 0 }; if (this.line.length < 2) this.line.push(e); else if (b !== 'quick') this.line[1] = e; }
  }
  nextInLine(m) {
    for (const e of this.line) e.age++; const e = this.line[0]; if (!e) return; if (e.age > 24) return void this.line.shift();
    if (e.b === 'blast' && this.glow < FIGHT.blastCost) return void this.line.shift();
    this.line.shift(); this.buf[e.b] = 0; this.aimUp = e.up; if (e.b === 'blast') this.spDir = e.up ? 'f' : e.back ? 'b' : null;
    this.queued = e.b !== 'quick' ? e.b : m.next || (this.move === 'lift' ? 'a1' : null) || (this.easy && this.move !== 'chase2' ? 'chase' : null);
  }
  // What a heavy press turns into, depending on the strike before it
  followUp() {
    if (this.move === 'q3' && this.hitDone && this.glow >= FIGHT.flurryCost) return 'flurry';
    if (MOVES[this.move].air) return this.move === 'spike' ? null : 'spike';
    if (this.aimUp && (this.move === 'rush' || this.move === 'sweep')) return 'lift';
    return MOVES[this.move].breaks || this.move === 'q4' || this.move.startsWith('chase') ? null : 'smash';
  }
  // The signature rush lands on a fixed drum pattern and ends with one big blow
  beat(m, foe, fight) {
    if (this.t !== m.multi[this.beats]) return;
    const last = ++this.beats === m.multi.length;
    if (fight.strike(this, foe, last ? (this.queued === 'beam' ? { ...m, dmg: 30, stun: 70, push: 5, stop: 10 } : { ...m, ...m.last }) : m, last)) this.hitDone = true;
    fight.emit('beat', { who: this.index, last });
  }
  canChase(foe) { return foe.st === 'air' && foe.t > 4 && this.combo > 0 && this.chases < FIGHT.chaseMax && this.glow >= (this.easy ? 0 : FIGHT.chaseCost); }
  startChase(foe, fight) {
    this.glow = Math.max(0, this.glow - (this.easy ? FIGHT.easyChaseCost : FIGHT.chaseCost)); this.chases++; this.trail.push('chase');
    const from = { ...this.p }, sp = Math.hypot(foe.v.x, foe.v.z) || 1, ux = foe.v.x / sp, uz = foe.v.z / sp;
    const gap = this.def.radius + foe.def.radius + 0.7;
    this.p.x = foe.p.x + ux * gap; this.p.z = foe.p.z + uz * gap; this.p.y = Math.max(0, foe.p.y + 0.15);
    this.grounded = false; this.hops = 0; foe.v.x *= 0.15; foe.v.z *= 0.15; foe.v.y = 2.2;
    this.clampArena(); this.prev = { ...this.p }; this.face(foe); this.v = { x: 0, y: 1.5, z: 0 };
    fight.emit('blink', { who: this.index, from, to: { ...this.p } });
    return this.startMove(this.chases === 1 ? 'chase1' : 'chase2', fight);
  }
  startBlast(fight) { this.blasts = 0; this.trail.push('blast'); this.set('blast'); this.lock = { ...this.dir }; this.glow -= FIGHT.blastCost; return true; }
  do_blast(inp, foe, fight) {
    this.face(foe); this.brake(0.12); if (!this.grounded) this.v.y *= 0.9;
    if (this.t === TIMES.blast) { fight.shoot(this, foe); this.blasts++; }
    if (this.t > TIMES.blast + 3 && this.blasts < FIGHT.blastChain && this.glow >= FIGHT.blastCost && this.take('blast')) {
      this.glow -= FIGHT.blastCost; this.set('blast', 2); return;
    }
    if (this.t > TIMES.blast + TIMES.blastRecover) this.set('free');
  }
  startBeam(fight) {
    this.glow -= FIGHT.beamCost; this.stats.beams++; this.trail.push('beam'); this.set('beam'); this.beam = null;
    fight.emit('beamCharge', { who: this.index }); return true;
  }
  do_beam(inp, foe, fight) {
    this.brake(0.25); if (!this.grounded) this.v.y = Math.max(this.v.y, 0.36);
    if (this.t < BEAM.charge) { this.face(foe); this.lock = { ...this.dir }; return; }
    if (this.t === BEAM.charge) fight.fireBeam(this, foe);
    if (this.t > BEAM.charge + BEAM.fire) this.beam = null;
    if (this.t > BEAM.charge + BEAM.fire + BEAM.recover) this.set('free');
  }
  startKindle(fight) { this.tier = this.kindled > 0 ? 2 : 1; if (this.tier === 2) this.hp = Math.min(this.def.hp, this.hp + this.def.hp * TIER2.heal); this.set('kindle'); this.kindled = this.tier === 2 ? TIER2.seconds : FIGHT.kindleSeconds; fight.emit('kindle', { who: this.index, tier: this.tier }); return true; }
  do_kindle(inp, foe, fight) {
    this.brake(0.3); this.glow = FIGHT.maxGlow; this.kindled = this.tier === 2 ? TIER2.seconds : FIGHT.kindleSeconds;
    if (this.t === 34) fight.shockwave(this, foe);
    if (this.t > TIMES.kindle) this.set('free');
  }
  do_stun(inp, foe) {
    this.brake(0.12); if (--this.stun <= 0) { this.set('free'); foe.endCombo(); }
  }
  do_air(inp, foe, fight) {
    if (this.t > FIGHT.airRecover && this.p.y > 0.4 && this.take('jump')) {
      this.set('free'); this.v.x *= 0.2; this.v.z *= 0.2; this.v.y = 3; this.hops = 1; foe.endCombo(); fight.emit('recover', { who: this.index });
    }
  }
  do_down() { this.brake(0.14); if (this.t > TIMES.down) this.set('rise'); }
  do_rise(inp, foe) { this.brake(0.3); if (this.t > TIMES.rise) { this.face(foe); this.set('free'); } }
  do_blink(inp, foe) { this.face(foe); this.brake(0.4); if (this.t > TIMES.blink) this.set('free'); }
  do_dazed() { this.brake(0.25); }
  do_held() { this.v = { x: 0, y: 0, z: 0 }; }
  do_finisher() { this.v = { x: 0, y: 0, z: 0 }; }
  do_ko() { this.brake(this.grounded ? 0.12 : 0); }
  do_win(inp, foe) { this.face(foe); this.brake(0.3); }
  do_clash(inp, foe) { this.face(foe); this.brake(0.4); this.v.y = 0; }

  endCombo() {
    this.stats.bestCombo = Math.max(this.stats.bestCombo, this.combo);
    this.combo = 0; this.comboDmg = 0; this.chases = 0;
  }
  brake(k) { if (this.grounded) k *= this.grip ?? 1; this.v.x *= 1 - k; this.v.z *= 1 - k; }

  integrate(fight) {
    if (this.st === 'held' || this.st === 'finisher') return;
    const loose = this.st === 'air' || this.st === 'ko';
    if (!this.grounded || this.v.y > 0) {
      this.v.y -= ARENA.gravity * (loose ? 0.72 : 1) * DT; this.grounded = false;
    }
    this.p.x += this.v.x * DT; this.p.y += this.v.y * DT; this.p.z += this.v.z * DT;
    this.stepDist += this.grounded ? Math.hypot(this.v.x, this.v.z) * DT : 0;
    if (this.p.y <= 0 && this.v.y <= 0) this.land(fight, loose);
    const hit = this.clampArena();
    if (hit > 5 && loose) { fight.emit('ward', { who: this.index, speed: hit }); }
  }
  land(fight, loose) {
    const vy = this.v.y, was = this.grounded; this.p.y = 0; this.v.y = 0; this.grounded = true; this.hops = 1; this.airDash = false; this.swayed = 0;
    if (was) return;
    if (loose) {
      fight.emit('slam', { who: this.index, speed: -vy });
      if (this.st === 'air') { this.set('down'); fight.other(this).endCombo(); }
      else if (vy < -5) { this.v.y = -vy * 0.25; this.grounded = false; }
    } else fight.emit('land', { who: this.index, speed: -vy });
  }
  // Keeps the fighter inside the ring. Returns how hard it struck the edge.
  clampArena() {
    const r = Math.hypot(this.p.x, this.p.z), max = ARENA.radius - this.def.radius;
    if (r <= max) return 0;
    const nx = this.p.x / r, nz = this.p.z / r, out = this.v.x * nx + this.v.z * nz;
    this.p.x = nx * max; this.p.z = nz * max;
    if (out > 0) { const k = 1 + (this.st === 'air' ? ARENA.wallBounce : 0); this.v.x -= nx * out * k; this.v.z -= nz * out * k; }
    return Math.max(0, out);
  }
}
