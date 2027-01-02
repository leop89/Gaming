// A whole match: fighters, flying things, damage, waves, pickups and the score.
import { T } from '../tune.js';
import { TITANS, ROSTER } from './titans.js';
import { Fighter, BUSY_HIT } from './fighter.js';
import { Brain } from './brain.js';
import { Crowd } from './crowd.js';
import { makeWorld, near, gapTo, ground } from './world.js';
import { clamp, rng } from '../util.js';
export const FAIR = { raiko: 0.97, tetsuoni: 0.835, kitsunebi: 1.14, magaryu: 1.03, hihio: 0.915, onikama: 1.145 }; // evens the six out for board fights, set from hundreds of automatic ones
const SPOTS = [[-30, 66, 'sea'], [72, 26, 'sea'], [14, -58, 'hill'], [-78, 18, 'sea'], [48, -52, 'sky'], [-44, -52, 'hill'], [0, 72, 'sea']];
export const STEPS = ['First contact', 'Second alarm', 'Three-way', 'The heavy', 'The big one'];
export class Game {
  constructor(o) { // o: mode story|versus|roam, titans[], difficulty, seed, two
    this.o = o; this.mode = o.mode; this.R = rng(o.seed || 1); this.world = makeWorld(7); if (o.board) for (const id of o.board.down) { const b = this.world.buildings[id]; if (b) { b.alive = false; b.hp = 0; this.lostB = (this.lostB || 0) + b.max; } } this.ev = []; this.fighters = []; this.shots = []; this.strikes = []; this.time = 0; this.slow = 0; this.over = null; this.wave = 0; this.waitT = 0; this.lost = this.lostB || 0; this.perks = []; this.phase = 'fight'; this.brains = new Map(); this.nid = 1; this.koT = 0;
    this.D = T.difficulty[o.difficulty] || T.difficulty.easy; this.crowd = new Crowd(this, rng((o.seed || 1) + 5));
    const [a, b] = o.titans; this.me = this.add(a, 1, 6, 30, { hp: o.mode === 'versus' ? 1.35 : 1, human: !o.auto, dealt: o.two ? 1 : this.D.dealt, taken: o.two ? 1 : this.D.taken * (o.mode === 'versus' ? 1.4 : 1), face: Math.PI }); if (o.auto) this.brains.set(this.me, new Brain(this.me, this, { ...T.difficulty.normal, ...o.autoSkill }));
    if (this.mode === 'versus') { this.me.face = Math.PI; const e = this.add(b, 2, 6, 6, { hp: 1.35, human: !!o.two, face: 0 }); if (!o.two) this.brains.set(e, new Brain(e, this, this.D)); this.wave = 1; }
    else if (this.mode === 'story') { this.me.x = 6; this.me.z = 42; this.me.y = ground(6, 42); this.order = this.plan(a); this.waitT = T.restBeforeArrive; this.phase = 'gap'; this.ev.push({ t: 'radio', key: 'start' }); }
    else { this.phase = 'roam'; this.ev.push({ t: 'radio', key: 'roam' }); }
    if (o.board) this.bout(o.board);
    this.retarget();
  }
  // a fight that belongs to the board game: where it happens, how hurt each side already is, and a clock
  bout(q) { const [a, b] = this.fighters; this.limit = q.limit; [a, b].forEach((f, i) => { const s = q.sides[i], n = i ? -1 : 1, e = FAIR[f.kind] || 1; f.max = f.def.hp * (f.def.boss ? 0.5 : 1.15); f.hp = Math.max(1, f.max * s.hp); f.dealt = (this.o.two || this.o.auto ? 1 : i ? 1 : this.D.dealt) * (s.dealt || 1) * e; f.taken = (this.o.two || this.o.auto ? 1 : i ? 1 : this.D.taken * 1.4) * (s.taken || 1) / e; f.x = q.x + (q.across ? 9 * n : 0); f.z = q.z + (q.across ? 0 : 9 * n); f.y = ground(f.x, f.z); f.face = Math.atan2(-(f.x - q.x), -(f.z - q.z)); }); }
  add(kind, team, x, z, o) { const f = new Fighter(this.nid++, kind, team, x, z, o); this.fighters.push(f); return f; }
  plan(me) { // every other titan turns up once, two of them together, then the big one
    const side = TITANS[me].side, other = ROSTER.filter((k) => TITANS[k].side !== side), own = ROSTER.filter((k) => TITANS[k].side === side && k !== me), mix = (l) => l.map((v) => [this.R(), v]).sort((p, q) => p[0] - q[0]).map((v) => v[1]); const A = mix(other), B = mix(own);
    return [[A[0]], [B[0]], [A[1], B[1]], [A[2]], [me === 'magaryu' ? 'shin_tetsuoni' : 'shin_magaryu']];
  }
  foes(a, b) { return a.team !== b.team; }
  living(f) { return !f.out && f.st !== 'ko'; }

