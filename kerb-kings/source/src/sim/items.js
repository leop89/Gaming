// Item boxes, pickups, things thrown and things dropped.
import { ITEM, ODDS, BOOST, RACERS, CAR } from '../tune.js';
export const KINDS = Object.keys(ODDS);

export function pick(rank, rnd, field = RACERS) {
  const t = field > 1 ? (rank - 1) / (field - 1) : 0, w = KINDS.map((k) => { const [a, b, c] = ODDS[k]; return t < 0.5 ? a + (b - a) * t * 2 : b + (c - b) * (t - 0.5) * 2; });
  let r = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < KINDS.length; i++) { r -= w[i]; if (r <= 0) return KINDS[i]; }
  return 'nitro';
}

export class Items {
  constructor(race) {
    this.race = race; this.shots = []; this.oils = []; this.next = 1;
    const t = race.track;
    this.boxes = t.boxRows.flatMap((s) => { const h = t.get('half', s); return [-0.66, -0.22, 0.22, 0.66].map((f) => ({ s: t.mod(s), d: f * h, off: 0, ...this.at(s, f * h) })); });
    this.bolts = t.bolts.map(([s, d]) => ({ s: t.mod(s), d, off: 0, ...this.at(s, d) }));
  }
  at(s, d) { const p = this.race.track.point(s, d); return { x: p.x, y: p.y, z: p.z }; }
  update(dt) {
    for (const b of this.boxes) b.off = Math.max(0, b.off - dt);
    for (const b of this.bolts) b.off = Math.max(0, b.off - dt);
    for (const c of this.race.cars) { if (c.rescue > 0) continue; this.collect(c); this.pads(c); this.rollItem(c, dt); }
    this.moveShots(dt); this.checkOil(dt);
  }
  collect(c) {
    const { race } = this;
    for (const b of this.boxes) if (!b.off && Math.abs(b.x - c.x) < 2 && Math.abs(b.z - c.z) < 2 && Math.abs(b.y - c.y) < 2.6) {
      b.off = ITEM.boxBack; race.emit('box', c, { x: b.x, y: b.y, z: b.z });
      if (!c.item && c.roll <= 0 && !c.done) c.roll = ITEM.roll;
    }
    for (const b of this.bolts) if (!b.off && Math.abs(b.x - c.x) < 1.7 && Math.abs(b.z - c.z) < 1.7 && Math.abs(b.y - c.y) < 2) {
      b.off = 9; if (c.bolts < CAR.maxBolts) c.bolts++; race.emit('bolt', c);
    }
  }
  pads(c) {
    if (c.air) return;
    for (const p of this.race.track.pads) if (Math.abs(this.race.track.gap(c.s, p.s)) < p.len / 2 && Math.abs(c.d - p.d) < p.w && (c.padAt !== p || c.boost < 0.4)) { c.padAt = p; c.addBoost(p.w > 6 ? BOOST.leap : BOOST.pad, 'pad'); }
  }
  rollItem(c, dt) {
    if (c.roll <= 0) return;
    c.roll -= dt; if (c.roll > 0) return;
    c.item = this.race.solo ? 'nitro' : pick(c.rank, this.race.rnd, this.race.cars.length); c.count = c.item === 'nitro3' ? 3 : 1; c.itemAge = 0; this.race.emit('item', c, { item: c.item });
  }
  use(c, back) {
    if (!c.item || c.spin > 0 || c.rescue > 0 || c.done) return;
    const k = c.item, { race } = this; if (--c.count <= 0) c.item = null;
    race.emit('use', c, { item: k });
    if (k === 'nitro' || k === 'nitro3') c.addBoost(BOOST.nitro, 'nitro');
    else if (k === 'airbag') c.airbag = ITEM.airbag;
    else if (k === 'comet') { c.comet = ITEM.cometTime; c.endDrift(false); }
    else if (k === 'horn') this.horn(c);
    else if (k === 'oil') this.oils.push({ id: this.next++, ...this.at(c.s, c.d), s: c.s, d: c.d, x: c.x - c.hx * 3.4, z: c.z - c.hz * 3.4, life: ITEM.oilLife, by: c, arm: 0.5 });
    else this.shoot(c, k, back);
  }
  shoot(c, kind, back) {
    const q = back && kind === 'tyre' ? -1 : 1;
    this.shots.push({ id: this.next++, kind, by: c, x: c.x + c.hx * 3 * q, z: c.z + c.hz * 3 * q, y: c.y + 0.5, yaw: c.yaw + (q < 0 ? Math.PI : 0), s: c.s, d: c.d, life: kind === 'tyre' ? ITEM.tyreLife : ITEM.hornetLife, left: ITEM.tyreBounces, age: 0, target: kind === 'hornet' ? this.race.ahead(c) : null });
  }
  horn(c) {
    for (const o of this.race.cars) if (o !== c && Math.hypot(o.x - c.x, o.z - c.z) < ITEM.hornRadius) { const dx = o.x - c.x, dz = o.z - c.z, l = Math.hypot(dx, dz) || 1; if (o.hit('horn', c)) { o.px += dx / l * 12; o.pz += dz / l * 12; } }
    this.shots = this.shots.filter((p) => Math.hypot(p.x - c.x, p.z - c.z) > ITEM.hornRadius || (this.race.emit('pop', null, { x: p.x, y: p.y, z: p.z }), false));
  }
  moveShots(dt) {
    const t = this.race.track;
    for (const p of this.shots) {
      p.life -= dt; p.age += dt; const sp = p.kind === 'tyre' ? ITEM.tyreSpeed : ITEM.hornetSpeed;
      if (p.kind === 'hornet') this.steerHornet(p, dt);
      p.x += Math.sin(p.yaw) * sp * dt; p.z += Math.cos(p.yaw) * sp * dt;
      const q = t.project(p.x, p.z, p.s); p.s = q.s; p.d = q.d; const g = t.ground(p.s, p.d);
      p.y = p.kind === 'hornet' ? Math.max(g, t.height(p.s, p.d)) + 1.3 : (g < -50 ? p.y - 9 * dt : g + 0.45);
      if (p.y < t.height(p.s, p.d) - 9) p.life = 0;
      if (p.kind === 'tyre') this.bounce(p);
      this.strike(p);
    }
    this.shots = this.shots.filter((p) => p.life > 0);
  }
  steerHornet(p, dt) {
    const t = this.race.track, o = p.target; let want;
    if (o && !o.done && t.gap(o.s, p.s) < 26 && t.gap(o.s, p.s) > -8) want = Math.atan2(o.x - p.x, o.z - p.z);
    else { const q = t.point(p.s + 14, t.get('line', p.s + 14)); want = Math.atan2(q.x - p.x, q.z - p.z); }
    const e = Math.atan2(Math.sin(want - p.yaw), Math.cos(want - p.yaw)); p.yaw += Math.max(-5 * dt, Math.min(5 * dt, e));
  }
  bounce(p) {
    const t = this.race.track, lim = (p.d > 0 ? t.get('wallR', p.s) : t.get('wallL', p.s)) - 0.5; if (Math.abs(p.d) < lim) return;
    const side = Math.sign(p.d), ty = t.yaw(p.s), rel = Math.atan2(Math.sin(p.yaw - ty), Math.cos(p.yaw - ty)), q = t.point(p.s, side * (lim - 0.1));
    p.yaw = ty - rel; p.x = q.x; p.z = q.z; p.d = side * lim; p.left--; this.race.emit('bounce', null, { x: p.x, y: p.y, z: p.z }); if (p.left < 0) { p.life = 0; this.race.emit('pop', null, { x: p.x, y: p.y, z: p.z }); }
  }
  strike(p) {
    for (const c of this.race.cars) {
      if ((c === p.by && p.age < 0.6) || c.rescue > 0 || p.life <= 0) continue;
      if (Math.hypot(c.x - p.x, c.z - p.z) < 1.9 && Math.abs(c.y - p.y) < 2.6) { c.hit(p.kind, p.by); p.life = 0; this.race.emit('pop', c, { x: p.x, y: p.y, z: p.z }); }
    }
  }
  checkOil(dt) {
    for (const o of this.oils) {
      o.life -= dt; o.arm -= dt;
      for (const c of this.race.cars) if (o.life > 0 && !c.air && !c.rescue && (c !== o.by || o.arm <= 0) && Math.hypot(c.x - o.x, c.z - o.z) < 1.9) { c.hit('oil', o.by); o.life = 0; }
    }
    this.oils = this.oils.filter((o) => o.life > 0);
  }
}
