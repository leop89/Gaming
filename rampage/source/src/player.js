// Walking, jumping, climbing, aiming.
import { stick, isTouch } from './touch.js';
import { sfx } from './sound.js';
import { live } from './state.js';
import { EYE, PLAYER_R, GRAVITY, CROUCH_EYE, STEP, JUMP_V, clamp, rand, lerp, $, WEAPONS } from './core.js';
import { camera, placeSun } from './render.js';
import { SETTINGS } from './settings.js';
import { enemies, player, keys, circleHitsBox } from './world.js';
import { releaseGrenade } from './grenades.js';
import { GUN_VIEW, vmMuzzleLight, worldMuzzleLight, updateFps, fire, startReload } from './guns.js';

// Touch screens only: while you fire, the aim is pulled gently onto the ape you are nearly pointing at.
const AIM_HELP = { cone: 0.11, range: 32, yaw: 1.5, pitch: 1.0 };
function aimHelp(dt) {
  let best = null,
    off = AIM_HELP.cone;
  const ey = player.y + player.eye;
  for (const e of enemies) {
    if (e.state === 'dead') continue;
    const dx = e.x - player.x,
      dz = e.z - player.z,
      d = Math.hypot(dx, dz);
    if (d > AIM_HELP.range || d < 0.6) continue;
    const a = Math.atan2(-dx, -dz) - player.yaw,
      yaw = Math.atan2(Math.sin(a), Math.cos(a)),
      pitch = Math.atan2(e.y + e.T.height * 0.55 - ey, d) - player.pitch,
      o = Math.hypot(yaw, pitch * 0.7);
    if (o < off) {
      off = o;
      best = { yaw, pitch };
    }
  }
  if (best) {
    player.yaw += clamp(best.yaw, -AIM_HELP.yaw * dt, AIM_HELP.yaw * dt);
    player.pitch += clamp(best.pitch, -AIM_HELP.pitch * dt, AIM_HELP.pitch * dt);
  }
}
export function updatePlayer(dt) {
  if (keys.mouseFire && isTouch()) {
    aimHelp(dt);
    if (player.mag[player.weapon] === 0) startReload();
  }
  const W = WEAPONS[player.weapon];
  // aiming down sights (right mouse)
  player.aim = clamp(player.aim + (keys.mouseAim && player.reloading <= 0 ? dt : -dt) * 7, 0, 1);
  player.fovKick = lerp(player.fovKick || 0, Math.hypot(player.vx, player.vz) > 6.5 ? 7 : 0, Math.min(1, dt * 6)); // sprint FOV kick
  camera.fov = lerp(SETTINGS.fov + player.fovKick, W.scope || W.adsFov || (W.rocket ? 60 : 52), player.aim);
  camera.updateProjectionMatrix();
  const scoped = !!W.scope && player.aim > 0.9;
  $('scope').style.display = scoped ? 'block' : 'none';
  let fwd = 0,
    str = 0;
  if (keys.w || keys.arrowup) fwd += 1;
  if (keys.s || keys.arrowdown) fwd -= 1;
  if (keys.a) str -= 1;
  if (keys.d) str += 1;
  if (stick.on) {
    fwd = stick.y;
    str = stick.x;
  }
  const turnIn = (keys.arrowleft ? 1 : 0) - (keys.arrowright ? 1 : 0);
  player.turnV = lerp(player.turnV, turnIn * 2.6, Math.min(1, dt * 10));
  player.yaw += player.turnV * dt;
  player.crouch = !!keys.c && player.onGround;
  if (player.crouch && keys.shift) player.crouch = false;
  const sprint = keys.shift && fwd > 0 && player.aim < 0.3 && !player.crouch;
  // momentum: ease toward the wanted velocity instead of snapping (less robotic strafing)
  const sy = Math.sin(player.yaw),
    cy = Math.cos(player.yaw);
  let tx = 0,
    tz = 0;
  if (fwd || str) {
    const len = Math.hypot(fwd, str),
      spd = (sprint ? 8.2 : player.crouch ? 2.6 : player.aim > 0.5 ? 3.0 : 5.2) / len;
    tx = (-sy * fwd + cy * str) * spd;
    tz = (-cy * fwd - sy * str) * spd;
  }
  const accel = player.onGround ? (fwd || str ? 11 : 13) : fwd || str ? 7 : 1.2; // per-second blend rate; you can steer a jump
  const kf = 1 - Math.exp(-accel * dt);
  player.vx += (tx - player.vx) * kf;
  player.vz += (tz - player.vz) * kf;
  if (Math.abs(player.vx) < 0.02 && !tx) player.vx = 0;
  if (Math.abs(player.vz) < 0.02 && !tz) player.vz = 0;
  const mx = player.vx * dt,
    mz = player.vz * dt;
  // in the air, bumping a ledge doesn't kill your run-up: you keep pushing, and you pull yourself up if it's within reach
  if (mx) {
    if (!playerBlocked(player.x + mx, player.z)) player.x += mx;
    else if (!mantle(player.x + mx, player.z)) {
      if (player.onGround) player.vx = 0;
    } else player.x += mx;
  }
  if (mz) {
    if (!playerBlocked(player.x, player.z + mz)) player.z += mz;
    else if (!mantle(player.x, player.z + mz)) {
      if (player.onGround) player.vz = 0;
    } else player.z += mz;
  }
  const speedNow = Math.hypot(player.vx, player.vz);
  const sideVel = player.vx * cy - player.vz * sy; // + = moving right
  player.roll = lerp(player.roll, -sideVel * 0.0042, Math.min(1, dt * 8)); // slight lean into strafes
  const moving = speedNow > 0.6;
  if (moving) {
    player.bob += dt * (sprint ? 13 : 9) * Math.min(1, speedNow / 5);
    player.stepT -= dt;
    if (player.stepT <= 0 && player.onGround) {
      player.stepT = sprint ? 0.3 : player.crouch ? 0.6 : 0.42;
      sfx.step(sprint, player.crouch);
    }
  }
  // jump, fall, and stand on top of crates, sandbags, barrels...
  // forgiving jumps: a press just before landing still counts, and so does one just after running off an edge
  if (keys[' '] && !player.jumpHeld) player.jumpBuf = 0.16;
  player.jumpHeld = !!keys[' '];
  player.jumpBuf = Math.max(0, (player.jumpBuf || 0) - dt);
  player.coyote = player.onGround ? 0.13 : Math.max(0, (player.coyote || 0) - dt);
  if (player.jumpBuf > 0 && (player.onGround || player.coyote > 0) && player.vy <= 0.01) {
    player.vy = JUMP_V;
    player.onGround = false;
    player.coyote = 0;
    player.jumpBuf = 0;
    player.jumpAt = live.elapsed;
    if (fwd || str) {
      const want = Math.hypot(tx, tz),
        have = Math.hypot(player.vx, player.vz);
      if (have < want * 0.9) {
        const k = (want * 0.9) / (have || 1);
        if (have > 0.3) {
          player.vx *= k;
          player.vz *= k;
        } else {
          player.vx = tx * 0.9;
          player.vz = tz * 0.9;
        }
      }
    } // jump carries your run
  }
  const floor = groundAt(player.x, player.z);
  if (player.onGround && player.y > floor + 0.05) player.onGround = false; // walked off an edge
  if (!player.onGround) {
    player.vy -= GRAVITY * dt;
    player.y += player.vy * dt;
    if (player.vy > 0) {
      const ceil = ceilingAt(player.x, player.z);
      if (player.y + 1.8 > ceil) {
        player.y = ceil - 1.8;
        player.vy = 0;
      }
    }
    if (player.y <= floor) {
      if (player.vy < -5) sfx.step();
      player.y = floor;
      player.vy = 0;
      player.onGround = true;
    }
  } else player.y = floor; // step up onto low things
  player.eye = lerp(player.eye, player.crouch ? CROUCH_EYE : EYE, Math.min(1, dt * 12));
  // recoil recovery
  player.pitch += player.recoilP * dt * 22;
  player.yaw += player.recoilY * dt * 22;
  player.recoilP *= Math.pow(0.0005, dt);
  player.recoilY *= Math.pow(0.0005, dt);
  live.spreadBloom = Math.max(0, live.spreadBloom - dt * 0.08);
  player.pitch = clamp(player.pitch, -1.35, 1.35);
  const bob = moving && player.onGround ? Math.sin(player.bob * 2) * (sprint ? 0.06 : 0.035) * (1 - player.aim * 0.8) : 0;
  live.shake = Math.max(0, live.shake - dt * 2.2);
  camera.position.set(
    player.x + rand(-1, 1) * live.shake * 0.08,
    player.y + player.eye + bob + rand(-1, 1) * live.shake * 0.08,
    player.z + rand(-1, 1) * live.shake * 0.08,
  );
  camera.rotation.set(player.pitch, player.yaw, player.roll);
  // sun shadow follows the player
  placeSun(player.x, player.z);

  // weapon handling
  if (player.swapT > 0) player.swapT -= dt;
  if (player.reloading > 0) {
    player.reloading -= dt;
    if (player.reloading <= 0) {
      const w = player.weapon,
        need = WEAPONS[w].mag - player.mag[w],
        take = Math.min(need, player.ammo[w]);
      player.mag[w] += take;
      player.ammo[w] -= take;
    }
  }
  if (player.throwT > 0) {
    const before = player.throwT;
    player.throwT -= dt;
    if (before > 0.37 && player.throwT <= 0.37) releaseGrenade();
  }
  if (player.throwT > 0) player.triggerHeld = true;
  else if (keys.mouseFire || keys.f) {
    if (W.auto || !player.triggerHeld) fire();
    player.triggerHeld = true;
  } else player.triggerHeld = false;
  // viewmodel placement
  for (const k in GUN_VIEW) GUN_VIEW[k].g.visible = +k === player.weapon && !(W.scope && player.aim > 0.9);
  const view = GUN_VIEW[player.weapon];
  if (view.dot === undefined) {
    view.dot = null;
    view.g.traverse(o => {
      if (o.isMesh && o.material.name === 'Scope') view.dot = o.material;
    });
  }
  if (view.dot) {
    view.dot.emissiveIntensity = 0.3 + 0.7 * player.aim;
  } // the lit ring only lines up when your eye is behind the sight
  if (view.flashT > 0) {
    view.flashT -= dt;
    if (view.flashT <= 0) view.flash.visible = false;
  }
  vmMuzzleLight.intensity = Math.max(0, vmMuzzleLight.intensity - dt * 30);
  worldMuzzleLight.intensity = Math.max(0, worldMuzzleLight.intensity - dt * 280);
  player.kick = Math.max(0, (player.kick || 0) - dt * 9);
  const lagK = Math.min(1, dt * 9);
  player.swayX = lerp(player.swayX, clamp(-sideVel * 0.004 + live.mouseDX * 0.00035, -0.04, 0.04), lagK);
  player.swayY = lerp(player.swayY, clamp(live.mouseDY * 0.00035 + (player.onGround ? 0 : player.vy * 0.003), -0.04, 0.04), lagK);
  live.mouseDX = 0;
  live.mouseDY = 0;
  const swayX = (moving ? Math.sin(player.bob) * 0.012 : 0) + player.swayX * (1 - player.aim * 0.85);
  const swayY = (moving ? -Math.abs(Math.cos(player.bob)) * 0.012 : 0) + player.swayY * (1 - player.aim * 0.85);
  const reloadDip =
    (player.reloading > 0 ? Math.sin(Math.PI * (1 - player.reloading / W.reload)) * 0.22 : 0) +
    (player.throwT > 0 ? Math.sin(Math.PI * (1 - player.throwT / 0.55)) * 0.3 : 0);
  const swapDip = player.swapT > 0 ? player.swapT * 0.8 : 0;
  if (view.fps) {
    // animated arms: the clips do the reload/fire/walk motion, we add sway, aim and recoil
    const F = view.fps,
      R = F.R,
      a = player.aim;
    updateFps(F, dt, moving && player.onGround, sprint);
    const ax = lerp(R.hip[0], R.ads[0], a),
      ay = lerp(R.hip[1], R.ads[1], a),
      az = lerp(R.hip[2], R.ads[2], a);
    view.g.position.set(
      ax + swayX * (1 - a),
      ay + swayY * (1 - a * 0.7) - (player.throwT > 0 ? Math.sin(Math.PI * (1 - player.throwT / 0.55)) * 0.3 : 0) - swapDip,
      az + player.kick * 0.03,
    );
    view.g.rotation.set(player.kick * 0.04, player.swayX * 1.2 * (1 - a), -player.roll * 2 * (1 - a));
  } else {
    const aimX = lerp(W.hold[0], 0.0, player.aim),
      aimY = lerp(W.hold[1], -0.17, player.aim);
    view.g.position.set(aimX + swayX * (1 - player.aim), aimY + swayY - reloadDip - swapDip + (sprint ? -0.05 : 0), W.hold[2] + player.kick * 0.05);
    view.g.rotation.set(
      player.kick * 0.12 + reloadDip * 1.2,
      (sprint ? 0.5 : 0) + player.swayX * 1.5,
      reloadDip * 0.8 + (sprint ? 0.2 : 0) - player.roll * 2,
    );
  }
}
// pull up onto a ledge you jumped at: up to about a metre above your feet, if there's room on top
function mantle(x, z) {
  if (player.onGround || player.mantleT > live.elapsed || live.elapsed - (player.jumpAt || -9) > 0.9 || player.vy < -4) return false; // only while jumping at it
  const y0 = player.y;
  for (const dy of [0.2, 0.4, 0.6, 0.8]) {
    player.y = y0 + dy;
    if (!playerBlocked(x, z) && ceilingAt(x, z) > player.y + 1.8) {
      player.y = y0 + dy * 0.5;
      player.vy = Math.max(player.vy, 3.2);
      player.mantleT = live.elapsed + 0.08;
      return true;
    }
  }
  player.y = y0;
  return false;
}
// the player can walk over anything lower than a step, and stands on top of things below their feet
function playerBlocked(x, z) {
  if (Math.abs(x) > 60 || z > Math.min(live.startZ + 6, live.furthestZ + 32)) return true;
  for (const b of live.colliders)
    if (!b.open && b.h > player.y + STEP && (b.y0 || 0) < player.y + 1.75 && circleHitsBox(x, z, PLAYER_R, b)) return true;
  for (const e of enemies) if (e.state !== 'dead' && Math.hypot(e.x - x, e.z - z) < e.T.radius + PLAYER_R - 0.1) return true;
  return false;
}
function groundAt(x, z) {
  let h = 0;
  for (const b of live.colliders) if (!b.open && b.h <= player.y + STEP && b.h > h && circleHitsBox(x, z, PLAYER_R * 0.8, b)) h = b.h;
  return h;
}
function ceilingAt(x, z) {
  // the underside of a deck above your head
  let c = 1e9;
  for (const b of live.colliders) if (!b.open && b.y0 > 0 && b.y0 >= player.y + 0.5 && b.y0 < c && circleHitsBox(x, z, PLAYER_R * 0.8, b)) c = b.y0;
  return c;
}
