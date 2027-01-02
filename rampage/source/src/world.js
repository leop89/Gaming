// What is solid, what blocks a bullet, what can be seen, and starting a fresh level.
import * as THREE from 'three';
import { live } from './state.js';
import { EYE, MAX_HP, clamp, $, WEAPONS } from './core.js';
import { scene, camera, vmScene } from './render.js';
import { buildDust } from './textures.js';
import { TPL } from './assets.js';
import { casings, feed } from './effects.js';
import { buildStreet } from './waves.js';

// ---------- HIDE WHAT YOU CANNOT SEE ----------
const _frus = new THREE.Frustum(),
  _pm = new THREE.Matrix4(),
  _sph = new THREE.Sphere();
export function updateCulling(force) {
  const px = camera.position.x,
    pz = camera.position.z;
  camera.updateMatrixWorld();
  _pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  _frus.setFromProjectionMatrix(_pm);
  if (enemies)
    for (const e of enemies) {
      const s = e.sizeK,
        d = Math.hypot(e.x - px, e.z - pz);
      _sph.center.set(e.x, e.y + 0.6 * s, e.z);
      _sph.radius = 1.6 * s;
      e.obj.visible = d < 9 || (d < 85 && _frus.intersectsSphere(_sph));
    }
}
// ---------- GAME STATE ----------
export let world, enemies, items, barrels, projectiles, effects, tracers, gate, nav;
export let player;
let totalItems = 0;
export const keys = {};
// colliders are axis-aligned boxes: { x0, x1, z0, z1, h, kind, ref }
export function addBox(x0, x1, z0, z1, h, kind, ref, y0 = 0) {
  const b = { x0, x1, z0, z1, h, y0, kind: kind || 'solid', ref };
  live.colliders.push(b);
  return b;
}
export function circleHitsBox(x, z, r, b) {
  const cx = clamp(x, b.x0, b.x1),
    cz = clamp(z, b.z0, b.z1);
  const dx = x - cx,
    dz = z - cz;
  return dx * dx + dz * dz < r * r;
}
export function blocked(x, z, r, flyHeight) {
  if (Math.abs(x) > 95 - r) return true;
  for (const b of live.colliders) {
    if (b.open || b.walk || b.y0 > 1.5) continue; // raised decks: you can walk (and chimps can run) underneath
    if (flyHeight && b.h < flyHeight - 0.4) continue;
    if (circleHitsBox(x, z, r, b)) return true;
  }
  return false;
}
// ray vs boxes (+ground). Returns { t, box } for the nearest hit up to maxT
export function raycastWorld(o, d, maxT, ignoreLow) {
  let best = maxT,
    hit = null;
  if (d.y < -1e-4) {
    const tg = -o.y / d.y;
    if (tg > 0 && tg < best) {
      best = tg;
      hit = { ground: true };
    }
  }
  for (const b of live.colliders) {
    if (b.open) continue;
    if (ignoreLow && b.h < 1.0) continue;
    let tmin = 0,
      tmax = best;
    const ax = [
      [o.x, d.x, b.x0, b.x1],
      [o.y, d.y, b.y0 || 0, b.h],
      [o.z, d.z, b.z0, b.z1],
    ];
    let ok = true;
    for (const [oo, dd, lo, hi] of ax) {
      if (Math.abs(dd) < 1e-9) {
        if (oo < lo || oo > hi) {
          ok = false;
          break;
        }
        continue;
      }
      let t1 = (lo - oo) / dd,
        t2 = (hi - oo) / dd;
      if (t1 > t2) {
        const tt = t1;
        t1 = t2;
        t2 = tt;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) {
        ok = false;
        break;
      }
    }
    if (ok && tmin < best && tmin > 0) {
      best = tmin;
      hit = { box: b };
    }
  }
  return hit ? { t: best, ...hit } : null;
}
export function lineOfSight(ax, ay, az, bx, by, bz) {
  const o = new THREE.Vector3(ax, ay, az),
    d = new THREE.Vector3(bx - ax, by - ay, bz - az);
  const len = d.length();
  d.divideScalar(len);
  const h = raycastWorld(o, d, len - 0.3);
  return !h || h.ground;
}

export function centered(name) {
  const b = TPL[name].box;
  return new THREE.Vector3(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
}
/** Take a creature out of the world and give its own memory back (shared models and pictures stay). */
export function forget(obj) {
  world.remove(obj);
  obj.traverse(o => {
    if (o.isSkinnedMesh) o.skeleton.dispose();
    if (o.isMesh && o.userData.ownMaterial) o.material.dispose();
  });
}
export function buildLevel() {
  if (world) {
    for (const e of enemies) forget(e.obj);
    for (const a of live.allies) forget(a.obj);
    scene.remove(world);
  }
  world = new THREE.Group();
  scene.add(world);
  live.chunks = new Map();
  live.colliders = [];
  enemies = [];
  items = [];
  barrels = [];
  projectiles = [];
  effects = [];
  tracers = [];
  live.rocks = [];
  live.grenades = [];
  live.holes = [];
  live.alertedCount = 0;
  live.lastEnemyNade = -99;
  feed.length = 0;
  if ($('killfeed')) $('killfeed').innerHTML = '';
  for (const c of casings) vmScene.remove(c.m);
  casings.length = 0;
  player = {
    x: 0,
    y: 0,
    z: 0,
    vy: 0,
    yaw: 0,
    pitch: 0,
    hp: MAX_HP,
    armor: 0,
    weapon: 2,
    has: { 1: true, 2: true, 3: false, 4: false },
    mag: {},
    ammo: {},
    reloading: 0,
    lastShot: -9,
    onGround: true,
    aim: 0,
    recoilP: 0,
    recoilY: 0,
    bob: 0,
    stepT: 0,
    swapT: 0,
    kick: 0,
    triggerHeld: false,
    crouch: false,
    eye: EYE,
    nades: 2,
    throwT: 0,
    vx: 0,
    vz: 0,
    roll: 0,
    swayX: 0,
    swayY: 0,
    turnV: 0,
  };
  for (const k in WEAPONS) {
    player.mag[k] = WEAPONS[k].mag;
    player.ammo[k] = WEAPONS[k].start;
  }
  player.mag[3] = 0;
  player.mag[4] = 0;
  buildDust();
  STREET_GROUND = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 1 }));
  STREET_GROUND.rotation.x = -Math.PI / 2;
  STREET_GROUND.position.y = -0.04;
  STREET_GROUND.receiveShadow = true;
  world.add(STREET_GROUND);

  buildStreet();
  live.totalEnemies = 0;
  totalItems = 0;
}
export let STREET_GROUND = null;
