// One fight between two fighters: hits, blasts, beams, clashes, gifts, clock and result.
import { FPS, ARENA, FIGHT, MOVES, BEAM, TIMES, GIFTS, GIFT_RULES, SCORE, COMBOS } from '../config.js';
import { Battlefield } from './hazards.js';
import { Fighter, emptyInput } from './fighter.js';
import { DAZE, FINISH, Sequence, track, stepAt } from './finish.js';
import { rng, clamp } from '../util.js';
const DT = 1 / FPS;

export class Fight {
  constructor(defA, defB, opts = {}) {
    this.f = [new Fighter(defA, 0), new Fighter(defB, 1)];
    this.opts = { gifts: true, timeLimit: FIGHT.timeLimit, endless: false, intro: true, ...opts };
    this.rand = rng(opts.seed ?? 1); this.events = [];
    this.shots = []; this.gifts = []; this.clash = null; this.freeze = 0; this.frame = 0; this.id = 0;
    this.phase = this.opts.intro ? 'intro' : 'fight'; this.phaseT = 0; this.time = this.opts.timeLimit;
    this.field = new Battlefield(this, this.opts.field); this.nextGift = GIFT_RULES.first; this.result = null; this.slow = 0;
  }
  emit(type, data = {}) { this.events.push({ type, ...data }); }
  drain() { const e = this.events; this.events = []; return e; }
  other(f) { return this.f[1 - f.index]; }

  step(inputs) {
    this.frame++; this.phaseT++;
    const live = this.phase === 'fight';
    this.f.forEach((f, i) => f.readInput(live ? inputs[i] : emptyInput(), this.freeze > 0));
    if (this.phase === 'finish') this.stepDaze(inputs);
    if (this.freeze > 0) { this.freeze--; return; }
    for (const f of this.f) f.prev = { ...f.p };
    for (const s of this.shots) s.prev = { ...s.p };
    if (this.phase === 'intro') {
      const o = this.opts.opening, len = o ? o.frames : FIGHT.introFrames, press = (i) => i && (i.quick || i.heavy || i.jump || i.blast); if (o && this.phaseT > 15 && this.phaseT < len - 54 && (press(inputs[0]) || (o.both && press(inputs[1])))) { this.phaseT = len - 53; this.emit('skip'); }
      if (o) o.cuts.forEach((c) => { if (this.phaseT === c.at) this.emit('speak', { who: c.i, key: c.k }); });
      if (this.phaseT === (o ? len - 50 : 60)) this.emit('ready');
      this.f.forEach((f, i) => { const at = o ? o.cuts.find((c) => c.i === i).at : i ? 12 : 64; f.taunt = this.phaseT > at && this.phaseT < at + 40; if (this.phaseT === at + 6) this.emit('taunt', { who: i }); });
      if (this.phaseT >= len) this.f.forEach((f) => { f.taunt = false; });
      if (this.phaseT >= len) { this.phase = 'fight'; this.phaseT = 0; this.emit('go'); }
    }
    if (live) this.tickClock();
    this.f.forEach((f, i) => f.step(live ? inputs[i] : emptyInput(), this.f[1 - i], this));
    this.separate();
    if (this.clash) this.stepClash(inputs); else this.stepBeams();
    this.field.step(live); this.stepShots(); this.stepGifts(live);
    if (this.phase === 'finisher') this.stepFinisher(); else if (this.fin?.done && this.fin.t < FINISH[this.fin.id].len + 40) this.fin.t++;
    if (this.phase === 'ending' && this.phaseT > 170) { this.phase = 'done'; this.emit('done'); }
  }

  tickClock() {
    if (this.opts.endless) return;
    const before = Math.ceil(this.time); this.time = Math.max(0, this.time - DT);
    if (Math.ceil(this.time) < before && this.time <= 10) this.emit('tick', { left: Math.ceil(this.time) });
    if (this.time <= 0 && !this.clash) {
      const [a, b] = this.f, ra = a.hp / a.def.hp, rb = b.hp / b.def.hp;
      this.finish(ra === rb ? -1 : ra > rb ? 0 : 1, 'time');
    }
  }

