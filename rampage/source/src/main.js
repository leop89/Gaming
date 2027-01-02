// Starts the game.
import { audioState, sfx, apeSfx, people } from './sound.js';
import { live } from './state.js';
import { $ } from './core.js';
import { renderer, scene, camera, sky, placeSun, sunFlare, sun, SUN_DIR, composer, gtao, bloom, grade, smaa, resize } from './render.js';
import { TPL, MODELS, PBR_BASE, streamExtras, streamHD, loadAll } from './assets.js';
import { SETTINGS } from './settings.js';
import { updateCulling, enemies, items, player, keys, buildLevel } from './world.js';
import * as THREE from 'three';
import { spawnEnemy, damageEnemy } from './ape_body.js';
import { updateChimp } from './ape_brain.js';
import { explode } from './effects.js';
import { STATS } from './ape_attacks.js';
import { throwGrenade } from './grenades.js';
import { spawnItem } from './items.js';
import { vm, buildViewmodels, switchWeapon, startReload, fire } from './guns.js';
import { updateHUD } from './hud.js';
import { showHS, newGame, endGame, setQuality, simStep, frameMs, loop, connectControls } from './screens.js';
import { NYC } from './facades.js';
import { shopPictures } from './shops.js';

// ---------- BOOT ----------
connectControls();
(async function boot() {
  resize();
  showHS();
  try {
    await loadAll(p => {
      $('loadFill').style.width = Math.round(p * 100) + '%';
    });
  } catch (err) {
    $('loadText').textContent = 'Could not load the game assets: ' + err.message;
    return;
  }
  buildViewmodels();
  buildLevel();
  player.yaw = 0;
  live.gameState = 'title';
  $('loadText').textContent = 'Ready!';
  $('startBtn').disabled = false;
  streamExtras();
  requestAnimationFrame(loop);
})();
// Hook used for automated testing only.
window.__r = {
  shopSheet: shopPictures,
  shops: NYC.shops,
  TPL,
  NYC,
  streamHD,
  PBR_BASE,
  MODELS,
  gtao: () => gtao,
  grade: () => grade,
  smaa: () => smaa,
  bloom: () => bloom,
  scene,
  renderer,
  sky,
  sunFlare,
  sun,
  SUN_DIR,
};
// what the automatic checks (tools/) use to play and look at the game
window.__g = {
  get stats() {
    return STATS;
  },
  get sounds() {
    return { sfx, apeSfx, people };
  },
  get audioState() {
    return audioState();
  },
  get state() {
    return live.gameState;
  },
  get player() {
    return player;
  },
  get enemies() {
    return enemies;
  },
  get allies() {
    return live.allies;
  },
  get items() {
    return items;
  },
  get cols() {
    return live.colliders;
  },
  get score() {
    return live.score;
  },
  get kills() {
    return live.kills;
  },
  get grenades() {
    return live.grenades;
  },
  get rocks() {
    return live.rocks;
  },
  get frameMs() {
    return frameMs;
  },
  keys,
  fire,
  newGame,
  endGame,
  setQuality,
  startReload,
  switchWeapon,
  throwGrenade,
  hud: updateHUD,
  hideVM() {
    vm.visible = false;
  },
  sim(sec) {
    for (let t = 0; t < sec && live.gameState === 'playing'; t += 0.05) simStep(0.05);
  },
  frame() {
    camera.position.set(player.x, player.y + player.eye, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);
    placeSun(player.x, player.z);
    updateHUD(0.016);
    updateCulling(true);
    composer.render();
  },
  dbg: {
    setWave(n) {
      live.wave = n;
      live.waveState = 'calm';
      live.waveT = 0.1;
    },
    get wave() {
      return live.wave;
    },
    addScore(n) {
      live.score += n;
    },
    brain: (e, dt) => updateChimp(e, dt),
    hit: (e, dmg, head) => damageEnemy(e, dmg, (head ? e.head : e.spine).getWorldPosition(new THREE.Vector3()), head, false),
    blast: (x, y, z) => explode(new THREE.Vector3(x, y, z), 6, 900, false),
    spawn(t, x, z) {
      return spawnEnemy(t, x, z, 0);
    },
    item(t, x, z) {
      spawnItem(t, x, z);
    },
  },
};
setQuality(SETTINGS.quality);
