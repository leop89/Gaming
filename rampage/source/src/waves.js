// The run itself: keeping the street going, waves of apes, score, radar.
import { sfx, apeSfx } from './sound.js';
import { live } from './state.js';
import { clamp, rand, $, esc, ENEMY_TYPES } from './core.js';
import { scene, hemi } from './render.js';
import { world, forget, enemies, items, player, blocked, STREET_GROUND } from './world.js';
import { spawnEnemy, play, freeSpot, alertChimp } from './ape_body.js';
import { spawnCitizen, go } from './citizens.js';
import { packOn, STATS, updateHelpMarkers, CALLOUTS } from './ape_attacks.js';
import { turnToward } from './grenades.js';
import { ST, goalScore, inCrossing } from './facades.js';
import { buildChunk, chunkLod, removeChunk, cityBehind } from './street.js';

// keep the avenue built ahead of you and cleared behind
// only so many bodies can lie in the street: past that the oldest go, while you aren't looking
const BODIES = 14;
function tidyBodies() {
  const dead = enemies.filter(e => e.state === 'dead');
  if (dead.length <= BODIES) return;
  const unseen = e => (e.x - player.x) * -Math.sin(player.yaw) + (e.z - player.z) * -Math.cos(player.yaw) < -1,
    old = dead.slice(0, dead.length - BODIES).find(unseen) || (dead.length > BODIES * 2 && dead[0]);
  if (!old) return;
  forget(old.obj);
  enemies.splice(enemies.indexOf(old), 1);
  live.waveSet.delete(old);
}
export function updateStreet() {
  const pc = Math.floor(-player.z / ST.chunk);
  for (let i = Math.max(0, pc - ST.behind); i <= pc + ST.ahead; i++) if (!live.chunks.has(i)) buildChunk(i);
  for (const C of [...live.chunks.values()]) if (C.i < pc - ST.behind || C.i > pc + ST.ahead + 1) removeChunk(C);
  cityBehind(pc - ST.behind);
  for (const C of live.chunks.values()) chunkLod(C);
  if (STREET_GROUND) STREET_GROUND.position.set(player.x, -0.04, player.z);
  for (let k = items.length - 1; k >= 0; k--)
    if (items[k].z - player.z > 40) {
      world.remove(items[k].obj);
      items.splice(k, 1);
    }
  tidyBodies();
  // things far behind you are gone
  for (let k = enemies.length - 1; k >= 0; k--) {
    const e = enemies[k];
    if (e.z - player.z > 55 || Math.abs(e.x) > 50 || (e.state === 'dead' && e.z - player.z > 25)) {
      forget(e.obj);
      enemies.splice(k, 1);
      live.waveSet.delete(e);
    }
  }
  for (let k = live.allies.length - 1; k >= 0; k--) {
    const a = live.allies[k];
    if (a.z - player.z > 45 || a.z - player.z < -120) {
      forget(a.obj);
      live.allies.splice(k, 1);
    }
  }
}
function streetPerches(zMin, zMax) {
  const out = [];
  for (const C of live.chunks.values()) for (const p of C.perches || []) if (p[1] < zMax && p[1] > zMin) out.push(p);
  return out;
}
// ---------- level start ----------
export function buildStreet() {
  for (const C of [...live.chunks.values()]) removeChunk(C);
  live.chunks = new Map();
  scene.fog.color.set(0xbcc6cf);
  scene.fog.density = 0.0065;
  hemi.color.set(0xdde4ea);
  hemi.groundColor.set(0x8a7c6a);
  hemi.intensity = 1.0; // sky and street bounce light into the canyon
  player.x = 2.5;
  player.z = -4;
  player.y = 0;
  live.startZ = player.z;
  live.furthestZ = player.z;
  live.wave = 0;
  live.waveState = 'calm';
  live.waveT = 4;
  live.waveSpawns = [];
  live.waveSet = new Set();
  live.combo = 0;
  live.comboT = 0;
  live.distScore = 0;
  live.citizenT = 0;
  live.citizensSaved = 0;
  live.allies = [];
  live.citizensDown = 0;
  for (const c of CALLOUTS) c.el.remove();
  CALLOUTS.length = 0; // nothing from the last game hangs on
  updateStreet();
  for (let k = 0; k < 7; k++) spawnPedestrians(-8 - k * 12, k % 3 === 1);
}
// ---------- citizens walking down the avenue ----------
function spawnPedestrians(z, still) {
  const s = Math.random() < 0.5 ? -1 : 1,
    lane = () => s * (ST.road + 1.4 + Math.random() * (ST.walk - ST.road - 2.4));
  if (still) {
    // friends stopped for a chat in a little ring, or one person waiting or texting
    const n = Math.random() < 0.35 ? 1 : 2 + ((Math.random() * 2) | 0),
      x = s * (ST.road + 2.2 + Math.random() * (ST.walk - ST.road - 4)),
      turn = rand(0, 6.28),
      r = n === 2 ? 0.55 : 0.75;
    for (let k = 0; k < n; k++) {
      const t = turn + (k / n) * Math.PI * 2,
        a = spawnCitizen(
          x + (n > 1 ? Math.sin(t) * r : 0),
          z + (n > 1 ? Math.cos(t) * r : 0),
          n > 1 ? t + Math.PI + rand(-0.15, 0.15) : rand(0, 6.28),
          n > 1 && k === 0,
        );
      if (!a) continue;
      a.walkDir = 0;
      a.squad = 'street';
      a.laneX = a.x;
    }
    return;
  }
  const n = 2 + ((Math.random() * 3) | 0),
    dir = Math.random() < 0.6 ? -1 : 1;
  for (let k = 0; k < n; k++) {
    const x = lane(),
      a = spawnCitizen(x, z - k * 1.9 + rand(-0.5, 0.5), dir < 0 ? Math.PI : 0, false);
    if (!a) continue;
    a.walkDir = dir;
    a.squad = 'street';
    a.laneX = x;
    a.spd = a.walkSpd;
    play(a, 'walk', 0.1);
    a.mixer.update(Math.random() * 2);
  }
}
export function updatePedestrians(dt) {
  live.citizenT -= dt;
  updateHelpMarkers(dt);
  // the crowd is big: only the citizens near you cast shadows and keep their small details
  for (const a of live.allies) {
    const d = Math.abs(a.z - player.z) + Math.abs(a.x - player.x),
      lod = d < 28 ? 0 : d < 60 ? 1 : 2;
    if (a.lod === lod) continue;
    a.lod = lod;
    a.obj.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = lod === 0 && !!o.geometry.index && o.geometry.index.count > 600;
      if (!o.isSkinnedMesh && o.geometry.index && o.geometry.index.count < 300) o.visible = lod === 0;
      if (/Hair/.test(o.name)) o.castShadow = false;
    });
  }
  const alive = live.allies.filter(a => !a.dead).length;
  if (live.citizenT <= 0 && alive < 22) {
    live.citizenT = rand(2, 4);
    const r = Math.random();
    spawnPedestrians(r < 0.75 ? player.z - rand(45, 85) : player.z + rand(18, 30), Math.random() < 0.3);
  }
}
// calm citizens stroll along the sidewalk (called from updateCitizen)
export function strollCitizen(a, dt, speed) {
  if (Math.abs(a.laneX - a.x) > 2.5) a.laneX = Math.sign(a.x || 1) * clamp(Math.abs(a.x), ST.road + 1.6, ST.walk - 1); // ended up elsewhere (fled across the street): stroll on from here
  const ang = Math.atan2(clamp(a.laneX - a.x, -0.7, 0.7), a.walkDir * 1.6);
  turnToward(a, ang, dt * 3.5);
  if (!go(a, a.yaw, speed, speed > 2.5 ? 'run' : 'walk', dt)) {
    a.laneX = clamp(a.laneX + (a.laneX > 0 ? -1.2 : 1.2) * (Math.random() < 0.5 ? 1 : -1), -(ST.walk - 1), ST.walk - 1);
    if (Math.abs(a.laneX) < ST.road + 1.2) a.laneX = Math.sign(a.laneX || 1) * (ST.road + 1.6);
    a.yaw += (a.laneX > a.x ? 1 : -1) * a.walkDir * dt * 3;
  }
}
// ---------- waves of chimps ----------
function waveComposition(n) {
  // a mix of primates, weakest to strongest: macaques come in packs, baboons are quick and mean, chimps are the bulk,
  // big males and silverback gorillas are the heavy hitters, and SUBJECT ZERO leads every fifth wave
  const list = [],
    cnt = Math.min(3 + n + Math.floor(n / 2), 14);
  const mac = Math.min(6, 2 + Math.floor(n * 0.8)),
    bab = n >= 2 ? Math.min(4, Math.floor(n / 2) + 1) : 0;
  for (let k = 0; k < mac; k++) list.push('m');
  for (let k = 0; k < bab; k++) list.push('n');
  for (let k = 0; k < Math.max(2, cnt - mac - bab + 2); k++) list.push('c');
  if (n >= 3) for (let k = 0; k < Math.min(2, Math.floor((n - 1) / 3)); k++) list.push('g');
  for (let k = 0; k < Math.min(3, Math.floor(n / 2)); k++) list.push('t');
  for (let k = 0; k < Math.min(3, Math.floor((n - 1) / 3)); k++) list.push('b');
  if (n % 5 === 0) list.push('A');
  return list;
}
function startWave() {
  live.wave++;
  live.waveState = 'spawning';
  live.waveTimer = 0;
  const list = waveComposition(live.wave);
  live.waveSpawns = [];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  list.sort((a, b) => (a === 'A') - (b === 'A'));
  list.forEach((t, k) => live.waveSpawns.push({ t, at: 0.4 + k * rand(0.45, 0.9) }));
  const cnt = {};
  for (const t of list) cnt[t] = (cnt[t] || 0) + 1;
  const PL = { m: 'MACAQUES', n: 'BABOONS', c: 'CHIMPS', t: 'ROCK THROWERS', b: 'BIG MALES', g: 'SILVERBACKS' };
  const parts = Object.entries(cnt)
    .filter(([t]) => t !== 'A')
    .sort((a, b) => ENEMY_TYPES[b[0]].tier - ENEMY_TYPES[a[0]].tier)
    .map(([t, k]) => k + ' ' + (k === 1 ? ENEMY_TYPES[t].name.toUpperCase() : PL[t]));
  waveBanner('WAVE ' + live.wave, (live.wave % 5 === 0 ? 'SUBJECT ZERO IS COMING  ·  ' : '') + parts.join('  ·  '));
  apeSfx.roar(30, { x: player.x, z: player.z - 30, y: 0 });
}
function spawnWaveChimp(t) {
  const r = Math.random();
  let x,
    z,
    perch = 0;
  const ahead = player.z - rand(28, 55);
  if (t === 'A') {
    x = 0;
    z = player.z - 60;
  } else if (r < 0.15) {
    x = rand(-6, 6);
    z = player.z + rand(16, 24);
  } // from behind
  else if (r < 0.4 && inCrossing(ahead - 10)) {
    x = (Math.random() < 0.5 ? -1 : 1) * rand(18, 30);
    z = ahead - 10;
  } // out of the cross street
  else if (r < 0.55) {
    const P = streetPerches(player.z - 60, player.z - 15);
    if (P.length) {
      const p = P[(Math.random() * P.length) | 0];
      x = p[0] + rand(-0.6, 0.6);
      z = p[1] + rand(-4, 4);
      perch = p[2];
    } else {
      x = rand(-(ST.walk - 2), ST.walk - 2);
      z = ahead;
    }
  } else {
    x = rand(-(ST.walk - 1.5), ST.walk - 1.5);
    z = ahead;
  }
  if (!perch) {
    [x, z] = freeSpot(x, z, 0.7);
  }
  // over half of each wave goes straight for the citizens on the street
  const prey =
    t !== 'A' && Math.random() < 0.55 ? live.allies.filter(a => !a.dead && Math.hypot(a.x - player.x, a.z - player.z) < 45 && packOn(a) < 3) : [];
  if (prey.length && !perch) {
    const a = prey[(Math.random() * prey.length) | 0],
      ang = Math.random() * 6.28,
      dd = rand(12, 18);
    x = clamp(a.x + Math.cos(ang) * dd, -(ST.walk - 1), ST.walk - 1);
    z = a.z + Math.sin(ang) * dd;
    [x, z] = freeSpot(x, z, 0.7);
  }
  const e = spawnEnemy(t, x, z, perch);
  if (!e) return;
  if (prey.length) {
    e.forceTg = prey.reduce((b, a) => (Math.hypot(a.x - x, a.z - z) < Math.hypot(b.x - x, b.z - z) ? a : b));
    e.tgT = 0;
  }
  e.noChain = true;
  e.yaw = Math.atan2(player.x - x, player.z - z);
  e.obj.rotation.y = e.yaw;
  e.pendingAlert = rand(0.05, 0.6);
  live.waveSet.add(e);
  if (t === 'A') {
  }
}
export function updateWaves(dt) {
  live.waveT -= dt;
  if (live.waveState === 'calm') {
    if (live.waveT <= 0) startWave();
    return;
  }
  live.waveTimer += dt;
  if (live.waveState === 'spawning') {
    for (let k = live.waveSpawns.length - 1; k >= 0; k--)
      if (live.waveTimer >= live.waveSpawns[k].at) {
        spawnWaveChimp(live.waveSpawns[k].t);
        live.waveSpawns.splice(k, 1);
      }
    if (!live.waveSpawns.length) live.waveState = 'fighting';
    return;
  }
  for (const e of live.waveSet) if (e.state === 'dead' || !enemies.includes(e)) live.waveSet.delete(e);
  if (live.waveTimer > 40 && live.waveSet.size <= 2)
    for (const e of live.waveSet) {
      if (!(e.ignoreAllyT > 50)) {
        e.ignoreAllyT = 999;
        e.forceTg = null;
        if (e.state === 'idle') alertChimp(e);
      }
    } // the stragglers come for you
  if (!live.waveSet.size) {
    // wave cleared: bonus for every citizen still on their feet nearby
    const near = live.allies.filter(a => !a.dead && Math.abs(a.z - player.z) < 45).length,
      bonus = 250 + live.wave * 50 + near * 100;
    live.citizensSaved += near;
    addScore(bonus, null, 'WAVE CLEARED');
    waveBanner('WAVE ' + live.wave + ' CLEARED', `+${bonus}  ·  ${near} citizen${near === 1 ? '' : 's'} safe`, true);
    live.waveState = 'calm';
    live.waveT = 7;
    sfx.card();
  }
}
// ---------- scoring ----------
function addScore(pts, at, label) {
  live.score += pts;
  const el = document.createElement('div');
  el.className = 'pop' + (label ? ' big' : '');
  el.textContent = (label ? label + ' ' : '') + '+' + pts;
  $('pops').appendChild(el);
  setTimeout(() => el.remove(), 1200);
}
export function streetKill(e) {
  live.combo = live.comboT > 0 ? live.combo + 1 : 1;
  live.comboT = 3.2;
  const mult = Math.min(4, 1 + Math.floor((live.combo - 1) / 2) * 0.5),
    pts = Math.round(e.T.score * mult) + (e.lastHitHead ? 50 : 0);
  addScore(pts, e, live.combo >= 3 ? 'x' + mult.toFixed(1).replace('.0', '') : null);
  if (e.tg && e.tg.ally && !e.tg.dead && Math.hypot(e.tg.x - e.x, e.tg.z - e.z) < 7) {
    STATS.saves++;
    addScore(75, e, 'CITIZEN SAVED');
    e.tg.attackedT = Math.min(e.tg.attackedT || 0, 0.5);
    return pts + 75;
  }
  return pts;
}
export function updateStreetScore(dt) {
  live.comboT = Math.max(0, live.comboT - dt);
  if (live.comboT <= 0) live.combo = 0;
  live.furthestZ = Math.min(live.furthestZ, player.z);
  const run = Math.max(0, live.startZ - live.furthestZ);
  const want = Math.floor(run / 10) * 10;
  if (want > live.distScore) {
    live.score += want - live.distScore;
    live.distScore = want;
  }
  if (live.score >= goalScore() && live.gameState === 'playing' && live.winTimer <= 0) {
    live.winTimer = 1.5;
    waveBanner('TARGET REACHED', 'The avenue is yours');
  }
}
let bannerT = 0;
function waveBanner(title, sub, good) {
  const b = $('waveBanner');
  if (!b) return;
  b.innerHTML = `<div class="wt">${esc(title)}</div><div class="ws">${esc(sub)}</div>`;
  b.className = good ? 'good show' : 'show';
  bannerT = 3.2;
}
export function updateStreetHUD(dt) {
  bannerT -= dt;
  if (bannerT <= 0 && $('waveBanner')) $('waveBanner').className = '';
  const g = goalScore(),
    pct = clamp((live.score / g) * 100, 0, 100);
  const sig = [
    live.wave,
    live.waveState,
    Math.floor(live.score / 10),
    live.combo,
    Math.floor((live.startZ - live.furthestZ) / 10),
    live.waveSet.size,
    Math.ceil(live.waveT),
  ].join('|');
  if (sig === updateStreetHUD.sig) return;
  updateStreetHUD.sig = sig;
  const left =
    live.waveState === 'calm' ? 'NEXT WAVE IN ' + Math.max(0, Math.ceil(live.waveT)) : live.waveSet.size + live.waveSpawns.length + ' LEFT';
  $('goal').innerHTML =
    `<div class="gw"><b>WAVE ${Math.max(1, live.wave)}</b><span>${left}</span></div><div class="gb"><i style="width:${pct}%"></i></div>` +
    `<div class="gs"><b>${live.score.toLocaleString()}</b> / ${g.toLocaleString()}</div><div class="gd">${((live.startZ - live.furthestZ) / 1000).toFixed(2)} km · 5th Avenue</div>` +
    (live.combo >= 3 ? `<div class="gc">COMBO x${Math.min(4, 1 + Math.floor((live.combo - 1) / 2) * 0.5)}</div>` : '');
}
// corner radar: the avenue, chimps (red), citizens (green), pickups (yellow)
export function drawStreetRadar() {
  const c = $('radar'),
    g = c.getContext('2d'),
    S = c.width,
    half = S / 2,
    sc = 3.0;
  g.clearRect(0, 0, S, S);
  g.save();
  g.beginPath();
  g.arc(half, half, half - 3, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = 'rgba(14,18,22,0.78)';
  g.fillRect(0, 0, S, S);
  g.translate(half, half);
  g.rotate(player.yaw);
  g.scale(sc, sc);
  g.translate(-player.x, -player.z);
  g.fillStyle = 'rgba(70,78,88,0.9)';
  g.fillRect(-ST.walk, player.z - 80, ST.walk * 2, 160);
  g.fillStyle = 'rgba(40,44,50,0.95)';
  g.fillRect(-ST.road, player.z - 80, ST.road * 2, 160);
  for (const C of live.chunks.values())
    if (C.i % 2 === 1) {
      g.fillStyle = 'rgba(40,44,50,0.95)';
      g.fillRect(-80, C.z1, 160, ST.cross);
    }
  for (const it of items) {
    g.fillStyle = '#ffd030';
    g.fillRect(it.x - 0.6, it.z - 0.6, 1.2, 1.2);
  }
  for (const a of live.allies)
    if (!a.dead) {
      const hit = a.attackedT > 0,
        blink = hit && Math.sin(live.elapsed * 14) > 0;
      g.fillStyle = hit ? (blink ? '#ffffff' : '#ff4040') : '#5fd36a';
      g.beginPath();
      g.arc(a.x, a.z, hit ? 1.5 : 0.9, 0, 7);
      g.fill();
      if (hit) {
        g.strokeStyle = 'rgba(255,64,64,0.8)';
        g.lineWidth = 0.5;
        g.beginPath();
        g.arc(a.x, a.z, 2.5 + ((live.elapsed * 6) % 3), 0, 7);
        g.stroke();
      }
    }
  for (const e of enemies)
    if (e.state !== 'dead') {
      g.fillStyle = e.T.boss ? '#ff5020' : e.T.tier >= 4 ? '#ff7a2a' : '#ff3b3b';
      g.beginPath();
      g.arc(e.x, e.z, e.T.boss ? 1.8 : 0.55 + (e.T.tier || 2) * 0.28, 0, 7);
      g.fill();
    }
  g.restore();
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(half, half - 7);
  g.lineTo(half + 5, half + 5);
  g.lineTo(half, half + 2);
  g.lineTo(half - 5, half + 5);
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.25)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(half, half, half - 3, 0, Math.PI * 2);
  g.stroke();
}
