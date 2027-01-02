// Computer drivers use the same pedals, wheel and items as the player.
import { CAR, LEVELS } from '../tune.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class Brain {
  constructor(race, car, level) {
    this.race = race; this.car = car; this.lv = LEVELS[level]; const r = race.rnd;
    this.lane = (r() - 0.5) * 2.6; this.skill = this.lv.drift * (0.8 + r() * 0.3); this.mood = 1 - car.slot * 0.004 + (r() - 0.5) * 0.02;
    this.wait = 1 + r() * 2; this.shift = 0; this.driftFor = 0; this.startBoost = r() < this.lv.drift * 0.75; this.wander = r() * 9;
  }
  update(dt) {
    const c = this.car, t = this.race.track, i = c.input; i.item = false; i.back = false; i.brake = 0; i.throttle = 1;
    c.pace = this.pace(); this.wander += dt * 0.35; this.dodge(dt);
    const ahead = 9 + Math.max(0, c.v) * 0.42, s = c.s + ahead, lim = t.get('half', s) - 1.7;
    const lane = this.jumping() ? clamp(c.d, -4, 4) * 0.7 : clamp(t.get('line', s) * 0.9 + this.lane + Math.sin(this.wander) * 0.9 + this.shift, -lim, lim);
    const p = t.point(s, lane), err = -wrap(Math.atan2(p.x - c.x, p.z - c.z) - c.yaw), need = err * 2 * Math.max(8, c.v) / ahead;
    this.steer(need, dt); this.unstick(dt); this.useItem(dt);
  }
  jumping() { const g = this.race.track.gap(this.race.track.lip, this.car.s); return g > -50 && g < 55; }
  pace() {
    const lead = this.race.human, c = this.car; if (!lead || lead.done) return this.lv.speed * this.mood;
    const gap = clamp((lead.prog - c.prog) / 110, -1, 1); return this.lv.speed * this.mood * (1 + gap * this.lv.band);
  }
  steer(need, dt) {
    const c = this.car, i = c.input, g = c.gripMul, max = CAR.steer * g;
    if (c.drift) {
      this.driftFor += dt; i.steer = clamp((need * c.drift / g - CAR.driftBase) / CAR.driftAdd, -1, 1) * c.drift;
      if (need * c.drift < 0.36 || this.driftFor > 3.4 || this.jumping()) i.drift = false;
      return;
    }
    i.steer = clamp(need / max, -1, 1); i.drift = false; this.driftFor = 0;
    if (Math.abs(need) > max * 0.64 && c.v > 24 && !c.air && !this.jumping() && this.race.rnd() < this.skill * 0.12) i.drift = true;
    else if (Math.abs(need) > max * 1.5 && c.v > 30) i.brake = 0.5;
    if (c.air && !c.hopped && c.airTime > 0.2 && !c.trick && this.race.rnd() < this.skill * 0.04) i.drift = true;
  }
  dodge(dt) { // move over for slower cars and oil
    const c = this.car, t = this.race.track; let want = 0;
    for (const o of this.race.cars) { if (o === c || o.rescue > 0) continue; const g = t.gap(o.s, c.s); if (g > 1 && g < 15 && Math.abs(o.d - c.d) < 2.4 && o.v < c.v + 1) want += (c.d >= o.d ? 1 : -1) * 2.8; }
    for (const o of this.race.items.oils) { const g = t.gap(o.s, c.s); if (g > 1 && g < 32 && Math.abs(o.d - c.d) < 2.2) want += (c.d >= o.d ? 1 : -1) * 3.2; }
    for (const h of this.race.hazards.list) { const g = t.gap(h.s, c.s); if (h.live && g > 1 && g < 36 && Math.abs(h.d - c.d) < 3.4) want += (c.d >= h.d ? 1 : -1) * 3.6; }
    this.shift += (clamp(want, -4, 4) - this.shift) * Math.min(1, dt * 3);
  }
  unstick(dt) {
    const c = this.car; if (this.race.time < 1 || c.spin > 0 || c.rescue > 0) return;
    c.stuck = c.v < 4 ? c.stuck + dt : 0; if (c.stuck > 1.2) { c.input.brake = 1; c.input.throttle = 0; c.input.steer *= -1; if (c.stuck > 2.2) c.stuck = -1; }
  }
  useItem(dt) {
    const c = this.car, r = this.race, t = r.track; if (!c.item) { this.wait = this.lv.react * (0.5 + r.rnd() * 1.8); return; }
    this.wait -= dt; if (this.wait > 0) return;
    const bend = Math.abs(t.get('curve', c.s + 20)), gapTo = (o) => t.gap(o.s, c.s); let go = false;
    if (c.item.startsWith('nitro')) go = bend < 0.008 || c.v < 24;
    else if (c.item === 'tyre') go = r.cars.some((o) => o !== c && gapTo(o) > 4 && gapTo(o) < 30 && Math.abs(o.d - c.d) < 2.5 && bend < 0.01) && r.rnd() < this.lv.aggro * 0.2;
    else if (c.item === 'hornet') go = c.rank > 1 && r.rnd() < this.lv.aggro * 0.03;
    else if (c.item === 'oil') go = r.cars.some((o) => o !== c && gapTo(o) < -4 && gapTo(o) > -24) && r.rnd() < this.lv.aggro * 0.1;
    else if (c.item === 'horn') go = r.cars.some((o) => o !== c && Math.abs(gapTo(o)) < 10) && r.rnd() < this.lv.aggro * 0.06;
    else go = r.rnd() < 0.03;
    if (go) { c.input.item = true; this.wait = this.lv.react + r.rnd(); }
  }
}
