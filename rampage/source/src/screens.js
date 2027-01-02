// Starting, pausing and ending a game; mouse, keys and touch.
import { groundShadows } from './ground_shadows.js';
import { startTouch, isTouch, goFullscreen } from './touch.js';
import { startMenus, showPage, syncSettings } from './menu.js';
import { audio, applyVolumes, startStreet, updateSound, sfx } from './sound.js';
import { live } from './state.js';
import { clamp, lerp, $, esc, WEAPONS } from './core.js';
import { canvas, renderer, scene, camera, sun, placeSun, composer, gtao, vmPass, bloom, grade, smaa, resize } from './render.js';
import { dust, updateDust } from './textures.js';
import { streamHD } from './assets.js';
import { FIRST, SETTINGS, saveSettings } from './settings.js';
import { updateCulling, world, enemies, player, keys, buildLevel } from './world.js';
import { updateCitizen } from './citizens.js';
import { updateRocks } from './ape_attacks.js';
import { updateChimp } from './ape_brain.js';
import { updateWorldFx } from './ape_hits.js';
import { throwGrenade, updateGrenades } from './grenades.js';
import { updateProjectiles, updateCasings, updateEffects } from './effects.js';
import { updateItems } from './items.js';
import { switchWeapon, startReload } from './guns.js';
import { updatePlayer } from './player.js';
import { showMessage, targetSig, updateHUD } from './hud.js';
import { spawnEnemy, play } from './ape_body.js';
import { keepShape } from './ape_looks.js';
import { goalScore } from './facades.js';
import { updateStreet, updatePedestrians, updateWaves, updateStreetScore } from './waves.js';

// ---------- SCREENS & INPUT ----------
const HS_KEY = 'rambo_jungle_3d_highscore_v1';
const loadHS = () => {
  try {
    const r = localStorage.getItem(HS_KEY);
    return r ? JSON.parse(r) : null;
  } catch (e) {
    return null;
  }
};
const saveHS = v => {
  try {
    localStorage.setItem(HS_KEY, JSON.stringify(v));
  } catch (e) {
    /* ignore */
  }
};
export function showHS() {
  const h = loadHS();
  $('highScoreLine').textContent = h ? '🏅 High Score: ' + h.score + ' by ' + h.name : '';
}
const overlays = showPage,
  syncSettingsUI = syncSettings;
