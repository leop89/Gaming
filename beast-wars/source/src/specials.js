// Two special blasts for every beast: one thrown towards the opponent, one set up while backing away.
// kind decides how the shots behave (see stepShots in sim/fight.js).
export const SPECIAL = { cost: 14, startup: 17, cancel: 8, recover: 20 };
export const SPECIALS = {
  quillow: { f: { name: 'Needle Gale', kind: 'fan', n: 9, spread: 0.085, speed: 21, dmg: 9, size: 0.17, home: 1.1 }, b: { name: 'Pine Rain', kind: 'rain', n: 7, gap: 7, dmg: 17, size: 0.26, scatter: 1.5 } },
  vesper: { f: { name: 'Moth Swarm', kind: 'swarm', n: 7, gap: 3, speed: 14, dmg: 11, size: 0.18, home: 7 }, b: { name: 'Black Halo', kind: 'orbit', n: 5, hold: 66, speed: 17, dmg: 15, size: 0.24, home: 3 } },
  brackjaw: { f: { name: 'Breaker Wave', kind: 'wave', n: 1, speed: 12, dmg: 58, size: 0.85, launch: [6, 8] }, b: { name: 'Depth Charges', kind: 'mines', n: 3, dmg: 46, size: 0.36, life: 420, launch: [5, 9] } },
  skirl: { f: { name: 'Headsman\'s Wind', kind: 'blades', n: 2, speed: 19, dmg: 30, size: 0.46, home: 8, launch: [7, 5] }, b: { name: 'Nine Feathers', kind: 'orbit', n: 9, hold: 44, speed: 24, dmg: 9, size: 0.17, home: 1.6 } },
  tallowmane: { f: { name: 'Burning Chapel', kind: 'comet', n: 1, speed: 15, dmg: 64, size: 0.5, home: 1.3, launch: [8, 7], boom: 2.1 }, b: { name: 'Vigil Candles', kind: 'mines', n: 4, dmg: 36, size: 0.3, life: 480, launch: [4, 8] } },
  harrow: { f: { name: 'Grave Furrow', kind: 'wave', n: 3, speed: 13, dmg: 34, size: 0.7, launch: [6, 7], spread: 0.34 }, b: { name: 'Falling Lanterns', kind: 'rain', n: 6, gap: 10, dmg: 26, size: 0.42, scatter: 1.9 } },
};
// Second transformation: harder, faster, larger, and it burns out sooner
export const TIER2 = { glow: 55, seconds: 11, power: 1.5, speed: 1.28, scale: 1.14, heal: 0.06 };
// The light each beast gives off in its second form
export const LIGHT2 = { quillow: [0.3, 0.85, 0.28], vesper: [0.85, 0.3, 0.95], brackjaw: [0.12, 0.55, 0.95], skirl: [0.6, 0.95, 0.85], tallowmane: [1, 0.36, 0.08], harrow: [1, 0.2, 0.08] };
export const FORMS = {
  quillow: ['Needle Crown', 'Ironwood'], vesper: ['Lightwing', 'Eclipse Mother'], brackjaw: ['Tidecrest', 'The Flood'], skirl: ['Gale Plume', 'White Hurricane'], tallowmane: ['Crown of Wicks', 'Cathedral Fire'], harrow: ['Burning Antlers', 'The Mountain'],
};
