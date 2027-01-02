// The people of New York: who they are, how they walk, panic, hide and get hurt.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { people } from './sound.js';
import { live } from './state.js';
import { rand, clamp } from './core.js';
import { MODELS, PEOPLE } from './assets.js';
import { world, enemies, player, blocked } from './world.js';
import { play, freeSpot } from './ape_body.js';
import { applyKnock, STATS } from './ape_attacks.js';
import { turnToward } from './grenades.js';
import { addFeed } from './effects.js';
import { showMessage } from './hud.js';
import { ST } from './facades.js';
import { strollCitizen } from './waves.js';

// ---------- CITIZENS ----------
const ALLY_T = { name: 'Citizen', model: 'CitizenClips', scale: 1, height: 1.7, radius: 0.4 };
// how they move: motion capture from the Rocketbox library (tools/moves_pack.mjs), a different set for women and men.
// Walks and runs carry the speed they were recorded at, in metres a second, so feet stay planted whatever speed someone goes.
const MOVES = {
  F: {
    idle: ['F_Look', 'F_Wait', 'F_Text'],
    talk: ['F_Talk'],
    walk: [
      ['F_Walk1', 1.26],
      ['F_Walk2', 0.92],
      ['F_Walk3', 1.6],
    ],
    run: [['F_Run1', 5.6]],
    fear: ['F_Fear'],
    cower: ['F_Cower'],
  },
  M: {
    idle: ['M_Look', 'M_Wait', 'M_Call'],
    talk: ['M_Talk'],
    walk: [
      ['M_Walk1', 1.05],
      ['M_Walk2', 1.1],
      ['M_Walk3', 1.56],
    ],
    run: [['M_Run1', 6.0]],
    fear: ['M_Fear'],
    cower: ['M_Cower'],
  },
};
const ONCE = { hit: 'F_Hit', death: 'F_Death' },
  PACE = { flee: [4.0, 5.0], react: [0.15, 0.55], ease: 6, startle: 15 };
const pickOne = list => list[(Math.random() * list.length) | 0];
export let allyHitting = null,
  ambushDone = false;
let rangerCount = 0;
// who is on the street: fourteen people, dealt like a pack of cards so the same face never comes up twice in a row
const WOMEN = /Female/;
let crowdBag = [],
  lastPerson = '';
