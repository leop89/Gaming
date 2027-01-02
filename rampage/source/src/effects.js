// Rockets, explosions, bullet marks, sparks, blood, smoke, casings.
import * as THREE from 'three';
import { sfx } from './sound.js';
import { live } from './state.js';
import { clamp, rand, $ } from './core.js';
import { vmScene, camera } from './render.js';
import { GLOW, SMOKE } from './textures.js';
import { world, enemies, barrels, projectiles, effects, player, raycastWorld } from './world.js';
import { damageEnemy } from './ape_body.js';
import { friendlyFire, hurtAlly } from './citizens.js';
import { hurtPlayer } from './guns.js';

// ---------- PROJECTILES (rockets, drone bolts) ----------
export function spawnRocket(from, to, speed, dmg, enemy, radius) {
  const dir = to.clone().sub(from).normalize();
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.6, 8), new THREE.MeshStandardMaterial({ color: 0x4a5d33 }));
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0xc62828 }));
  tip.rotation.x = Math.PI / 2;
  tip.position.z = 0.4;
  g.add(tip);
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xff8a20, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.scale.setScalar(0.7);
  flame.position.z = -0.45;
  g.add(flame);
  g.position.copy(from);
  g.lookAt(from.clone().add(dir));
  world.add(g);
  projectiles.push({ obj: g, pos: from.clone(), vel: dir.multiplyScalar(speed), dmg, enemy, radius, life: 6, rocket: true, smokeT: 0 });
}
export function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.life -= dt;
    const step = p.vel.clone().multiplyScalar(dt),
      len = step.length();
    const dir = step.clone().divideScalar(len);
    let hitAt = null;
    const wh = raycastWorld(p.pos, dir, len);
    if (wh) hitAt = p.pos.clone().addScaledVector(dir, wh.t);
    // direct hits
    if (p.enemy) {
      const pp = p.pos.clone().addScaledVector(dir, len * 0.5);
      if (Math.hypot(pp.x - player.x, pp.z - player.z) < 0.6 && pp.y > player.y - 0.1 && pp.y < player.y + player.eye + 0.3) hitAt = hitAt || pp;
    } else {
      for (const e of enemies) {
        if (e.state === 'dead') continue;
        const pp = p.pos.clone().addScaledVector(dir, len * 0.5);
        if (Math.hypot(pp.x - e.x, pp.z - e.z) < e.T.radius + 0.2 && pp.y > e.y - 0.2 && pp.y < e.y + e.T.height + 0.2) {
          hitAt = hitAt || pp;
          break;
        }
      }
    }
    if (hitAt || p.life <= 0) {
      const at = hitAt || p.pos;
      if (p.rocket) {
        live.dmgSrc = 'rocket';
        explode(at, p.radius, p.dmg, p.enemy);
        live.dmgSrc = 'other';
      } else {
        spark(at, 0x80e0ff, 8);
        live.dmgSrc = 'drone';
        if (p.enemy && Math.hypot(at.x - player.x, at.z - player.z) < 0.9)
          hurtPlayer(Math.round(rand(p.dmg[0], p.dmg[1])), p.pos.x - p.vel.x, p.pos.z - p.vel.z);
        live.dmgSrc = 'other';
      }
      world.remove(p.obj);
      projectiles.splice(i, 1);
      continue;
    }
    p.pos.add(step);
    p.obj.position.copy(p.pos);
    if (p.rocket) {
      p.smokeT -= dt;
      if (p.smokeT <= 0) {
        p.smokeT = 0.03;
        smokePuff(p.pos.clone().addScaledVector(dir, -0.5), 0.35, 0.9);
      }
    }
  }
}
// ---------- EXPLOSIONS / BARRELS ----------
export function explode(at, radius, dmg, fromEnemy) {
  const dist = Math.hypot(at.x - player.x, at.z - player.z);
  sfx.boom(dist, at);
  live.shake = Math.max(live.shake, clamp(1.2 - dist / 25, 0, 1));
  const fb = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xffa040, blending: THREE.AdditiveBlending, depthWrite: false }));
  fb.position.copy(at);
  fb.scale.setScalar(0.5);
  world.add(fb);
  effects.push({ obj: fb, life: 0.45, max: 0.45, grow: radius * 2.6, kind: 'fireball' });
  const light = new THREE.PointLight(0xffa040, 60, radius * 6, 2);
  light.position.copy(at).add(new THREE.Vector3(0, 0.5, 0));
  world.add(light);
  effects.push({ obj: light, life: 0.35, max: 0.35, kind: 'light', base: 60 });
  for (let i = 0; i < 10; i++)
    smokePuff(at.clone().add(new THREE.Vector3(rand(-1, 1), rand(0, 1), rand(-1, 1)).multiplyScalar(radius * 0.4)), rand(1, 2), rand(1.5, 2.6));
  spark(at, 0xffc060, 22, 9);
  if (!dmg) dmg = 80;
  // damage everything in range
  for (const e of enemies) {
    if (e.state === 'dead') continue;
    const d = Math.hypot(e.x - at.x, e.z - at.z) - e.T.radius * 0.6;
    if (d < radius) damageEnemy(e, (fromEnemy ? dmg * 0.5 : dmg) * clamp(1 - d / radius, 0.25, 1), null, false, true, at);
  }
  if (dist < radius + 0.4) hurtPlayer(Math.round((fromEnemy ? dmg : dmg * 0.45) * clamp(1 - dist / (radius + 0.4), 0.2, 1)), at.x, at.z);
  for (const a of live.allies) {
    const da = Math.hypot(a.x - at.x, a.z - at.z);
    if (!a.dead && da < radius + 0.4) {
      const dd = dmg * clamp(1 - da / (radius + 0.4), 0.2, 1);
      fromEnemy ? hurtAlly(a, dd) : friendlyFire(a, dd);
    }
  }
  for (const b of barrels) if (!b.dead && Math.hypot(b.x - at.x, b.z - at.z) < radius + 0.5) setTimeout(() => detonate(b), rand(80, 220));
}
export function hitBarrel(b, dmg) {
  if (b.dead) return;
  b.hp -= dmg;
  spark(new THREE.Vector3(b.x, 0.7, b.z), 0xffd060, 5);
  if (b.hp <= 0) detonate(b);
}
export function detonate(b) {
  if (b.dead) return;
  b.dead = true;
  world.remove(b.obj);
  b.box.open = true;
  explode(new THREE.Vector3(b.x, 0.6, b.z), 4.2, 95, false);
  const scorch = new THREE.Mesh(
    new THREE.CircleGeometry(1.6, 16),
    new THREE.MeshBasicMaterial({ color: 0x1a1410, transparent: true, opacity: 0.65, depthWrite: false }),
  );
  scorch.rotation.x = -Math.PI / 2;
  scorch.position.set(b.x, 0.02, b.z);
  world.add(scorch);
}
// ---------- EFFECTS ----------
// bullet holes: a small pool of dark decals, reused oldest-first
const HOLE_GEO = new THREE.CircleGeometry(0.045, 10);
const HOLE_MAT = new THREE.MeshBasicMaterial({
  color: 0x1a1612,
  transparent: true,
  opacity: 0.85,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -4,
});
const HOLE_RING = new THREE.MeshBasicMaterial({
  color: 0x5a5248,
  transparent: true,
  opacity: 0.5,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -3,
});
const RING_GEO = new THREE.CircleGeometry(0.09, 10);
function boxNormal(p, b) {
  const c = [
    [Math.abs(p.x - b.x0), -1, 0, 0],
    [Math.abs(p.x - b.x1), 1, 0, 0],
    [Math.abs(p.z - b.z0), 0, 0, -1],
    [Math.abs(p.z - b.z1), 0, 0, 1],
    [Math.abs(p.y - b.h), 0, 1, 0],
  ];
  c.sort((a, b2) => a[0] - b2[0]);
  return new THREE.Vector3(c[0][1], c[0][2], c[0][3]);
}
function bulletHole(at, n) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(RING_GEO, HOLE_RING);
  const hole = new THREE.Mesh(HOLE_GEO, HOLE_MAT);
  hole.position.z = 0.002;
  g.add(ring, hole);
  g.scale.setScalar(rand(0.8, 1.25));
  g.position.copy(at).addScaledVector(n, 0.012);
  g.lookAt(at.clone().add(n));
  g.rotateZ(rand(0, 6));
  world.add(g);
  live.holes.push(g);
  if (live.holes.length > 70) world.remove(live.holes.shift());
}
// what a bullet does when it hits the world
export function impact(at, wh, dir) {
  const what = wh.ground
    ? 'stone'
    : wh.box.kind === 'barrel' || wh.box.car || wh.box.kind === 'gate' || wh.box.kind === 'post'
      ? 'metal'
      : Math.random() < 0.3 && at.y > 0.6 && at.y < 3.4 && wh.box.kind === 'wall'
        ? 'glass'
        : 'stone';
  sfx.impact(what, at);
  if (wh.ground) {
    for (let i = 0; i < 4; i++) dustPuff(at.clone().add(new THREE.Vector3(rand(-0.08, 0.08), 0.05, rand(-0.08, 0.08))), 0xb59a72);
    debris(at, 0x8a7658, 5, 2.6);
    bulletHole(at, new THREE.Vector3(0, 1, 0));
    return;
  }
  const n = boxNormal(at, wh.box);
  spark(at.clone().addScaledVector(n, 0.05), 0xffe0a0, 4, 3);
  dustPuff(at.clone().addScaledVector(n, 0.1), wh.box.kind === 'wall' ? 0xb8b2a6 : 0x9a9590);
  debris(at.clone().addScaledVector(n, 0.05), wh.box.kind === 'wall' ? 0x9a948a : 0x707070, 4, 3, n);
  if (wh.box.kind === 'wall' || wh.box.kind === 'flat' || wh.box.kind === 'gate') bulletHole(at, n);
}
// (right in front of your eyes grit and dust would fill the view, so those are left out)
const NEAR = 1.6,
  tooNear = at => at.distanceTo(camera.position) < NEAR;