  separate() {
    const [a, b] = this.f;
    if (a.safe || b.safe || a.st === 'air' || b.st === 'air') return;
    let dx = b.p.x - a.p.x, dz = b.p.z - a.p.z; const min = a.def.radius + b.def.radius + 0.12;
    if (a.p.y > b.p.y + b.def.height || b.p.y > a.p.y + a.def.height) return;
    let d = Math.hypot(dx, dz); if (d >= min) return;
    if (d < 0.001) { dx = 1; dz = 0; d = 1; }
    const push = Math.min(0.12, (min - d) / 2), ux = dx / d, uz = dz / d;
    a.p.x -= ux * push; a.p.z -= uz * push; b.p.x += ux * push; b.p.z += uz * push;
    a.clampArena(); b.clampArena();
  }

  /* ---- being hit ---- */
  strike(a, b, m, big = false) {
    const dx = b.p.x - a.p.x, dz = b.p.z - a.p.z, d = Math.hypot(dx, dz) || 0.001;
    if (b.st === 'sway' && b.t < 11 && d < m.reach * a.def.reach + a.def.radius + b.def.radius + 0.4) { if (!b.evaded) { b.evaded = true; b.addGlow(9); this.slow = Math.max(this.slow, 15); this.emit('evade', { who: b.index }); } return false; }
    if (b.safe || d > m.reach * a.def.reach + a.def.radius * 0.6 + b.def.radius || Math.abs(b.center - a.center) > 1.7) return false;
    if (d > 0.6 && (dx * a.lock.x + dz * a.lock.z) / d < 0.6) return false;
    return this.hurt(a, b, { ...m, kind: big || m.breaks || a.move.startsWith('chase') || a.move === 'q4' ? 'heavy' : 'quick' }, { x: dx / d, z: dz / d });
  }