  tick(inputs, dt = T.step) { // inputs: Map of fighter -> intent
    if (this.over) this.overT += dt; this.time += dt;
    for (const f of this.fighters) { if (f.out) continue; const b = this.brains.get(f), i = b ? b.think(dt) : inputs.get(f) || NONE; f.tick(this, this.phase === 'intro' ? NONE : i, dt); }
    this.separate(); this.clash(dt); this.flying(dt); this.falling(dt); this.pads(dt); this.crowd.tick(dt); this.retarget(); this.waves(dt);
  }
  retarget() {
    for (const f of this.fighters) {
      const list = this.fighters.filter((o) => o !== f && this.foes(f, o) && this.living(o)); if (f.target && !list.includes(f.target)) f.target = null;
      if (!f.target || (!f.human && this.R() < 0.01)) { let best = null, bd = 1e9; for (const o of list) { const d = Math.hypot(o.x - f.x, o.z - f.z) * (!f.human && o === this.me ? 0.6 : 1); if (d < bd) { bd = d; best = o; } } f.target = best; }
    }
  }
  nextTarget(f) { const list = this.fighters.filter((o) => o !== f && this.foes(f, o) && this.living(o)); if (list.length) f.target = list[(list.indexOf(f.target) + 1) % list.length]; }
  separate() {
    const F = this.fighters; for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i], b = F[j]; if (a.out || b.out || a.st === 'ko' || b.st === 'ko' || a.st === 'held' || b.st === 'held' || Math.abs(a.y - b.y) > Math.max(a.h, b.h) * 0.75) continue;
      let dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz); const m = (a.r + b.r) * 0.95; if (d >= m) continue; if (d < 0.01) { dx = 1; dz = 0; d = 1; } const k = Math.min(m - d, 0.4) / d, wa = b.def.weight / (a.def.weight + b.def.weight); a.x -= dx * k * wa; a.z -= dz * k * wa; b.x += dx * k * (1 - wa); b.z += dz * k * (1 - wa); }
  }

  hurt(by, f, h) {
    if (!this.living(f) || f.inv > 0 || (BUSY_HIT[f.st] && !(h.pierce && f.st === 'held')) || this.over) return false;
    let dmg = h.dmg * by.dealt * f.taken; const at = { x: f.x - Math.sign(h.dx) * 0 - (f.x - by.x) * 0.3, y: f.mid + (this.R() - 0.5), z: f.z - (f.z - by.z) * 0.3 };
    const n = Math.hypot(h.dx, h.dz) || 1, dx = h.dx / n, dz = h.dz / n, W = f.def.weight;
    if (f.st === 'block' && !h.pierce && f.facing(f.x - dx, f.z - dz) < T.guard.arc) {
      f.guard -= dmg * T.guard.hit; f.hp = Math.max(1, f.hp - dmg * T.guard.keep); f.vx += dx * h.kb * 0.4 / W; f.vz += dz * h.kb * 0.4 / W; f.freeze = 0.05; this.ev.push({ t: 'guarded', who: f.id, by: by.id, ...at, heavy: !!h.heavy });
      if (f.guard <= 0) { f.go('dizzy'); this.ev.push({ t: 'broken', who: f.id, ...at }); } return true;
    }
    f.hp -= dmg; f.stats.taken += dmg; by.stats.dealt += dmg; by.fury = Math.min(100, by.fury + (h.move === 'rush' || h.nova ? 0 : dmg * T.fury.dealt)); f.fury = Math.min(100, f.fury + dmg * T.fury.taken); by.comboT = T.hit.comboGap; by.combo++; by.stats.best = Math.max(by.stats.best, by.combo); f.got++; f.gotT = 1.2; f.lastHit = by;
    const armored = (f.st === 'strike' && f.move?.armor && !(f.rep > T.stale.keepArmor)) || f.def.boss; let launch = h.launch || 0; if (f.got > T.hit.comboCap && !h.tick) launch = Math.max(launch, 7);
    this.ev.push({ t: 'hit', who: f.id, by: by.id, ...at, dx, dz, dmg, heavy: !!h.heavy, move: h.move, tick: h.tick, launch: launch > 0 });
    if (f.hp <= 0) return this.knockout(by, f, dx, dz);
    if (h.tick) { f.vx += dx * h.kb * 0.12 / W; f.vz += dz * h.kb * 0.12 / W; if (f.st === 'idle' && !armored && (f.got % 4 === 0)) { f.drop(this); f.go('hit'); f.dur = 0.16; } return true; }
    f.freeze = h.heavy ? T.hit.stopHeavy : T.hit.stopLight; if (armored && !h.pierce && !(f.def.boss && dmg > 120)) { f.vx += dx * h.kb * 0.15; f.vz += dz * h.kb * 0.15; return true; }
    f.drop(this); f.face = Math.atan2(-dx, -dz); f.vx = dx * h.kb / W ** 0.5; f.vz = dz * h.kb / W ** 0.5;
    if (launch && !f.def.boss || (f.air && h.heavy)) { f.vy = launch / W ** 0.3; f.air = true; f.y += 0.05; f.go('launched'); } else { f.go('hit'); f.dur = (h.heavy ? T.hit.heavyStun : T.hit.stun); }
    return true;
  }
  knockout(by, f, dx, dz) {
    f.hp = 0; f.drop(this); by.stats.kos++; f.vx = dx * 13; f.vz = dz * 13; f.vy = f.def.boss ? 2 : 8; f.air = true; f.y += 0.05; f.go('ko'); f.face = Math.atan2(-dx, -dz); this.slow = 1.5; this.ev.push({ t: 'ko', who: f.id, by: by.id, x: f.x, y: f.mid, z: f.z });
    if (f === this.me && !this.o.two) this.end(false); else if (this.mode === 'versus') this.end(f !== this.me); return true;
  }
  end(won) { if (this.over) return; this.over = won ? 'won' : 'lost'; this.overT = 0; this.ev.push({ t: 'over', won }); }

  blast(by, x, z, R, dmg, o = {}) {
    for (const f of this.fighters) if (f !== by && this.foes(by, f) && this.living(f)) { const d = Math.hypot(f.x - x, f.z - z) - f.r; if (d < R && f.y < by.y + 13) { const k = 1 - 0.5 * clamp(d / R, 0, 1); this.hurt(by, f, { dmg: dmg * k, kb: o.kb * k, launch: o.launch * k, heavy: true, dx: f.x - x, dz: f.z - z, move: 'blast', nova: o.nova }); } }
    near(this.world, x, z, R, (b) => { const d = gapTo(b, x, z); if (d < R) this.wreck(b, dmg * (1.3 - d / R), by); });
    near(this.world, x, z, R * 0.7, (t) => { if (Math.hypot(t.x - x, t.z - z) < R * 0.7) { t.alive = false; this.ev.push({ t: 'tree', id: t.id, x: t.x, y: t.y, z: t.z }); } }, true);
  }
  wreck(b, dmg, by) {
    if (!b.alive) return; const d = Math.min(dmg, b.hp); b.hp -= dmg; this.lost += d; if (by) by.stats.smashed += d;
    if (b.hp > 0) { this.ev.push({ t: 'chip', id: b.id, x: b.x, y: b.y + Math.min(b.h, by ? by.h * 0.6 : 2), z: b.z, dmg, by: by?.id }); return; }
    b.alive = false; this.ev.push({ t: 'fall', id: b.id, x: b.x, y: b.y, z: b.z, h: b.h, w: b.w, d: b.d, type: b.type, kind: b.kind, dx: by ? b.x - by.x : 0, dz: by ? b.z - by.z : 0 });
    if (by && by.def.side !== 'mech') by.fury = Math.min(100, by.fury + T.fury.smash * (b.h > 4 ? 4 : 1));
    if (b.type === 'landmark') this.landmark(b, by);
  }
  landmark(b, by) {
    this.ev.push({ t: 'radio', key: 'lost', name: b.name });
    if (b.kind === 'power') this.blast(by || this.me, b.x, b.z, 11, 110, { kb: 16, launch: 9 });
    if (by && by.def.side !== 'mech' && by.def.side !== 'deep') { by.fury = Math.min(100, by.fury + 50); by.hp = Math.min(by.max, by.hp + by.max * 0.12); if (by === this.me) { this.perks.push(b.kind); by.dealt *= 1.05; this.ev.push({ t: 'perk', who: by.id, name: b.name }); } }
  }

  pickUp(f) {
    const s = Math.sin(f.face), c = Math.cos(f.face), px = f.x + s * (f.r + 1), pz = f.z + c * (f.r + 1); let best = null, bd = 3.4; near(this.world, px, pz, 4, (b) => { const d = gapTo(b, px, pz); if (d < bd && b.type !== 'landmark') { bd = d; best = b; } });
    if (best) { const big = best.h > 3; this.wreck(best, big ? 140 : 400, f); return best.type === 'stack' || best.type === 'crane' ? { kind: 'container', dmg: 66, r: 0.9 } : { kind: 'slab', dmg: big ? 92 : 70, r: big ? 1.3 : 1 }; }
    if (f.y < -0.9) return { kind: 'ship', dmg: 100, r: 1.5 };
    if (Math.abs(f.x) < 54 && Math.abs(f.z) < 48) return { kind: 'tanker', dmg: 60, r: 0.9, boom: 5 };
    return { kind: 'rock', dmg: 74, r: 1.1 };
  }
  fire(by, kind, x, y, z, tx, ty, tz, o) {
    let dx = tx - x, dy = ty - y, dz = tz - z; const d = Math.hypot(dx, dz) || 1, t = Math.max(0.15, d / o.speed), g = o.arc ? 15 : 0;
    this.shots.push({ id: this.nid++, by, kind, x, y, z, vx: dx / t, vy: dy / t + g * t / 2, vz: dz / t, g, life: 2.6, ...o });
  }
  flying(dt) {
    for (const s of this.shots) {
      s.life -= dt; s.vy -= s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; const fl = Math.max(ground(s.x, s.z), -0.2); let hit = s.y < fl ? 'ground' : null;
      if (!hit) near(this.world, s.x, s.z, s.r, (b) => { if (!hit && gapTo(b, s.x, s.z) < s.r * 0.7 && s.y < b.y + b.h) { hit = b; } });
      for (const f of this.fighters) if (f !== s.by && this.foes(s.by, f) && this.living(f) && Math.hypot(f.x - s.x, f.z - s.z) < f.r + s.r && s.y > f.y - s.r && s.y < f.y + f.h + s.r) { if (f.inv > 0) continue; this.hurt(s.by, f, { dmg: s.dmg, kb: s.pull ? -9 : s.heavy ? 14 : s.dmg > 30 ? 6 : 1, launch: s.heavy ? 6 : 0, heavy: s.heavy || s.dmg > 40, dx: s.vx, dz: s.vz, move: s.kind, tick: s.dmg < 15 * 1.2 }); hit = f; if (s.pull && f.st !== 'block' && f.st !== 'ko' && !f.def.boss) { const d = Math.hypot(f.x - s.by.x, f.z - s.by.z); f.vx = (s.by.x - f.x) / d * 20; f.vz = (s.by.z - f.z) / d * 20; } break; }
      if (!hit) continue; if (hit.type) this.wreck(hit, s.dmg * 1.5, s.by);
      if (s.bounce > 0 && !(hit instanceof Fighter)) { s.bounce--; this.ev.push({ t: 'ping', x: s.x, y: s.y, z: s.z }); if (hit === 'ground') { s.y = fl + 0.1; s.vy = 3; s.g = 9; continue; } if (!hit.alive) continue; s.vx *= -1; s.x += s.vx * dt * 2; continue; }
      s.life = 0; this.ev.push({ t: 'burst', kind: s.kind, x: s.x, y: Math.max(s.y, fl), z: s.z, r: s.r, ground: hit === 'ground', boom: s.boom }); if (s.boom) this.blast(s.by, s.x, s.z, s.boom, 60, { kb: 12, launch: 6 });
    }
    this.shots = this.shots.filter((s) => s.life > 0);
  }
  falling(dt) { for (const s of this.strikes) if ((s.t -= dt) <= 0) { this.ev.push({ t: 'strike', who: s.who.id, x: s.x, z: s.z, y: ground(s.x, s.z) }); this.blast(s.who, s.x, s.z, 4.4, s.dmg, { kb: 5, launch: 4, nova: true }); } this.strikes = this.strikes.filter((s) => s.t > 0); }

  castBeam(f, dt) {
    const b = f.beam, t = f.target, [x, y, z] = f.mouth(); let dx = Math.sin(f.face), dz = Math.cos(f.face), dy = -0.05; if (t && f.facing(t.x, t.z) < 0.5) { const d = Math.hypot(t.x - x, t.z - z); dy = clamp((t.mid - y) / Math.max(d, 2), -0.9, 0.9); }
    Object.assign(b, { x, y, z, dx, dy, dz, hit: null, clash: null }); let len = T.beam.range, what = null;
    for (let s = 1; s < len; s += 0.7) { const px = x + dx * s, py = y + dy * s, pz = z + dz * s; if (py < ground(px, pz)) { len = s; what = 'ground'; break; } let hitB = null; near(this.world, px, pz, 0.3, (q) => { if (py < q.y + q.h && gapTo(q, px, pz) < 0.3) hitB = q; }); if (hitB) { len = s; what = hitB; break; } const o = this.fighters.find((o) => o !== f && this.foes(f, o) && this.living(o) && Math.hypot(o.x - px, o.z - pz) < o.r + 0.3 && py > o.y && py < o.y + o.h); if (o) { len = s; what = o; break; } }
    b.len = len; b.hit = what; f.tickT -= dt; if (f.tickT > 0) return; f.tickT = T.beam.tick; const r = f.def.ranged, dmg = r.dps * T.beam.tick * f.def.power;
    if (what instanceof Fighter) this.hurt(f, what, { dmg, kb: r.push * 3, dx, dz, move: 'beam', tick: true }); else if (what?.type) this.wreck(what, dmg * 2.2, f);
  }
  clash(dt) { // two beams meeting head on: energy and button mashing push the meeting point
    const on = this.fighters.filter((f) => f.beam?.x !== undefined && f.st === 'beam'); for (const a of on) for (const b of on) { if (a.id >= b.id || !this.foes(a, b) || a.facing(b.x, b.z) > 0.25 || b.facing(a.x, a.z) > 0.25) continue;
      const d = Math.hypot(a.x - b.x, a.z - b.z); if (d > T.beam.range || d < 7 || a.beam.hit?.type || b.beam.hit?.type) continue; const k = a.pushK ??= 0.5; const push = (f) => 1 + f.en / 200 + (f.mashT > 0 ? 0.5 : 0) + (f.human ? 0 : 0.18); for (const f of [a, b]) { if (f.buf === 'light' || f.buf === 'heavy') { f.buf = null; f.mashT = 0.25; } f.mashT = (f.mashT || 0) - dt; }
      a.pushK = clamp(k + (push(a) - push(b)) * 0.55 * dt, 0, 1); const my = (a.beam.y + b.beam.y) / 2; for (const [f, kk] of [[a, a.pushK], [b, 1 - a.pushK]]) { f.beam.len = Math.max(0.5, d * kk - f.r); f.beam.dy = (my - f.beam.y) / Math.max(1, f.beam.len); f.beam.clash = true; f.beam.hit = null; }
      const lose = a.pushK < 0.12 || a.en <= 1 ? a : a.pushK > 0.88 || b.en <= 1 ? b : null; if (!this.clashOn) this.ev.push({ t: 'clash', a: a.id, b: b.id }); this.clashOn = 0.2;
      if (lose) { const win = lose === a ? b : a; a.pushK = undefined; this.hurt(win, lose, { dmg: 150, kb: 20, launch: 9, heavy: true, dx: lose.x - win.x, dz: lose.z - win.z, move: 'clash' }); }
    } if (this.clashOn > 0 && (this.clashOn -= dt) <= 0) { this.clashOn = 0; for (const f of this.fighters) f.pushK = undefined; }
  }
  pads(dt) {
    const P = T.pickups; for (const p of this.world.pads) { if (p.wait > 0) { p.wait -= dt; continue; } for (const f of this.fighters) { if (!this.living(f) || Math.hypot(f.x - p.x, f.z - p.z) > P.radius || f.y > p.y + 3 || (!f.human && f.team !== 1 && p.kind !== 'heal')) continue; if (p.kind === 'heal' ? f.hp >= f.max : p.kind === 'energy' ? f.en > 90 : f.fury >= 100) continue;
      if (p.kind === 'heal') f.hp = Math.min(f.max, f.hp + P.heal * (f.team === 1 ? 1 : 0.5)); else if (p.kind === 'energy') { f.en = Math.min(100, f.en + P.energy); } else f.fury = Math.min(100, f.fury + P.fury); p.wait = P.respawn; this.ev.push({ t: 'pickup', who: f.id, kind: p.kind, x: p.x, y: p.y + 1, z: p.z }); break; } }
  }

  waves(dt) {
    if (this.limit && !this.over && this.time >= this.limit) { const [a, b] = this.fighters; this.late = true; this.end(a.hp / a.max >= b.hp / b.max && !b.def.boss); }
    for (const f of this.fighters) if (f.st === 'ko' && f !== this.me && !f.out && f.t > 5 && this.mode !== 'versus') { f.out = true; this.ev.push({ t: 'gone', who: f.id }); }
    if (this.mode !== 'story' || this.over) return; const alive = this.fighters.some((f) => f !== this.me && this.living(f));
    if (this.phase === 'fight' && !alive) { if (this.wave >= this.order.length) return this.end(true); this.phase = 'gap'; this.waitT = T.waveGap; const keep = this.standing(); this.me.hp = Math.min(this.me.max, this.me.hp + this.me.max * (T.waveHeal + (this.me.def.side === 'mech' ? keep * 0.04 : 0))); this.ev.push({ t: 'waveClear', wave: this.wave }); }
    if (this.phase === 'gap' && (this.waitT -= dt) <= 0) this.arrive(this.order[this.wave++]);
  }
  standing() { return this.world.buildings.filter((b) => b.type === 'landmark' && b.alive).length; }
  arrive(kinds) {
    this.phase = 'fight'; const used = []; kinds.forEach((k, n) => { const boss = TITANS[k].boss; let s = [0, 66, 'sea']; if (!boss) { const ok = SPOTS.filter((p) => !used.includes(p) && Math.hypot(p[0] - this.me.x, p[1] - this.me.z) > 25); s = ok[Math.floor(this.R() * ok.length)] || SPOTS[0]; used.push(s); }
      const f = this.add(k, 2 + n, s[0], s[1], { hp: boss ? 1 : 0.62 + this.wave * 0.1 - (kinds.length > 1 ? 0.15 : 0), dealt: 1, taken: this.me.human ? 1 : 1 }); f.how = s[2]; f.aim(0, 0); f.st = 'arrive'; this.brains.set(f, new Brain(f, this, { ...this.D, aggro: this.D.aggro * (0.8 + this.wave * 0.07) })); this.ev.push({ t: 'arrive', who: f.id, x: f.x, y: f.y, z: f.z, how: s[2], boss, name: f.name }); });
  }
  city() { return clamp(1 - this.lost / this.world.total, 0, 1); }
  score() {
    const m = this.me, S = T.score, mech = m.def.side === 'mech', c = this.city(), town = Math.round(S.city * (mech ? c : clamp((1 - c) * 2, 0, 1))), won = this.over === 'won', time = won ? Math.round(S.time * clamp(2 - this.time / S.timePar, 0, 2)) : 0;
    const total = Math.round(m.stats.kos * S.ko + m.stats.dealt * S.dmg + town + time), par = this.mode === 'story' ? 15000 : 6500, k = total / par; return { total, kos: m.stats.kos, dealt: Math.round(m.stats.dealt), best: m.stats.best, town, city: c, time, secs: this.time, rank: !won ? 'D' : k > 0.95 ? 'S' : k > 0.8 ? 'A' : k > 0.6 ? 'B' : 'C' };
  }
}
export const NONE = Object.freeze({ mx: 0, mz: 0 });
