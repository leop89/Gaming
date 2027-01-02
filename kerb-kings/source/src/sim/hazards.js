// Things on the road that belong to the place: rolling snowballs, ghosts, jets of fire. Touching one spins you out.
const KIND = { // r: size of the danger, rate: how fast it crosses, soft: only slows you
  snowball: { r: 2.1, rate: 0.55 }, tumble: { r: 1.4, rate: 0.9, soft: true }, bale: { r: 1.6, rate: 0.5, soft: true }, boulder: { r: 1.9, rate: 0.6 }, ghost: { r: 1.5, rate: 0.75 }, crab: { r: 1.5, rate: 0.6 }, drone: { r: 1.4, rate: 0.85 }, asteroid: { r: 1.9, rate: 0.45 }, orange: { r: 1.9, rate: 0.6 }, paw: { r: 2.6, jet: true }, fire: { r: 1.9, jet: true },
};
export class Hazards {
  constructor(race) { this.race = race; this.list = race.track.hazards.map((h, i) => ({ ...h, ...KIND[h.kind], id: i, d: 0, live: !KIND[h.kind].jet, heat: 0, roll: 0, side: i % 2 ? 1 : -1 })); this.update(0); }
  update(dt) {
    const t = this.race.track, time = Math.max(0, this.race.time);
    for (const h of this.list) {
      const half = t.get('half', h.s) - 0.6;
      if (h.jet) { const c = (time * 0.30 + h.phase * 0.37) % 1; h.heat = c < 0.5 ? 0 : c < 0.62 ? (c - 0.5) / 0.12 * 0.3 : c < 0.94 ? 1 : 0; h.live = h.heat > 0.9; h.d = h.side * half * 0.45 * (Math.floor(time * 0.30 + h.phase * 0.37) % 2 ? 1 : -1); } else { const old = h.d; h.d = Math.sin(time * h.rate + h.phase) * half; h.roll += (h.d - old) / h.r; h.way = Math.sign(h.d - old) || 1; }
      const p = t.point(h.s, h.d); h.x = p.x; h.y = p.y; h.z = p.z; if (!h.live) continue;
      for (const c of this.race.cars) {
        if (c.rescue > 0 || c.y - h.y > 2.2 || Math.hypot(c.x - h.x, c.z - h.z) > h.r + 0.7) continue;
        if (c.comet > 0) { this.race.emit('smash', c, { kind: h.kind, x: h.x, y: h.y, z: h.z }); h.phase += 1.5; continue; }
        if (h.soft) { if (this.race.time - (c.softAt || -9) < 1.2) continue; c.softAt = this.race.time; c.v *= 0.72; c.px += (c.x - h.x) * 2; c.pz += (c.z - h.z) * 2; this.race.emit('smash', c, { kind: h.kind, x: h.x, y: h.y, z: h.z }); } else c.hit(h.kind, null);
      }
    }
  }
}