let mouseSens = SETTINGS.sens;
function lockPointer() {
  if (TOUCH) return;
  const plain = () => {
    try {
      const r = canvas.requestPointerLock();
      if (r && r.catch) r.catch(() => {});
    } catch (e) {
      /* ignore */
    }
  };
  try {
    // raw mouse input (no OS pointer acceleration) where the browser supports it
    const r = canvas.requestPointerLock && canvas.requestPointerLock({ unadjustedMovement: true });
    if (r && r.catch) r.catch(plain);
  } catch (e) {
    plain();
  }
}
let TOUCH = null;
export function newGame() {
  if (isTouch()) {
    goFullscreen();
    if (TOUCH) TOUCH.reset();
  }
  for (const k in keys) keys[k] = false;
  live.playerName = ($('playerName').value || '').trim() || 'Rambo';
  audio();
  live.score = 0;
  live.kills = 0;
  live.itemsFound = 0;
  live.shotsFired = 0;
  live.shotsHit = 0;
  live.headshots = 0;
  live.levelTime = 0;
  live.winTimer = 0;
  live.hurtFlash = 0;
  live.pickupFlash = 0;
  live.shake = 0;
  buildLevel();
  player.yaw = 0;
  player.pitch = 0;
  overlays(null);
  live.gameState = 'playing';
  showMessage(`Protect the citizens and reach ${goalScore().toLocaleString()} points`, 5);
  startStreet();
  lockPointer();
}
function pause() {
  if (live.gameState === 'playing') {
    live.gameState = 'paused';
    overlays('pauseScreen');
    if (document.exitPointerLock) document.exitPointerLock();
  }
}
function resume() {
  if (live.gameState === 'paused') {
    overlays(null);
    live.gameState = 'playing';
    lockPointer();
  }
}
function fmtTime(s) {
  const m = Math.floor(s / 60),
    r = Math.floor(s % 60);
  return m + ':' + (r < 10 ? '0' : '') + r;
}
export function endGame(won) {
  if (!won) sfx.lose();
  if (live.gameState !== 'playing') return;
  live.gameState = won ? 'win' : 'dead';
  keys.mouseFire = false;
  keys.mouseAim = false;
  if (document.exitPointerLock) document.exitPointerLock();

  if (won) sfx.win();
  const prev = loadHS(),
    best = !prev || live.score > prev.score;
  if (best && live.score >= 1000) saveHS({ score: live.score, name: live.playerName });
  const hs = loadHS(),
    acc = live.shotsFired ? Math.round((live.shotsHit / live.shotsFired) * 100) : 0;
  const html =
    `<div class="stats"><div><span>Score</span><b>${live.score.toLocaleString()}</b></div><div><span>Wave</span><b>${Math.max(1, live.wave)}</b></div><div><span>Kills</span><b>${live.kills}</b></div><div><span>Headshots</span><b>${live.headshots}</b></div><div><span>Accuracy</span><b>${acc}%</b></div><div><span>Distance</span><b>${((live.startZ - live.furthestZ) / 1000).toFixed(2)} km</b></div><div><span>Citizens safe</span><b>${live.citizensSaved}</b></div><div><span>Time</span><b>${fmtTime(live.levelTime)}</b></div></div>` +
    (best && live.score >= 1000
      ? '<div class="newBest">NEW HIGH SCORE</div>'
      : hs
        ? `<div class="hsline">High score: ${hs.score.toLocaleString()} by ${esc(hs.name)}</div>`
        : '');
  if (won) {
    $('winScore').innerHTML = html;
    overlays('winScreen');
  } else {
    $('finalScore').innerHTML = html;
    overlays('gameOverScreen');
  }
  live.hudSig = '';
  showHS();
}
function toTitle() {
  live.gameState = 'title';
  buildLevel();
  overlays('startScreen');
  if (document.exitPointerLock) document.exitPointerLock();
  showHS();
}
function look(dx, dy) {
  player.yaw -= dx;
  player.pitch = clamp(player.pitch - dy * (SETTINGS.invertY ? -1 : 1), -1.35, 1.35);
}
function nextWeapon(step) {
  const order = [1, 2, 3, 4].filter(n => player.has[n]),
    i = order.indexOf(player.weapon);
  switchWeapon(order[(i + step + order.length) % order.length]);
}
/** Connect the menus, mouse, keys and touch screen. main.js calls this once everything else is loaded. */
export function connectControls() {
  TOUCH = startTouch({
    keys,
    playing: () => live.gameState === 'playing',
    pause,
    reload: startReload,
    grenade: throwGrenade,
    swap: () => nextWeapon(1),
    look: (dx, dy) => {
      const k = mouseSens * (1 - player.aim * 0.5) * (targetSig ? 0.6 : 1);
      live.mouseDX += dx * 300;
      live.mouseDY += dy * 300;
      look(dx * k, dy * k);
    }, // slower over a target, so thumbs can hold it
  });
  startMenus({
    settings: SETTINGS,
    firstChoices: FIRST,
    touch: !!TOUCH,
    quality: () => quality,
    start: newGame,
    resume,
    quit: toTitle,
    apply(key) {
      if (key === 'sens') mouseSens = SETTINGS.sens;
      if (key === 'quality') setQuality(SETTINGS.quality);
      if (key === 'showFps') setFpsMeter(SETTINGS.showFps);
      applyVolumes();
    },
  });
  $('playerName').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !$('startBtn').disabled) newGame();
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement !== canvas) for (const k in keys) keys[k] = false;
    if (document.pointerLockElement !== canvas && live.gameState === 'playing') pause();
  });
  canvas.addEventListener('mousedown', e => {
    if (live.gameState !== 'playing') return;
    if (document.pointerLockElement !== canvas) lockPointer();
    if (e.button === 0) keys.mouseFire = true;
    if (e.button === 2) keys.mouseAim = true;
  });
  window.addEventListener('mouseup', e => {
    if (e.button === 0) keys.mouseFire = false;
    if (e.button === 2) keys.mouseAim = false;
  });
  document.addEventListener('mousemove', e => {
    if (live.gameState !== 'playing' || document.pointerLockElement !== canvas) return;
    let dx = e.movementX,
      dy = e.movementY;
    if (Math.abs(dx) > 400 || Math.abs(dy) > 400) return; // Chrome pointer-lock glitch: ignore one-frame jumps
    live.mouseDX += dx;
    live.mouseDY += dy;
    const sens = 0.0021 * mouseSens * (WEAPONS[player.weapon].scope ? 1 - player.aim * 0.62 : 1 - player.aim * 0.45);
    look(dx * sens, dy * sens);
  });
  window.addEventListener('wheel', e => {
    if (live.gameState === 'playing') nextWeapon(e.deltaY > 0 ? 1 : -1);
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('keydown', e => {
    if (document.activeElement === $('playerName')) return;
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (['tab', ' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
    if (live.gameState === 'playing') {
      if ('1234'.includes(k) && k.length === 1) switchWeapon(+k);
      if (k === 'r') startReload();
      if (k === 'g') throwGrenade();
      if (k === 'f3') {
        e.preventDefault();
        SETTINGS.showFps = !live.showFps;
        saveSettings();
        setFpsMeter(SETTINGS.showFps);
      }

      if (k === 'm') {
        live.muted = !live.muted;
        applyVolumes();
      }
      if (k === 'p') pause();
      if (k === '[' || k === ']') {
        mouseSens = clamp(Math.round((mouseSens + (k === ']' ? 0.1 : -0.1)) * 10) / 10, 0.2, 3);
        SETTINGS.sens = mouseSens;
        saveSettings();
        syncSettingsUI();
        showMessage('Mouse sensitivity: ' + mouseSens.toFixed(1) + '   ( [  slower   ]  faster )', 2);
      }
      if (k === 'q') {
        setQuality((quality + 1) % 3);
        showMessage('Graphics: ' + ['LOW', 'MEDIUM', 'HIGH'][quality], 2);
      }
    } else if (live.gameState === 'paused' && (k === 'p' || k === 'enter')) resume();
  });
  window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
  });
  window.addEventListener('blur', () => {
    for (const k in keys) keys[k] = false;
    pause();
  });
}
function setFpsMeter(on) {
  live.showFps = on;
  $('fps').textContent = '-- FPS';
  $('fps').style.display = on ? 'block' : 'none';
}
// ---------- QUALITY ----------
export let quality = 2,
  qTime = 0,
  qFrames = 0;
export function setQuality(q) {
  quality = q;
  qTime = 0;
  qFrames = 0;
  if (q >= 2 && window.ASSETS.glb.cars) streamHD();
  const dpr = window.devicePixelRatio || 1;
  renderer.setPixelRatio(isTouch() ? Math.min(dpr, [1.3, 1.6, 2][q]) : Math.min(dpr, [0.75, 1, 1.25][q])); // phone screens are small but very dense
  renderer.shadowMap.enabled = q >= 1;
  sun.castShadow = q >= 1;
  sun.shadow.mapSize.set(q === 2 ? 4096 : 2048, q === 2 ? 4096 : 2048);
  if (sun.shadow.map) {
    sun.shadow.map.dispose();
    sun.shadow.map = null;
  }
  bloom.enabled = q >= 1;
  gtao.enabled = q >= 2;
  smaa.enabled = q >= 1;
  grade.enabled = q >= 1;
  grade.uniforms.uGrain.value = 0.035;
  if (dust) dust.visible = q >= 1;
  scene.traverse(o => {
    if (o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.forEach(m => (m.needsUpdate = true));
    }
  });
  resize();
}
function autoQuality(dt) {
  if (live.gameState !== 'playing' || quality === 0 || window.__noAutoQuality) return;
  qTime += dt;
  qFrames++;
  if (qTime >= 3) {
    if (qFrames / qTime < 38) {
      setQuality(quality - 1);
      showMessage('Graphics quality lowered for smoother play (Q to change)', 3);
    }
    qTime = 0;
    qFrames = 0;
  }
}
// ---------- MAIN LOOP ----------
export function simStep(dt) {
  live.elapsed += dt;
  live.levelTime += dt;
  updatePlayer(dt);
  live.apeAttackers = 0;
  for (const e of enemies) if (e.atk && e.state !== 'dead') live.apeAttackers++;
  for (const e of enemies) updateChimp(e, dt);
  for (const a of live.allies) updateCitizen(a, dt);
  updateStreet();
  updateWaves(dt);
  updatePedestrians(dt);
  updateStreetScore(dt);
  updateRocks(dt);
  updateWorldFx(dt);
  updateProjectiles(dt);
  updateGrenades(dt);
  updateEffects(dt);
  updateCasings(dt);
  updateItems(dt);
  groundShadows();
  if (live.winTimer > 0) {
    live.winTimer -= dt;
    if (live.winTimer <= 0) endGame(true);
  }
}
// Behind the menu a pack lopes down the avenue ahead of the camera.
const PACK = [
  ['b', -0.2, 8.5],
  ['c', -2.4, 11],
  ['n', 1.4, 12],
  ['m', -0.9, 14],
  ['g', -4.4, 15],
];
function titleApes(dt) {
  if (!enemies.length)
    PACK.forEach(([type, x, ahead]) => {
      const e = spawnEnemy(type, x, player.z - ahead, 0);
      Object.assign(e, { x, ahead, lane: x, noChain: true });
      play(e, 'run', 0);
    });
  for (const e of enemies) {
    e.mixer.update(dt);
    keepShape(e, dt);
    e.x = e.lane + Math.sin(live.elapsed * 0.5 + e.phase) * 0.6;
    e.z = player.z - e.ahead - Math.sin(live.elapsed * 0.31 + e.phase * 2) * 1.2;
    e.actions.run.timeScale = 0.62;
    e.obj.position.set(e.x, 0, e.z);
    e.obj.rotation.y = Math.PI + Math.cos(live.elapsed * 0.5 + e.phase) * 0.09;
  }
}
export let last = 0,
  frameMs = 0;
const FRAME_CAP = [0, 60, 30]; // options: unlimited, 60, 30
export function loop(t) {
  if (window.__noLoop) {
    last = t;
    requestAnimationFrame(loop);
    return;
  } // (automated tests drive frames themselves)
  const cap = FRAME_CAP[SETTINGS.fps];
  if (cap && t - last < 1000 / cap - 2) {
    requestAnimationFrame(loop);
    return;
  }
  const dt = Math.min(0.05, (t - (last || t)) / 1000);
  last = t;
  const t0 = performance.now();
  if (live.gameState === 'playing') {
    simStep(dt);
  } else if (world && live.gameState === 'title') {
    live.elapsed += dt;
    player.z -= dt * 3.2;
    player.x = Math.sin(live.elapsed * 0.07) * 3;
    player.yaw = Math.sin(live.elapsed * 0.11) * 0.35;
    updateStreet();
    camera.position.set(player.x, 2.6, player.z);
    camera.rotation.set(0.04, player.yaw, 0);
    placeSun(player.x, player.z);
    titleApes(dt);
    for (const a of live.allies) updateCitizen(a, dt);
  } else if (world) updateEffects(dt);
  if (world) {
    updateHUD(dt);
    grade.uniforms.uTime.value = t / 1000;
    grade.uniforms.uLow.value = lerp(
      grade.uniforms.uLow.value,
      live.gameState === 'playing' ? clamp((40 - player.hp) / 30, 0, 1) : 0,
      Math.min(1, dt * 3),
    );
    updateDust(dt);
    updateSound(dt);
    updateCulling();
    vmPass.enabled = live.gameState === 'playing';
    composer.render();
  }
  frameMs = frameMs * 0.9 + (performance.now() - t0) * 0.1;
  autoQuality(dt);
  requestAnimationFrame(loop);
}
