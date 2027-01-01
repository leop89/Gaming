// The computer opponent. It presses the same buttons a player has and nothing else.
import { HAZARD } from '../fields.js'; import { TIER2 } from '../specials.js';
import { FIGHT, BEAM, LEVELS } from '../config.js';
import { emptyInput } from './fighter.js';
import { rng, clamp } from '../util.js';

export class Brain {
  constructor(level = 'easy', ramp = {}, seed = 7) {
    const L = LEVELS[level];
    this.k = { ...L, react: Math.max(5, L.react + (ramp.react || 0)), aggression: clamp(L.aggression + (ramp.aggression || 0), 0.15, 1), dmg: L.dmg * (ramp.dmg || 1) };
    this.r = rng(seed); this.wait = 20; this.plan = { kind: 'idle', t: 0 }; this.circle = 1; this.mash = 0; this.sawAtk = false;
  }
  think(me, foe, fight) {
    const i = emptyInput(), k = this.k, r = this.r; me.sharp ??= false;
    if (me.st === 'clash') { this.mash += k.mash / 60; if (this.mash >= 1) { this.mash -= 1; i.quick = true; } return i; }
    const d = Math.hypot(foe.p.x - me.p.x, foe.p.z - me.p.z) - me.def.radius - foe.def.radius;
    this.defend(i, me, foe, fight, d);
    if (i.guard) return i; if (this.dodge(i, me, fight)) return i;
    if (me.st === 'atk') { this.combo(i, me, foe); return i; }
    if (me.st === 'air') { if (me.t > FIGHT.airRecover + 6 && r() < 0.04 + k.guard * 0.1) i.jump = true; return i; }
    if (--this.wait <= 0) { this.decide(me, foe, fight, d); }
    this.act(i, me, foe, fight, d); return i;
  }
  // Gets off marked ground and hops over waves, if it is paying attention
  dodge(i, me, fight) {
    if (me.st !== 'free' && me.st !== 'gather') return false; const k = 0.35 + this.k.guard;
    for (const h of fight.field.live) {
      if (h.seen === undefined) h.seen = {}; h.seen[me.index] ??= this.r() < k; if (!h.seen[me.index]) continue;
      if (h.nx !== undefined) { const q = me.p.x * h.nx + me.p.z * h.nz - h.at; if (h.t > HAZARD.warn && q > 0 && q < 2.3 && me.grounded) { i.jump = true; return true; } continue; }
      const dx = me.p.x - h.x, dz = me.p.z - h.z, l = Math.hypot(dx, dz) || 1; if (h.t < 20 || h.t > HAZARD.warn + 10 || l > h.r + me.def.radius + 0.3) continue; i.mx = (dx * me.dir.x + dz * me.dir.z) / l; i.mz = (dz * me.dir.x - dx * me.dir.z) / l; if (h.t > HAZARD.warn - 16 && this.r() < 0.1) i.side = Math.sign(i.mz) || 1; return true;
    } return false;
  }
  defend(i, me, foe, fight, d) {
    const k = this.k, threat = (foe.st === 'atk' && d < 2.2 && !foe.hitDone) || (foe.beam && d > 0.5) || fight.shots.some((s) => s.by === foe.index && Math.hypot(s.p.x - me.p.x, s.p.z - me.p.z) < 3);
    const key = foe.st === 'atk' ? foe.move : foe.beam ? 'beam' : 'shot';
    if (threat && this.sawAtk !== key) {
      this.sawAtk = key; this.guardFor = 0; this.delay = 0;
      if (this.r() < k.guard) { this.guardFor = foe.beam ? 60 : 24; me.sharp = this.r() < k.perfect / Math.max(0.1, k.guard); this.delay = me.sharp ? 1 : 0; }
      else if (this.r() < k.guard * 0.5 && me.st === 'free') i.side = this.circle; else if (foe.beam && this.r() < k.guard) this.plan = { kind: 'sidestep', t: 34 };
    }
    if (!threat && foe.st !== 'atk') this.sawAtk = false;
    if (this.guardFor > 0) {
      this.guardFor--; const heavy = foe.st === 'atk' && (foe.move === 'heavy' || foe.move === 'smash' || foe.move === 'lift');
      if (heavy && this.r() < k.guard * 0.08) { this.guardFor = 0; i.dash = -1; return; }
      if (threat || this.guardFor > 12) i.guard = !this.delay || (foe.st === 'atk' && foe.t > 2);
    }
  }
  combo(i, me, foe) {
    const k = this.k; if (me.queued || me.t !== 4) return;
    if (this.r() > k.chain && me.move !== 'q1') return;
    if (foe.st === 'air' && me.glow > FIGHT.chaseCost) { i.heavy = this.r() < k.chain; return; }
    if (me.hitDone || me.move === 'q1' || foe.st === 'stun') { if (me.move === 'q3' && this.r() < 0.5) i.heavy = true; else i.quick = true; }
  }
  decide(me, foe, fight, d) {
    const k = this.k, r = this.r, roll = r(); this.wait = k.react + r() * k.react;
    if (r() < 0.25) this.circle = -this.circle;
    const open = foe.st === 'stun' || foe.st === 'down' || foe.st === 'gather' || foe.st === 'rise';
    const go = (kind, t = 30) => { this.plan = { kind, t }; };
    if (foe.st === 'air' && me.canChase(foe) && r() < k.chain) return go('heavy', 2);
    if (me.glow >= 99.5 && !(me.kindled > 0) && d > 2 && r() < k.specials) return go('kindle', 2);
    if (me.kindled > 0 && me.tier === 1 && me.glow >= TIER2.glow && d > 1.5 && r() < k.specials * 0.5) return go('kindle', 2);
    const gift = fight.gifts.find((g) => g.t > 1);
    if (gift && r() < 0.45) { this.gift = gift; return go('gift', 50); }
    if (d > 4 && me.glow >= FIGHT.beamCost && (open || foe.st === 'beam' || r() < 0.22) && r() < k.specials) return go('beam', 2);
    if (r() > k.aggression) return go(d < 2.2 ? (roll < 0.5 ? 'away' : 'circle') : roll < 0.45 ? 'circle' : roll < 0.75 ? 'gather' : 'near', 26 + r() * 26);
    if (d > 3.4) return go(roll < 0.4 ? 'dash' : roll < 0.62 ? 'blast' : roll < 0.8 && me.glow < 70 ? 'gather' : 'near', 34);
    if (d < 1.5) return go(foe.st === 'guard' ? (roll < 0.7 ? 'heavy' : 'circle') : roll < 0.72 ? 'quick' : roll < 0.86 ? 'heavy' : roll < 0.93 ? 'hop' : 'away', 12);
    return go(roll < 0.62 ? 'near' : roll < 0.8 ? 'quick' : roll < 0.9 ? 'circle' : 'blast', 22);
  }
  act(i, me, foe, fight, d) {
    const p = this.plan; if (p.t-- <= 0) { i.mx = d > 2.4 ? 0.6 : 0; i.mz = this.circle * 0.35; return; }
    const once = !p.done;
    switch (p.kind) {
      case 'near': i.mx = d > 0.7 ? 1 : 0; i.mz = this.circle * 0.3; if (d < 1.1 && this.r() < this.k.aggression * 0.25) { i.quick = true; p.t = 0; } break;
      case 'away': i.mx = -1; i.mz = this.circle * 0.4; if (once && this.r() < 0.3) i.dash = -1; break;
      case 'circle': i.mz = this.circle; i.mx = d > 3 ? 0.4 : 0; break;
      case 'sidestep': i.mz = this.circle; break;
      case 'dash': if (once) i.dash = 1; i.mx = 1; if (d < 1.2 && this.r() < 0.3) { i.quick = true; p.t = 0; } break;
      case 'gather': i.gather = d > 2; if (d <= 2) i.mx = -1; break;
      case 'blast': if (p.t % 13 === 5 || once) { i.blast = true; if (once && this.r() < this.k.specials * 0.7) i.mx = this.r() < 0.65 ? 1 : -1; } break;
      case 'hop': if (once) i.jump = true; i.mx = 0.5; if (p.t < 4) i.quick = true; break;
      case 'gift': { const g = this.gift, gx = g.x - me.p.x, gz = g.z - me.p.z, n = Math.hypot(gx, gz) || 1;
        if (g.gone) { p.t = 0; break; } i.mx = (gx * me.dir.x + gz * me.dir.z) / n; i.mz = (gz * me.dir.x - gx * me.dir.z) / n; break; }
      default: if (once) { i[p.kind] = true; if (p.kind === 'heavy' && d < 1.5) i.mx = [0, 1, -1][Math.floor(this.r() * 3)]; }
    }
    p.done = true;
  }
}