  // Returns true when the attack connected in any way (hit, guarded or answered).
  hurt(a, b, m, dir) {
    if (b.safe || this.phase !== 'fight') return false;
    const at = { x: b.p.x - dir.x * b.def.radius * 0.7, y: b.center + (m.kind === 'heavy' ? 0.1 : 0.2), z: b.p.z - dir.z * b.def.radius * 0.7 };
    const armored = b.st === 'clash';
    if (armored) return false;
    if (b.st === 'guard') {
      if (m.kind !== 'beam' && b.guardAge <= FIGHT.perfectWindow && b.glow >= FIGHT.blinkCost && m.kind !== 'blast' && b.sharp !== false) { this.answer(b, a); return true; }
      if (m.breaks) {
        b.set('stun'); b.stun = TIMES.guardBreak; b.v.x = dir.x * 4; b.v.z = dir.z * 4; this.freeze = 8;
        this.damage(a, b, m.dmg * 0.35); this.emit('guardBreak', { who: b.index, at }); return true;
      }
      this.damage(a, b, m.dmg * FIGHT.guardCut); b.stun = Math.max(b.stun, m.kind === 'heavy' ? 14 : 9);
      b.v.x = dir.x * 3; b.v.z = dir.z * 3; if (m.kind !== 'beam') this.freeze = 3;
      this.emit('guarded', { who: b.index, at, kind: m.kind }); return true;
    }
    a.combo++; a.stats.hits++;
    const scale = Math.max(FIGHT.comboFloor, FIGHT.comboScale ** (a.combo - 1));
    const dealt = this.damage(a, b, m.dmg * scale); a.comboDmg += dealt;
    a.addGlow(FIGHT.glowPerHit); if (!(b.kindled > 0)) b.addGlow(FIGHT.glowPerHurt);
    b.beam = null; b.hitN = (b.hitN || 0) + 1; b.hurtSide = a.combo % 2 ? 1 : -1;
    const said = (a.move !== 'flurry' || a.beats > 7) && COMBOS.find((c) => c.path === a.trail.join(' ')); if (said && a.combo > 1 && a.said !== a.trail.length + said.name) { a.said = a.trail.length + said.name; this.emit('named', { who: a.index, name: said.name }); }
    const lift = !b.grounded && m.juggle;
    const launch = lift || m.launch || (a.combo >= FIGHT.comboLimit || (!b.grounded && m.kind !== 'beam') ? [6, 4] : null);
    if (launch && b.hp > 0) {
      b.set('air'); b.v = { x: dir.x * launch[0], y: launch[1], z: dir.z * launch[0] }; b.grounded = false;
    } else if (b.hp > 0) { b.set('stun'); b.stun = m.stun || 18; b.v.x = dir.x * (m.push || 1); b.v.z = dir.z * (m.push || 1); }
    this.freeze = Math.max(this.freeze, m.stop ?? 2);
    this.emit('hit', { who: b.index, by: a.index, at, kind: m.kind, dmg: dealt, dir, combo: a.combo, launch: !!launch });
    if (b.hp <= 0) this.knockout(a, b, dir);
    return true;
  }
  damage(a, b, n) {
    if (this.opts.endless) { b.hp = Math.max(1, b.hp - n * a.power()); a.stats.dealt += n * a.power(); return n * a.power(); }
    const d = Math.min(b.hp, n * a.power()); b.hp = b.hp - d < 0.5 ? 0 : b.hp - d; a.stats.dealt += d; return d;
  }
  // A guard raised at the last instant: step through the shadows and appear behind.
  answer(b, a) {
    b.glow -= FIGHT.blinkCost; b.stats.blinks++; const from = { ...b.p }, gap = a.def.radius + b.def.radius + 0.5;
    b.p.x = a.p.x - a.dir.x * gap; b.p.z = a.p.z - a.dir.z * gap; b.p.y = a.p.y; b.clampArena(); b.prev = { ...b.p };
    b.set('blink'); a.set('stun'); a.stun = 30; a.v.x *= 0.2; a.v.z *= 0.2; b.face(a); this.freeze = 6;
    this.emit('blink', { who: b.index, from, to: { ...b.p }, answer: true });
  }
  /* ---- finishers ---- */
  daze(a, b) {
    this.phase = 'finish'; this.phaseT = 0; this.freeze = 18; this.seq = new Sequence(); this.fin = { who: a.index, t: 0, id: a.def.id }; this.shots = []; this.field.live = []; this.clash = null;
    for (const f of this.f) { f.beam = null; f.queued = null; f.endCombo(); f.kindled = 0; }
    b.set('dazed'); b.v = { x: 0, y: 0, z: 0 }; this.emit('dazed', { who: b.index, by: a.index });
  }
  stepDaze(inputs) {
    const a = this.f[this.fin.who], b = this.other(a), d = FINISH[a.def.id];
    if (this.phaseT > 12 && this.seq.read(inputs[a.index], d.keys, a.easy)) return this.startFinisher(a, b, d);
    if (this.seq.hold >= DAZE.mercyHold) { this.emit('mercy', { who: a.index }); a.calm = b.calm = true; b.set('held'); b.p.y = 0; this.fin = null; this.phase = 'fight'; return this.settle(a, 'mercy'); }
    if (this.phaseT > DAZE.frames) { this.fin = null; this.phase = 'fight'; b.set('ko'); b.v = { x: b.dir.x * -2, y: 2.5, z: b.dir.z * -2 }; b.grounded = false; this.settle(a, 'ko'); }
  }
  startFinisher(a, b, d) {
    this.phase = 'finisher'; this.phaseT = 0; const r = Math.hypot(b.p.x, b.p.z); if (r > 5.5) { b.p.x *= 5.5 / r; b.p.z *= 5.5 / r; }
    const from = { ...a.p }, ux = -b.dir.x, uz = -b.dir.z, gap = d.gap + a.def.radius * 0.5 + b.def.radius * 0.5; a.p = { x: b.p.x - ux * gap, y: 0, z: b.p.z - uz * gap }; b.p.y = 0;
    for (const f of this.f) { f.v = { x: 0, y: 0, z: 0 }; f.grounded = true; f.prev = { ...f.p }; } a.face(b); b.face(a); a.set('finisher'); b.set('held'); this.fin = { who: a.index, t: 0, id: a.def.id, dir: { ...a.dir }, gap, pad: a.def.radius * 0.5 + b.def.radius * 0.5, base: { x: b.p.x, z: b.p.z }, done: false }; b.finPose = 'dazed'; this.gifts = [];
    for (const q of this.field.pillars) if (q.up && Math.hypot(q.x - b.p.x, q.z - b.p.z) < 4.6) this.field.smash(q);
    this.emit('blink', { who: a.index, from, to: { ...a.p } }); this.emit('finisher', { who: a.index, name: d.name });
  }
  stepFinisher() {
    const n = this.fin, d = FINISH[n.id], a = this.f[n.who], b = this.other(a), t = ++n.t; a.finT = t; for (const [at, cue] of d.cues) if (at === t) this.emit('cue', { who: a.index, cue, name: d.name, line: d.line });
    // The winner moves round the loser; the loser is thrown about along the line between them
    let [gap, y, turn] = track(d.path, t); const [back, high] = track(d.fall, t), w = turn * Math.PI * 2; gap += n.pad;
    // Cutting straight through: pass the middle instead of going round
    const cut = d.through?.find(([p, q]) => t >= p && t < q); let side = { x: n.dir.x * Math.cos(w) - n.dir.z * Math.sin(w), z: n.dir.x * Math.sin(w) + n.dir.z * Math.cos(w) };
    if (cut) { const k = (t - cut[0]) / (cut[1] - cut[0]), u = track(d.path, cut[0])[2] * Math.PI * 2; side = { x: n.dir.x * Math.cos(u) - n.dir.z * Math.sin(u), z: n.dir.x * Math.sin(u) + n.dir.z * Math.cos(u) }; gap *= 1 - 2 * k; }
    b.p.x = n.base.x + n.dir.x * back; b.p.z = n.base.z + n.dir.z * back; b.p.y = high; b.finPose = stepAt(d.hurt, t)[1]; b.finAge = t - stepAt(d.hurt, t)[0];
    a.p.x = n.base.x - side.x * gap; a.p.z = n.base.z - side.z * gap; a.p.y = y; a.grounded = y < 0.02; const s = d.faceOut && t > d.faceOut ? -1 : 1; if (!cut || gap > 0.5) a.dir = { x: side.x * (cut ? 1 : s), z: side.z * (cut ? 1 : s) };
    if (t < d.len) return; n.done = true; if (this.opts.endless) { this.phase = 'fight'; this.fin = null; b.hp = b.def.hp; a.p.y = b.p.y = 0; b.finPose = null; for (const f of this.f) { f.grounded = true; f.set('free'); } this.emit('finReset'); return; }
    this.phase = 'fight'; this.settle(a, 'finisher');
  }
  // Ends the fight without disturbing whatever is left of the loser
  settle(a, how) {
    const b = this.other(a), st = b.st; this.finish(a.index, how); a.p.y = 0; a.grounded = true; a.set('win'); b.set(st === 'ko' ? 'ko' : 'held');
  }
  knockout(a, b, dir) {
    if (this.opts.finishers?.[a.index]) return this.daze(a, b);
    b.set('ko'); b.v = { x: dir.x * 9, y: 6.5, z: dir.z * 9 }; b.grounded = false; this.freeze = 16;
    this.finish(a.index, 'ko');
  }
  finish(winner, how) {
    if (this.phase !== 'fight') return;
    this.phase = 'ending'; this.phaseT = 0; this.slow = how === 'ko' && !this.seq ? 50 : 0;
    this.f.forEach((f) => { f.endCombo(); f.beam = null; f.queued = null; });
    for (const f of this.f) if (f.hp > 0) f.set(f.index === winner ? 'win' : f.st === 'air' ? 'air' : 'free');
    this.result = { winner, how, time: this.opts.timeLimit - this.time };
    this.emit(how === 'time' ? 'timeUp' : how === 'ko' ? 'ko' : 'closed', { winner });
  }
  shockwave(a, b) {
    const dx = b.p.x - a.p.x, dz = b.p.z - a.p.z, d = Math.hypot(dx, dz) || 1;
    this.emit('shock', { who: a.index });
    if (d < 3.6 && Math.abs(b.p.y - a.p.y) < 2) this.hurt(a, b, { dmg: 25, launch: [8, 5], stop: 6, kind: 'heavy' }, { x: dx / d, z: dz / d });
  }

