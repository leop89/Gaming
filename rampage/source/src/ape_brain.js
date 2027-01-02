// What an ape decides to do, moment to moment.
import { keepShape } from './ape_looks.js';
import * as THREE from 'three';
import { sfx, apeSfx } from './sound.js';
import { live } from './state.js';
import { PLAYER_R, START_GRACE, clamp, rand, lerp } from './core.js';
import { diff } from './settings.js';
import { player, blocked, lineOfSight } from './world.js';
import { play, freeSpot, chimpSpeedK, playSeg, segTime, alertChimp } from './ape_body.js';
import { hurtAlly } from './citizens.js';
import {
  throwRock,
  shockwave,
  bloodPool,
  landingSpot,
  chimpTarget,
  hasSlot,
  holdBack,
  attackersOn,
  miniStomp,
  impactFx,
  knockBack,
  citizenAttacked,
  callout,
} from './ape_attacks.js';
import { canNotice, moveEnemy, turnToward } from './grenades.js';
import { dustPuff } from './effects.js';
import { hurtPlayer } from './guns.js';

// ---- the chimp brain ----
// One small function per state of mind. `s` carries what was worked out this moment: who it is after, how far, how fast it can go.
const STATES = {
  idle(e, dt, { T, s, dx, dz, d }) {
    if (e.pendingAlert > 0) {
      e.pendingAlert -= dt;
      if (e.pendingAlert <= 0) {
        alertChimp(e);
        return;
      }
    }
    if (!e.perch && !T.boss) {
      // forage: amble between spots near home
      e.wanderT -= dt;
      if (e.wanderT <= 0) {
        e.wanderT = rand(5, 11);
        for (let i = 0; i < 5; i++) {
          const a = rand(0, 6.28),
            r = rand(1.5, 5),
            x = e.home.x + Math.cos(a) * r,
            z = e.home.z + Math.sin(a) * r;
          if (!blocked(x, z, T.radius)) {
            e.wtx = x;
            e.wtz = z;
            break;
          }
        }
      }
      if (e.wtx !== undefined) {
        const ddx = e.wtx - e.x,
          ddz = e.wtz - e.z,
          dd = Math.hypot(ddx, ddz);
        if (dd > 0.35) {
          moveEnemy(e, ddx / dd, ddz / dd, T.walk * dt);
          turnToward(e, Math.atan2(ddx, ddz), dt * 2.5);
          play(e, 'walk', 0.3);
          e.actions.walk.timeScale = 0.9;
        } else {
          e.wtx = undefined;
          play(e, 'idle', 0.4);
        }
      } else play(e, 'idle', 0.4);
    } else play(e, 'idle', 0.4);
    if (e.baseYaw === undefined) e.baseYaw = e.yaw;
    // a pant-hoot now and then: you hear them in the jungle before you see them
    e.hootT -= dt;
    if (e.hootT <= 0) {
      e.hootT = rand(14, 30);
      if (d < 40) apeSfx.hoot(d, s, e);
    }
    const noticing = e.sees && live.levelTime > START_GRACE && canNotice(e, dx, dz, d);
    e.suspicion = clamp((e.suspicion || 0) + (noticing ? dt * (d < 12 ? 2.0 : 1.0) * (player.crouch ? 0.55 : 1) * diff().notice : -dt * 0.4), 0, 1);
    if (e.suspicion >= 1) alertChimp(e);
  },
  display(e, dt, { T, face }) {
    face(4);
    if (e.segDone === 'alert' || !e.actions.display) {
      e.segDone = null;
      e.state = T.thrower && !e.melee ? 'throw' : e.perch ? 'leap' : 'chase';
      e.rockCool = rand(0.2, 0.7);
    }
  },
  leap(e, dt, { T, s, d }) {
    if (!e.leap) {
      const [lx, lz] = landingSpot(e);
      e.leap = { x0: e.x, z0: e.z, y0: e.y, x1: lx, z1: lz, t: 0, T: 0.75 };
      play(e, 'run', 0.1);
      apeSfx.scream(d, s, e);
      e.leapYaw = Math.atan2(lx - e.x, lz - e.z);
    }
    const L = e.leap;
    L.t += dt;
    const k = Math.min(1, L.t / L.T);
    e.x = lerp(L.x0, L.x1, k);
    e.z = lerp(L.z0, L.z1, k);
    e.y = L.y0 * (1 - k) + Math.sin(Math.PI * k) * 1.1 * s;
    e.obj.rotation.x = lerp(-0.3, 0.3, k);
    turnToward(e, e.leapYaw ?? e.yaw, dt * 12);
    if (k >= 1) {
      e.y = 0;
      e.perch = 0;
      e.leap = null;
      e.obj.rotation.x = 0;
      dustPuff(new THREE.Vector3(e.x, 0.1, e.z), 0x7a6a50);
      sfx.thud(d, false, e);
      e.state = 'chase';
      if (T.thrower) e.melee = true;
    }
  },
  chase(e, dt, { T, s, tg, tgP, dx, dz, d, spdK, face }) {
    if (!hasSlot(e, tg)) {
      holdBack(e, tg, d || 1, dx, dz, dt);
      return;
    }
    e.holding = false;
    if (T.thrower && !e.melee && d > 7) {
      e.state = 'throw';
      return;
    }
    if (tgP && player.y > 1.3 && d < 22 && !T.boss) {
      e.state = 'throw';
      e.upThrow = true;
      return;
    }
    if (T.boss && e.sees && d > 10 && e.rockCool <= 0) {
      e.state = 'throw';
      return;
    }
    e.rockCool -= dt;
    e.slamCool -= dt;
    let tx = tg.x,
      tz = tg.z;
    const direct = e.sees && d < 14;
    if (!direct) {
      e.pathT -= dt;
      if (e.pathT <= 0 || !e.path) {
        e.path = [[tg.x, tg.z]];
        e.pathT = rand(0.45, 0.8);
      }
      if (e.path && e.path.length) {
        while (e.path.length && Math.hypot(e.path[0][0] - e.x, e.path[0][1] - e.z) < 0.6) e.path.shift();
        if (e.path.length) {
          tx = e.path[0][0];
          tz = e.path[0][1];
        }
        e.noPathT = 0;
      } else if (!e.path) {
        // can't get to you (a wall in the way): calm down after a bit
        e.noPathT += dt;
        play(e, 'idle', 0.3);
        face(3);
        if (e.noPathT > 3) {
          e.state = 'idle';
          e.suspicion = 0.5;
          e.home = { x: e.x, z: e.z };
          e.atk = false;
          e.noPathT = 0;
        }
        return;
      }
    }
    if (d < 4.8 && !e.atk && (T.boss || attackersOn(tg) < (tgP ? 2 : 3))) {
      e.atk = true;
      live.apeAttackers++;
    }
    if (d > 8 && e.atk) {
      e.atk = false;
    }
    const spd = T.run * spdK;
    if (d < 4.8 && !e.atk) {
      // two are already on you: circle and wait for an opening
      const sx = (-dz / d) * e.circ,
        sz = (dx / d) * e.circ,
        back = d < 3.6 ? -0.6 : d > 4.4 ? 0.5 : 0;
      moveEnemy(e, sx + (dx / d) * back, sz + (dz / d) * back, spd * 0.5 * dt);
      face(6);
      play(e, 'run', 0.2);
      e.actions.run.timeScale = 0.75;
    } else {
      if (!tgP && direct && d < 7) {
        const sa = e.phase * 2.4;
        tx = tg.x + Math.sin(sa) * 1.1;
        tz = tg.z + Math.cos(sa) * 1.1;
      } // spread round him
      let mx = tx - e.x,
        mz = tz - e.z;
      const ml = Math.hypot(mx, mz) || 1;
      mx /= ml;
      mz /= ml;
      if (direct && d > 5) {
        const w = Math.sin(live.elapsed * 2.6 + e.phase) * 0.5;
        mx += -mz * w;
        mz += mx * w;
        const l2 = Math.hypot(mx, mz);
        mx /= l2;
        mz /= l2;
      } // weave as they come
      moveEnemy(e, mx, mz, spd * dt);
      turnToward(e, Math.atan2(mx, mz), dt * 8);
      play(e, 'run', 0.15);
      e.actions.run.timeScale = clamp(spd / 5.2, 0.75, 1.35);
    }
    if (e.atk && e.sees) {
      if (T.boss && d < 5 && e.slamCool <= 0) {
        e.state = 'slam';
        e.slammed = false;
        playSeg(e, 'slam', 1.45);
        apeSfx.roar(d, e);
        e.slamCool = rand(6, 9);
        return;
      }
      if (d < T.reach + 0.35) {
        const r = T.boss ? 0 : Math.random();
        if (!tgP && tg.ally) {
          citizenAttacked(tg, e);
          e.chaseT = 0;
        }
        if (r < 0.22) {
          e.state = 'lunge';
          e.lungeT = 0;
          e.lungeHit = false;
          e.ldx = dx / d;
          e.ldz = dz / d;
          apeSfx.attack(d, s, e);
        } else if (r < 0.62) {
          e.state = 'bash';
          e.bashT = 0;
          e.bashHit = false;
          playSeg(e, 'throw', 2.2);
          apeSfx.attack(d, s, e);
          callout(e, 'BASH');
        } // overhead two-arm smash
        else {
          e.state = 'stomp';
          e.bashT = 0;
          e.bashHit = false;
          playSeg(e, 'slam', 2.2);
          apeSfx.scream(d, s, e);
          callout(e, 'STOMP');
        } // rear up and pound
      }
    }
  },
  lunge(e, dt, { T, s, tg, tgP, dx, dz, d }) {
    const LT = T.boss ? 0.62 : 0.42;
    e.lungeT += dt;
    const k = Math.min(1, e.lungeT / LT);
    if (d > T.radius + PLAYER_R + 0.15) moveEnemy(e, e.ldx, e.ldz, (T.boss ? 6.5 : 7.5) * (1 - k * 0.6) * dt);
    turnToward(e, Math.atan2(dx, dz), dt * 6);
    e.hop = Math.sin(Math.PI * k) * 0.3 * s;
    e.obj.rotation.x = lerp(-0.35, 0.28, k);
    play(e, 'run', 0.06);
    e.actions.run.timeScale = 1.8;
    if (!e.lungeHit && k > 0.55) {
      e.lungeHit = true;
      if (!tgP && d < T.reach + 0.7) {
        hurtAlly(tg, Math.round(rand(T.dmg[0], T.dmg[1])), e);
        sfx.punch();
      } else if (tgP && d < T.reach + 0.7 && Math.abs(player.y - e.y) < 1.4) {
        live.dmgSrc = T.boss ? 'boss' : 'chimp';
        hurtPlayer(Math.round(rand(T.dmg[0], T.dmg[1])), e.x, e.z);
        live.dmgSrc = 'other';
        const pk = (T.boss ? 6 : 2.5) / (d || 1);
        player.vx += dx * pk;
        player.vz += dz * pk;
        live.shake = Math.max(live.shake, T.boss ? 0.8 : 0.35);
        sfx.punch();
      } else sfx.whoosh();
    }
    if (k >= 1) {
      e.obj.rotation.x = 0;
      e.hop = 0;
      e.state = 'recover';
      e.recT = rand(0.7, 1.2) * (T.boss ? 1.2 : 1);
    }
  },
  bash(e, dt, { T, s, tg, tgP, dx, dz, d, face }) {
    // rises up, swings both arms down on the target's head
    e.bashT += dt;
    face(4);
    if (e.bashT < 0.3 && d > T.radius + PLAYER_R + 0.2) moveEnemy(e, dx / d, dz / d, 3.2 * dt);
    // rear way back, rise up, then slam forward
    e.obj.rotation.x =
      e.bashT < 0.38
        ? lerp(0, -0.5, e.bashT / 0.38)
        : e.bashT < 0.5
          ? lerp(-0.5, 0.55, (e.bashT - 0.38) / 0.12)
          : lerp(0.55, 0, Math.min(1, (e.bashT - 0.5) / 0.35));
    e.lift = e.bashT < 0.38 ? Math.sin(((e.bashT / 0.38) * Math.PI) / 2) * 0.28 * s : Math.max(0, 0.28 * s * (1 - (e.bashT - 0.38) / 0.1));
    if (!e.bashHit && e.bashT > 0.48) {
      e.bashHit = true;
      impactFx(e, e.x + (dx / d) * 0.8 * s, e.z + (dz / d) * 0.8 * s, 1.6 * s, false);
      if (!tgP && d < T.reach + 0.8) {
        hurtAlly(tg, Math.round(rand(T.dmg[0], T.dmg[1]) * 1.2), e);
        knockBack(tg, dx / d, dz / d, 1.4);
        if (!tg.dead) {
          tg.pain = 0.6;
          play(tg, 'hit', 0.05);
        }
      } else if (tgP && d < T.reach + 0.8 && Math.abs(player.y - e.y) < 1.4) {
        live.dmgSrc = 'chimp';
        hurtPlayer(Math.round(rand(T.dmg[0], T.dmg[1]) * 1.2), e.x, e.z);
        live.dmgSrc = 'other';
        const pk = 3.6 / (d || 1);
        player.vx += dx * pk;
        player.vz += dz * pk;
        live.shake = Math.max(live.shake, 0.5);
        sfx.punch();
      } else sfx.whoosh();
    }
    if (e.segDone === 'throw' || e.bashT > 1.0) {
      e.segDone = null;
      e.seg = null;
      e.obj.rotation.x = 0;
      e.lift = 0;
      e.state = 'recover';
      e.recT = rand(0.5, 0.9);
    }
  },
  stomp(e, dt, { T, s, face }) {
    // rears up on two legs and pounds the ground: jump to dodge
    e.bashT += dt;
    face(2);
    const st = segTime(e),
      up = st < 9.3 ? clamp((st - 7.4) / 1.6, 0, 1) : Math.max(0, 1 - (st - 9.3) / 0.12);
    e.lift = up * 0.45 * (T.gorilla ? 0.35 : 1) * s;
    e.obj.rotation.x = -up * 0.35 * (T.gorilla ? 0.4 : 1);
    if (!e.bashHit && st >= 9.3) {
      e.bashHit = true;
      e.lift = 0;
      e.obj.rotation.x = 0;
      miniStomp(e, 3.0 * s);
    }
    if (e.segDone === 'slam' || e.bashT > 1.7) {
      e.segDone = null;
      e.seg = null;
      e.lift = 0;
      e.obj.rotation.x = 0;
      e.state = 'recover';
      e.recT = rand(0.4, 0.8);
    }
  },
  recover(e, dt, { dx, dz, d, spdK, face }) {
    // back off, facing you, then come again
    e.recT -= dt;
    face(5);
    if (d < 4.5) moveEnemy(e, -dx / d, -dz / d, 2.4 * spdK * dt);
    play(e, 'walk', 0.15);
    e.actions.walk.timeScale = -1.5;
    if (e.recT <= 0) {
      e.state = 'chase';
      if (e.atk) {
        e.atk = false;
      }
    }
  },
  slam(e, dt, { face }) {
    face(1.5);
    if (!e.slammed && segTime(e) >= 9.35) {
      e.slammed = true;
      shockwave(e);
    }
    if (e.segDone === 'slam') {
      e.segDone = null;
      e.state = 'recover';
      e.recT = 0.6;
    }
  },
  throw(e, dt, { T, tg, tgP, dx, dz, d, spdK, face }) {
    if (!e.throwing && !hasSlot(e, tg)) {
      holdBack(e, tg, d || 1, dx, dz, dt);
      return;
    }
    e.holding = false;
    e.rockCool -= dt;
    if (!e.throwing) {
      if (e.upThrow) {
        // you're out of reach: back off a little and throw
        if (!(tgP && player.y > 1.0)) {
          e.upThrow = false;
          e.state = 'chase';
          return;
        }
        if (d < 5) {
          moveEnemy(e, -dx / d, -dz / d, 2.6 * dt);
          play(e, 'walk', 0.2);
          e.actions.walk.timeScale = -1.3;
        } else play(e, 'idle', 0.25);
      } else if (!e.perch && !T.boss) {
        if (d < 6.5) {
          e.melee = true;
          e.state = 'chase';
          return;
        } // too close: drop the rocks and fight
        e.blindT = e.sees ? 0 : (e.blindT || 0) + dt;
        if (d > T.range - (e.approaching ? 3 : 0) || e.blindT > 0.6) {
          // get closer / find a line of sight (with some slack, so it doesn't stutter between walking and throwing)
          e.approaching = true;
          e.pathT -= dt;
          if (e.pathT <= 0 || !e.path) {
            e.path = [[tg.x, tg.z]];
            e.pathT = 0.7;
          }
          let tx = tg.x,
            tz = tg.z;
          if (e.path && e.path.length) {
            while (e.path.length && Math.hypot(e.path[0][0] - e.x, e.path[0][1] - e.z) < 0.6) e.path.shift();
            if (e.path.length) {
              tx = e.path[0][0];
              tz = e.path[0][1];
            }
          }
          const mx = tx - e.x,
            mz = tz - e.z,
            ml = Math.hypot(mx, mz) || 1;
          moveEnemy(e, mx / ml, mz / ml, T.run * 0.8 * spdK * dt);
          turnToward(e, Math.atan2(mx, mz), dt * 8);
          play(e, 'run', 0.2);
          e.actions.run.timeScale = 0.9;
          return;
        }
        e.approaching = false;
        if (d < T.keep - 4 || (e.backing && d < T.keep - 2)) {
          e.backing = true;
          moveEnemy(e, -dx / d, -dz / d, 2.2 * dt);
          play(e, 'walk', 0.2);
          e.actions.walk.timeScale = -1.3;
        } else {
          e.backing = false;
          if (!(e._spd > 0.8)) play(e, 'idle', 0.25);
        }
      } else if (e.perch && d < 4) {
        e.state = 'leap';
        return;
      } else if (T.boss && (d < 8 || !e.sees)) {
        e.state = 'chase';
        return;
      } else play(e, 'idle', 0.25);
      face(5);
      if (e.rockCool <= 0 && e.sees) {
        e.throwing = true;
        e.relDone = false;
        e.throwT = 0;
        playSeg(e, 'throw', T.boss ? 1.6 : 2.0);
      }
    } else {
      face(5);
      e.throwT += dt;
      if (!e.relDone && e.throwT > (T.boss ? 0.65 : 0.5)) {
        e.relDone = true;
        throwRock(e, !!T.boss, tg);
      }
      if (e.segDone === 'throw') {
        e.segDone = null;
        e.throwing = false;
        e.rockCool = T.boss ? rand(4.5, 6.5) : rand(3.0, 4.6) / diff().acc;
        if (T.boss) e.state = 'chase';
      }
    }
  },
};
export function updateChimp(e, dt) {
  const T = e.T,
    s = e.sizeK;
  const tg = chimpTarget(e, dt),
    tgP = tg === player;
  const dx = tg.x - e.x,
    dz = tg.z - e.z,
    d = Math.hypot(dx, dz);
  if (e.mixer && (d < 80 || e.state !== 'idle')) {
    e.mixer.update(dt);
    keepShape(e, dt);
  }
  if (e.state === 'chase' && !e.perch && d > 3.5) {
    // wedged against a parked truck or a kiosk: scramble over / around it
    e.stuckT = (e.stuckT || 0) + dt;
    if (e.stuckT > 2.5) {
      if (Math.hypot(e.x - (e.sx ?? e.x), e.z - (e.sz ?? e.z)) < 1.0) {
        const side = Math.random() < 0.5 ? -1 : 1,
          nx = e.x + (dx / d) * 2.2 - (dz / d) * 1.8 * side,
          nz = e.z + (dz / d) * 2.2 + (dx / d) * 1.8 * side,
          [fx, fz] = freeSpot(nx, nz, 0.7);
        e.scr = { x0: e.x, z0: e.z, x1: fx, z1: fz, t: 0, T: 0.7 };
        e.path = null;
        play(e, 'run', 0.1);
      }
      e.stuckT = 0;
      e.sx = e.x;
      e.sz = e.z;
    }
  } else {
    e.stuckT = 0;
    e.sx = e.x;
    e.sz = e.z;
  }
  if (e.seg && segTime(e) >= e.seg.end - 0.001) {
    e.segDone = e.seg.name;
    e.seg = null;
  }
  if (e.scr) {
    // scrambling over / round whatever it was wedged against: a short hop along an arc
    const S = e.scr;
    S.t += dt;
    const k = Math.min(1, S.t / S.T),
      kk = k * k * (3 - 2 * k);
    e.x = lerp(S.x0, S.x1, kk);
    e.z = lerp(S.z0, S.z1, kk);
    turnToward(e, Math.atan2(S.x1 - S.x0, S.z1 - S.z0), dt * 10);
    if (k >= 1) e.scr = null;
    e.obj.position.set(e.x, (e.y || 0) + Math.sin(Math.PI * k) * Math.max(1.7, 0.9 * e.sizeK), e.z);
    e.obj.rotation.y = e.yaw;
    return; // high enough to clear a parked car
  }
  if (e.flash > 0) {
    e.flash -= dt;
    const k = Math.max(0, e.flash) * 0.9;
    for (const m of e.flashMats) m.emissive.setRGB(k, k * 0.3, k * 0.2);
  }
  if ((e.kx || e.kz) && !T.boss && e.state !== 'dead') {
    // a bullet's shove: a short stagger (not counted as walking below)
    const k = Math.exp(-dt * 11),
      sx = e.kx * dt,
      sz = e.kz * dt;
    if (!blocked(e.x + sx, e.z, T.radius * 0.8)) {
      e.x += sx;
      if (e._lx !== undefined) e._lx += sx;
    }
    if (!blocked(e.x, e.z + sz, T.radius * 0.8)) {
      e.z += sz;
      if (e._lz !== undefined) e._lz += sz;
    }
    e.kx *= k;
    e.kz *= k;
    if (Math.abs(e.kx) + Math.abs(e.kz) < 0.05) {
      e.kx = 0;
      e.kz = 0;
    }
  }
  const _px = e.x,
    _pz = e.z;
  e._spd = lerp(e._spd || 0, Math.hypot(e.x - (e._lx ?? e.x), e.z - (e._lz ?? e.z)) / dt, 0.3); // how fast it's really walking
  if (e.state === 'dead') {
    // tips over onto its side and goes still
    if (e.deadT < 1.5) {
      e.deadT += dt;
      const k = Math.min(1, e.deadT / 0.5),
        ease = 1 - Math.pow(1 - k, 3),
        t2 = Math.max(0, e.deadT - 0.5);
      e.obj.rotation.z = e.rollDir * (1.42 * ease + Math.sin(t2 * 16) * 0.07 * Math.exp(-t2 * 7));
      e.obj.rotation.x = lerp(e.obj.rotation.x, 0, Math.min(1, dt * 8));
      e.obj.position.set(e.x, e.y + 0.18 * s * ease, e.z);
      e.mixer.timeScale = Math.max(0, 1 - Math.max(0, e.deadT - 0.25) * 4);
      if (e.deadT > 0.45 && !e.pooled) {
        e.pooled = true;
        bloodPool(e.x, e.z, s);
      }
    }
    return;
  }
  if (e.pain > 0) {
    // flinch: head and chest jerk back
    e.pain -= dt;
    if (e.spine) e.spine.rotateX(-Math.sin(clamp(e.pain / 0.22, 0, 1) * Math.PI) * 0.45);
    e.obj.position.set(e.x, e.y, e.z);
    return;
  }
  // sight
  e.seeTimer -= dt;
  if (e.seeTimer <= 0) {
    e.seeTimer = 0.18 + Math.random() * 0.1;
    e.sees = d < 70 && lineOfSight(e.x, e.y + T.height * 0.9, e.z, tg.x, tgP ? player.y + player.eye - 0.1 : 1.45, tg.z);
    if (e.sees) {
      e.lastX = tg.x;
      e.lastZ = tg.z;
    }
  }
  const spdK = chimpSpeedK() * (e.enraged ? 1.22 : 1);
  const face = k => turnToward(e, Math.atan2(dx, dz), dt * k);
  if (
    (e.state === 'lunge' || e.state === 'recover' || e.state === 'bash' || e.state === 'stomp' || (e.state === 'throw' && e.throwing)) &&
    !hasSlot(e, tg)
  ) {
    e.state = 'chase';
    e.throwing = false;
    e.seg = null;
    e.obj.rotation.x = 0;
    e.hop = 0; // switched to someone who's already got three on him
  }
  STATES[e.state]?.(e, dt, { T, s, dx, dz, d, face, tg, tgP, spdK });
  if (!e.perch && e.state !== 'leap') e.y = 0;
  if (e.state !== 'bash' && e.state !== 'stomp') e.lift = 0;
  if (e.cur === e.actions.idle && (Math.hypot(e.x - _px, e.z - _pz) > dt * 0.8 || e._spd > 0.8)) {
    play(e, 'walk', 0.15);
    e.actions.walk.timeScale = 1;
  } // moving: never glide in the idle pose
  else if (e.cur === e.actions.walk && e.state === 'throw' && !e.throwing && e._spd < 0.3 && Math.hypot(e.x - _px, e.z - _pz) < dt * 0.3)
    play(e, 'idle', 0.3);
  e._lx = e.x;
  e._lz = e.z;
  e.obj.position.set(e.x, e.y + e.hop + (e.lift || 0), e.z);
  e.obj.rotation.y = e.yaw;
}
