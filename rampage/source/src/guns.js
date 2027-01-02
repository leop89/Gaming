// The gun in your hands: models, firing, reloading, and being hurt.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { sfx } from './sound.js';
import { live } from './state.js';
import { clamp, rand, $, WEAPONS } from './core.js';
import { camera, vmScene } from './render.js';
import { FLASH } from './textures.js';
import { TPL, MODELS } from './assets.js';
import { diff } from './settings.js';
import { enemies, player, keys, raycastWorld } from './world.js';
import { damageEnemy, gunNoise } from './ape_body.js';
import { friendlyFire } from './citizens.js';
import { chimpHitT } from './ape_hits.js';
import { dmgLog } from './grenades.js';
import { spawnRocket, hitBarrel, impact, ejectCasing, tracer, spark } from './effects.js';
import { showMessage } from './hud.js';
import { endGame } from './screens.js';

// ---------- PLAYER: GUNS ----------
export const vm = new THREE.Group(); // viewmodel root, lives in vmScene in front of vmCam
vmScene.add(vm);
export const GUN_VIEW = {};
const FPS_RIG = {
  fps_rifle: {
    anim: { idle: 'Anim_Idle', walk: 'Anim_Walk', run: 'Anim_Run', fire: 'Anim_Shoot', reload: 'Reload_Fast', draw: 'Anim_Draw' },
    hip: [0.05, -0.052, -0.035],
    ads: [-0.043, -0.006, 0.03],
    gun: /^(Rifle|Silencer)$/,
    bone: 'ACRRifle_058',
  },
  fps_pistol: {
    anim: { idle: 'Pistol_Idle', walk: 'Pistol_Walk', fire: 'Pistol_Fire', reload: 'Reload_easy' },
    hip: [0.03, -0.02, 0.03],
    ads: [-0.027, 0.071, 0.05],
    gun: /^xd_frame\.001/,
    bone: 'Rif_059',
  },
  fps_shotgun: {
    anim: { idle: 'SG_FPS_Idle', walk: 'SG_FPS_Walk', fire: 'SG_FPS_Shot', reload: 'SG_FPS_Reload' },
    hip: [0.075, -0.075, 0.06],
    ads: [0.03, -0.045, 0.06],
    gun: /^remington$/,
    bone: 'Body_058',
  },
};
// a first-person rig (arms + weapon, animated): the rig's Head_Cam bone is the eye
function buildFpsView(W, g) {
  const R = FPS_RIG[W.fps],
    src = MODELS[W.fps];
  if (!src) return null;
  const rig = SkeletonUtils.clone(src.scene);
  rig.rotation.y = Math.PI;
  rig.position.y = -0.22;
  const holder = new THREE.Group();
  holder.add(rig);
  g.add(holder);
  const mixer = new THREE.AnimationMixer(rig),
    act = {};
  for (const [role, key] of Object.entries(R.anim)) {
    const clip = src.animations.find(a => a.name.includes(key));
    if (!clip) continue;
    const a = mixer.clipAction(clip);
    if (role === 'fire' || role === 'reload' || role === 'draw') {
      a.setLoop(THREE.LoopOnce);
      a.clampWhenFinished = false;
    }
    act[role] = a;
  }
  rig.traverse(o => {
    if (o.isMesh) {
      o.frustumCulled = false;
      o.castShadow = false;
      if (o.material.transparent) o.renderOrder = 2;
    }
  });
  rig.traverse(o => {
    if (o.isMesh && /arm|glove|sleeve|hand/i.test(o.material.name))
      Object.assign(o.material, { roughness: 1, roughnessMap: null, metalness: 0, metalnessMap: null, envMapIntensity: 0.6 }); // cloth does not glint
  });
  act.idle.play();
  mixer.update(0.01);
  g.updateMatrixWorld(true);
  // find the muzzle (front of the barrel) and the ejection port, pinned to the weapon's bone
  const bone = rig.getObjectByName(R.bone) || rig,
    pts = [],
    v = new THREE.Vector3();
  rig.traverse(o => {
    if (o.isSkinnedMesh && R.gun.test(o.material.name)) {
      const P = o.geometry.attributes.position;
      for (let i = 0; i < P.count; i += 2) {
        o.getVertexPosition(i, v);
        o.localToWorld(v);
        pts.push(v.clone());
      }
    }
  });
  const muzzle = new THREE.Object3D(),
    port = new THREE.Object3D();
  if (pts.length) {
    let minZ = 1e9,
      maxZ = -1e9,
      maxY = -1e9;
    for (const p of pts) {
      minZ = Math.min(minZ, p.z);
      maxZ = Math.max(maxZ, p.z);
    }
    const front = pts.filter(p => p.z < minZ + 0.012),
      c = new THREE.Vector3();
    front.forEach(p => c.add(p));
    c.divideScalar(front.length || 1);
    const mid = pts.filter(p => Math.abs(p.z - (minZ + (maxZ - minZ) * 0.62)) < 0.02);
    for (const p of mid) maxY = Math.max(maxY, p.y);
    bone.add(muzzle);
    muzzle.position.copy(bone.worldToLocal(c.clone()));
    bone.add(port);
    port.position.copy(bone.worldToLocal(new THREE.Vector3(c.x + 0.02, (mid.length ? maxY : c.y) - 0.01, minZ + (maxZ - minZ) * 0.62)));
  }
  return { rig, holder, mixer, act, muzzle, port, R, base: 'idle' };
}
export let vmMuzzleLight, worldMuzzleLight;
export function buildViewmodels() {
  const skin = new THREE.MeshStandardMaterial({ color: 0xd9a066, roughness: 0.8 });
  const glove = new THREE.MeshStandardMaterial({ color: 0x2b2b2b, roughness: 0.9 });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x4e6b2e, roughness: 0.95 });
  for (const k in WEAPONS) {
    const W = WEAPONS[k];
    const g = new THREE.Group();
    if (W.fps) {
      const F = buildFpsView(W, g);
      if (F) {
        const flash = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: FLASH, color: 0xffe0a0, blending: THREE.AdditiveBlending, depthWrite: false }),
        );
        F.muzzle.add(flash);
        g.updateMatrixWorld(true);
        flash.scale.setScalar((k === '3' ? 0.42 : 0.3) / F.muzzle.getWorldScale(new THREE.Vector3()).x);
        flash.visible = false;
        g.traverse(o => {
          if (o.material) {
            o.material = o.material.clone();
            o.material.fog = false;
          }
        });
        g.visible = false;
        vm.add(g);
        GUN_VIEW[k] = { g, flash, fps: F };
        continue;
      }
    }
    const gun = (TPL[W.model] ? TPL[W.model].scene : MODELS[W.model].scene).clone(true);
    gun.scale.setScalar(W.scale);
    if (W.thick) gun.scale.z *= W.thick;
    gun.rotation.y = -Math.PI / 2; // barrel (-x) now points forward
    if (W.offset) gun.position.set(W.offset[0], W.offset[1], W.offset[2]);
    g.add(gun);
    // hands & forearms (blocky toon hands are skipped for the realistic guns)
    if (!W.noHands) {
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, 0.12), glove);
      hand.position.set(0, -0.06, 0.04);
      g.add(hand);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.42, 10), sleeve);
      arm.rotation.x = Math.PI / 2 - 0.35;
      arm.position.set(0.04, -0.14, 0.24);
      g.add(arm);
      const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, 0.05, 10), skin);
      wrist.rotation.x = Math.PI / 2 - 0.35;
      wrist.position.set(0.02, -0.08, 0.06);
      g.add(wrist);
      if (k !== '1') {
        const hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.12), glove);
        hand2.position.set(-0.03, -0.03, W.hand2 || -0.24 * (W.scale / 0.42));
        g.add(hand2);
        const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.5, 10), sleeve);
        arm2.rotation.set(Math.PI / 2 - 0.5, 0, 0.5);
        arm2.position.set(-0.16, -0.16, -0.04);
        g.add(arm2);
      }
    }
    const mz = new THREE.Vector3(W.muzzle[0], W.muzzle[1], W.muzzle[2])
      .multiplyScalar(W.scale)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2);
    if (W.offset) mz.add(new THREE.Vector3(W.offset[0], W.offset[1], W.offset[2]));
    const flash = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: FLASH, color: 0xffe0a0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }),
    );
    flash.position.copy(mz);
    flash.scale.setScalar(k === '3' ? 0.5 : 0.32);
    flash.visible = false;
    flash.material.depthTest = true;
    g.add(flash);
    g.traverse(o => {
      if (o.material) {
        o.material = o.material.clone();
        o.material.fog = false;
      }
      o.castShadow = false;
    });
    g.position.set(W.hold[0], W.hold[1], W.hold[2]);
    g.visible = false;
    vm.add(g);
    GUN_VIEW[k] = { g, flash, muzzle: mz };
  }
  vmMuzzleLight = new THREE.PointLight(0xffc070, 0, 3, 2);
  vmScene.add(vmMuzzleLight);
  vmMuzzleLight.position.set(0.15, -0.1, -0.8);
  worldMuzzleLight = new THREE.PointLight(0xffc070, 0, 12, 2);
  camera.add(worldMuzzleLight);
  worldMuzzleLight.position.set(0.2, -0.1, -1);
}
function fpsOneShot(F, role, speed) {
  const a = F.act[role];
  if (!a) return;
  if (F.one && F.one !== a) F.one.fadeOut(0.05);
  a.reset();
  a.timeScale = speed;
  a.setEffectiveWeight(1)
    .fadeIn(role === 'fire' ? 0.02 : 0.1)
    .play();
  F.one = a;
  F.oneT = a.getClip().duration / speed;
}
export function updateFps(F, dt, moving, sprint) {
  if (F.one) {
    F.oneT -= dt;
    if (F.oneT <= 0.08) {
      F.one.fadeOut(0.12);
      F.one = null;
    }
  }
  const want = sprint && F.act.run ? 'run' : moving && F.act.walk ? 'walk' : 'idle';
  if (want !== F.base) {
    const a = F.act[want],
      b = F.act[F.base];
    a.reset().setEffectiveWeight(1).play();
    b.crossFadeTo(a, 0.25, false);
    F.base = want;
  }
  if (F.act.walk) F.act.walk.timeScale = sprint && !F.act.run ? 1.5 : 1;
  F.mixer.update(dt);
}
export function switchWeapon(n) {
  if (!player.has[n] || player.weapon === n) return;
  player.weapon = n;
  player.reloading = 0;
  player.swapT = 0.35;
  sfx.swap();
  const v = GUN_VIEW[n];
  if (v && v.fps) {
    if (v.fps.act.draw) fpsOneShot(v.fps, 'draw', 1.3);
    else v.fps.oneT = 0;
  }
}
export function startReload() {
  const W = WEAPONS[player.weapon],
    w = player.weapon;
  if (player.reloading > 0 || player.mag[w] >= W.mag || player.ammo[w] <= 0) return;
  // instant reload: the magazine refills the moment you press R (or run dry)
  const take = Math.min(W.mag - player.mag[w], player.ammo[w]);
  player.mag[w] += take;
  player.ammo[w] -= take;
  player.reloading = 0;
  player.kick = 0.4;
  sfx.reload(w);
  if (w === 3) sfx.pump();
  const view = GUN_VIEW[w];
  if (view && view.fps && view.fps.act.reload) fpsOneShot(view.fps, 'reload', w === 3 ? 3.2 : 1.6); // quick reload animation (the mag is already full)
}
export function fire() {
  const w = player.weapon,
    W = WEAPONS[w];
  if (player.mag[w] <= 0 && player.ammo[w] > 0) startReload();
  if (player.reloading > 0 || player.swapT > 0) return;
  if (live.elapsed - player.lastShot < W.rate) return;
  if (player.mag[w] <= 0) {
    if (player.ammo[w] > 0) startReload();
    else {
      // dry: click, then swap to the best gun that still has rounds
      sfx.click();
      player.lastShot = live.elapsed;
      const next = [2, 3, 1].find(k => k !== w && player.has[k] && (player.mag[k] > 0 || player.ammo[k] > 0) && WEAPONS[k]);
      if (next && (player.dryT || 0) < live.elapsed) {
        player.dryT = live.elapsed + 0.6;
        switchWeapon(next);
        showMessage('Out of ammo — switching weapons. Grab the ammo boxes!', 2);
      }
    }
    return;
  }
  player.lastShot = live.elapsed;
  player.mag[w]--;
  live.shotsFired++;
  sfx[W.sound]();
  const view = GUN_VIEW[w];
  view.flash.visible = true;
  view.flash.material.rotation = rand(0, 6);
  view.flashT = 0.05;
  vmMuzzleLight.intensity = 0.5;
  worldMuzzleLight.intensity = 14;
  if (view.fps && view.fps.act.fire) fpsOneShot(view.fps, 'fire', W.auto ? 1.6 : 1.3);
  player.kick = 1;
  if (W.pellets > 1)
    setTimeout(() => {
      if (GUN_VIEW[w] && player.weapon === w) ejectCasing(GUN_VIEW[w], true);
    }, 380);
  else if (!W.rocket) {
    ejectCasing(view);
    if (!W.auto || live.shotsFired % 3 === 0) sfx.casing();
  }
  player.recoilP += W.recoil * (player.aim > 0.5 ? 0.6 : 1) * (player.crouch ? 0.7 : 1);
  player.recoilY += rand(-1, 1) * W.recoil * 0.3;
  const camDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const origin = camera.getWorldPosition(new THREE.Vector3());
  camera.updateMatrixWorld();
  view.g.updateMatrixWorld();
  const muzzleWorld = camera.localToWorld(view.flash.getWorldPosition(new THREE.Vector3())); // vm-space -> world
  if (W.rocket) {
    const target = origin.clone().addScaledVector(camDir, 60);
    spawnRocket(muzzleWorld.clone().addScaledVector(camDir, 0.3), target, 30, W.dmg, false, 4);
  } else {
    let anyHit = false;
    const moving = keys.w || keys.a || keys.s || keys.d;
    const spread =
      (W.spread * (player.aim > 0.5 ? 0.4 : 1) + live.spreadBloom * (W.auto ? 1 : 0.5) + (moving ? 0.01 : 0) + (player.onGround ? 0 : 0.03)) *
      (player.crouch ? 0.6 : 1);
    for (let p = 0; p < W.pellets; p++) {
      const d = camDir
        .clone()
        .add(new THREE.Vector3(rand(-spread, spread), rand(-spread, spread), rand(-spread, spread)))
        .normalize();
      const res = shootRay(origin, d, W, muzzleWorld);
      if (res) anyHit = true;
    }
    if (anyHit) live.shotsHit++;
    live.spreadBloom = Math.min(0.05, live.spreadBloom + (W.auto ? 0.006 : 0.012));
  }
  // gunfire draws attention
  gunNoise(W.rocket ? 36 : w === 1 ? 20 : 27);
  if (player.mag[w] === 0 && player.ammo[w] > 0)
    setTimeout(() => {
      if (player.weapon === w) startReload();
    }, 250);
}
function shootRay(origin, dir, W, muzzleWorld) {
  const wh = raycastWorld(origin, dir, W.range);
  let best = wh ? wh.t : W.range,
    enemyHit = null,
    head = false;
  let allyHit = null;
  for (const e of enemies) {
    if (e.state === 'dead') continue;
    {
      // chimps: hit shapes that follow the body (head, torso, front and back legs)
      const r = chimpHitT(e, origin, dir);
      if (r && r.t < best) {
        best = r.t;
        enemyHit = e;
        head = r.head;
      }
      continue;
    }
    // ray vs vertical cylinder
    const ox = origin.x - e.x,
      oz = origin.z - e.z;
    const a = dir.x * dir.x + dir.z * dir.z,
      b = 2 * (ox * dir.x + oz * dir.z),
      c = ox * ox + oz * oz - e.T.radius * e.T.radius;
    const disc = b * b - 4 * a * c;
    if (disc < 0) continue;
    const t = (-b - Math.sqrt(disc)) / (2 * a);
    if (t <= 0 || t >= best) continue;
    const y = origin.y + dir.y * t;
    const hh = e.T.height * 1;
    const y0 = e.y - 0,
      y1 = e.y + hh;
    if (y < y0 || y > y1) continue;
    best = t;
    enemyHit = e;
    head = !e.chimp && !e.T.boss && y > e.y + hh * 0.8;
  }
  for (const a of live.allies) {
    // the citizens can be hit too
    if (a.dead) continue;
    const ox = origin.x - a.x,
      oz = origin.z - a.z,
      A = dir.x * dir.x + dir.z * dir.z,
      Bq = 2 * (ox * dir.x + oz * dir.z),
      C = ox * ox + oz * oz - 0.34 * 0.34;
    const disc = Bq * Bq - 4 * A * C;
    if (disc < 0) continue;
    const t = (-Bq - Math.sqrt(disc)) / (2 * A);
    if (t <= 0 || t >= best) continue;
    const y = origin.y + dir.y * t;
    if (y < 0 || y > 1.82) continue;
    best = t;
    allyHit = a;
    enemyHit = null;
    head = y > 1.5;
  }
  const end = origin.clone().addScaledVector(dir, best);
  tracer(muzzleWorld, end, 0xfff0b0, 0.7);
  if (allyHit) {
    spark(end, 0xd0402a, 6);
    friendlyFire(allyHit, W.dmg * (head ? 2 : 1) * (W.pellets > 1 ? clamp(1.25 - best / 25, 0.3, 1.25) : 1));
    live.hitMarker = 0.18;
    live.hitHead = head;
    sfx.hitmark();
    sfx.impact('flesh', allyHit);
    return true;
  }
  if (enemyHit) {
    damageEnemy(enemyHit, W.dmg * (W.pellets > 1 ? clamp(1.25 - best / 25, 0.3, 1.25) : 1), end, head, false);
    live.hitMarker = 0.18;
    live.hitHead = head;
    head ? sfx.head() : sfx.hitmark();
    sfx.impact('flesh', enemyHit);
    return true;
  }
  if (wh) {
    if (wh.box && wh.box.kind === 'barrel') {
      hitBarrel(wh.box.ref, W.dmg);
      return true;
    }
    impact(end, wh, dir);
  }
  return false;
}
export function hurtPlayer(dmg, fx, fz) {
  if (live.gameState !== 'playing' || !isFinite(dmg) || dmg <= 0) return;
  if (player.armor > 0) {
    const soak = Math.min(player.armor, Math.round(dmg * 0.75));
    player.armor -= soak;
    dmg -= soak;
  } // the body shield takes most of each hit until it's used up
  if (live.dmgSrc !== 'self') dmg = Math.max(1, Math.round(dmg * diff().dmg));
  dmgLog[live.dmgSrc] = (dmgLog[live.dmgSrc] || 0) + dmg;
  live.hpGhostHold = 0.5;
  player.hp -= dmg;
  live.hurtFlash = Math.min(0.7, live.hurtFlash + 0.35);
  live.shake = Math.max(live.shake, 0.25);
  sfx.hurt();
  const ang = Math.atan2(fx - player.x, fz - player.z);
  const rel = Math.atan2(Math.sin(ang - (player.yaw + Math.PI)), Math.cos(ang - (player.yaw + Math.PI)));

  showDamageDir(ang);
  if (player.hp <= 0) {
    player.hp = 0;
    endGame(false);
  }
}
function showDamageDir(ang) {
  const rel = ang - player.yaw - Math.PI;
  const el = $('dmgDir');
  el.style.transform = `translate(-50%,-50%) rotate(${-rel}rad)`;
  el.style.opacity = 1;
  live.dmgDirT = 0.8;
}