  /* ---- blasts ---- */
  shoot(a, b) {
    // Shots at someone already knocked into the air fly faster and turn harder
    const up = b.st === 'air', k = up ? { ...a.def.blast, speed: Math.max(30, a.def.blast.speed * 1.9), home: 9 } : a.def.blast;
    for (let i = 0; i < k.count; i++) {
      const off = (i - (k.count - 1) / 2) * k.spread * 2, c = Math.cos(off), s = Math.sin(off);
      const dx = a.dir.x * c - a.dir.z * s, dz = a.dir.x * s + a.dir.z * c;
      const p = { x: a.p.x + a.dir.x * (a.def.radius + 0.5), y: a.p.y + a.def.height * 0.62, z: a.p.z + a.dir.z * (a.def.radius + 0.5) };
      const d = Math.hypot(b.p.x - p.x, b.p.z - p.z) || 1, vy = ((b.center - p.y) / d) * k.speed;
      const flat = Math.max(0.4, d - b.def.radius), n = Math.hypot(flat, b.center - p.y), fl = up ? flat / n : 1, rise = up ? ((b.center - p.y) / n) * k.speed : clamp(vy, -9, 9);
      this.shots.push({ id: ++this.id, by: a.index, p, prev: { ...p }, v: { x: dx * k.speed * fl, y: rise, z: dz * k.speed * fl }, life: 110, k });
    }
    this.emit('shoot', { who: a.index });
  }
  // Lays out the shots of a special blast; stepShots then flies each kind its own way
  castSpecial(a, b, d) {
    const mine = { id: 0, by: a.index, life: 130, t: 0, d, k: { speed: d.speed || 0, dmg: d.dmg, home: d.home || 0, size: d.size } }, r = this.rand, h = a.p.y + a.def.height * 0.6, front = (q, y = h) => ({ x: a.p.x + a.dir.x * q, y, z: a.p.z + a.dir.z * q });
    const aim = (p, turn, sp) => { const c = Math.cos(turn), s = Math.sin(turn), l = Math.max(0.6, Math.hypot(b.p.x - p.x, b.p.z - p.z)); return { x: (a.dir.x * c - a.dir.z * s) * sp, y: clamp(((b.center - p.y) / l) * sp, -14, 14), z: (a.dir.x * s + a.dir.z * c) * sp }; };
    const put = (o) => { const s = { ...mine, id: ++this.id, k: { ...mine.k }, wait: 0, ...o }; s.prev = { ...s.p }; this.shots.push(s); };
    for (let i = 0; i < d.n; i++) {
      const mid = i - (d.n - 1) / 2, a0 = (i / d.n) * Math.PI * 2;
      if (d.kind === 'fan') { const p = front(a.def.radius + 0.5, h + (i % 3) * 0.16 - 0.16); put({ p, v: aim(p, mid * d.spread, d.speed * (1 - Math.abs(mid) * 0.02)) }); }
      else if (d.kind === 'comet') { const p = front(a.def.radius + 0.6); put({ p, v: aim(p, 0, d.speed), big: true }); }
      else if (d.kind === 'blades') { const p = front(a.def.radius + 0.5); put({ p, v: aim(p, mid * 0.9, d.speed), wait: i * 5, big: true }); }
      else if (d.kind === 'wave') { const p = front(a.def.radius + 0.6, 0.45), v = aim(p, mid * (d.spread || 0), d.speed); v.y = 0; put({ p, v, ground: true, big: true }); }
      else if (d.kind === 'swarm') { const p = front(0.2, h + 0.5), side = i % 2 ? 1 : -1; put({ p, v: { x: -a.dir.z * side * (5 + i) + a.dir.x * 2, y: 4 + (i % 3) * 2, z: a.dir.x * side * (5 + i) + a.dir.z * 2 }, wait: i * d.gap, late: 9 }); }
      else if (d.kind === 'orbit') put({ p: { x: a.p.x, y: h, z: a.p.z }, v: { x: 0, y: 0, z: 0 }, orbit: d.hold + i * 3, a0, life: 130 + d.hold + i * 3 });
      else if (d.kind === 'mines') { const c = Math.PI * 0.9 * (d.n > 1 ? i / (d.n - 1) - 0.5 : 0), q = 2.3 + (i % 2) * 0.9, x = a.p.x + (a.dir.x * Math.cos(c) - a.dir.z * Math.sin(c)) * q, z = a.p.z + (a.dir.x * Math.sin(c) + a.dir.z * Math.cos(c)) * q, l = Math.hypot(x, z), m = l > 9.2 ? 9.2 / l : 1; put({ p: { x: x * m, y: 0.3, z: z * m }, v: { x: 0, y: 0, z: 0 }, mine: 26, life: d.life, big: true }); }
      else if (d.kind === 'rain') { const q = i ? r() * d.scatter : 0, c = r() * 6.283; put({ p: { x: b.p.x + Math.cos(c) * q + b.v.x * 0.25, y: 10, z: b.p.z + Math.sin(c) * q + b.v.z * 0.25 }, v: { x: 0, y: -24, z: 0 }, wait: 16 + i * d.gap, drop: true }); this.emit('aimed', { at: { ...this.shots.at(-1).p, y: 0 }, by: a.index, wait: 16 + i * d.gap }); }
    }
    if (d.kind === 'mines') { const old = this.shots.filter((s) => s.mine != null && s.by === a.index); old.slice(0, Math.max(0, old.length - d.n * 2)).forEach((s) => { s.life = 1; }); }
    this.emit('cast', { who: a.index, kind: d.kind });
  }
  burst(s, more = {}) { s.life = 0; this.emit('burst', { at: { ...s.p }, by: s.by, size: s.k.size * (s.big ? 1.5 : 1), ...more }); }
  land(s, a, b, dx, dz) {
    const n = Math.hypot(dx, dz) || 1, big = !!s.d?.launch; this.hurt(a, b, { dmg: s.k.dmg, stun: 18, push: 2.5, stop: big ? 8 : 2, kind: big ? 'heavy' : 'blast', launch: s.d?.launch }, { x: dx / n, z: dz / n }); this.burst(s);
  }
  stepShots() {
    for (const s of this.shots) {
      const b = this.f[1 - s.by], a = this.f[s.by]; s.t = (s.t || 0) + 1; if (s.wait > 0) { s.wait--; continue; } s.life--; if (s.life <= 0) { if (s.d) this.burst(s); continue; }
      const tx = b.p.x - s.p.x, ty = b.center - s.p.y, tz = b.p.z - s.p.z, d = Math.hypot(tx, ty, tz) || 1, flat = Math.hypot(tx, tz);
      if (s.mine != null) { if (s.mine > 0) s.mine--; else if (flat < 1.15 + b.def.radius * 0.5 && b.p.y < 1.3 && !b.safe) this.land(s, a, b, tx, tz); continue; }
      if (s.orbit > 0) {
        s.orbit--; const w = s.a0 + s.t * 0.14, q = a.def.radius + 0.75; s.p = { x: a.p.x + Math.cos(w) * q, y: a.p.y + a.def.height * 0.6 + Math.sin(w * 2) * 0.15, z: a.p.z + Math.sin(w) * q }; if (['stun', 'air', 'down', 'ko', 'dazed'].includes(a.st)) s.life = 0;
        if (flat < b.def.radius + s.k.size + 0.15 && Math.abs(ty) < b.def.height * 0.6 && !b.safe) { this.land(s, a, b, tx, tz); continue; }
        if (!s.orbit) { const l = Math.hypot(b.p.x - s.p.x, b.center - s.p.y, b.p.z - s.p.z) || 1; s.v = { x: ((b.p.x - s.p.x) / l) * s.k.speed, y: ((b.center - s.p.y) / l) * s.k.speed, z: ((b.p.z - s.p.z) / l) * s.k.speed }; this.emit('shoot', { who: s.by }); } continue;
      }
      if (!s.drop && !(s.late > 0 && s.late--) && (tx * s.v.x + tz * s.v.z > 0 || s.d?.kind === 'swarm')) {
        const h = s.k.home * DT; s.v.x += ((tx / d) * s.k.speed - s.v.x) * h; if (!s.ground) s.v.y += ((ty / d) * s.k.speed - s.v.y) * h; s.v.z += ((tz / d) * s.k.speed - s.v.z) * h;
      }
      s.p.x += s.v.x * DT; s.p.y += s.v.y * DT; s.p.z += s.v.z * DT; const r = Math.hypot(s.p.x, s.p.z);
      const inBody = s.ground ? flat < b.def.radius + s.k.size && b.p.y < 1 : flat < b.def.radius + s.k.size && Math.abs(ty) < b.def.height * 0.6 + (s.big ? 0.15 : 0);
      if (inBody && !b.safe) { this.land(s, a, b, s.drop ? tx : s.v.x, s.drop ? tz : s.v.z); continue; }
      if ((!s.ground && s.p.y < 0.05) || r > ARENA.radius + 0.6) { if (s.d?.boom && flat < s.d.boom && b.p.y < 1.6 && !b.safe) this.land(s, a, b, tx, tz); else this.burst(s, { ground: s.p.y < 0.1, ward: s.p.y >= 0.1 }); continue; }
      if (s.big ? this.field.pierce(s.p.x, s.p.z, s.k.size, s.v) && !s.ground : this.field.blocks(s.p.x, s.p.y, s.p.z, s.k.size)) { this.burst(s); continue; }
      for (const o of this.shots) if (o.by !== s.by && o.life > 0 && s.life > 0 && !(o.wait > 0) && Math.hypot(o.p.x - s.p.x, o.p.y - s.p.y, o.p.z - s.p.z) < o.k.size + s.k.size + 0.2) { if (!o.big || s.big) o.life = 0; if (!s.big || o.big) this.burst(s); }
    }
    this.shots = this.shots.filter((s) => s.life > 0);
  }

