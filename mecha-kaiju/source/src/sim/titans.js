// The roster. Heights are in units of 10 m. Colours are used by the body, the beam and the display.
// ranged.kind: beam (hold) or bolt (tap / hold to repeat). signature.kind: nova, barrage, rush.
import { T } from '../tune.js';
export const TITANS = {
  margaret: { name: 'Tetsuhime', jp: '鉄姫', side: 'mech', tons: 9200, h: 6.9, r: 1.55, hp: 1180, speed: 0.84, power: 1.14, weight: 1.3, style: 'fists', hex: '#e4572e',
    line: 'The Iron Princess. A harbour crane crew welded her together in eleven days, and she hits like it.',
    ranged: { kind: 'bolt', bolt: 'anchor', label: 'Anchor throw', cost: 26, every: 0.9, dmg: 48, speed: 34, r: 0.9, pull: true }, signature: { kind: 'nova', label: 'Drop anchor', dmg: 230, range: 18 } },
  kestrel: { name: 'Hayabusa Nine', jp: '隼九号', side: 'mech', tons: 3100, h: 6.5, r: 1.25, hp: 880, speed: 1.24, power: 0.9, weight: 0.8, fly: true, style: 'lance', hex: '#f0a04b',
    line: 'The Falcon. Sea-rescue flyer refitted for war. Two engines, one lance, no patience.',
    ranged: { kind: 'bolt', bolt: 'tracer', label: 'Tracer burst', cost: 7, every: 0.13, dmg: 11, speed: 52, r: 0.45 }, signature: { kind: 'barrage', label: 'Flare rain', dmg: 42, n: 14, range: 42 } },
  fivefold: { name: 'Gotaimaru', jp: '五体丸', side: 'mech', tons: 7400, h: 7.3, r: 1.5, hp: 1080, speed: 0.95, power: 1.02, weight: 1.15, style: 'fists', hex: '#3fb7a6',
    line: 'Fire engine, tram, digger, bin lorry and ambulance. Together, one very large public servant.',
    ranged: { kind: 'beam', beam: 'water', label: 'Water cannon', dps: 92, push: 13 }, signature: { kind: 'nova', label: 'All units', dmg: 215, range: 20 } },
  timberjack: { name: 'Kikori', jp: '樵', side: 'mech', tons: 8100, h: 6.8, r: 1.55, hp: 1060, speed: 0.98, power: 1.1, weight: 1.15, style: 'saws', hex: '#c9d13a',
    line: 'The Woodcutter. A logging machine built in the shape of the thing that ate the last logging machine.',
    ranged: { kind: 'bolt', bolt: 'saw', label: 'Saw disc', cost: 20, every: 0.55, dmg: 44, speed: 30, r: 0.9, bounce: 2 }, signature: { kind: 'rush', label: 'Clear-cut', dmg: 31, n: 8 } },
  caldera: { name: 'Gokazan', jp: '獄火山', side: 'kaiju', tons: 11800, h: 6.6, r: 1.75, hp: 1240, speed: 0.8, power: 1.12, weight: 1.4, style: 'claws', tail: true, hex: '#ff6a2a',
    line: 'Slept under the ridge for nine thousand years with a volcano on its back.',
    ranged: { kind: 'beam', beam: 'magma', label: 'Magma breath', dps: 118, push: 4 }, signature: { kind: 'nova', label: 'Eruption', dmg: 240, range: 18 } },
  squall: { name: 'Arashura', jp: '嵐修羅', side: 'kaiju', tons: 2400, h: 5.9, r: 1.35, hp: 860, speed: 1.22, power: 0.9, weight: 0.75, fly: true, style: 'wings', hex: '#7fb4ff',
    line: 'Where the storm goes, it goes first. Possibly it is the storm.',
    ranged: { kind: 'beam', beam: 'bolt', label: 'Arc lightning', dps: 104, push: 2 }, signature: { kind: 'barrage', label: 'Ten strikes', dmg: 58, n: 10, range: 42 } },
  mossback: { name: 'Kokeyama', jp: '苔山', side: 'kaiju', tons: 9900, h: 7.1, r: 1.7, hp: 1200, speed: 0.9, power: 1.16, weight: 1.3, style: 'claws', hex: '#9ccf5a',
    line: 'A hillside with arms. Birds still nest on it, and it is careful with them.',
    ranged: { kind: 'bolt', bolt: 'boulder', label: 'Boulder', cost: 24, every: 0.85, dmg: 56, speed: 27, r: 1.1, arc: true }, signature: { kind: 'nova', label: 'Landslide', dmg: 225, range: 20 } },
  longshore: { name: 'Fukami', jp: '深海', side: 'kaiju', tons: 5600, h: 6.7, r: 1.6, hp: 980, speed: 1.1, power: 1, weight: 0.95, style: 'pincers', hex: '#b9a3ff',
    line: 'Came up from four kilometres down to find out what the lights were.',
    ranged: { kind: 'bolt', bolt: 'bile', label: 'Glow bile', cost: 13, every: 0.34, dmg: 24, speed: 30, r: 0.7, arc: true }, signature: { kind: 'rush', label: 'Feeding time', dmg: 30, n: 8 } },
  undertow: { name: 'Hikishio', jp: '引潮', side: 'deep', boss: true, tons: 64000, h: 11.5, r: 3, hp: 2300, speed: 0.7, power: 1.18, weight: 4, style: 'claws', tail: true, hex: '#54e0c0',
    line: 'The bay was never that deep. It was lying down.',
    ranged: { kind: 'beam', beam: 'deep', label: 'Pressure beam', dps: 110, push: 9 }, signature: { kind: 'nova', label: 'Spring tide', dmg: 190, range: 25 } },
};
for (const t of Object.values(TITANS)) { const k = T.size[t.side]; t.scale = k; t.h *= k; t.r *= k; t.tons = Math.round(t.tons * T.size.mass[t.side] / 100) * 100; if (t.ranged.r) { t.ranged.r *= 1.35; t.ranged.speed *= 1.2; } }
export const ROSTER = Object.keys(TITANS).filter((k) => !TITANS[k].boss);
