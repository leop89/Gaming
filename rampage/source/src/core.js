// Small helpers and the tuning numbers: weapons, apes, difficulty, sizes and speeds.

// ---------- CONSTANTS ----------
// the game now runs down 5th Avenue
export const EYE = 1.62;
export const PLAYER_R = 0.35;
export const MAX_HP = 100;
export const GRAVITY = 18;
export const CROUCH_EYE = 1.0; // eye height while crouched
export const STEP = 0.45; // you can step up onto anything this high without jumping
export const JUMP_V = 7.0; // jump strength: clears about 1.35 m (sandbags, crates, barrels)
export const START_GRACE = 7; // seconds at the start when nobody can spot you
export const VIEW_CONE = 1.05; // enemies see about 60 degrees either side of where they face
export const NOTICE_RANGE = 22,
  NOTICE_CLOSE = 5;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const rand = (a, b) => a + Math.random() * (b - a);
export const lerp = (a, b, t) => a + (b - a) * t;
export const $ = id => document.getElementById(id);
export function hash(x, y, s) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 982451653);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
export function b64ToBuffer(b64) {
  const bin = atob(b64);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u.buffer;
}
export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
// ---------- WEAPONS ----------
// muzzle = barrel tip in the gun model's own coordinates (barrel points along -x)
export const WEAPONS = {
  1: {
    name: 'PISTOL',
    fps: 'fps_pistol',
    auto: false,
    rate: 0.22,
    dmg: 22,
    pellets: 1,
    spread: 0.008,
    mag: 13,
    reload: 1.1,
    start: 52,
    max: 130,
    recoil: 0.018,
    sound: 'pistol',
    range: 120,
  },
  2: {
    name: 'ACR RIFLE',
    fps: 'fps_rifle',
    auto: true,
    rate: 0.09,
    dmg: 16,
    pellets: 1,
    spread: 0.012,
    mag: 30,
    reload: 1.7,
    start: 180,
    max: 330,
    recoil: 0.011,
    adsFov: 48,
    sound: 'rifle',
    range: 160,
  },
  3: {
    name: 'R870 SHOTGUN',
    fps: 'fps_shotgun',
    auto: false,
    rate: 0.75,
    dmg: 11,
    pellets: 9,
    spread: 0.06,
    mag: 6,
    reload: 2.2,
    start: 0,
    max: 48,
    recoil: 0.05,
    sound: 'shotgun',
    range: 40,
  },
  4: {
    name: 'RPG-7',
    model: 'RPG7',
    auto: false,
    rate: 1.0,
    dmg: 160,
    pellets: 1,
    spread: 0,
    mag: 1,
    reload: 1.6,
    start: 0,
    max: 30,
    recoil: 0.06,
    scale: 0.55,
    muzzle: [-0.62, 0, 0],
    hold: [0.2, -0.09, -0.34],
    offset: [0, 0, -0.12],
    noHands: true,
    sound: 'rocket',
    range: 200,
    rocket: true,
  },
};
// ---------- ENEMIES ----------
export const ENEMY_TYPES = {
  m: {
    name: 'Macaque',
    tier: 1,
    model: 'Chimp',
    chimp: true,
    scale: 0.4,
    tint: 0xfff0d8,
    hp: 20,
    walk: 1.3,
    run: 6.6,
    radius: 0.42,
    height: 0.72,
    reach: 1.4,
    dmg: [2, 4],
    score: 60,
  },
  n: {
    name: 'Baboon',
    tier: 2,
    model: 'Chimp',
    chimp: true,
    scale: 0.5,
    tint: 0xb8b070,
    hp: 35,
    walk: 1.2,
    run: 6.3,
    radius: 0.5,
    height: 0.9,
    reach: 1.7,
    dmg: [6, 9],
    score: 110,
  },
  g: {
    name: 'Silverback',
    tier: 4,
    model: 'Gorilla',
    chimp: true,
    gorilla: true,
    brute: true,
    scale: 1.05,
    hp: 320,
    armor: 0.7,
    walk: 1.0,
    run: 4.7,
    radius: 1.05,
    height: 1.85,
    reach: 2.6,
    dmg: [14, 20],
    score: 600,
  },
  c: {
    name: 'Chimp',
    tier: 2,
    model: 'Chimp',
    chimp: true,
    scale: 0.56,
    tint: 0x8a766a,
    hp: 45,
    walk: 1.1,
    run: 5.6,
    radius: 0.56,
    height: 1.0,
    reach: 1.8,
    dmg: [5, 8],
    score: 100,
  },
  t: {
    name: 'Rock Thrower',
    tier: 2,
    model: 'Chimp',
    chimp: true,
    thrower: true,
    scale: 0.52,
    tint: 0x9a8676,
    hp: 40,
    walk: 1.1,
    run: 5.0,
    radius: 0.54,
    height: 0.94,
    reach: 1.7,
    dmg: [4, 7],
    rockDmg: [4, 7],
    range: 20,
    keep: 12,
    score: 130,
  },
  b: {
    name: 'Big Male',
    tier: 3,
    model: 'Chimp',
    chimp: true,
    brute: true,
    scale: 0.72,
    tint: 0x5e4e46,
    hp: 110,
    walk: 1.0,
    run: 5.0,
    radius: 0.7,
    height: 1.28,
    reach: 2.2,
    dmg: [10, 14],
    score: 220,
  },
  A: {
    name: 'SUBJECT ZERO',
    tier: 5,
    model: 'Chimp',
    chimp: true,
    boss: true,
    scale: 1.3,
    tint: 0x8e7868,
    hp: 700,
    armor: 0.6,
    walk: 1.2,
    run: 5.2,
    radius: 1.3,
    height: 2.3,
    reach: 3.3,
    dmg: [14, 20],
    rockDmg: [12, 16],
    score: 5000,
  },
};
for (const k in ENEMY_TYPES) ENEMY_TYPES[k].key = k;