  /* ---- beams ---- */
  fireBeam(a, b) {
    const y = a.p.y + a.def.height * 0.6, d = Math.hypot(b.p.x - a.p.x, b.p.z - a.p.z) || 1;
    a.beam = { o: { x: a.p.x + a.lock.x * (a.def.radius + 0.55), y, z: a.p.z + a.lock.z * (a.def.radius + 0.55) },
      d: { x: a.lock.x, y: clamp((b.center - y) / d, -0.7, 0.7), z: a.lock.z }, len: 0, hits: 0, big: a.kindled > 0 };
    this.emit('beamFire', { who: a.index });
  }
  stepBeams() {
    const [a, b] = this.f;
    if (a.beam && b.beam && this.facingOff(a, b)) return this.startClash();
    for (const f of this.f) if (f.beam) this.stepBeam(f, this.other(f));
  }
  facingOff(a, b) { return a.beam.d.x * b.beam.d.x + a.beam.d.z * b.beam.d.z < -0.85; }
  stepBeam(a, b) {
    const bm = a.beam, n = Math.hypot(1, bm.d.y);
    bm.len = Math.min(bm.len + BEAM.speed * DT, 26);
    const tx = b.p.x - bm.o.x, tz = b.p.z - bm.o.z, along = tx * bm.d.x + tz * bm.d.z;
    for (const q of this.field.pillars) { const px = q.x - bm.o.x, pz = q.z - bm.o.z, al = px * bm.d.x + pz * bm.d.z; if (q.up && al > 0 && al < bm.len / n && Math.abs(px * bm.d.z - pz * bm.d.x) < 0.95) this.field.smash(q, { x: bm.d.x * 8, z: bm.d.z * 8 }); }
    const side = Math.abs(tx * bm.d.z - tz * bm.d.x), y = bm.o.y + bm.d.y * along;
    const on = along > -0.3 && along < bm.len / n && side < b.def.radius + BEAM.width * 0.6 && Math.abs(b.center - y) < b.def.height * 0.55 + BEAM.width * 0.4;
    bm.stop = on && !b.safe ? along * n : 0;
    if (!on || b.safe || (a.t - BEAM.charge) % 7 !== 0 || bm.hits >= BEAM.ticks) return;
    bm.hits++; const last = bm.hits === BEAM.ticks || a.t > BEAM.charge + BEAM.fire - 8;
    this.hurt(a, b, { dmg: (BEAM.dmg * (bm.big ? 1.2 : 1)) / BEAM.ticks / Math.max(FIGHT.comboFloor, FIGHT.comboScale ** a.combo) * (a.combo > 9 ? 0.6 : 0.85), stun: 14, push: 1.2, stop: 1, kind: 'beam', launch: last ? BEAM.blowback : null }, { x: bm.d.x, z: bm.d.z });
  }
  startClash() {
    const [a, b] = this.f; this.clash = { pos: 0, t: 0 };
    for (const f of this.f) { f.set('clash'); f.v = { x: 0, y: 0, z: 0 }; }
    this.emit('clash', { at: { x: (a.p.x + b.p.x) / 2, y: (a.center + b.center) / 2, z: (a.p.z + b.p.z) / 2 } });
  }
  stepClash(inputs) {
    const c = this.clash; c.t++;
    this.f.forEach((f, i) => { const s = i ? -1 : 1; if (inputs[i].quick) { c.pos += s * FIGHT.clashMash * (f.kindled > 0 ? 1.15 : 1); this.emit('mash', { who: i }); } f.v.y = 0; f.grounded = f.p.y <= 0; });
    c.pos *= 0.996;
    if (Math.abs(c.pos) < 1 && c.t < FIGHT.clashFrames) return;
    if (Math.abs(c.pos) < 0.001) c.pos = this.rand() - 0.5; const w = c.pos >= 0 ? this.f[0] : this.f[1], l = this.other(w); this.clash = null;
    for (const f of this.f) { f.beam = null; f.grounded = f.p.y <= 0; f.set('free'); }
    this.emit('clashEnd', { who: w.index }); w.combo = 0;
    this.hurt(w, l, { dmg: BEAM.dmg * 1.15, launch: [14, 7], stop: 14, kind: 'heavy' }, { ...w.dir });
  }