export function dustPuff(at, color) {
  if (tooNear(at)) return;
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: SMOKE, color: new THREE.Color(color).multiplyScalar(0.5), transparent: true, opacity: 0.4, depthWrite: false }),
  );
  s.position.copy(at);
  s.scale.setScalar(0.15);
  world.add(s);
  effects.push({
    obj: s,
    life: 0.7,
    max: 0.7,
    kind: 'smoke',
    grow: rand(0.45, 0.7),
    vel: new THREE.Vector3(rand(-0.3, 0.3), rand(0.3, 0.8), rand(-0.3, 0.3)),
  });
}
const CHIP_GEO = new THREE.TetrahedronGeometry(0.007, 0);
const CHIP_MATS = new Map();
export function debris(at, color, n, speed, normal) {
  if (tooNear(at)) return;
  if (!CHIP_MATS.has(color)) CHIP_MATS.set(color, new THREE.MeshStandardMaterial({ color, roughness: 1 }));
  const mat = CHIP_MATS.get(color);
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(CHIP_GEO, mat);
    m.position.copy(at);
    m.scale.set(rand(0.5, 1.7), rand(0.3, 0.9), rand(0.5, 1.5));
    m.rotation.set(rand(0, 6), rand(0, 6), 0);
    world.add(m);
    const v = new THREE.Vector3(rand(-1, 1), rand(0.5, 1.6), rand(-1, 1)).normalize();
    if (normal) v.addScaledVector(normal, 1.2).normalize();
    effects.push({ obj: m, life: rand(0.5, 0.9), max: 0.9, kind: 'chip', vel: v.multiplyScalar(rand(0.5, 1) * speed), spin: rand(-12, 12) });
  }
}
// spent brass, ejected in the viewmodel scene so it flies out of the gun
const CASE_GEO = new THREE.CylinderGeometry(0.0065, 0.0065, 0.028, 7);
const CASE_MAT = new THREE.MeshStandardMaterial({ color: 0xa87c38, metalness: 0.95, roughness: 0.3 });
const SHELL_MAT = new THREE.MeshStandardMaterial({ color: 0xb02020, roughness: 0.5 });
export const casings = [];
export function ejectCasing(view, shell) {
  view.g.updateMatrixWorld();
  const port = view.fps
    ? view.fps.port.getWorldPosition(new THREE.Vector3())
    : view.g.localToWorld(new THREE.Vector3(0.025, 0.035, view.eject || -0.12));
  const m = new THREE.Mesh(CASE_GEO, shell ? SHELL_MAT : CASE_MAT);
  if (shell) m.scale.set(2.4, 1.9, 2.4);
  if (!shell) m.scale.setScalar(0.3);
  m.position.copy(port);
  m.rotation.set(rand(0, 3), 0, Math.PI / 2);
  vmScene.add(m);
  casings.push({ m, v: new THREE.Vector3(rand(1.7, 2.5), rand(0.7, 1.3), rand(-0.5, 0.1)), life: 0.4, spin: rand(14, 24) });
  if (casings.length > 24) {
    const c = casings.shift();
    vmScene.remove(c.m);
  }
}
export function updateCasings(dt) {
  for (let i = casings.length - 1; i >= 0; i--) {
    const c = casings[i];
    c.life -= dt;
    c.v.y -= 9.8 * dt;
    c.m.position.addScaledVector(c.v, dt);
    c.m.rotation.x += c.spin * dt;
    c.m.rotation.y += c.spin * 0.6 * dt;
    if (c.life <= 0) {
      vmScene.remove(c.m);
      casings.splice(i, 1);
    }
  }
}
// kill feed (top right)
export const feed = [];
export function addFeed(html) {
  feed.unshift({ html, t: 4 });
  if (feed.length > 5) feed.pop();
  $('killfeed').innerHTML = feed.map(f => `<div>${f.html}</div>`).join('');
}
export function updateFeed(dt) {
  let changed = false;
  for (let i = feed.length - 1; i >= 0; i--) {
    feed[i].t -= dt;
    if (feed[i].t <= 0) {
      feed.splice(i, 1);
      changed = true;
    }
  }
  if (changed) $('killfeed').innerHTML = feed.map(f => `<div>${f.html}</div>`).join('');
}
export function tracer(a, b, color, width) {
  const len = a.distanceTo(b);
  if (len < 0.5) return;
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012 * width, 0.012 * width, len, 4, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  m.position.copy(a).lerp(b, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  world.add(m);
  effects.push({ obj: m, life: 0.06, max: 0.06, kind: 'fade' });
}
export function spark(at, color, n, speed = 4) {
  if (tooNear(at)) n = Math.min(n, 2);
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, blending: THREE.AdditiveBlending, depthWrite: false }));
    s.scale.setScalar(rand(0.02, 0.05) * Math.min(1, at.distanceTo(camera.position) / 4 + 0.25));
    s.position.copy(at);
    world.add(s);
    effects.push({
      obj: s,
      life: rand(0.15, 0.4),
      max: 0.4,
      kind: 'spark',
      vel: new THREE.Vector3(rand(-1, 1), rand(0, 1.5), rand(-1, 1)).normalize().multiplyScalar(rand(0.4, 1) * speed),
    });
  }
}
function smokePuff(at, size, life) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE, color: 0x8a8580, transparent: true, opacity: 0.5, depthWrite: false }));
  s.position.copy(at);
  s.scale.setScalar(size * 0.5);
  world.add(s);
  effects.push({ obj: s, life, max: life, kind: 'smoke', grow: size, vel: new THREE.Vector3(rand(-0.3, 0.3), rand(0.4, 1.0), rand(-0.3, 0.3)) });
}
export function updateEffects(dt) {
  for (let i = effects.length - 1; i >= 0; i--) {
    const f = effects[i];
    f.life -= dt;
    const k = Math.max(0, f.life / f.max);
    if (f.kind === 'spark') {
      f.obj.position.addScaledVector(f.vel, dt);
      f.vel.y -= 9 * dt;
      f.obj.material.opacity = k;
    } else if (f.kind === 'smoke') {
      f.obj.position.addScaledVector(f.vel, dt);
      f.obj.scale.setScalar(f.grow * (0.5 + (1 - k) * 0.9));
      f.obj.material.opacity = 0.5 * k;
    } else if (f.kind === 'fireball') {
      f.obj.scale.setScalar(f.grow * (0.4 + (1 - k) * 0.8));
      f.obj.material.opacity = k;
    } else if (f.kind === 'light') f.obj.intensity = f.base * k;
    else if (f.kind === 'ring') {
      f.obj.scale.setScalar(1 + (1 - k) * f.grow);
      f.obj.material.opacity = 0.6 * k;
    } else if (f.kind === 'pool') {
      f.t += dt;
      f.obj.scale.setScalar(f.grow * Math.min(1, 0.3 + f.t * 0.45));
    } else if (f.kind === 'chip') {
      f.vel.y -= 12 * dt;
      f.obj.position.addScaledVector(f.vel, dt);
      if (f.obj.position.y < 0.015) {
        f.obj.position.y = 0.015;
        f.vel.multiplyScalar(0.3);
        f.vel.y = Math.abs(f.vel.y) * 0.3;
      }
      f.obj.rotation.x += f.spin * dt;
      f.obj.rotation.z += f.spin * dt;
      if (f.life < 0.15) f.obj.scale.multiplyScalar(0.85);
    } else if (f.obj.material) f.obj.material.opacity = k;
    if (f.life <= 0) {
      world.remove(f.obj);
      if (f.obj.material && f.kind !== 'chip') f.obj.material.dispose();
      if (f.obj.geometry && f.kind === 'fade') f.obj.geometry.dispose();
      effects.splice(i, 1);
    }
  }
}
