// How apes hunt and hurt: rocks, shockwaves, stomps, choosing a target, hunting in packs.
import * as THREE from 'three';
import { sfx, apeSfx } from './sound.js';
import { live } from './state.js';
import { clamp, rand, lerp, $ } from './core.js';
import { camera } from './render.js';
import { canvasTex } from './textures.js';
import { diff } from './settings.js';
import { world, enemies, effects, player, blocked, raycastWorld } from './world.js';
import { play, BLOOD_MATS, BLOOD_GEO } from './ape_body.js';
import { hurtAlly, citizenCry } from './citizens.js';
import { moveEnemy, turnToward } from './grenades.js';
import { hitBarrel, dustPuff, debris, spark } from './effects.js';
import { hurtPlayer } from './guns.js';
import { showMessage } from './hud.js';

const ROCK_GEO = new THREE.DodecahedronGeometry(1, 0);
const ROCK_MAT = new THREE.MeshStandardMaterial({ color: 0x6a604c, roughness: 0.95, flatShading: true });
export function throwRock(e, big, tg = player) {
  const s = e.sizeK,
    fwd = new THREE.Vector3(Math.sin(e.yaw), 0, Math.cos(e.yaw));
  const from = new THREE.Vector3(e.x, e.y + e.T.height * 1.25, e.z).addScaledVector(fwd, 0.35 * s);
  const d = Math.hypot(tg.x - from.x, tg.z - from.z),
    fly = clamp(d / 15, 0.45, 1.5);
  const err = (1.15 - diff().acc) * 2.4 + (big ? 0.7 : 0.5) + d * 0.05; // harder to hit you from far away
  const lead = fly * 0.55;
  const tgt = new THREE.Vector3(tg.x + (tg.vx || 0) * lead + rand(-err, err), (tg.y || 0) + 1.0, tg.z + (tg.vz || 0) * lead + rand(-err, err));
  const G = 14,
    vel = new THREE.Vector3((tgt.x - from.x) / fly, (tgt.y - from.y + 0.5 * G * fly * fly) / fly, (tgt.z - from.z) / fly);
  const r = big ? 0.42 : 0.14;
  const m = new THREE.Mesh(ROCK_GEO, ROCK_MAT);
  m.scale.set(r, r * 0.8, r * 0.9);
  m.castShadow = true;
  m.position.copy(from);
  world.add(m);
  const D = big ? e.T.rockDmg : e.T.rockDmg || [4, 6];
  live.rocks.push({
    obj: m,
    pos: from,
    vel,
    r,
    dmg: Math.round(rand(D[0], D[1])),
    big,
    life: 4,
    spin: new THREE.Vector3(rand(-9, 9), rand(-9, 9), rand(-9, 9)),
  });
  apeSfx.grunt(d, e.sizeK, e);
  sfx.whoosh();
}
export function updateRocks(dt) {
  for (let i = live.rocks.length - 1; i >= 0; i--) {
    const k = live.rocks[i];
    k.life -= dt;
    k.vel.y -= 14 * dt;
    const step = k.vel.clone().multiplyScalar(dt),
      len = step.length(),
      dir = step.clone().divideScalar(len || 1);
    let end = false;
    const pp = k.pos.clone().add(step);
    if (Math.hypot(pp.x - player.x, pp.z - player.z) < 0.45 + k.r && pp.y > player.y - 0.1 && pp.y < player.y + player.eye + 0.25) {
      live.dmgSrc = 'rock';
      hurtPlayer(k.dmg, k.pos.x - k.vel.x, k.pos.z - k.vel.z);
      live.dmgSrc = 'other';
      live.shake = Math.max(live.shake, k.big ? 0.8 : 0.35);
      end = true;
    }
    if (!end)
      for (const a of live.allies)
        if (!a.dead && Math.hypot(pp.x - a.x, pp.z - a.z) < 0.45 + k.r && pp.y < 1.9) {
          hurtAlly(a, k.dmg);
          end = true;
          break;
        }
    const wh = !end && raycastWorld(k.pos, dir, len);
    if (wh || pp.y < k.r * 0.6 || k.life <= 0) end = true;
    if (end) {
      const at = wh ? k.pos.clone().addScaledVector(dir, wh.t) : pp;
      dustPuff(at, 0x7a6a50);
      debris(at, 0x6a604c, k.big ? 10 : 4, 3);
      sfx.thud(Math.hypot(at.x - player.x, at.z - player.z), k.big, at);
      if (k.big) {
        const dd = Math.hypot(at.x - player.x, at.z - player.z);
        if (dd < 2.2 && dd > 0.6) {
          live.dmgSrc = 'rock';
          hurtPlayer(Math.round(k.dmg * 0.5 * (1 - dd / 2.2)), at.x, at.z);
          live.dmgSrc = 'other';
        }
      }
      if (wh && wh.box && wh.box.kind === 'barrel') hitBarrel(wh.box.ref, 20);
      world.remove(k.obj);
      live.rocks.splice(i, 1);
      continue;
    }
    k.pos.copy(pp);
    k.obj.position.copy(pp);
    k.obj.rotation.x += k.spin.x * dt;
    k.obj.rotation.y += k.spin.y * dt;
    k.obj.rotation.z += k.spin.z * dt;
  }
}
// ---- SUBJECT ZERO's ground slam: a shockwave you can jump over ----
const RING_MAT = new THREE.MeshBasicMaterial({ color: 0xc8b898, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
export function shockwave(e) {
  const R = 6.5,
    d = Math.hypot(player.x - e.x, player.z - e.z);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.2, 40), RING_MAT.clone());
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(e.x, 0.15, e.z);
  world.add(ring);
  effects.push({ obj: ring, life: 0.6, max: 0.6, kind: 'ring', grow: R });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    dustPuff(new THREE.Vector3(e.x + Math.cos(a) * 2.2, 0.3, e.z + Math.sin(a) * 2.2), 0x8a7a60);
  }
  sfx.boom(d, new THREE.Vector3(e.x, 0, e.z));
  live.shake = Math.max(live.shake, clamp(1.4 - d / 14, 0.2, 1));
  if (d < R && player.y < 0.35) {
    live.dmgSrc = 'slam';
    hurtPlayer(Math.round(lerp(26, 8, d / R)), e.x, e.z);
    live.dmgSrc = 'other';
    const k = (9 * (1 - d / R)) / (d || 1);
    player.vx += (player.x - e.x) * k;
    player.vz += (player.z - e.z) * k;
  } else if (d < R) showMessage('Nice jump!', 1.2);
  for (const a of live.allies) {
    const da = Math.hypot(a.x - e.x, a.z - e.z);
    if (!a.dead && da < R) hurtAlly(a, Math.round(lerp(30, 10, da / R)), e);
  }
}
export function bloodPool(x, z, s) {
  const m = new THREE.Mesh(BLOOD_GEO, BLOOD_MATS[Math.floor(Math.random() * 3)]);
  m.rotation.set(-Math.PI / 2, 0, rand(0, 6));
  m.receiveShadow = true;
  m.position.set(x, 0.025, z);
  world.add(m);
  effects.push({ obj: m, life: 1e9, max: 1e9, kind: 'pool', grow: 1.9 * s, t: 0 });
}
export function landingSpot(e) {
  const dx = player.x - e.x,
    dz = player.z - e.z,
    d = Math.hypot(dx, dz) || 1;
  for (const a of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 3.14]) {
    const c = Math.cos(a),
      s = Math.sin(a),
      nx = (dx * c - dz * s) / d,
      nz = (dx * s + dz * c) / d;
    for (let r = 1; r < 7; r += 0.5) {
      const x = e.x + nx * r,
        z = e.z + nz * r;
      if (!blocked(x, z, e.T.radius + 0.1)) return [x + nx * 0.6, z + nz * 0.6];
    }
  }
  return [e.x + 2, e.z + 2];
}
// who is this chimp going for? you, or a citizen who's closer (or who just shot at it)
export function chimpTarget(e, dt) {
  if (e.state === 'idle' || !live.allies.length) return player;
  e.tgT = (e.tgT || 0) - dt;
  // a chimp that can't get its hands on a citizen (they keep running, or they're far from you) turns on you instead
  e.ignoreAllyT = (e.ignoreAllyT || 0) - dt;
  if (e.tg && e.tg.ally) {
    e.chaseT = (e.chaseT || 0) + dt;
    if (e.chaseT > 9 || Math.hypot(e.tg.x - player.x, e.tg.z - player.z) > 55) {
      e.forceTg = null;
      e.ignoreAllyT = 6;
      e.chaseT = 0;
      e.tgT = 0;
    }
  }
  if (e.ignoreAllyT > 0) {
    if (e.tg !== player) {
      e.path = null;
      e.pathT = 0;
    }
    e.tg = player;
    return player;
  }
  if (e.tgT <= 0 || !e.tg || e.tg.dead) {
    e.tgT = rand(0.8, 1.4);
    let best = player,
      bd = Math.hypot(player.x - e.x, player.z - e.z) * 0.85; // a little keener on you
    for (const a of live.allies)
      if (!a.dead) {
        // ...but a citizen the pack is already on is the easiest meat (up to three of them)
        const on = packOn(a) - (e.tg === a ? 1 : 0);
        if (on >= 3) continue;
        if (Math.hypot(a.x - player.x, a.z - player.z) > 45) continue; // the citizens around you
        const d = Math.hypot(a.x - e.x, a.z - e.z) - Math.min(2, on) * 3;
        if (d < bd) {
          bd = d;
          best = a;
        }
      }
    if (e.forceTg && !e.forceTg.dead && Math.hypot(e.forceTg.x - e.x, e.forceTg.z - e.z) < bd + 8) best = e.forceTg;
    if (best !== e.tg) {
      e.path = null;
      e.pathT = 0;
      if (best !== player && best.ally) rallyPack(e, best);
    }
    e.tg = best;
  }
  return e.tg;
}
// ---- pack hunting: chimps gang up on one citizen, surround him and take turns going in ----
// never more than three chimps on one person: the rest hang back and wait their turn
export function hasSlot(e, tg) {
  // first come, first served: three slots per person
  const S = tg.slots || (tg.slots = new Set());
  for (const o of S) if (o.tg !== tg || o.state === 'dead' || o.state === 'idle') S.delete(o);
  if (e.T.boss) {
    S.add(e);
    return true;
  } // the boss always gets in...
  if (S.has(e)) {
    if (S.size <= 3) return true;
    S.delete(e);
    return false;
  } // ...and bumps a chimp out
  if (S.size < 3) {
    S.add(e);
    return true;
  }
  return false;
}
export function holdBack(e, tg, d, dx, dz, dt) {
  // circle at a distance, hooting, until a slot opens
  e.atk = false;
  e.holding = true;
  const want = 10,
    sx = (-dz / d) * e.circ,
    sz = (dx / d) * e.circ,
    rad = d < want - 1.5 ? -1 : d > want + 2.5 ? 1 : 0;
  if (rad > 0 && !e.sees) {
    e.pathT -= dt;
    if (e.pathT <= 0 || !e.path) {
      e.path = [[tg.x, tg.z]];
      e.pathT = 0.8;
    }
    if (e.path && e.path.length) {
      while (e.path.length && Math.hypot(e.path[0][0] - e.x, e.path[0][1] - e.z) < 0.6) e.path.shift();
      if (e.path.length) {
        const mx = e.path[0][0] - e.x,
          mz = e.path[0][1] - e.z,
          ml = Math.hypot(mx, mz) || 1;
        moveEnemy(e, mx / ml, mz / ml, e.T.run * 0.6 * dt);
        turnToward(e, Math.atan2(mx, mz), dt * 6);
        play(e, 'run', 0.2);
        e.actions.run.timeScale = 0.8;
        return;
      }
    }
  }
  moveEnemy(e, sx * 0.6 + (dx / d) * rad, sz * 0.6 + (dz / d) * rad, 1.6 * dt);
  turnToward(e, Math.atan2(dx, dz), dt * 5);
  play(e, 'walk', 0.25);
  e.actions.walk.timeScale = 0.8;
  e.hootT -= dt;
  if (e.hootT <= 0) {
    e.hootT = rand(5, 9);
    apeSfx.hoot(Math.hypot(player.x - e.x, player.z - e.z), e.sizeK, e);
  }
}
export function packOn(tg) {
  let n = 0;
  for (const o of enemies) if (o.tg === tg && o.state !== 'dead' && o.state !== 'idle') n++;
  return n;
}
export function attackersOn(tg) {
  let n = 0;
  for (const o of enemies) if (o.atk && o.tg === tg && o.state !== 'dead') n++;
  return n;
}
function rallyPack(e, a) {
  // a war cry: the others nearby pile in on the same citizen
  if (e.rallyT > live.elapsed) return;
  e.rallyT = live.elapsed + 6;
  let n = 0,
    idleN = 0;
  for (const o of enemies) {
    if (o === e || o.state === 'dead' || o.T.boss || o.perch || n >= 2 || (o.state === 'idle' && idleN >= 1)) continue;
    const dd = Math.hypot(o.x - e.x, o.z - e.z);
    if (dd > 16) continue;
    if (o.tg && o.tg !== player && !o.tg.dead && o.tg !== a) continue;
    o.forceTg = a;
    o.tgT = 0;
    n++;
    if (o.state === 'idle' && !(o.pendingAlert > 0)) {
      o.pendingAlert = rand(0.3, 0.9);
      o.noChain = true;
      idleN++;
    }
  }
  if (n) apeSfx.scream(Math.hypot(player.x - e.x, player.z - e.z), e.sizeK, e);
}
export function miniStomp(e, R) {
  // a chimp rears up and pounds the ground with both fists
  const d = Math.hypot(player.x - e.x, player.z - e.z),
    s = e.sizeK;
  impactFx(e, e.x, e.z, R, true);
  if (d < R && Math.abs(player.y - e.y) < 0.35) {
    live.dmgSrc = 'chimp';
    hurtPlayer(Math.round(lerp(e.T.dmg[1] * 1.1, e.T.dmg[0], d / R)), e.x, e.z);
    live.dmgSrc = 'other';
    const k = (5 * (1 - d / R)) / (d || 1);
    player.vx += (player.x - e.x) * k;
    player.vz += (player.z - e.z) * k;
    player.vy = Math.max(player.vy, 2.2);
  }
  for (const a of live.allies) {
    const da = Math.hypot(a.x - e.x, a.z - e.z);
    if (!a.dead && da < R) {
      hurtAlly(a, Math.round(lerp(e.T.dmg[1], e.T.dmg[0] * 0.7, da / R)), e);
      knockBack(a, (a.x - e.x) / (da || 1), (a.z - e.z) / (da || 1), 1.8 * (1 - da / R) + 0.4);
      if (!a.dead) {
        a.pain = 0.7;
        play(a, 'hit', 0.05);
      }
    }
  }
}
// the impact of a stomp or a bash: shock ring, a crack in the pavement, flying grit, dust, a boom and a camera jolt
let CRACK_TEX = null;
function crackTex() {
  if (CRACK_TEX) return CRACK_TEX;
  return (CRACK_TEX = canvasTex(256, (g, S) => {
    g.clearRect(0, 0, S, S);
    g.strokeStyle = 'rgba(20,18,16,0.85)';
    g.lineCap = 'round';
    for (let k = 0; k < 9; k++) {
      let x = S / 2,
        y = S / 2,
        a = (k / 9) * Math.PI * 2 + Math.random() * 0.4;
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(x, y);
      for (let j = 0; j < 7; j++) {
        a += (Math.random() - 0.5) * 0.9;
        const l = 8 + Math.random() * 14;
        x += Math.cos(a) * l;
        y += Math.sin(a) * l;
        g.lineWidth = Math.max(1, 5 - j * 0.7);
        g.lineTo(x, y);
      }
      g.stroke();
    }
    const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, 40);
    gr.addColorStop(0, 'rgba(25,22,18,0.6)');
    gr.addColorStop(1, 'rgba(25,22,18,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
  }));
}
export function impactFx(e, x, z, R, big) {
  const d = Math.hypot(player.x - x, player.z - z),
    s = e.sizeK;
  for (const [r0, r1, life, grow] of big
    ? [
        [0.3, 0.55, 0.55, R * 2.4],
        [0.5, 0.62, 0.8, R * 1.6],
      ]
    : [[0.25, 0.45, 0.4, R * 1.8]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 40), RING_MAT.clone());
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.08, z);
    world.add(ring);
    effects.push({ obj: ring, life, max: life, kind: 'ring', grow });
  }
  const crack = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: crackTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }),
  );
  crack.rotation.x = -Math.PI / 2;
  crack.rotation.z = Math.random() * 6.28;
  crack.position.set(x, 0.02, z);
  crack.scale.setScalar((big ? 2.6 : 1.5) * s);
  world.add(crack);
  effects.push({ obj: crack, life: 7, max: 7, kind: 'fade' });
  const n = big ? 12 : 6;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    dustPuff(new THREE.Vector3(x + Math.cos(a) * (big ? 1.1 : 0.6) * s, 0.25, z + Math.sin(a) * (big ? 1.1 : 0.6) * s), 0x9a9286);
  }
  spark(new THREE.Vector3(x, 0.15, z), 0x8a8478, big ? 18 : 10, big ? 6 : 4.5);
  sfx.thud(d, true, e);
  apeSfx.attack(d, s, e);

  live.shake = Math.max(live.shake, clamp((big ? 1.1 : 0.7) - d / 16, 0, big ? 0.9 : 0.6));
}
export function knockBack(a, nx, nz, dist) {
  // shove a citizen away from the blow: a quick stagger over a third of a second, not a jump
  const v = (Math.min(dist, 1.2) * 2) / 0.45;
  a.kb = { vx: nx * v, vz: nz * v, t: 0.45 };
}
export function applyKnock(a, dt) {
  const K = a.kb,
    k = Math.max(0, K.t / 0.45),
    sx = K.vx * k * dt,
    sz = K.vz * k * dt;
  if (!blocked(a.x + sx, a.z, 0.38)) a.x += sx;
  if (!blocked(a.x, a.z + sz, 0.38)) a.z += sz;
  K.t -= dt;
  if (K.t <= 0) a.kb = null;
  a.obj.position.set(a.x, 0, a.z);
}
// a word that pops up over a chimp when it starts a big attack
// a chimp is going in on a citizen: they scream for help, a marker pops over them, the radar flashes and (now and then) the HUD calls it
let citAlertT = 0;
export const STATS = { attacks: 0, alerts: 0, citKilled: 0, citShot: 0, saves: 0 };
export function citizenAttacked(a, e) {
  a.attackedT = 4;
  citizenCry(a);
  STATS.attacks++;
  if ((a.helpT || 0) < live.elapsed) {
    a.helpT = live.elapsed + 2.5;
  }
  const d = Math.hypot(a.x - player.x, a.z - player.z);
  if (d < 60 && citAlertT <= 0) {
    citAlertT = 7;
    STATS.alerts++;
    const ang = Math.atan2(-(a.x - player.x), -(a.z - player.z)) - player.yaw,
      rel = Math.atan2(Math.sin(ang), Math.cos(ang));
    const where = Math.abs(rel) < 0.6 ? 'AHEAD' : Math.abs(rel) > 2.4 ? 'BEHIND YOU' : rel > 0 ? 'ON YOUR LEFT' : 'ON YOUR RIGHT';
    const el = $('citAlert');
    if (el) {
      el.innerHTML = `<b>CITIZEN UNDER ATTACK</b><span>${where} · ${Math.round(d)} m</span>`;
      el.className = 'show';
      clearTimeout(citizenAttacked.t);
      citizenAttacked.t = setTimeout(() => (el.className = ''), 2600);
    }
  }
}
const HELP_TEX = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(220,30,30,0.95)';
  g.beginPath();
  g.moveTo(64, 120);
  g.lineTo(18, 40);
  g.arc(64, 44, 46, Math.PI * 0.85, Math.PI * 0.15);
  g.closePath();
  g.fill();
  g.strokeStyle = '#fff';
  g.lineWidth = 6;
  g.stroke();
  g.fillStyle = '#fff';
  g.font = '900 64px Arial';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('!', 64, 46);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();
