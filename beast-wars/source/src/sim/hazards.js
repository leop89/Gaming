// What the battlefield does to the people on it: pillars that break, and dangers with fair warning.
import { FPS, ARENA } from '../config.js'; import { fieldById, HAZARD, PILLAR } from '../fields.js';
const DT = 1 / FPS;
export class Battlefield {
  constructor(fight, id) {
    this.f = fight; this.def = fieldById(id); this.pillars = []; this.live = []; this.broken = false; this.next = HAZARD.first; this.n = 0; if (!this.def) return;
    for (let i = 0; i < PILLAR.count; i++) { const a = Math.PI / 4 + (i * Math.PI * 2) / PILLAR.count; this.pillars.push({ id: i, x: Math.cos(a) * PILLAR.ring, z: Math.sin(a) * PILLAR.ring, up: true }); }
    for (const x of fight.f) x.grip = this.def.grip;
  }
  // The land never lands the last blow
  harm(b, dmg, v, at) {
    if (b.safe || this.f.phase !== 'fight' || b.st === 'clash') return false; const guarded = b.st === 'guard'; b.hp = Math.max(1, b.hp - dmg * (guarded ? 0.25 : 1));
    if (guarded) { b.stun = Math.max(b.stun, 12); this.f.emit('guarded', { who: b.index, at, kind: 'heavy' }); return true; }
    b.beam = null; b.hitN = (b.hitN || 0) + 1; b.set('air'); b.v = v; b.grounded = false; this.f.freeze = Math.max(this.f.freeze, 7); return true;
  }
  step(live) {
    if (!this.def) return; for (const b of this.f.f) this.touchPillars(b);
    if (live && !this.broken && this.f.f.some((x) => x.hp / x.def.hp < HAZARD.breakAt)) { this.broken = true; this.next = Math.min(this.next, 2.5); this.f.emit('fieldBreak', { name: this.def.name }); }
    if (live && (this.next -= DT) <= 0) { const r = this.broken ? HAZARD.angry : HAZARD.calm; this.next = r[0] + this.f.rand() * (r[1] - r[0]); this.wake(); }
    for (const h of this.live) { h.t++; this.def.hazard === 'wave' ? this.stepWave(h) : this.stepSpot(h); } this.live = this.live.filter((h) => !h.gone);
  }
  wake() {
    const d = this.def, n = d.count[this.broken ? 1 : 0], r = this.f.rand;
    for (let i = 0; i < n; i++) {
      if (d.hazard === 'wave') { const a = r() * Math.PI * 2; this.live.push({ id: ++this.n, t: -i * 46, nx: Math.cos(a), nz: Math.sin(a), at: -ARENA.radius - 1.2, hit: [false, false] }); continue; }
      const who = this.f.f[i % 2], a = r() * 6.283, q = i < 2 ? r() * 1.3 : 2 + r() * 5; let x = who.p.x + Math.cos(a) * q, z = who.p.z + Math.sin(a) * q; const l = Math.hypot(x, z); if (l > ARENA.radius - 1) { x *= (ARENA.radius - 1) / l; z *= (ARENA.radius - 1) / l; }
      this.live.push({ id: ++this.n, t: -i * 11, x, z, r: d.radius });
    }
    this.f.emit('warn', { hazard: d.hazard });
  }
  stepSpot(h) {
    if (h.t === 1) this.f.emit('mark', { h, hazard: this.def.hazard }); if (h.t < HAZARD.warn) return; if (h.t > HAZARD.warn + 26) { h.gone = true; return; } if (h.t === HAZARD.warn) this.f.emit('strike', { at: { x: h.x, y: 0, z: h.z }, hazard: this.def.hazard });
    if (h.t > HAZARD.warn + 9) return; for (const b of this.f.f) { const dx = b.p.x - h.x, dz = b.p.z - h.z, l = Math.hypot(dx, dz) || 1; if (h['hit' + b.index] || l > h.r + b.def.radius * 0.5 || (this.def.hazard !== 'bolt' && b.p.y > 2.4)) continue; h['hit' + b.index] = true; const at = { x: b.p.x, y: b.center, z: b.p.z }; if (this.harm(b, this.def.dmg, { x: (dx / l) * 4, y: 8.5, z: (dz / l) * 4 }, at)) this.f.emit('burned', { who: b.index, at, hazard: this.def.hazard }); }
  }
  stepWave(h) {
    if (h.t < 0) return; if (h.t === 1) this.f.emit('mark', { h, hazard: 'wave' }); if (h.t < HAZARD.warn) return; if (h.t === HAZARD.warn) this.f.emit('strike', { at: { x: h.nx * h.at, y: 0, z: h.nz * h.at }, hazard: 'wave', h });
    h.at += HAZARD.waveSpeed * DT; if (h.at > ARENA.radius + 2) { h.gone = true; return; }
    for (const b of this.f.f) { const q = b.p.x * h.nx + b.p.z * h.nz; if (h.hit[b.index] || Math.abs(q - h.at) > this.def.radius || b.p.y > 0.85) continue; h.hit[b.index] = true; const at = { x: b.p.x, y: b.center, z: b.p.z }; if (this.harm(b, this.def.dmg, { x: h.nx * 8, y: 7, z: h.nz * 8 }, at)) this.f.emit('burned', { who: b.index, at, hazard: 'wave' }); }
  }
  touchPillars(b) {
    for (const p of this.pillars) {
      if (!p.up || b.p.y > PILLAR.height) continue; const dx = b.p.x - p.x, dz = b.p.z - p.z, l = Math.hypot(dx, dz) || 0.001, min = PILLAR.radius + b.def.radius; if (l >= min) continue; const sp = Math.hypot(b.v.x, b.v.z);
      if ((b.st === 'air' || b.st === 'ko') && sp > PILLAR.speed) { const ko = b.st === 'ko'; this.smash(p, b.v); if (!ko && this.f.phase === 'fight') { b.hp = Math.max(1, b.hp - PILLAR.dmg); this.f.other(b).stats.dealt += PILLAR.dmg; this.f.freeze = Math.max(this.f.freeze, 12); this.f.emit('crash', { who: b.index, at: { x: p.x, y: 1.2, z: p.z } }); b.t = 5; } b.v.x *= 0.55; b.v.z *= 0.55; b.v.y = Math.max(b.v.y, 4); continue; }
      const push = Math.min(0.22, min - l); b.p.x += (dx / l) * push; b.p.z += (dz / l) * push; b.clampArena();
    }
  }
  smash(p, v) { p.up = false; this.f.emit('pillar', { id: p.id, at: { x: p.x, y: 1.1, z: p.z }, v: { x: v?.x || 0, z: v?.z || 0 } }); }
  // Anything big that flies through a pillar takes it down
  pierce(x, z, r, v) { for (const p of this.pillars) if (p.up && Math.hypot(x - p.x, z - p.z) < PILLAR.radius + r) { this.smash(p, v); return true; } return false; }
  blocks(x, y, z, r) { return this.pillars.some((p) => p.up && y < PILLAR.height && Math.hypot(x - p.x, z - p.z) < PILLAR.radius + r * 0.5); }
}
