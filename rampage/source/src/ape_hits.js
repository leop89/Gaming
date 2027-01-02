// Where a bullet meets an ape.
import { goLimp } from './ragdoll.js';
import * as THREE from 'three';
import { apeSfx } from './sound.js';
import { live } from './state.js';
import { clamp, rand } from './core.js';
import { player, enemies, items, blocked } from './world.js';
import { spawnEnemy, LED_BLINK, alertChimp } from './ape_body.js';
import { allyHitting } from './citizens.js';
import { spawnItem } from './items.js';
import { showMessage } from './hud.js';

export function chimpHit(e, dmg, head) {
  const T = e.T;
  if (allyHitting) {
    e.forceTg = allyHitting;
    e.tgT = 0;
  }
  if (e.state === 'idle') alertChimp(e, Math.hypot(player.x - e.x, player.z - e.z) < 9);
  if (!T.boss && !['lunge', 'leap', 'bash', 'stomp'].includes(e.state) && (head || dmg > 14 || Math.random() < 0.35)) {
    e.pain = 0.22;
    apeSfx.hurt(Math.hypot(player.x - e.x, player.z - e.z), e.sizeK, e);
  }
  if (T.boss && !e.enraged && e.hp < e.maxHp / 2) {
    e.enraged = true;
    showMessage('SUBJECT ZERO is enraged — and calling for help!', 3.5);
    apeSfx.roar(Math.hypot(player.x - e.x, player.z - e.z), e);
    for (const [x, z] of [
      [17, 9.5],
      [55, 9.5],
    ]) {
      const c = spawnEnemy('c', x, z);
      c.pendingAlert = 0.6;
      live.totalEnemies++;
    }
  }
}
/** Somewhere to drop a pickup: beside the body, not inside it or anything else. */
function clearGround(e) {
  const bodies = enemies.filter(o => o !== e && Math.hypot(o.x - e.x, o.z - e.z) < 4);
  let best = null;
  for (let i = 0; i < 14; i++) {
    const a = rand(0, 6.28),
      d = e.T.radius + rand(0.7, 1.5),
      x = e.x + Math.sin(a) * d,
      z = e.z + Math.cos(a) * d;
    if (blocked(x, z, 0.5)) continue;
    const room = Math.min(9, ...bodies.map(o => Math.hypot(o.x - x, o.z - z) - o.T.radius), ...items.map(o => Math.hypot(o.x - x, o.z - z) - 0.5));
    if (!best || room > best.room) best = { room, x, z };
    if (room > 0.7) break;
  }
  return best ? [best.x, best.z] : [e.x, e.z];
}
export function chimpDie(e) {
  e.deadT = 0;
  e.rollDir = Math.random() < 0.5 ? -1 : 1;
  e.hop = 0;
  if (e.atk) {
    e.atk = false;
  }
  if (e.seg) e.seg = null;
  goLimp(e, Math.sin(e.yaw) * (e._spd || 0), Math.cos(e.yaw) * (e._spd || 0), e.blow);
  apeSfx.die(Math.hypot(player.x - e.x, player.z - e.z), e.sizeK, e);
  if (e.T.boss) {
    showMessage('SUBJECT ZERO IS DOWN!', 3);
  } else if ((e.T.tier || 2) >= 3 && Math.random() < 0.6)
    spawnItem('armor', ...clearGround(e), true); // the big ones drop a body shield
  else if (Math.random() < (e.T.tier === 1 ? 0.25 : 0.55)) {
    const r = Math.random();
    spawnItem(r < 0.55 ? 'ammo' : r < 0.85 ? 'health' : 'armor', ...clearGround(e), true);
  }
}
// ray vs capsule (segment A-B, radius r): distance along the ray, or -1
const _ca = new THREE.Vector3(),
  _cb = new THREE.Vector3(),
  _cu = new THREE.Vector3(),
  _cw = new THREE.Vector3(),
  _cp = new THREE.Vector3();
function rayCapsule(o, d, A, B, r) {
  _cu.subVectors(B, A);
  _cw.subVectors(o, A);
  const b = d.dot(_cu),
    c = _cu.dot(_cu),
    dd = d.dot(_cw),
    e = _cu.dot(_cw),
    den = c - b * b;
  let u = den > 1e-8 ? (e - b * dd) / den : 0;
  u = c > 1e-8 ? clamp(u, 0, 1) : 0;
  _cp.copy(A).addScaledVector(_cu, u);
  const t = Math.max(0, _cw.subVectors(_cp, o).dot(d));
  const dist = _cw.copy(o).addScaledVector(d, t).distanceTo(_cp);
  if (dist > r) return -1;
  return Math.max(0.01, t - Math.sqrt(r * r - dist * dist));
}
const _hpv = new THREE.Vector3(),
  _pv = new THREE.Vector3(),
  _nv = new THREE.Vector3(),
  _gv = new THREE.Vector3();
export function chimpHitT(e, o, d) {
  const s = e.sizeK;
  let best = null;
  const th = chimpHeadT(e, o, d);
  if (th > 0) best = { t: th, head: true };
  if (e.pelvis && e.neckB) {
    e.pelvis.getWorldPosition(_pv);
    e.neckB.getWorldPosition(_nv);
    const cand = [
      [_pv, _nv, 0.3 * s],
      [_nv, _gv.set(_nv.x, e.y + 0.05, _nv.z), 0.17 * s],
    ];
    for (const [A, B, r] of cand) {
      const t = rayCapsule(o, d, A, B, r);
      if (t > 0 && (!best || t < best.t)) best = { t, head: false };
    }
    const t2 = rayCapsule(o, d, _pv, _ca.set(_pv.x, e.y + 0.05, _pv.z), 0.17 * s);
    if (t2 > 0 && (!best || t2 < best.t)) best = { t: t2, head: false };
  } else {
    const t = rayCapsule(o, d, _ca.set(e.x, e.y + 0.2, e.z), _cb.set(e.x, e.y + e.T.height, e.z), e.T.radius);
    if (t > 0 && (!best || t < best.t)) best = { t, head: false };
  }
  return best;
}
// head hit test: a sphere round the head bone
const _hp = new THREE.Vector3();
function chimpHeadT(e, o, dir) {
  if (!e.head) return -1;
  e.head.getWorldPosition(_hp);
  _hp.y += 0.02 * e.sizeK;
  const r = 0.15 * e.sizeK,
    ox = o.x - _hp.x,
    oy = o.y - _hp.y,
    oz = o.z - _hp.z;
  const b = ox * dir.x + oy * dir.y + oz * dir.z,
    c = ox * ox + oy * oy + oz * oz - r * r,
    disc = b * b - c;
  if (disc < 0) return -1;
  const t = -b - Math.sqrt(disc);
  return t > 0 ? t : -1;
}
// ---- chimp voices (synthesised: breathy hoots that build into screams) ----
export function updateWorldFx(dt) {
  LED_BLINK.value = Math.sin(live.elapsed * 4.4) > 0.6 ? 1 : 0.03;
}

let coverPts = [];
