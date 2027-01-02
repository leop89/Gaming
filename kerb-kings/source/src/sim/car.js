// One car: steering, drifting, boosting, jumping, walls.
import { CAR, BOOST, DRIFT, HIT, DT } from '../tune.js';
import { stat } from './roster.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const blank = () => ({ throttle: 0, brake: 0, steer: 0, drift: false, item: false, back: false });

export class Car {
  constructor(track, who, slot, emit) {
    Object.assign(this, { track, who, slot, emit, id: slot }); const L = track.level; this.g = CAR.gravity * (L.gravity || 1); this.ice = L.slip || 1;
    this.topMul = stat(who.top, 0.016); this.accMul = stat(who.accel, 0.09); this.gripMul = stat(who.grip, 0.045) * (L.grip || 1); this.mass = stat(who.weight, 0.16);
    const s = track.start - 7 - slot * 5.2, d = slot % 2 ? 3.3 : -3.3;
    this.input = blank(); this.place(s, d); this.prog = -7 - slot * 5.2; this.rank = slot + 1;
    Object.assign(this, { lap: 0, laps: [], lapStart: 0, done: 0, bolts: 0, item: null, count: 0, roll: 0, wrong: 0, airTime: 0, trick: 0, stuck: 0, falls: 0, hits: 0, best: this.prog });
  }
  place(s, d) {
    const p = this.track.point(s, d);
    Object.assign(this, { x: p.x, z: p.z, y: p.y, s: this.track.mod(s), d, yaw: this.track.yaw(s), v: 0, vy: 0, px: 0, pz: 0, air: false, drift: 0, charge: 0, slide: 0, steer: 0, rate: 0, boost: 0, boostPow: 0, spin: 0, safe: 0, airbag: 0, comet: 0, draft: 0, rescue: 0, level: 0, pressed: false, slopeV: 0, rough: false });
  }
  get hx() { return Math.sin(this.yaw); }
  get hz() { return Math.cos(this.yaw); }
  addBoost(t, kind) { if (t > this.boost) { this.boost = t; this.boostPow = Math.max(this.boostPow, t); } this.emit('boost', this, { kind, t }); }
  hit(kind, by) {
    if (this.safe > 0 || this.comet > 0 || this.rescue > 0 || this.done) return false;
    if (this.airbag > 0) { this.airbag = 0; this.safe = 0.6; this.emit('airbag', this); return false; }
    this.spin = HIT.spin; this.safe = HIT.safe; this.v *= HIT.keep; this.boost = 0; this.endDrift(false); this.hits++;
    const lost = Math.min(this.bolts, HIT.bolts); this.bolts -= lost;
    this.emit('hit', this, { kind, by, lost }); return true;
  }
  endDrift(pay) {
    if (pay && this.level > 0) this.addBoost(DRIFT.boosts[this.level - 1], 'drift' + this.level);
    this.drift = 0; this.charge = 0; this.level = 0;
  }
  update(dt = DT) {
    for (const k of ['safe', 'airbag', 'spin', 'boost', 'comet']) this[k] = Math.max(0, this[k] - dt);
    if (this.rescue > 0) return this.doRescue(dt);
    const i = this.spin > 0 ? blank() : this.input;
    this.turnWheel(i.steer, dt);
    this.doDrift(i, dt); this.doSpeed(i, dt); this.doTurn(dt); this.move(dt); this.doHeight(dt); this.doWalls();
  }
  // Light taps make small corrections, holding gives full lock, and changing direction starts from the middle at once.
  turnWheel(want, dt) {
    if (want * this.steer < 0) this.steer *= 0.6;
    const rate = Math.abs(want) < Math.abs(this.steer) ? CAR.back : Math.abs(this.steer) < 0.55 ? CAR.first * (this.bite || 1) : CAR.rest * (this.bite || 1); this.steer += clamp(want - this.steer, -rate * dt, rate * dt);
  }
  doRescue(dt) {
    this.rescue -= dt;
    if (this.rescue <= 0) { this.place(this.track.land + 7, clamp(this.d, -4, 4)); this.safe = 2; this.emit('back', this); }
  }
  doDrift(i, dt) {
    const fresh = i.drift && !this.pressed; this.pressed = i.drift;
    if (fresh && this.air && !this.trick && this.airTime > 0.06) { this.trick = Math.abs(i.steer) > 0.3 ? Math.sign(i.steer) : 1; this.emit('trick', this); }
    if (fresh && !this.air && this.v > DRIFT.minSpeed && !this.spin) { this.vy = DRIFT.hop * (this.track.level.gravity || 1); this.air = true; this.airTime = 0; this.hopped = true; this.emit('hop', this); }
    if (!this.drift && i.drift && Math.abs(i.steer) > 0.3 && this.v > DRIFT.minSpeed && !this.trick && (!this.air || this.hopped)) { this.drift = Math.sign(i.steer); this.charge = 0; this.level = 0; this.emit('drift', this); }
    if (!this.drift) return;
    if (!i.drift || this.v < 11) return this.endDrift(i.drift === false && this.v >= 11);
    if (!this.air) this.charge += dt * (0.72 + 0.42 * this.steer * this.drift);
    const lv = DRIFT.levels.filter((t) => this.charge >= t).length;
    if (lv > this.level) { this.level = lv; this.emit('charge', this, { level: lv }); }
  }
  topSpeed() {
    let top = (CAR.top + this.bolts * CAR.bolt) * this.topMul * (this.pace || 1);
    if (this.comet > 0) return 66;
    if (this.boost > 0) return BOOST.top + this.bolts * 0.15;
    if (this.rough) top *= CAR.offroad; else if (this.onKerb) top *= CAR.kerb;
    return top;
  }
  doSpeed(i, dt) {
    const top = this.topSpeed(), powered = this.boost > 0 || this.comet > 0;
    if (this.boost <= 0) this.boostPow = 0;
    if (this.air && !powered) { this.v -= 1.5 * dt; return; }
    if (powered) this.v = Math.min(top, this.v + BOOST.accel * dt);
    else if (i.brake > 0 && this.v > 0.5) this.v = Math.max(0, this.v - CAR.brake * i.brake * dt);
    else if (i.brake > 0) this.v = Math.max(-CAR.reverse, this.v - 14 * dt);
    else if (i.throttle > 0) { const f = 1 - Math.max(0, this.v) / (top + 0.01); if (f > 0) this.v += CAR.accel * this.accMul * i.throttle * Math.min(1, 0.16 + f * 1.25) * dt; }
    else this.v -= Math.sign(this.v) * Math.min(Math.abs(this.v), CAR.drag * dt);
    if (this.v > top) this.v = Math.max(top, this.v - (this.rough ? 34 : 15) * dt);
    if (Math.abs(this.steer) > 0.6 && !this.drift && !powered && this.v > 30) this.v -= 1.5 * dt / this.gripMul;
  }
  turnRate() {
    const v = Math.abs(this.v), grip = this.gripMul;
    if (this.drift) return this.drift * Math.max(0.05, CAR.driftBase + CAR.driftAdd * this.steer * this.drift) * (this.sens || 1) * grip * Math.min(1, v / 26);
    const t = clamp((v - 10) / 26, 0, 1);
    return this.steer * (this.sens || 1) * (CAR.steerLow + (CAR.steer - CAR.steerLow) * t) * grip * Math.min(1, v / 8) * (this.v < 0 ? -1 : 1);
  }
  // Steering help follows part of the bend for you and straightens the car when the wheel is let go. It never fights your steering.
  helping() {
    if (!this.assist || this.drift || this.spin > 0 || this.v < 10) return 0;
    const t = this.track, bend = t.get('curve', this.s + this.v * 0.12) * this.v, tx = t.get('tx', this.s + 4), tz = t.get('tz', this.s + 4), off = Math.atan2(this.hx * tz - this.hz * tx, this.hx * tx + this.hz * tz); if (Math.abs(off) > 1) return 0;
    const against = bend * this.input.steer < 0 ? 0 : 1, free = 1 - Math.min(1, Math.abs(this.input.steer) * 1.6); return bend * CAR.helpGrip * against * (0.35 + 0.65 * free) + clamp(off * CAR.help, -0.5, 0.5) * free;
  }
  doTurn(dt) {
    const r = (this.turnRate() + this.helping()) * (this.air && !this.hopped ? 0.35 : 1);
    this.rate += (r - this.rate) * (1 - Math.exp(-dt * CAR.settle * this.ice * this.ice)); if (Math.abs(this.v) < 1) this.rate = r; this.yaw -= this.rate * dt;
    const want = this.drift ? this.drift * (0.42 + 0.16 * this.steer * this.drift) : clamp(r * 0.07, -0.12, 0.12);
    this.slide += (want - this.slide) * Math.min(1, dt * 6.5);
  }
  move(dt) {
    this.ox = this.x; this.oz = this.z;
    this.x += (this.hx * this.v + this.px) * dt; this.z += (this.hz * this.v + this.pz) * dt;
    const f = Math.exp(-dt * 5); this.px *= f; this.pz *= f;
    if (this.air && !this.hopped && this.airTime > 0.15 && Math.abs(this.d) > 4.5) { const q = (Math.abs(this.d) - 4.5) * Math.sign(this.d) * dt * 2.2, tx = this.track.get('tx', this.s), tz = this.track.get('tz', this.s); this.x += tz * q; this.z -= tx * q; } // the big jump eases you back over the landing
    const p = this.track.project(this.x, this.z, this.s), ds = this.track.gap(p.s, this.s);
    this.prog += ds; this.os = this.s; this.s = p.s; this.d = p.d; this.hoop();
    const half = this.track.get('half', p.s), over = Math.abs(p.d) - half;
    this.rough = over > 0.9 && !this.air; this.onKerb = over > -0.3 && over <= 0.9 && !this.air;
  }
  hoop() { // the ring that hangs over the big jump
    const h = this.track.hoop, a = this.track.gap(this.os, h.s), b = this.track.gap(this.s, h.s); if (!this.air || a > 0 || b <= 0 || a < -9) return;
    if (Math.hypot(this.d - this.track.hoopAt(this.clock || 0), this.y + 0.6 - h.y) < h.r + 0.4) this.addBoost(BOOST.hoop, 'hoop');
  }
  doHeight(dt) {
    const g = this.track.ground(this.s, this.d);
    if (!this.air) {
      const rise = (g - this.y) / dt, fall = this.slopeV - this.g * dt;
      if (rise < fall - 2.2 - (this.track.level.gravity && Math.abs(this.track.gap(this.track.lip, this.s)) > 8 && !this.track.kick(this.os ?? this.s, this.d) ? 60 : 0)) { this.air = true; this.hopped = false; this.airTime = 0; this.vy = Math.min(13, this.slopeV) * (this.track.level.gravity ? 0.66 : 1); this.emit('fly', this); } else { this.y = g; this.slopeV += (Math.min(rise, 13) - this.slopeV) * 0.5; }
    }
    if (!this.air) return;
    this.airTime += dt; this.vy -= this.g * dt; this.y += this.vy * dt;
    if (this.y < (this.track.home ? -0.6 : this.track.height(this.s, 0) - 12)) { this.falls++; this.emit('splash', this); this.rescue = HIT.rescue; this.v = 0; this.endDrift(false); this.trick = 0; this.air = false; return; }
    if (this.y <= g && g > -50) this.landed(g);
  }
  landed(g) {
    if (this.y < g - 2.5) { this.y -= 30; return; } // hit the quay wall: into the sea
    const hard = -this.vy; this.y = g; this.air = false; this.vy = 0; this.slopeV = 0;
    if (this.airTime > 0.35) { this.emit('land', this, { hard, time: this.airTime }); if (this.trick) this.addBoost(BOOST.trick * Math.min(1.8, 0.6 + this.airTime), 'trick'); }
    this.trick = 0; this.hopped = false;
  }
  doWalls() {
    if (this.rescue > 0) return;
    const t = this.track, lim = this.d > 0 ? t.get('wallR', this.s) : t.get('wallL', this.s), over = Math.abs(this.d) - (lim - 1.05);
    if (over <= 0) return;
    const side = Math.sign(this.d), tx = t.get('tx', this.s), tz = t.get('tz', this.s), nx = -tz * side, nz = tx * side;
    this.x -= nx * over; this.z -= nz * over; this.d -= side * over;
    const into = (this.hx * nx + this.hz * nz) * this.v + this.px * nx + this.pz * nz; if (into < 0.5) return;
    const along = Math.sign(this.hx * tx + this.hz * tz) || 1, ty = Math.atan2(tx * along, tz * along), diff = Math.atan2(Math.sin(ty - this.yaw), Math.cos(ty - this.yaw));
    this.yaw += diff * (into > 8 ? 0.4 : 0.12); this.rate *= 0.5; this.v *= 1 - Math.min(0.34, Math.max(0, into - 2) * 0.013); // brushing a wall slides along it; only real hits cost speed
    const k = Math.min(8, into * 0.42); this.px = -nx * k; this.pz = -nz * k;
    if (into > 12) this.endDrift(false);
    if (into > 2.5) this.emit('wall', this, { into, nx, nz });
  }
}