  /* ---- gifts thrown in by the crowd ---- */
  stepGifts(live) {
    if (live && this.opts.gifts && (this.nextGift -= DT) <= 0) {
      this.nextGift = GIFT_RULES.every[0] + this.rand() * (GIFT_RULES.every[1] - GIFT_RULES.every[0]); this.tossGift();
    }
    for (const g of this.gifts) {
      g.t += DT; if (g.t < GIFT_RULES.flight || !live) continue;
      for (const f of this.f) if (!g.gone && f.st !== 'down' && f.st !== 'ko' && f.p.y < 1 && Math.hypot(f.p.x - g.x, f.p.z - g.z) < GIFT_RULES.pickup + f.def.radius * 0.4) this.collect(f, g);
      if (g.t > GIFT_RULES.life + GIFT_RULES.flight) { g.gone = true; this.emit('giftGone', { g }); }
    }
    this.gifts = this.gifts.filter((g) => !g.gone);
  }
  tossGift(kind) {
    const kinds = Object.keys(GIFTS); kind = kind || kinds[Math.floor(this.rand() * kinds.length)];
    for (let i = 0; i < 30; i++) {
      const a = this.rand() * Math.PI * 2, r = Math.sqrt(this.rand()) * GIFT_RULES.radius, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (this.f.some((f) => Math.hypot(f.p.x - x, f.p.z - z) < GIFT_RULES.clear)) continue;
      const g = { id: ++this.id, kind, x, z, t: 0, from: a }; this.gifts.push(g); this.emit('gift', { g }); return g;
    }
    return null;
  }
  collect(f, g) {
    const k = GIFTS[g.kind]; g.gone = true;
    if (k.heal) f.hp = Math.min(f.def.hp, f.hp + k.heal); if (k.glow) f.glow = Math.min(FIGHT.maxGlow, f.glow + k.glow); if (k.boost) f.boost = k.boost;
    this.emit('pickup', { who: f.index, g });
  }
}

export function scoreFight(fight, me, mult) {
  const f = fight.f[me], won = fight.result?.winner === me, hp = f.hp / f.def.hp;
  const parts = { win: won ? SCORE.win : 0, health: won ? Math.round(hp * 1000 * SCORE.health) : 0, time: won ? Math.round(fight.time * SCORE.second) : 0,
    combo: f.stats.bestCombo * SCORE.combo, blink: f.stats.blinks * SCORE.blink, perfect: won && hp >= 0.999 ? SCORE.perfect : 0, finish: won ? SCORE[fight.result.how] || 0 : 0 };
  const total = Math.round(Object.values(parts).reduce((a, b) => a + b, 0) * mult);
  return { parts, total, won, hp, rank: !won ? 'D' : hp > 0.8 ? 'S' : hp > 0.55 ? 'A' : hp > 0.3 ? 'B' : 'C' };
}
