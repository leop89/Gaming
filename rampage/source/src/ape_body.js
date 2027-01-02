// Making an ape: model, size, movement clips, health, being hit.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { sfx, apeSfx } from './sound.js';
import { live } from './state.js';
import { clamp, rand, esc, ENEMY_TYPES } from './core.js';
import { canvasTex } from './textures.js';
import { MODELS } from './assets.js';
import { SETTINGS } from './settings.js';
import { world, enemies, player, blocked } from './world.js';
import { allyHitting } from './citizens.js';
import { chimpHit, chimpDie } from './ape_hits.js';
import { debris, addFeed, spark } from './effects.js';
import { showMessage } from './hud.js';
import { streetKill } from './waves.js';
import { startleCitizens } from './citizens.js';
import { dressApe, keepShape } from './ape_looks.js';

// ---------- ENEMIES ----------
export function spawnEnemy(type, x, z, perch) {
  const e = spawnChimp(ENEMY_TYPES[type], x, z, perch);
  e.circ = Math.random() < 0.5 ? -1 : 1;
  enemies.push(e);
  return e;
}
export const _up = new THREE.Vector3(0, 1, 0),
  _bm = new THREE.Matrix4();
export function play(e, role, fade = 0.18) {
  const a = e.actions[role];
  if (!a || e.cur === a) return;
  a.reset().setEffectiveWeight(1).play();
  if (e.cur) e.cur.crossFadeTo(a, fade, false);
  e.cur = a;
}
export function damageEnemy(e, dmg, point, head, explosive, from) {
  if (e.state === 'dead') return;
  if (e.T.armor && !explosive) dmg *= e.T.armor;
  if (head && !e.T.boss) {
    dmg *= 2.2;
    live.headshots++;
  } else if (head) {
    dmg *= 1.4;
    live.headshots++;
  }
  e.lastHitHead = !!head;
  // remember the last blow: if it kills, the body is thrown by it
  const src = from || new THREE.Vector3(player.x, player.y + player.eye, player.z),
    at = point ? point.clone() : new THREE.Vector3(e.x, e.y + e.T.height * 0.5, e.z),
    dir = at.clone().sub(src).normalize();
  if (explosive) dir.y = Math.max(dir.y, 0) + 0.55;
  e.blow = { at, dir, power: explosive ? 5.5 : clamp(dmg * 0.11, 1.8, 5), wide: !!explosive };
  e.hp -= dmg;
  e.flash = 0.1;
  if (!e.T.boss) {
    // knockback away from the shot
    const ax = e.x - (point ? player.x : e.x),
      az = e.z - (point ? player.z : e.z),
      al = Math.hypot(ax, az) || 1;
    const push = explosive ? 3.2 : head ? 1.6 : clamp(dmg / 14, 0.4, 1.6);
    e.kx = (e.kx || 0) + (ax / al) * push;
    e.kz = (e.kz || 0) + (az / al) * push;
  }
  if (head && point && !e.T.boss) {
    spark(point, 0xd0302a, 12, 5);
    debris(point, 0x8a1c18, 3, 2);
  }
  if (point) {
    spark(point, 0x9a1810, 7, 3.5);
    if (Math.random() < 0.5) debris(point, 0x5a0c08, 2, 1.5);
  }
  if (e.hp <= 0) {
    killEnemy(e);
    return;
  }
  chimpHit(e, dmg, head);
  return;
}
function killEnemy(e) {
  e.state = 'dead';
  live.kills++;
  let gained = e.T.score;
  if (!allyHitting) {
    gained = streetKill(e);
  }
  {
    live.killMarkT = 0.35;
    sfx.kill();
    addFeed(`<b>${esc(e.T.name)}</b> ✖ ${e.lastHitHead ? '<i>HEADSHOT</i> ' : ''}<span>+${gained}</span>`);
  }
  chimpDie(e);
  return;
}
// ---------- CHIMPS: escaped research subjects ----------
// Animations from the model: idle, knuckle-walk, gallop, bipedal walk, pant-hoot display.
// The display clip is cut into pieces: rearing up to scream (alert), arms up then down (rock throw / slam).
const CHIMP_CLIPS = { idle: '01_Idle', walk: '02_KnuckleWalk', run: '03_Gallop', biped: '04_BipedalWalk', display: '05_PantHoot_Display' };
const SEG = { alert: [6.6, 10.1], throw: [7.55, 9.55], slam: [7.0, 10.0], hoot: [0.4, 4.4] };
const BASE_SCALE = 0.56; // a normal adult chimp (about 1 m tall on all fours)
function findBone(obj, re) {
  let b = null;
  obj.traverse(o => {
    if (!b && o.isBone && re.test(o.name)) b = o;
  });
  return b;
}
const COLLAR_MAT = new THREE.MeshStandardMaterial({ color: 0x2a2d30, roughness: 0.55, metalness: 0.4, vertexColors: true });
export const LED_BLINK = { value: 1 };
COLLAR_MAT.onBeforeCompile = sh => {
  // the collar's red tag light blinks (vertex colours above 1 mark it)
  sh.uniforms.uBlink = LED_BLINK;
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform float uBlink;')
    .replace(
      '#include <color_fragment>',
      '#include <color_fragment>\n#ifdef USE_COLOR\n diffuseColor.rgb = diffuse * min(vColor.rgb, vec3(1.0));\n#endif',
    )
    .replace(
      '#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n#ifdef USE_COLOR\n totalEmissiveRadiance += max(vColor.rgb - 1.0, vec3(0.0)) * 0.5 * uBlink;\n#endif',
    );
};
const BLOOD_TEX = [0, 1, 2].map(() =>
  canvasTex(256, (g, s) => {
    // overlapping soft blots make a pool with a natural edge, plus a few drops
    const blot = (x, y, r, a) => {
      const gr = g.createRadialGradient(x, y, r * 0.55, x, y, r);
      gr.addColorStop(0, `rgba(255,255,255,${a})`);
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    };
    blot(s / 2, s / 2, s * 0.27, 1);
    for (let i = 0; i < 16; i++) {
      const a = rand(0, 6.28),
        d = rand(0.1, 0.29) * s;
      blot(s / 2 + Math.cos(a) * d, s / 2 + Math.sin(a) * d * 0.8, rand(0.05, 0.15) * s, 1);
    }
    for (let i = 0; i < 12; i++) {
      const a = rand(0, 6.28),
        d = rand(0.36, 0.47) * s;
      blot(s / 2 + Math.cos(a) * d, s / 2 + Math.sin(a) * d, rand(0.006, 0.022) * s, 0.9);
    }
  }),
);
export const BLOOD_MATS = BLOOD_TEX.map(
  t =>
    new THREE.MeshStandardMaterial({
      color: 0x3c0505,
      alphaMap: null,
      map: t,
      roughness: 0.55,
      envMapIntensity: 0.25,
      metalness: 0,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
    }),
);
export const BLOOD_GEO = new THREE.PlaneGeometry(1, 1);
export function freeSpot(x, z, r) {
  // nearest spot around (x, z) that isn't inside anything
  if (!blocked(x, z, r)) return [x, z];
  for (let d = 0.5; d < 8; d += 0.5)
    for (let a = 0; a < 6.28; a += 0.4) {
      const nx = x + Math.cos(a) * d,
        nz = z + Math.sin(a) * d;
      if (!blocked(nx, nz, r)) return [nx, nz];
    }
  return [x, z];
}
// the silverback is a different animal (its own model and clips): its clips are slowed to a heavy gait, and the chimp's
// display segments (bash, stomp, alert) are mapped onto its attack and stomp clips
const GORILLA_CLIPS = { idle: 'gorillaidle', walk: 'gorillarun', run: 'gorillarun', stomp: 'gorillastomp', attack: 'gorillaattack' };
const GSEG = { alert: 'stomp', throw: 'attack', slam: 'stomp', hoot: 'stomp' };
let GORILLA = null;
function gorillaKit() {
  if (GORILLA || !MODELS.Gorilla) return GORILLA;
  const src = MODELS.Gorilla,
    sc = src.scene;
  sc.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(sc, true),
    h = b.max.y - b.min.y;
  const slow = (c, k) => {
    const n = c.clone();
    for (const t of n.tracks) for (let i = 0; i < t.times.length; i++) t.times[i] *= k;
    n.resetDuration();
    return n;
  };
  const clips = {};
  for (const [role, name] of Object.entries(GORILLA_CLIPS)) {
    const c = src.animations.find(a => a.name === name);
    if (c) clips[role] = slow(c, role === 'walk' ? 2.6 : role === 'run' ? 1.6 : role === 'attack' ? 2.5 : 1);
  }
  GORILLA = { norm: 1.78 / h, minY: b.min.y, cx: (b.min.x + b.max.x) / 2, cz: (b.min.z + b.max.z) / 2, clips };
  return GORILLA;
}
function spawnChimp(T, x, z, perch) {
  if (T.gorilla && !gorillaKit()) T = ENEMY_TYPES.b; // (no gorilla model loaded: a big male instead)
  const src = T.gorilla ? MODELS.Gorilla : MODELS.Chimp;
  if (!perch) [x, z] = freeSpot(x, z, T.radius + 0.1);
  let obj;
  if (T.gorilla) {
    const G = gorillaKit();
    obj = new THREE.Group();
    const inner = SkeletonUtils.clone(src.scene);
    inner.scale.setScalar(G.norm);
    inner.position.set(-G.cx * G.norm, -G.minY * G.norm, -G.cz * G.norm);
    const turn = new THREE.Group();
    turn.rotation.y = Math.PI / 2;
    turn.add(inner);
    obj.add(turn); // the model faces sideways
  } else obj = SkeletonUtils.clone(src.scene);
  obj.scale.setScalar(T.scale);
  obj.rotation.order = 'YXZ';
  const flashMats = [];
  const tint = new THREE.Color(T.tint).offsetHSL(rand(-0.01, 0.01), 0, rand(-0.05, 0.05));
  obj.traverse(o => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    o.userData.ownMaterial = true;
    o.castShadow = true;
    o.frustumCulled = false;
    const n = o.material.name;
    if (/Body|Head/.test(n)) {
      o.material.color.copy(tint);
      flashMats.push(o.material);
    }
    if (T.gorilla) {
      o.material.roughness = 0.88;
      o.material.metalness = 0;
      o.material.color.setHex(0x8a8a8a);
      if (!o.material.emissive) o.material.emissive = new THREE.Color(0);
      flashMats.push(o.material);
    }
    if (/Eye/.test(n)) {
      o.material.emissive = new THREE.Color(T.boss ? 0xff1a08 : 0x7a0e06);
      o.material.emissiveIntensity = T.boss ? 2.2 : 0.9;
    }
    if (/Eye|Mouth|Tongue/.test(n)) o.castShadow = false;
    if (/Tongue/.test(n)) o.visible = false;
  });
  const mixer = new THREE.AnimationMixer(obj),
    actions = {};
  if (T.gorilla) {
    for (const [role, clip] of Object.entries(GORILLA.clips)) actions[role] = mixer.clipAction(clip);
    actions.display = actions.stomp;
    actions.biped = actions.walk;
  } else
    for (const [role, clipName] of Object.entries(CHIMP_CLIPS)) {
      const clip = src.animations.find(a => a.name === clipName);
      if (!clip) continue;
      actions[role] = mixer.clipAction(clip);
    }
  if (perch) {
    let top = 0;
    for (const c of live.colliders) if (x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) top = Math.max(top, c.h);
    if (top > 0.5) perch = top;
  } // sit right on the roof
  const e = {
    type: T.key,
    T,
    obj,
    mixer,
    actions,
    cur: null,
    x,
    z,
    y: perch || 0,
    yaw: rand(0, Math.PI * 2),
    hp: T.hp,
    maxHp: T.hp,
    state: 'idle',
    chimp: true,
    cool: 0,
    pain: 0,
    path: null,
    pathT: 0,
    lastX: x,
    lastZ: z,
    seeT: 0,
    sees: false,
    flash: 0,
    seeTimer: rand(0, 0.3),
    sizeK: T.scale / BASE_SCALE,
    flashMats,
    perch: perch || 0,
    home: { x, z },
    wanderT: rand(1, 6),
    phase: rand(0, 6.28),
    rockCool: rand(0.5, 1.5),
    slamCool: 3,
    atk: false,
    hop: 0,
    noPathT: 0,
    hootT: rand(6, 20),
  };
  if (T.gorilla) {
    e.head = findBone(obj, /Head_0/);
    e.spine = findBone(obj, /Spine1_/);
    e.pelvis = findBone(obj, /Pelvis/);
    e.neckB = findBone(obj, /Neck_/);
  } else {
    e.head = findBone(obj, /^DEF-head/);
    e.spine = findBone(obj, /^DEF-spine0?4/) || findBone(obj, /^DEF-spine/);
    e.pelvis = findBone(obj, /^DEF-pelvis/);
    e.neckB = findBone(obj, /^DEF-neck0?1/);
  }
  // a lab ID collar with a blinking red light (they're escaped test subjects)
  const neck = T.gorilla ? null : findBone(obj, /^DEF-neck0?1/);
  if (neck) {
    // collar + red light in one mesh (two material groups would cost a second draw call, so the light is a vertex colour)
    const cg = new THREE.TorusGeometry(0.068, 0.013, 6, 18),
      col = new Float32Array(cg.attributes.position.count * 3),
      P = cg.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const lit = P.getY(i) > 0.05 && Math.abs(P.getX(i)) < 0.02;
      col.set(lit ? [8, 0.4, 0.2] : [1, 1, 1], i * 3);
    }
    cg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const c = new THREE.Mesh(cg, COLLAR_MAT);
    c.rotation.x = Math.PI / 2;
    c.position.y = 0.035;
    neck.add(c);
  }
  obj.position.set(x, e.y, z);
  world.add(obj);
  play(e, 'idle');
  mixer.update(rand(0, 9));
  dressApe(e);
  keepShape(e, 0);
  return e;
}
export function chimpSpeedK() {
  return [0.85, 1, 1.12][SETTINGS.difficulty] || 1;
}
// play part of the display clip
export function playSeg(e, name, speed) {
  if (e.T.gorilla) {
    const a = e.actions[GSEG[name]];
    if (!a) return;
    const [s0, s1] = SEG[name],
      real = (s1 - s0) / speed;
    a.reset();
    a.setLoop(THREE.LoopOnce);
    a.clampWhenFinished = true;
    a.timeScale = a.getClip().duration / real;
    a.setEffectiveWeight(1).play();
    if (e.cur && e.cur !== a) e.cur.crossFadeTo(a, 0.12, false);
    e.cur = a;
    e.seg = { name, end: s1 };
    e.gseg = { a, s0, s1 };
    return;
  }
  const a = e.actions.display;
  if (!a) return;
  const [s0, s1] = SEG[name];
  a.reset();
  a.time = s0;
  a.timeScale = speed;
  a.setEffectiveWeight(1).play();
  if (e.cur && e.cur !== a) e.cur.crossFadeTo(a, 0.12, false);
  e.cur = a;
  e.seg = { name, end: s1 };
}
export function segTime(e) {
  if (e.T.gorilla) {
    const g = e.gseg;
    if (!g) return 0;
    return g.s0 + Math.min(1, g.a.time / g.a.getClip().duration) * (g.s1 - g.s0);
  }
  return e.actions.display ? e.actions.display.time : 0;
}
export function alertChimp(e, skipDisplay) {
  if (e.state !== 'idle' || e.state === 'dead') return;
  const T = e.T,
    d = Math.hypot(player.x - e.x, player.z - e.z);
  e.lastX = player.x;
  e.lastZ = player.z;
  e.suspicion = 1;
  if (T.boss) {
    showMessage('☣ SUBJECT ZERO is awake! Rockets hurt it most — JUMP to dodge its ground slam!', 5.5);
    apeSfx.roar(d, e);
  }
  if (skipDisplay || (d < 6 && !T.boss)) {
    e.state = T.thrower && !e.melee ? 'throw' : e.perch ? 'leap' : 'chase';
    apeSfx.scream(d, e.sizeK, e);
  } else {
    e.state = 'display';
    playSeg(e, 'alert', T.boss ? 1.35 : 1.9);
    T.boss ? apeSfx.roar(d, e) : apeSfx.display(d, e.sizeK, e);
  }
  // the screaming sets off the others nearby (they don't need to see you)
  if (!e.noChain)
    for (const o of enemies) {
      if (o === e || o.state !== 'idle' || o.pendingAlert > 0 || (o.T.boss && d > 22)) continue;
      const dd = Math.hypot(o.x - e.x, o.z - e.z);
      if (dd < 17) o.pendingAlert = rand(0.4, 1.1) + dd * 0.035;
    }
}
// gunfire carries: idle chimps within earshot come to see
export function gunNoise(radius, src) {
  const sx = src ? src.x : player.x,
    sz = src ? src.z : player.z;
  if (!src) startleCitizens(sx, sz);
  for (const e of enemies) {
    if (e.state !== 'idle' || e.pendingAlert > 0) continue;
    const d = Math.hypot(e.x - sx, e.z - sz);
    if (d < radius && !(e.T.boss && d > 24)) {
      e.pendingAlert = rand(0.5, 1.2) + d * 0.03;
      if (src) {
        e.forceTg = src;
        e.tgT = 0;
      }
    }
  }
}