const HELP_MARKS = [];
export function updateHelpMarkers(dt) {
  // red "!" over citizens being attacked, seen through buildings and crowds
  citAlertT -= dt;
  let n = 0;
  for (const a of live.allies) {
    if (a.dead || !(a.attackedT > 0)) continue;
    a.attackedT -= dt;
    if (Math.hypot(a.x - player.x, a.z - player.z) > 70) continue;
    let m = HELP_MARKS[n];
    if (!m) {
      m = new THREE.Sprite(new THREE.SpriteMaterial({ map: HELP_TEX, depthTest: false, depthWrite: false, transparent: true, fog: false }));
      m.renderOrder = 999;
      m.scale.set(0.7, 0.7, 1);
      world.add(m);
      HELP_MARKS.push(m);
    }
    const pulse = 1 + Math.sin(live.elapsed * 10) * 0.12,
      dd = Math.hypot(a.x - player.x, a.z - player.z),
      k = Math.max(1, dd / 14);
    m.visible = true;
    m.position.set(a.x, 2.55 + 0.2 * k, a.z);
    m.scale.set(0.85 * k * pulse, 0.85 * k * pulse, 1);
    m.material.opacity = Math.min(1, a.attackedT * 1.5);
    n++;
  }
  for (let i = n; i < HELP_MARKS.length; i++) HELP_MARKS[i].visible = false;
}
export function callout(e, text) {
  if (CALLOUTS.length > 1 || Math.hypot(e.x - player.x, e.z - player.z) > 14) return; // only warn about the ones that can reach you
  const el = document.createElement('div');
  el.className = 'callout';
  el.textContent = text;
  $('hud').appendChild(el);
  CALLOUTS.push({ el, e, t: e.ally ? 1.4 : 0.9 });
}
export const CALLOUTS = [],
  _cv = new THREE.Vector3();
export function updateCallouts(dt) {
  for (let i = CALLOUTS.length - 1; i >= 0; i--) {
    const c = CALLOUTS[i];
    c.t -= dt;
    _cv.set(c.e.x, (c.e.y || 0) + c.e.T.height * (c.e.ally ? 1.55 : 1.15) + (0.9 - c.t) * 0.6, c.e.z).project(camera);
    const vis = _cv.z < 1 && c.t > 0; // (citizens' HELP! sits higher than the chimp's BASH!/STOMP!)
    c.el.style.display = vis ? 'block' : 'none';
    if (vis) {
      c.el.style.left = ((_cv.x + 1) / 2) * innerWidth + 'px';
      c.el.style.top = ((1 - _cv.y) / 2) * innerHeight + 'px';
      c.el.style.opacity = Math.min(1, c.t * 3);
    }
    if (c.t <= 0) {
      c.el.remove();
      CALLOUTS.splice(i, 1);
    }
  }
}
