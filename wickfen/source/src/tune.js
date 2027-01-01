// Every number that shapes the game's balance lives here.
export const TUNE = {
  player: { r: 0.38, hp: 100, speed: 5.2, accel: 14, dashSpeed: 14, dashTime: 0.19, dashCool: 1.1, hurtGrace: 0.7 },
  spark: { speed: 21, range: 15, dmg: 1, every: 0.19, cost: 6, r: 0.22, assist: 0.14, assistTouch: 0.32 },
  oil: { max: 100, regen: 30, delay: 0.35, restart: 24 },
  flare: { charges: 2, cool: 9, speed: 12, range: 9, radius: 3.4, dmg: 4 },
  lamp: { max: 100, perSpark: 7, waveMend: 35, r: 0.6, warnAt: 50 },
  combo: { window: 4, step: 4, max: 5 },
  gloams: {
    blot:    { hp: 2, speed: 1.75, r: 0.42, h: 0.95, pts: 10, touch: 9,  lampDps: 4.5, seek: 'lamp',   notice: 4.5, mass: 1 },
    skitter: { hp: 1, speed: 4.3,  r: 0.34, h: 0.75, pts: 15, touch: 7,  lampDps: 0,   seek: 'player', notice: 99, mass: 0.6 },
    moth:    { hp: 2, speed: 2.9,  r: 0.45, h: 0.9,  pts: 20, touch: 6,  lampDps: 0,   seek: 'player', notice: 99, mass: 0.5, fly: 1.35, keep: 6.5, orbEvery: 2.7 },
    hulk:    { hp: 10, speed: 1.25, r: 0.75, h: 2.1, pts: 50, touch: 20, lampDps: 9,   seek: 'lamp',   notice: 7.5, mass: 5, chargeSpeed: 8.5 },
    snuffer: { hp: 85, speed: 1.5, r: 0.85, h: 4.2, pts: 500, touch: 22, lampDps: 11,  seek: 'lamp',   notice: 10, mass: 50 },
  },
  orb: { speed: 5.4, r: 0.2, dmg: 9, life: 4 },
  windup: { lunge: 0.42, charge: 0.85, slam: 1.05, fan: 0.75 },
  slam: { radius: 3.3, dmg: 24 },
  drops: { chance: 0.17, life: 22, r: 0.75 },
  items: {
    honeycake: { weight: 5, heal: 35 },
    oilflask:  { weight: 3, time: 8 },
    triplewick:{ weight: 3, time: 12 },
    quickboots:{ weight: 2, time: 12, speed: 1.4 },
    handbell:  { weight: 1, radius: 11, dmg: 3, stun: 3 },
  },
  crateHp: 2,
  maxAlive: 13,
  lull: 7,
  befriend: { blot: 6, skitter: 8, moth: 6, hulk: 3 },
  friends: {
    pip:     { every: 1.7, range: 7.5, dmg: 1 },
    blot:    { range: 6, mend: 3.2 },
    skitter: { range: 8 },
    moth:    { range: 6, slow: 0.62 },
    hulk:    { guard: 0.6 },
  },
  waves: [
    { name: 'Dusk',            every: 2.6, list: { blot: 6 } },
    { name: 'First dark',      every: 1.9, list: { blot: 6, skitter: 5 } },
    { name: 'Moth hour',       every: 1.7, list: { blot: 6, skitter: 5, moth: 5 } },
    { name: 'Heavy mist',      every: 1.6, list: { blot: 7, skitter: 7, moth: 4, hulk: 2 } },
    { name: 'The long middle', every: 1.35, list: { blot: 9, skitter: 9, moth: 6, hulk: 3 } },
    { name: 'Old Snuffer',     every: 5, list: { snuffer: 1, blot: 5, skitter: 5 }, boss: true },
  ],
  difficulty: {
    easy:   { count: 0.8, hurt: 0.5, lamp: 0.55, boss: 0.7, speed: 0.92, score: 1 },
    normal: { count: 1,   hurt: 0.8,   lamp: 1,    boss: 1,   speed: 1,    score: 1.5 },
    hard:   { count: 1.35, hurt: 1.4, lamp: 1.35, boss: 1.35, speed: 1.12, score: 2 },
  },
  score: { lampKept: 25, freed: 30, win: 500, health: 3 },
};
export const NAMES = {
  blot: 'Blotpot', skitter: 'Spentle', moth: 'Hushmoth', hulk: 'Dousel', snuffer: 'Old Snuffer', pip: 'Pip',
};
export const ITEM_INFO = {
  honeycake: ['Honeycake', 'Health back'], oilflask: ['Oil flask', 'Endless oil'], triplewick: ['Triple wick', 'Three sparks at once'],
  quickboots: ['Quick boots', 'Run faster'], handbell: ['Hand bell', 'Stuns everything near'],
};
export const FRIEND_INFO = {
  pip: ['Pip', 'Flicks sparks at whatever is close'], blot: ['Blotpot', 'Mends any great lamp nearby'],
  skitter: ['Spentle', 'Fetches things you have dropped or won'], moth: ['Hushmoth', 'Slows gloams near you'],
  hulk: ['Dousel', 'Takes part of every blow for you'],
};
