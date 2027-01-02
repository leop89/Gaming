// Everything drawn on the glass: health, ammo, compass, labels.
import * as THREE from 'three';
import { live } from './state.js';
import { clamp, $, esc, WEAPONS } from './core.js';
import { camera } from './render.js';
import { enemies, player, keys, lineOfSight } from './world.js';
import { _cv, updateCallouts } from './ape_attacks.js';
import { updateFeed } from './effects.js';
import { quality } from './screens.js';
import { updateStreetHUD, drawStreetRadar } from './waves.js';

// ---------- HUD ----------
export function showMessage(t, s) {
  live.message = t;
  live.messageTimer = s || 2.5;
}
// who's in your sights: name, power level (1-5) and how hurt they are
export let targetSig = '';
function updateTargetInfo() {
  const el = $('target');
  if (!el) return;
  let best = null,
    bs = 0.06;
  const fx = -Math.sin(player.yaw) * Math.cos(player.pitch),
    fy = Math.sin(player.pitch),
    fz = -Math.cos(player.yaw) * Math.cos(player.pitch),
    ey = player.y + player.eye;
  for (const e of enemies) {
    if (e.state === 'dead' || !e.T.tier) continue;
    const dx = e.x - player.x,
      dy = (e.y || 0) + e.T.height * 0.6 - ey,
      dz = e.z - player.z,
      d = Math.hypot(dx, dy, dz);
    if (d > 42 || d < 0.5) continue;
    const off = 1 - (dx * fx + dy * fy + dz * fz) / d - (e.T.radius / d) * 0.5;
    if (off < bs) {
      bs = off;
      best = e;
    }
  }
  if (best && !lineOfSight(player.x, ey, player.z, best.x, (best.y || 0) + best.T.height * 0.8, best.z)) best = null;
  if (!best) {
    if (targetSig) {
      el.className = '';
      targetSig = '';
    }
    return;
  }
  _cv.set(best.x, (best.y || 0) + best.T.height + 0.28, best.z).project(camera);
  el.style.left = ((_cv.x + 1) * 50).toFixed(2) + '%';
  el.style.top = clamp((1 - _cv.y) * 50, 24, 70).toFixed(2) + '%';
  const t = best.T.tier,
    pct = Math.max(0, Math.round((best.hp / best.maxHp) * 100)),
    sig = best.T.name + '|' + pct;
  if (sig === targetSig) return;
  targetSig = sig;
  el.className = 'show t' + t;
  el.innerHTML = `<span class="tn">${esc(best.T.name.toUpperCase())}</span><span class="tp">${'★'.repeat(t)}${'☆'.repeat(5 - t)}</span><div class="tb"><i style="width:${pct}%"></i></div>`;
}
export function updateHUD(dt) {
  updateTargetInfo();
  const msgEl = $('msg');
  if (live.messageTimer > 0) {
    live.messageTimer -= dt;
    msgEl.textContent = live.message;
    msgEl.style.opacity = Math.min(1, live.messageTimer * 2);
  } else msgEl.style.opacity = 0;
  live.hurtFlash = Math.max(0, live.hurtFlash - dt);
  live.pickupFlash = Math.max(0, live.pickupFlash - dt);
  $('dmg').style.opacity = Math.min(0.7, live.hurtFlash);
  $('flash').style.opacity = live.pickupFlash * 0.8;
  live.dmgDirT = Math.max(0, live.dmgDirT - dt);
  $('dmgDir').style.opacity = Math.min(1, live.dmgDirT * 1.5);
  live.hitMarker = Math.max(0, live.hitMarker - dt);
  live.killMarkT = Math.max(0, live.killMarkT - dt);
  const hm = $('hitmark');
  hm.style.opacity = live.hitMarker > 0 || live.killMarkT > 0 ? 1 : 0;
  hm.classList.toggle('head', live.hitHead);
  hm.classList.toggle('kill', live.killMarkT > 0);
  updateFeed(dt);
  live.hpGhost = Math.max(Math.min(100, player.hp), live.hpGhost - dt * (live.hpGhostHold > 0 ? 0 : 40));
  live.hpGhostHold -= dt;
  $('hpGhost').style.width = clamp(live.hpGhost, 0, 100) + '%';
  drawCompass();
  if (live.showFps) {
    live.fpsAcc += dt;
    live.fpsN++;
    if (live.fpsAcc > 0.5) {
      $('fps').textContent = Math.round(live.fpsN / live.fpsAcc) + ' FPS · ' + ['LOW', 'MEDIUM', 'HIGH'][quality];
      live.fpsAcc = 0;
      live.fpsN = 0;
    }
  }
  const W = WEAPONS[player.weapon];
  const gap = 6 + (W.spread + live.spreadBloom) * 260 * (1 - player.aim * 0.6) + (keys.w || keys.a || keys.s || keys.d ? 6 : 0);
  $('crosshair').style.setProperty('--gap', gap.toFixed(1) + 'px');
  $('crosshair').style.opacity = player.aim > 0.8 ? (WEAPONS[player.weapon].scope ? 0 : 0.35) : 1;
  const boss = enemies.find(e => e.T.boss && e.state !== 'dead' && e.state !== 'idle');
  $('boss').style.display = boss ? 'block' : 'none';
  if (boss) $('bossFill').style.width = Math.max(0, (boss.hp / boss.maxHp) * 100) + '%';
  $('reloadTip').style.opacity = player.reloading > 0 ? 1 : player.mag[player.weapon] === 0 && player.ammo[player.weapon] > 0 ? 1 : 0;
  $('reloadTip').textContent = player.reloading > 0 ? 'RELOADING...' : 'PRESS R TO RELOAD';
  const w = player.weapon;
  const sig = [
    player.crouch,
    Math.ceil(player.hp),
    player.armor,
    player.mag[w],
    player.ammo[w],
    w,
    player.has[3],
    player.has[4],
    player.nades,
    live.kills,
    live.totalEnemies,
    live.itemsFound,
    live.score,
    live.gameState,
  ].join('|');
  if (sig !== live.hudSig) {
    live.hudSig = sig;
    const W2 = WEAPONS[w];
    $('ammoNum').textContent = player.mag[w];
    $('ammoNum').classList.toggle('low', player.mag[w] <= Math.ceil(W2.mag * 0.25));
    $('ammoRes').textContent = '/ ' + player.ammo[w];
    $('wName').textContent = W2.name;
    $('stance').textContent = player.crouch ? 'CROUCHED' : '';
    const hp = Math.max(0, Math.ceil(player.hp));
    $('hpNum').textContent = hp;
    $('hpFill').style.width = Math.min(100, hp) + '%';
    $('hpFill').classList.toggle('low', hp <= 30);
    $('armorNum').textContent = player.armor;
    $('armorFill').style.width = Math.min(100, player.armor) + '%';
    [1, 2, 3, 4].forEach(n => {
      $('arm' + n).className = player.weapon === n ? 'sel' : player.has[n] ? '' : 'none';
    });
    $('nadeNum').innerHTML = '<i></i>'.repeat(player.nades) + '<i class="e"></i>'.repeat(Math.max(0, 4 - player.nades));
    $('stats').innerHTML = `<div class="sc">${live.score.toLocaleString()}</div><div class="sm">${live.kills} KILLS · ${live.headshots} HS</div>`;
  }
  drawStreetRadar();
  updateStreetHUD(dt);
  updateCallouts(dt);
  updateSuspicion();
}
// ---------- RADAR (corner minimap) ----------
// pixels per metre in the pre-drawn map
// "?" markers above enemies who are starting to notice you
const suspectEls = [];
function updateSuspicion() {
  let n = 0;
  const v = new THREE.Vector3();
  for (const e of enemies) {
    if (e.state !== 'idle' || !(e.suspicion > 0.05)) continue;
    v.set(e.x, e.y + e.T.height + 0.5, e.z).project(camera);
    if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) continue;
    let el = suspectEls[n];
    if (!el) {
      el = document.createElement('div');
      el.className = 'suspect';
      $('hud').appendChild(el);
      suspectEls.push(el);
    }
    el.style.display = 'block';
    el.style.left = ((v.x + 1) / 2) * 100 + '%';
    el.style.top = ((1 - v.y) / 2) * 100 + '%';
    el.textContent = e.suspicion > 0.7 ? '!' : '?';
    el.style.opacity = 0.4 + e.suspicion * 0.6;
    el.style.color = e.suspicion > 0.7 ? '#ff4030' : '#ffd040';
    n++;
  }
  for (let i = n; i < suspectEls.length; i++) suspectEls[i].style.display = 'none';
}
// compass strip along the top: heading ticks
function drawCompass() {
  const cv = $('compass'),
    g = cv.getContext('2d'),
    W = cv.width,
    H = cv.height,
    span = 2.2,
    pxr = W / span;
  g.clearRect(0, 0, W, H);
  const grd = g.createLinearGradient(0, 0, W, 0);
  grd.addColorStop(0, 'rgba(0,0,0,0)');
  grd.addColorStop(0.2, 'rgba(0,0,0,.42)');
  grd.addColorStop(0.8, 'rgba(0,0,0,.42)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 6, W, 24);
  const heading = ((-player.yaw % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const wrap = a => {
    a = (a + Math.PI) % (Math.PI * 2);
    if (a < 0) a += Math.PI * 2;
    return a - Math.PI;
  };
  const names = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let d = 0; d < 360; d += 15) {
    const rel = wrap((d * Math.PI) / 180 - heading);
    if (Math.abs(rel) > span / 2) continue;
    const x = W / 2 + rel * pxr,
      fade = 1 - Math.pow(Math.abs(rel) / (span / 2), 2);
    g.globalAlpha = fade;
    if (names[d]) {
      g.fillStyle = d === 0 ? '#ff6b5b' : '#fff';
      g.font = `700 ${d % 90 ? 12 : 15}px Segoe UI, Roboto, Arial`;
      g.fillText(names[d], x, 18);
    } else {
      g.fillStyle = 'rgba(255,255,255,.7)';
      g.fillRect(x - 0.5, 13, 1, 10);
    }
  }
  g.globalAlpha = 1;
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(W / 2 - 5, 0);
  g.lineTo(W / 2 + 5, 0);
  g.lineTo(W / 2, 6);
  g.fill();
  g.font = '600 10px Segoe UI, Roboto, Arial';
  g.fillStyle = 'rgba(255,255,255,.75)';
  g.fillText(Math.round((heading * 180) / Math.PI) + '°', W / 2, 40);
}
