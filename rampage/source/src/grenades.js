// Grenades: throwing, bouncing, ticking, going off.
import * as THREE from 'three';
import { sfx } from './sound.js';
import { live } from './state.js';
import { PLAYER_R, GRAVITY, VIEW_CONE, NOTICE_RANGE, NOTICE_CLOSE, clamp, rand, $ } from './core.js';
import { camera } from './render.js';
import { GLOW } from './textures.js';
import { TPL } from './assets.js';
import { world, enemies, barrels, player, blocked, centered } from './world.js';
import { alertChimp } from './ape_body.js';
import { explode, detonate } from './effects.js';
import { showMessage } from './hud.js';

export const dmgLog = {};
const NADE_FUSE = 2.4;
function grenadeMesh() {
  const g = new THREE.Group();
  if (TPL.Grenade) {
    const m = TPL.Grenade.scene.clone(true),
      sz = TPL.Grenade.box.getSize(new THREE.Vector3());
    m.position.copy(centered('Grenade')).add(new THREE.Vector3(0, -sz.y / 2, 0));
    const inner = new THREE.Group();
    inner.add(m);
    inner.scale.setScalar(0.13 / Math.max(sz.x, sz.y, sz.z));
    g.add(inner);
  } else g.add(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshStandardMaterial({ color: 0x3c4a2a })));
  const led = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xff2020, blending: THREE.AdditiveBlending, depthWrite: false }));
  led.scale.setScalar(0.22);
  led.position.y = 0.06;
  g.add(led);
  g.userData.led = led;
  return g;
}
function spawnGrenade(pos, vel, fuse, enemy) {
  const obj = grenadeMesh();
  obj.position.copy(pos);
  world.add(obj);
  live.grenades.push({ obj, pos: pos.clone(), vel, fuse, enemy, blinkT: 0, warned: new Set(), spin: rand(6, 12) });
}
export function releaseGrenade() {
  const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  const from = camera
    .getWorldPosition(new THREE.Vector3())
    .addScaledVector(dir, 0.45)
    .addScaledVector(right, 0.18)
    .add(new THREE.Vector3(0, -0.15, 0));
  const vel = dir
    .clone()
    .multiplyScalar(15)
    .add(new THREE.Vector3(player.vx, 3.4, player.vz));
  spawnGrenade(from, vel, NADE_FUSE, false);
  sfx.whoosh();
}
export function throwGrenade() {
  if (live.gameState !== 'playing' || player.throwT > 0) return;
  if (player.nades <= 0) {
    sfx.click();
    showMessage('No grenades left - ammo boxes carry them', 1.6);
    return;
  }
  player.nades--;
  player.throwT = 0.55;
  player.reloading = 0;
  sfx.pin();
}
function nadeHits(np) {
  for (const b of live.colliders)
    if (!b.open && np.x > b.x0 - 0.05 && np.x < b.x1 + 0.05 && np.z > b.z0 - 0.05 && np.z < b.z1 + 0.05 && np.y < b.h + 0.06) return b;
  return null;
}
export function updateGrenades(dt) {
  for (let i = live.grenades.length - 1; i >= 0; i--) {
    const n = live.grenades[i];
    n.fuse -= dt;
    const pd = Math.hypot(n.pos.x - player.x, n.pos.z - player.z);
    for (let k = 0; k < 3; k++) {
      const sub = dt / 3;
      n.vel.y -= GRAVITY * sub;
      const np = n.pos.clone().addScaledVector(n.vel, sub);
      const sp = n.vel.length();
      if (np.y < 0.06) {
        np.y = 0.06;
        if (n.vel.y < -1.5) sfx.bounce(pd, n.obj.position);
        n.vel.y = Math.abs(n.vel.y) * 0.32;
        n.vel.x *= 0.62;
        n.vel.z *= 0.62;
        if (n.vel.y < 0.6) n.vel.y = 0;
      }
      const b = nadeHits(np);
      if (b) {
        const inX = n.pos.x > b.x0 - 0.05 && n.pos.x < b.x1 + 0.05,
          inZ = n.pos.z > b.z0 - 0.05 && n.pos.z < b.z1 + 0.05;
        if (n.pos.y >= b.h + 0.04) {
          np.y = b.h + 0.06;
          n.vel.y = Math.abs(n.vel.y) * 0.3;
          n.vel.x *= 0.6;
          n.vel.z *= 0.6;
          if (n.vel.y < 0.6) n.vel.y = 0;
        } else if (!inX) {
          np.x = n.pos.x;
          n.vel.x *= -0.45;
        } else if (!inZ) {
          np.z = n.pos.z;
          n.vel.z *= -0.45;
        } else {
          np.x = n.pos.x;
          np.z = n.pos.z;
          n.vel.x *= -0.4;
          n.vel.z *= -0.4;
        }
        if (sp > 2.5) sfx.bounce(pd, n.obj.position);
      }
      n.pos.copy(np);
    }
    if (n.vel.y === 0) {
      const f = Math.exp(-dt * 3.5);
      n.vel.x *= f;
      n.vel.z *= f;
    }
    n.obj.position.copy(n.pos);
    const hs = Math.hypot(n.vel.x, n.vel.z);
    n.obj.rotation.x += hs * dt * 6;
    n.obj.rotation.z += hs * dt * 3;
    // blinking light + beeps that speed up
    n.blinkT -= dt;
    if (n.blinkT <= 0) {
      n.blinkT = n.fuse < 0.8 ? 0.12 : 0.35;
      n.obj.userData.led.visible = !n.obj.userData.led.visible;
      if (n.obj.userData.led.visible) sfx.nadeBeep(pd, n.obj.position);
    }
    // enemies dive away from YOUR grenades (most of the time)
    if (!n.enemy && n.fuse < NADE_FUSE - 0.4)
      for (const e of enemies) {
        if (e.state === 'dead' || e.T.boss || n.warned.has(e)) continue;
        if (Math.hypot(e.x - n.pos.x, e.z - n.pos.z) < 5.5) {
          n.warned.add(e);
          if (Math.random() < 0.7) {
            if (e.state === 'idle') alertChimp(e);
            e.fleeT = rand(1.1, 1.6);
            e.fleeX = n.pos.x;
            e.fleeZ = n.pos.z;
            e.throwT = 0;
          }
        }
      }
    if (n.fuse <= 0) {
      live.dmgSrc = n.enemy ? 'grenade' : 'self';
      explode(n.pos.clone().setY(Math.max(0.3, n.pos.y)), n.enemy ? 4.5 : 5.5, n.enemy ? 45 : 130, n.enemy);
      live.dmgSrc = 'other';
      world.remove(n.obj);
      live.grenades.splice(i, 1);
    }
  }
  // HUD warning for enemy grenades near you
  let warn = null,
    wd = 9;
  for (const n of live.grenades)
    if (n.enemy) {
      const dd = Math.hypot(n.pos.x - player.x, n.pos.z - player.z);
      if (dd < wd) {
        wd = dd;
        warn = n;
      }
    }
  const el = $('nadeWarn');
  if (warn) {
    const rel = Math.atan2(warn.pos.x - player.x, warn.pos.z - player.z) - player.yaw - Math.PI;
    el.style.display = 'block';
    el.style.transform = `translate(-50%,-50%) rotate(${-rel}rad)`;
    el.firstElementChild.style.transform = `rotate(${rel}rad)`;
  } else el.style.display = 'none';
}
export function canNotice(e, dx, dz, d) {
  if (d < NOTICE_CLOSE) return true;
  if (d > (e.T.boss ? 40 : NOTICE_RANGE * (player.crouch ? 0.6 : 1))) return false;
  const facing = Math.atan2(Math.sin(Math.atan2(dx, dz) - e.yaw), Math.cos(Math.atan2(dx, dz) - e.yaw));
  return Math.abs(facing) < VIEW_CONE;
}
export function moveEnemy(e, mx, mz, sp) {
  const nx = e.x + mx * sp,
    nz = e.z + mz * sp,
    r = e.T.radius,
    fly = e.T.fly;
  if (!blocked(nx, e.z, r, fly) && !crowded(e, nx, e.z)) e.x = nx;
  if (!blocked(e.x, nz, r, fly) && !crowded(e, e.x, nz)) e.z = nz;
  if (e.T.boss) {
    // the tank flattens barrels it drives into
    for (const b of barrels) if (!b.dead && Math.hypot(b.x - e.x, b.z - e.z) < r + 0.6) detonate(b);
  }
}
function crowded(self, x, z) {
  if (Math.hypot(player.x - x, player.z - z) < self.T.radius + PLAYER_R) return true;
  for (const o of enemies)
    if (o !== self && o.state !== 'dead' && !!o.T.fly === !!self.T.fly && Math.hypot(o.x - x, o.z - z) < (o.T.radius + self.T.radius) * 0.85)
      return true;
  return false;
}
export function turnToward(e, ang, k) {
  const diff = Math.atan2(Math.sin(ang - e.yaw), Math.cos(ang - e.yaw));
  e.yaw += clamp(diff, -k, k);
  e.obj.rotation.y = e.yaw;
}