function nextPerson() {
  const all = Object.keys(PEOPLE);
  if (!all.length) return null;
  if (!crowdBag.length) {
    crowdBag = all.slice();
    for (let i = crowdBag.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [crowdBag[i], crowdBag[j]] = [crowdBag[j], crowdBag[i]];
    }
    if (crowdBag[0] === lastPerson) crowdBag.push(crowdBag.shift());
  }
  return (lastPerson = crowdBag.shift());
}
export function spawnCitizen(x, z, yaw, work) {
  const src = MODELS.CitizenClips,
    who = nextPerson();
  if (!src || !who) return null;
  [x, z] = freeSpot(x, z, 0.5);
  const obj = SkeletonUtils.clone(PEOPLE[who].scene),
    woman = WOMEN.test(who);
  rangerCount++;
  obj.scale.setScalar(rand(0.97, 1.04));
  obj.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.frustumCulled = false;
    }
  });
  const mixer = new THREE.AnimationMixer(obj),
    actions = {};
  const add = (role, name) => {
    const clip = src.animations.find(a => a.name === name);
    if (clip) actions[role] = mixer.clipAction(clip);
    return actions[role];
  };
  const pace = {};
  for (const [role, list] of Object.entries(MOVES[woman ? 'F' : 'M'])) {
    const m = pickOne(list);
    add(role, Array.isArray(m) ? m[0] : m);
    if (Array.isArray(m)) pace[role] = m[1];
  }
  for (const role in ONCE) {
    const a = add(role, ONCE[role]);
    a.setLoop(THREE.LoopOnce);
    a.clampWhenFinished = true;
  }
  actions.hit.timeScale = 1.4;
  const head = obj.getObjectByName('mixamorigHead'),
    neck = obj.getObjectByName('mixamorigNeck');
  obj.position.set(x, 0, z);
  obj.rotation.y = yaw;
  world.add(obj);
  const a = {
    ally: true,
    T: ALLY_T,
    obj,
    mixer,
    actions,
    cur: null,
    x,
    z,
    y: 0,
    yaw,
    baseYaw: yaw,
    hp: 100,
    maxHp: 100,
    state: 'idle',
    dead: false,
    pace,
    head,
    neck,
    lookX: 0,
    lookY: 0,
    spd: 0,
    still: work ? 'talk' : 'idle',
    runSpd: rand(...PACE.flee),
    walkSpd: pace.walk * rand(0.92, 1.1),
    home: { x, z },
    who,
    woman,
    voice: woman ? rand(1.16, 1.34) : rand(0.88, 1.1),
    seeT: rand(0, 0.3),
    pain: 0,
    fleeT: 0,
    calmT: 0,
    cowerT: 0,
  };
  play(a, a.still);
  mixer.update(rand(0, 6));
  live.allies.push(a);
  return a;
}
export function friendlyFire(a, dmg) {
  hurtAlly(a, dmg, 'player');
  live.score = Math.max(0, live.score - 100);
  STATS.ffHits = (STATS.ffHits || 0) + 1;
  if (!a.dead) {
    showMessage("Don't shoot the citizens! (-100)", 1.8);
    a.calmT = 0;
    a.fleeFrom = player;
    a.fleeT = 2.5;
  }
}
function citizenGrunt(a) {
  if ((a.gruntT || 0) > live.elapsed) return;
  a.gruntT = live.elapsed + 0.45;
  people.grunt(a);
}
export function hurtAlly(a, dmg, src) {
  if (a.dead) return;
  a.hp -= dmg;
  if (src && src !== 'player') a.attackedT = 4;
  if (a.hp <= 0) {
    a.dead = true;
    a.state = 'dead';
    play(a, 'death', 0.08);
    live.citizensDown++;
    addFeed(src === 'player' ? '<b>Citizen</b> ✖ <i>you shot a civilian</i>' : '<b>Chimp</b> ▸ <b>Citizen</b> killed ✖');
    citizenCry(a, true);
    if (src === 'player') STATS.citShot++;
    else STATS.citKilled++;
    if (src) {
      // the killer moves straight on to the next citizen nearby
      let nx = null,
        nd = 22;
      for (const b of live.allies)
        if (!b.dead && b !== a) {
          const dd = Math.hypot(b.x - src.x, b.z - src.z);
          if (dd < nd) {
            nd = dd;
            nx = b;
          }
        }
      if (nx) {
        src.forceTg = nx;
        src.tgT = 0;
      }
    }
    if (src === 'player') {
      live.score = Math.max(0, live.score - 250);
      showMessage('You killed a citizen! (-250)', 2.5);
    } else if (Math.hypot(a.x - player.x, a.z - player.z) < 45)
      showMessage(live.citizensDown === 1 ? 'The chimps killed a citizen! Protect the citizens!' : 'Another citizen killed!', 2.5);
  } else {
    if (Math.random() < 0.5) {
      a.pain = 0.35;
      play(a, 'hit', 0.05);
    }
    if (src && src !== 'player' && src.x !== undefined) {
      a.fleeFrom = src;
      a.fleeT = Math.max(a.fleeT, 3);
    }
    citizenGrunt(a);
    if (Math.random() < 0.45) citizenCry(a);
  }
}
export function citizenCry(a, force) {
  if (!force && (a.cryT || 0) > live.elapsed) return;
  a.cryT = live.elapsed + rand(2.4, 4.5);
  Math.random() < 0.35 && !force ? people.gasp(a) : people.scream(a);
}
// citizens run from apes (toward you if they can), cower when cornered, then get on with their day
function citizenThreat(a) {
  let best = null,
    bd = 1e9;
  for (const e of enemies) {
    if (e.state === 'dead' || e.state === 'idle' || e.state === 'display') continue;
    const d = Math.hypot(e.x - a.x, e.z - a.z),
      lim = e.tg === a ? 15 : 7;
    if (d < lim && d < bd) {
      bd = d;
      best = e;
    }
  }
  return best;
}
// move along `ang` at up to `want` metres a second, with the legs keeping time; false if the way is blocked
export function go(a, ang, want, role, dt) {
  a.spd += clamp(want - a.spd, -PACE.ease * dt * 2, PACE.ease * dt * (role === 'run' ? 1.6 : 0.6));
  const nx = a.x + Math.sin(ang) * a.spd * dt,
    nz = a.z + Math.cos(ang) * a.spd * dt,
    ok = !blocked(nx, nz, 0.38);
  if (ok) {
    a.x = nx;
    a.z = nz;
  } else a.spd *= 0.5;
  play(a, role, role === 'run' ? 0.18 : 0.35);
  a.actions[role].timeScale = clamp(a.spd / a.pace[role] / a.obj.scale.x, 0.35, 1.5);
  return ok;
}
// heads turn to what matters: the ape that is after them, or you when you walk up
const _hq = new THREE.Quaternion(),
  _he = new THREE.Euler(0, 0, 0, 'YXZ'),
  TURN = { yaw: 1.05, pitch: 0.35, speed: 5 };
