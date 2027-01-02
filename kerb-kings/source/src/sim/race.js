// The race itself: start lights, laps, places, bumps and the finish.
import { RACE, CAR, BOOST, DT } from '../tune.js';
import { Track } from './track.js';
import { ROSTER, byId } from './roster.js';
import { Car } from './car.js';
import { Items } from './items.js';
import { Brain } from './brain.js';
import { Hazards } from './hazards.js';
export function mulberry(a) { return () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const made = {}; export const theTrack = (id = 'porto') => (made[id] ||= new Track(id));

export class Race {
  constructor({ player = 'zizi', level = 'normal', seed = 1, solo = false, assist = false, laps = RACE.laps, demo = false, track = 'porto' } = {}) {
    this.track = theTrack(track); this.rnd = mulberry(seed); this.level = level; this.solo = solo; this.laps = laps; this.time = -RACE.countdown; this.events = []; this.over = false; this.demo = demo; this.beat = 4; this.held = 0;
    const others = ROSTER.filter((r) => r.id !== player); for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
    const grid = solo ? [byId[player]] : [...others.slice(0, 5), byId[player], ...others.slice(5)];
    this.cars = grid.map((w, i) => new Car(this.track, w, i, (t, c, d) => this.emit(t, c, d)));
    this.human = demo ? null : this.cars.find((c) => c.who.id === player); this.focus = this.human || this.cars[this.cars.length - 3] || this.cars[0];
    if (this.human) this.human.assist = assist;
    this.items = new Items(this); this.hazards = new Hazards(this); this.brains = this.cars.filter((c) => c !== this.human).map((c) => new Brain(this, c, level)); this.order = [...this.cars];
  }
  emit(type, car, data) { this.events.push({ type, car, ...data }); }
  drain() { const e = this.events; this.events = []; return e; }
  ahead(c) { return this.order[this.order.indexOf(c) - 1] || null; }
  takeOver() { if (this.human && !this.auto) { this.human.assist = false; this.human.sens = this.human.bite = 1; this.auto = new Brain(this, this.human, 'normal'); this.auto.wait = 99; } } // after the flag the car drives itself
  update(input) {
    const before = this.time; this.time += DT;
    if (this.human && input && !this.auto) Object.assign(this.human.input, input);
    if (this.time < 0) return this.countdown(input);
    if (before < 0) this.launch();
    for (const b of this.brains) b.update(DT); if (this.auto) { this.auto.update(DT); this.human.input.item = false; }
    for (const c of this.cars) { if (c.input.item) this.items.use(c, c.input.back); c.input.item = false; }
    for (const c of this.cars) { c.clock = this.time; c.update(DT); }
    this.bumps(); this.items.update(DT); this.hazards.update(DT); this.slipstream(); this.laptimes(); this.rankings(); this.wrongWay();
  }
  countdown(input) {
    const n = Math.ceil(-this.time); if (n < this.beat && n <= 3) { this.beat = n; this.emit('beep', null, { n }); }
    this.held = input?.throttle > 0 ? this.held + DT : 0;
  }
  launch() {
    this.emit('go');
    for (const b of this.brains) if (b.startBoost) b.car.addBoost(BOOST.start * (0.5 + this.rnd() * 0.5), 'start');
    if (!this.human) return;
    if (this.held > 0.15 && this.held < 1.25) this.human.addBoost(BOOST.start, 'start'); else if (this.held > 2.6) { this.human.spin = 0.9; this.emit('flood', this.human); }
  }
  bumps() {
    const r = CAR.radius * 2;
    for (let i = 0; i < this.cars.length; i++) for (let j = i + 1; j < this.cars.length; j++) {
      const a = this.cars[i], b = this.cars[j]; if (a.rescue > 0 || b.rescue > 0 || Math.abs(a.y - b.y) > 1.6) continue;
      const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz); if (l >= r || l < 1e-4) continue;
      const nx = dx / l, nz = dz / l, wa = b.mass / (a.mass + b.mass), push = r - l;
      a.x -= nx * push * wa; a.z -= nz * push * wa; b.x += nx * push * (1 - wa); b.z += nz * push * (1 - wa);
      if (a.comet > 0) b.hit('comet', a); if (b.comet > 0) a.hit('comet', b);
      const rel = (a.hx * a.v - b.hx * b.v) * nx + (a.hz * a.v - b.hz * b.v) * nz; if (rel < 0.4) continue;
      const k = Math.min(8, 2.2 + rel * 0.5); a.px -= nx * k * wa * 1.5; a.pz -= nz * k * wa * 1.5; b.px += nx * k * (1 - wa) * 1.5; b.pz += nz * k * (1 - wa) * 1.5;
      if (rel > 1.5 && (this.time - (a.bumpAt || -9) > 0.25)) { a.bumpAt = this.time; this.emit('bump', a, { other: b, rel, x: a.x + nx * l / 2, y: a.y + 0.5, z: a.z + nz * l / 2 }); }
    }
  }
  slipstream() {
    for (const c of this.cars) {
      const on = c.v > 28 && !c.boost && !c.spin && this.cars.some((o) => { if (o === c || o.v < 24) return false; const dx = o.x - c.x, dz = o.z - c.z, f = dx * c.hx + dz * c.hz, side = Math.abs(dx * c.hz - dz * c.hx); return f > 3 && f < 17 && side < 1.5; });
      c.drafting = on; c.draft = on ? c.draft + DT : Math.max(0, c.draft - DT * 2); if (c.draft > 1.35) { c.draft = 0; c.addBoost(BOOST.draft, 'draft'); }
    }
  }
  laptimes() {
    for (const c of this.cars) {
      const lap = Math.floor(c.prog / this.track.len) + 1; if (c.done || lap <= c.lap) continue;
      if (c.lap > 0) { c.laps.push(this.time - c.lapStart); } c.lap = lap; c.lapStart = lap === 1 ? 0 : this.time;
      if (lap > this.laps) { c.lap = this.laps; c.done = this.time; c.finish = this.cars.filter((o) => o.done).length; this.emit('finish', c, { place: c.finish }); if (c === this.human) { this.takeOver(); this.over = true; } } else if (lap > 1) this.emit('lap', c, { lap, time: c.laps[c.laps.length - 1] });
    }
  }
  rankings() {
    this.order.sort((a, b) => (a.done && b.done ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.prog - a.prog));
    this.order.forEach((c, i) => { if (c.rank !== i + 1 && c === this.focus && this.time > 2) this.emit('rank', c, { from: c.rank, to: i + 1 }); c.rank = i + 1; });
  }
  wrongWay() {
    const c = this.human; if (!c) return; const t = this.track, dot = c.hx * t.get('tx', c.s) + c.hz * t.get('tz', c.s);
    c.wrong = dot < -0.3 && c.v > 3 ? c.wrong + DT : 0;
  }
  // Fair guess at the finish times of cars still out when the player is home.
  results() {
    return this.order.map((c, i) => ({ place: i + 1, who: c.who, you: c === this.human, time: c.done || this.time + Math.max(0, this.laps * this.track.len - c.prog) / 38, real: !!c.done, points: RACE.points[i] }));
  }
}
