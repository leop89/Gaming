// One fight between two fighters: hits, blasts, beams, clashes, gifts, clock and result.
import { FPS, ARENA, FIGHT, MOVES, BEAM, TIMES, GIFTS, GIFT_RULES, SCORE, COMBOS } from '../config.js';
import { Fighter, emptyInput } from './fighter.js';
import { rng, clamp } from '../util.js';
const DT = 1 / FPS;

export class Fight {
  constructor(defA, defB, opts = {}) {
    this.f = [new Fighter(defA, 0), new Fighter(defB, 1)];
    this.opts = { gifts: true, timeLimit: FIGHT.timeLimit, endless: false, intro: true, ...opts };
    this.rand = rng(opts.seed ?? 1); this.events = [];
    this.shots = []; this.gifts = []; this.clash = null; this.freeze = 0; this.frame = 0; this.id = 0;
    this.phase = this.opts.intro ? 'intro' : 'fight'; this.phaseT = 0; this.time = this.opts.timeLimit;
    this.nextGift = GIFT_RULES.first; this.result = null; this.slow = 0;
  }
  emit(type, data = {}) { this.events.push({ type, ...data }); }
  drain() { const e = this.events; this.events = []; return e; }
  other(f) { return this.f[1 - f.index]; }

  step(inputs) {
    this.frame++; this.phaseT++;
    const live = this.phase === 'fight';
    this.f.forEach((f, i) => f.readInput(live ? inputs[i] : emptyInput(), this.freeze > 0));
    if (this.freeze > 0) { this.freeze--; return; }
    for (const f of this.f) f.prev = { ...f.p };
    for (const s of this.shots) s.prev = { ...s.p };
    if (this.phase === 'intro') {
      if (this.phaseT === 60) this.emit('ready');
      if (this.phaseT >= FIGHT.introFrames) { this.phase = 'fight'; this.phaseT = 0; this.emit('go'); }
    }
    if (live) this.tickClock();
    this.f.forEach((f, i) => f.step(live ? inputs[i] : emptyInput(), this.f[1 - i], this));
    this.separate();
    if (this.clash) this.stepClash(inputs); else this.stepBeams();
    this.stepShots(); this.stepGifts(live);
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
    b.beam = null; b.hurtSide = a.combo % 2 ? 1 : -1;
    const said = (a.move !== 'flurry' || a.beats > 7) && COMBOS.find((c) => c.path === a.trail.join(' ')); if (said && a.combo > 2 && a.said !== a.trail.length + said.name) { a.said = a.trail.length + said.name; this.emit('named', { who: a.index, name: said.name }); }
    const launch = m.launch || (a.combo >= FIGHT.comboLimit || (!b.grounded && m.kind !== 'beam') ? [6, 4] : null);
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
  knockout(a, b, dir) {
    b.set('ko'); b.v = { x: dir.x * 9, y: 6.5, z: dir.z * 9 }; b.grounded = false; this.freeze = 16;
    this.finish(a.index, 'ko');
  }
  finish(winner, how) {
    if (this.phase !== 'fight') return;
    this.phase = 'ending'; this.phaseT = 0; this.slow = how === 'ko' ? 50 : 0;
    this.f.forEach((f) => { f.endCombo(); f.beam = null; f.queued = null; });
    for (const f of this.f) if (f.hp > 0) f.set(f.index === winner ? 'win' : f.st === 'air' ? 'air' : 'free');
    this.result = { winner, how, time: this.opts.timeLimit - this.time };
    this.emit(how === 'ko' ? 'ko' : 'timeUp', { winner });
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
      this.shots.push({ id: ++this.id, by: a.index, p, prev: { ...p }, v: { x: dx * k.speed, y: clamp(vy, up ? -20 : -9, up ? 20 : 9), z: dz * k.speed }, life: 110, k });
    }
    this.emit('shoot', { who: a.index });
  }
  stepShots() {
    for (const s of this.shots) {
      const b = this.f[1 - s.by], a = this.f[s.by]; s.life--;
      const tx = b.p.x - s.p.x, ty = b.center - s.p.y, tz = b.p.z - s.p.z, d = Math.hypot(tx, ty, tz) || 1;
      if (tx * s.v.x + tz * s.v.z > 0) {
        s.v.x += (tx / d * s.k.speed - s.v.x) * s.k.home * DT; s.v.y += (ty / d * s.k.speed - s.v.y) * s.k.home * DT; s.v.z += (tz / d * s.k.speed - s.v.z) * s.k.home * DT;
      }
      s.p.x += s.v.x * DT; s.p.y += s.v.y * DT; s.p.z += s.v.z * DT;
      const flat = Math.hypot(tx, tz), inBody = flat < b.def.radius + s.k.size && Math.abs(ty) < b.def.height * 0.6;
      if (inBody && !b.safe) {
        const n = Math.hypot(s.v.x, s.v.z) || 1; s.life = 0;
        this.hurt(a, b, { dmg: s.k.dmg, stun: 16, push: 2.5, stop: 2, kind: 'blast' }, { x: s.v.x / n, z: s.v.z / n });
        this.emit('burst', { at: { ...s.p }, by: s.by, size: s.k.size });
      } else if (s.p.y < 0.05 || Math.hypot(s.p.x, s.p.z) > ARENA.radius + 0.6) {
        s.life = 0; this.emit('burst', { at: { ...s.p }, by: s.by, size: s.k.size, ground: s.p.y < 0.1, ward: s.p.y >= 0.1 });
      }
      for (const o of this.shots) if (o.by !== s.by && o.life > 0 && s.life > 0 && Math.hypot(o.p.x - s.p.x, o.p.y - s.p.y, o.p.z - s.p.z) < o.k.size + s.k.size + 0.2) {
        o.life = s.life = 0; this.emit('burst', { at: { ...s.p }, by: s.by, size: s.k.size });
      }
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
    combo: f.stats.bestCombo * SCORE.combo, blink: f.stats.blinks * SCORE.blink, perfect: won && hp >= 0.999 ? SCORE.perfect : 0 };
  const total = Math.round(Object.values(parts).reduce((a, b) => a + b, 0) * mult);
  return { parts, total, won, hp, rank: !won ? 'D' : hp > 0.8 ? 'S' : hp > 0.55 ? 'A' : hp > 0.3 ? 'B' : 'C' };
}