function lookAtIt(a, dt, at) {
  let wx = 0,
    wy = 0;
  if (at && a.head) {
    const dx = at.x - a.x,
      dz = at.z - a.z,
      d = Math.hypot(dx, dz),
      rel = Math.atan2(Math.sin(Math.atan2(dx, dz) - a.yaw), Math.cos(Math.atan2(dx, dz) - a.yaw));
    if (Math.abs(rel) < 2) {
      wx = clamp(rel, -TURN.yaw, TURN.yaw);
      wy = clamp((1.55 - (at === player ? 1.6 : at.T.height * 0.7)) / Math.max(1, d), -TURN.pitch, TURN.pitch);
    }
  }
  const k = Math.min(1, dt * TURN.speed);
  a.lookX += (wx - a.lookX) * k;
  a.lookY += (wy - a.lookY) * k;
  if (Math.abs(a.lookX) + Math.abs(a.lookY) < 0.01) return;
  for (const [b, part] of [
    [a.neck, 0.4],
    [a.head, 0.6],
  ])
    if (b) b.quaternion.multiply(_hq.setFromEuler(_he.set(a.lookY * part, a.lookX * part, 0)));
}
/** A gun going off close by: some duck, some bolt. */
export function startleCitizens(x, z) {
  for (const a of live.allies) {
    if (a.dead || a.startled > live.elapsed || a.fleeT > 0 || Math.hypot(a.x - x, a.z - z) > PACE.startle) continue;
    a.startled = live.elapsed + rand(5, 9);
    if (Math.random() < 0.55) a.duckT = rand(1.6, 3.6);
    else a.hurryT = rand(2, 4);
    a.calmT = 0;
  }
}
// run from `th`: towards you if that is not where the ape is, round whatever is in the way
function flee(a, th, dt) {
  const dx = a.x - th.x,
    dz = a.z - th.z,
    d = Math.hypot(dx, dz) || 1;
  if (a.reactT === undefined) a.reactT = d < 5 ? 0 : rand(...PACE.react);
  if (a.reactT > 0) {
    a.reactT -= dt;
    a.spd = 0;
    play(a, 'fear', 0.15);
    turnToward(a, Math.atan2(-dx, -dz), dt * 4);
    return;
  } // "is that a...?"
  a.runT = (a.runT || 0) + dt;
  if (a.runT > a.windT && d < 2.6) {
    a.cowerT = rand(1.2, 2.2);
    citizenCry(a);
    return;
  } // out of breath and cornered
  let mx = dx / d,
    mz = dz / d;
  const px = player.x - a.x,
    pz = player.z - a.z,
    pd = Math.hypot(px, pz) || 1;
  if (th !== player && pd > 2 && (px * -dx + pz * -dz) / (pd * d) < 0.3) {
    mx += (px / pd) * 0.7;
    mz += (pz / pd) * 0.7;
  }
  const want = Math.atan2(mx, mz);
  let ang = null;
  for (const off of [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6]) {
    const aa = want + off,
      nx = a.x + Math.sin(aa) * 0.9,
      nz = a.z + Math.cos(aa) * 0.9;
    if (!blocked(nx, nz, 0.4) && Math.abs(nx) < ST.walk - 0.7) {
      ang = aa;
      break;
    }
  }
  if (ang === null) {
    a.cowerT = rand(1, 1.6);
    return;
  }
  turnToward(a, ang, dt * 8);
  go(a, a.yaw + clamp(Math.atan2(Math.sin(ang - a.yaw), Math.cos(ang - a.yaw)), -0.5, 0.5), a.runSpd, 'run', dt);
  if (Math.random() < dt * 0.6) citizenCry(a);
}
// nothing wrong: walk on, chat, text, or go back to where they were standing
function carryOn(a, dt) {
  a.runT = 0;
  a.windT = rand(3.5, 6);
  a.cowerT = 0;
  a.reactT = undefined;
  a.calmT += dt;
  if (a.duckT > 0) {
    a.duckT -= dt;
    a.spd = 0;
    play(a, 'cower', 0.2);
    return;
  }
  if (a.hurryT > 0) {
    a.hurryT -= dt;
    if (a.walkDir) {
      strollCitizen(a, dt, a.runSpd * 0.9);
      return;
    }
  }
  if (a.calmT < 2.5 && a.scare) {
    a.spd = 0;
    play(a, 'fear', 0.3);
    return;
  }
  a.scare = false;
  if (a.walkDir) {
    strollCitizen(a, dt, a.walkSpd);
    return;
  }
  const hx = a.home.x - a.x,
    hz = a.home.z - a.z;
  if (Math.hypot(hx, hz) > 0.6) {
    const ang = Math.atan2(hx, hz);
    turnToward(a, ang, dt * 4);
    if (!go(a, ang, a.walkSpd, 'walk', dt)) a.home = { x: a.x, z: a.z };
  } else {
    a.spd = 0;
    play(a, a.still, 0.4);
    turnToward(a, a.baseYaw, dt * 2);
  }
}
export function updateCitizen(a, dt) {
  const dp = Math.hypot(a.x - player.x, a.z - player.z);
  if (dp < 90) a.mixer.update(dt);
  if (a.kb) applyKnock(a, dt);
  if (a.dead) return;
  if (a.pain > 0) {
    a.pain -= dt;
    a.spd = 0;
    a.obj.position.set(a.x, 0, a.z);
    return;
  }
  a.seeT -= dt;
  if (a.seeT <= 0) {
    a.seeT = rand(0.2, 0.35);
    const t = citizenThreat(a);
    if (t) {
      a.fleeFrom = t;
      a.fleeT = Math.max(a.fleeT, 1.2);
    }
  }
  a.fleeT -= dt;
  const th = a.fleeFrom && a.fleeT > 0 && !a.fleeFrom.dead && a.fleeFrom.state !== 'dead' ? a.fleeFrom : null;
  if (!th) carryOn(a, dt);
  else {
    a.calmT = 0;
    a.scare = true;
    a.duckT = 0;
    if (a.cowerT > 0) {
      a.cowerT -= dt;
      a.spd = 0;
      play(a, 'cower', 0.2);
      turnToward(a, Math.atan2(th.x - a.x, th.z - a.z), dt * 5);
      if (a.cowerT <= 0) a.runT = 0;
    } else flee(a, th, dt);
  }
  a.obj.rotation.y = a.yaw;
  a.obj.position.set(a.x, 0, a.z);
  if (dp < 30) lookAtIt(a, dt, th && a.cur !== a.actions.run ? th : !th && dp < 6 && !(a.duckT > 0) ? player : null);
}
