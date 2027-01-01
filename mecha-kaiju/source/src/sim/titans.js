// The roster. Heights are in units of 10 m. Colours are used by the body, the beam and the display.
// ranged.kind: beam (hold) or bolt (tap / hold to repeat). signature.kind: nova, barrage, rush.
import { T } from '../tune.js';
export const TITANS = {
  raiko: { name: 'Raiko', jp: '雷光', side: 'mech', tons: 7600, h: 7.3, r: 1.5, hp: 1060, speed: 1.02, power: 1.08, weight: 1.1, style: 'blade', hex: '#59ccff', my: 0.7,
    line: 'The thunder samurai. Nine war drums on his back, and he only ever needs one cut.',
    ranged: { kind: 'beam', beam: 'bolt', label: 'Thunderbolt', dps: 104, push: 2 }, signature: { kind: 'barrage', label: 'Nine drums', dmg: 62, n: 9, range: 42 } },
  tetsuoni: { name: 'Tetsuoni', jp: '鉄鬼', side: 'mech', tons: 12400, h: 6.7, r: 1.85, hp: 1260, speed: 0.8, power: 1.16, weight: 1.45, style: 'fists', hex: '#ff8a2e',
    line: 'The iron oni. A furnace with fists, chained up because asking it to stop did not work.',
    ranged: { kind: 'bolt', bolt: 'anchor', label: 'Chained maul', cost: 26, every: 0.9, dmg: 50, speed: 34, r: 0.9, pull: true }, signature: { kind: 'nova', label: 'Furnace blast', dmg: 235, range: 18 } },
  kitsunebi: { name: 'Kitsunebi', jp: '狐火', side: 'mech', tons: 2900, h: 7, r: 1.25, hp: 890, speed: 1.24, power: 0.92, weight: 0.8, fly: true, style: 'lance', hex: '#a78bff',
    line: 'The foxfire machine. Nine tails, one mask, and nobody has found the pilot.',
    ranged: { kind: 'bolt', bolt: 'tracer', label: 'Foxfire', cost: 7, every: 0.13, dmg: 11, speed: 52, r: 0.45 }, signature: { kind: 'barrage', label: 'Nine tails', dmg: 62, n: 9, range: 42 } },
  magaryu: { name: 'Magaryu', jp: '禍龍', side: 'kaiju', tons: 11800, h: 7.5, r: 1.8, hp: 1240, speed: 0.84, power: 1.13, weight: 1.4, style: 'claws', tail: true, hex: '#ff5a1e', mz: 2.9,
    line: 'The dragon king. The island was built on its back, and nobody thought to ask.',
    ranged: { kind: 'beam', beam: 'magma', label: 'Hellfire breath', dps: 118, push: 4 }, signature: { kind: 'nova', label: 'Eruption', dmg: 240, range: 18 } },
  hihio: { name: 'Hihio', jp: '狒々王', side: 'kaiju', tons: 9900, h: 6.7, r: 1.75, hp: 1180, speed: 0.95, power: 1.15, weight: 1.25, style: 'fists', hex: '#ff8a4a',
    line: 'The mountain ape god. They tied a sacred rope round him and called it a shrine.',
    ranged: { kind: 'bolt', bolt: 'boulder', label: 'Boulder', cost: 24, every: 0.85, dmg: 56, speed: 27, r: 1.1, arc: true }, signature: { kind: 'nova', label: 'Landslide', dmg: 225, range: 20 } },
  onikama: { name: 'Onikama', jp: '鬼鎌', side: 'kaiju', tons: 3400, h: 7, r: 1.4, hp: 900, speed: 1.2, power: 0.94, weight: 0.8, fly: true, style: 'pincers', tail: true, hex: '#ff5c8a',
    line: 'The demon sickle. Beautiful from a distance, and it likes to keep you guessing which.',
    ranged: { kind: 'bolt', bolt: 'saw', label: 'Wind sickle', cost: 18, every: 0.5, dmg: 40, speed: 32, r: 0.9, bounce: 2 }, signature: { kind: 'rush', label: 'Thousand cuts', dmg: 27, n: 9 } },
};
// The last fight is one of the same six, woken all the way up.
const wake = (k, o) => ({ ...TITANS[k], ranged: { ...TITANS[k].ranged }, signature: { ...TITANS[k].signature }, body: k, side: 'deep', boss: true, tons: 64000, hp: 2300, speed: 0.7, power: 1.18, weight: 4, ...o });
TITANS.shin_magaryu = wake('magaryu', { name: 'Magaryu, awakened', jp: '真禍龍', r: 1.95, tint: '#ff9c86', line: 'The bay was never that deep. It was lying down.', ranged: { ...TITANS.magaryu.ranged, dps: 110, push: 9 }, signature: { kind: 'nova', label: 'World burn', dmg: 190, range: 25 } });
TITANS.shin_tetsuoni = wake('tetsuoni', { name: 'Tetsuoni, unchained', jp: '真鉄鬼', r: 2, tint: '#c9b2a4', line: 'They kept the full-size one under the harbour. The chains were for everyone else.', ranged: { kind: 'beam', beam: 'magma', label: 'Open furnace', dps: 110, push: 9 }, signature: { kind: 'nova', label: 'Meltdown', dmg: 190, range: 25 } });
export const look = (kind) => TITANS[kind]?.body || kind; // which model a titan wears
for (const t of Object.values(TITANS)) { const k = T.size[t.side]; t.scale = k; t.h *= k; t.r *= k; t.tons = Math.round(t.tons * T.size.mass[t.side] / 100) * 100; if (t.ranged.r) { t.ranged.r *= 1.35; t.ranged.speed *= 1.2; } }
export const ROSTER = Object.keys(TITANS).filter((k) => !TITANS[k].boss);
