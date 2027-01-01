// One run of the game. No pictures or sound in here: it only changes state and lists events.
import { TUNE } from '../tune.js';
import { LAMPS, START, buildSolids } from './layout.js';
import { Nav } from './nav.js';
import { makePlayer, stepPlayer, hurtPlayer } from './player.js';
import { stepGloams, spawnGloam, hitGloam } from './gloams.js';
import { makeVillagers, stepVillagers } from './villagers.js';
import { stepShots } from './shots.js';
import { stepItems, dropItem } from './items.js';
import { stepWaves } from './waves.js';
import { stepFriend } from './friend.js';

export const rng = seed => () => { // mulberry32
  seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export function createGame({ difficulty = 'easy', seed = 1, friends = [], friend = 'pip', demo = false, lesson = false } = {}) {
  const { solids, crates } = buildSolids();
  const g = {
    difficulty, D: TUNE.difficulty[difficulty], rand: rng(seed), demo, lesson, jobs: [], t: 0, over: null, id: 1,
    solids, nav: new Nav(solids), events: [],
    lamps: LAMPS.map((l, i) => ({ i, x: l.x, z: l.z, name: l.name, light: i === 0 ? 40 : 100, lit: true, hitT: -9, warned: false })),
    crates: crates.map(s => ({ s, x: s.x, z: s.z, hp: TUNE.crateHp, hitT: -9 })),
    gloams: [], sparks: [], orbs: [], flares: [], items: [], slams: [],
    score: 0, combo: 1, comboHits: 0, comboT: 0, bestCombo: 1, stats: { calmed: 0, freed: 0, shots: 0, hits: 0, crates: 0, items: 0 },
    calmedBy: { blot: 0, skitter: 0, moth: 0, hulk: 0, snuffer: 0 },
    friends: new Set(['pip', ...friends]), wave: 0, waveState: 'lull', waveT: demo ? 1 : 4, queue: [], spawnT: 0,
    emit(type, data = {}) { data.type = type; g.events.push(data); },
  };
  g.player = makePlayer(START.x, START.z);
  g.friend = { kind: g.friends.has(friend) ? friend : 'pip', x: START.x - 1, z: START.z + 0.6, vx: 0, vz: 0, y: 0, t: 0, shot: 0, face: 0 };
  g.villagers = makeVillagers(g);
  g.lampFields = [0, 1].map(b => g.lamps.map(l => g.nav.field(l.x, l.z, b)));
  g.playerField = [g.nav.field(START.x, START.z, 0), g.nav.field(START.x, START.z, 1)];
  g.fieldT = 0;
  g.addScore = (pts, x, z) => { const v = Math.round(pts * g.combo * g.D.score); g.score += v; g.emit('score', { v, x, z }); };
  g.bumpCombo = () => {
    g.comboT = TUNE.combo.window; g.comboHits++;
    const c = Math.min(TUNE.combo.max, 1 + Math.floor(g.comboHits / TUNE.combo.step));
    if (c > g.combo) g.emit('combo', { c }); g.combo = c; g.bestCombo = Math.max(g.bestCombo, c);
  };
  g.hurtPlayer = (d, x, z) => hurtPlayer(g, d, x, z);
  g.hitGloam = (e, d, x, z, by) => hitGloam(g, e, d, x, z, by);
  g.spawn = (k, x, z) => spawnGloam(g, k, x, z);
  g.drop = (x, z, kind) => dropItem(g, x, z, kind);
  g.damageLamp = (l, d) => damageLamp(g, l, d);
  g.feedLamp = (l, d) => feedLamp(g, l, d);
  g.opened = (x, z) => { // a crate broke: open its cells now, refresh the long paths one per step
    g.nav.rebuildNear(x, z); g.jobs = [0, 1].flatMap(b => g.lamps.map(l => [b, l]));
  };
  return g;
}
function damageLamp(g, l, d) {
  if (!l.lit || g.over) return;
  l.light -= d * g.D.lamp; l.hitT = g.t;
  if (l.light < TUNE.lamp.warnAt && !l.warned) { l.warned = true; g.emit('lampwarn', { lamp: l }); }
  if (l.light <= 0) {
    l.light = 0; l.lit = false; g.emit('lampout', { lamp: l, x: l.x, z: l.z });
    if (!g.lamps.some(q => q.lit)) finish(g, 'dark');
  }
}
function feedLamp(g, l, d) {
  if (l.light >= TUNE.lamp.max) return false;
  const was = l.lit; l.light = Math.min(TUNE.lamp.max, l.light + d);
  if (!l.lit && l.light >= 20) { l.lit = true; g.emit('lamplit', { lamp: l, x: l.x, z: l.z }); }
  if (l.light > TUNE.lamp.warnAt + 15) l.warned = false;
  if (was && l.light === TUNE.lamp.max) g.emit('lampfull', { lamp: l, x: l.x, z: l.z });
  return true;
}
export function finish(g, result) {
  if (g.over) return;
  if (result === 'dawn') {
    g.score += Math.round((TUNE.score.win + g.player.hp * TUNE.score.health) * g.D.score);
    g.gloams.forEach(e => { if (!e.calm) { e.calm = 0.001; } }); g.orbs.length = 0;
  }
  g.over = result; g.overT = 0; g.emit('over', { result });
}
function tick(g, input, dt) {
  g.t += dt;
  if (g.over) { g.overT += dt; if (g.over !== 'dawn') input = {}; }
  if (g.comboT > 0 && (g.comboT -= dt) <= 0) { g.combo = 1; g.comboHits = 0; }
  if (g.jobs.length) { const [b, l] = g.jobs.pop(); g.nav.field(l.x, l.z, b, g.lampFields[b][l.i]); }
  if ((g.fieldT -= dt) <= 0) {
    g.fieldT = 0.3; g.nav.field(g.player.x, g.player.z, 0, g.playerField[0]);
    if (g.gloams.some(e => e.big)) g.nav.field(g.player.x, g.player.z, 1, g.playerField[1]);
  }
  stepPlayer(g, input, dt); stepFriend(g, input, dt); stepShots(g, dt); stepGloams(g, dt); stepVillagers(g, dt); stepItems(g, dt);
  if (!g.over) stepWaves(g, dt);
  if (g.player.hp <= 0 && !g.over) finish(g, 'hurt');
}
export function stepGame(g, input, dt) {
  dt = Math.min(dt, 0.1); const n = Math.max(1, Math.ceil(dt / 0.021));
  for (let i = 0; i < n; i++) { tick(g, input, dt / n); if (i === 0) input = { ...input, flare: false, dash: false, swap: false }; }
}
