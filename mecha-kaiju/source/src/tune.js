// Every number that changes how the game plays lives here. 1 unit = 10 metres.
export const T = {
  size: { mech: 1.4, kaiju: 1.62, deep: 1.75, mass: { mech: 2.7, kaiju: 4.2, deep: 5.4 } }, // how much bigger than their models the titans stand
  step: 1 / 60,
  world: { edge: 102, sea: 0, wade: -2.3, cityX: 48, cityZ: 36, pitch: 12, road: 3.4, quay: 50 },
  move: { accel: 9, airAccel: 2.5, walk: 8.4, water: 0.62, gravity: 26, jump: 16, hover: 7.5, hoverCost: 16, turn: 7.5 },
  dash: { time: 0.34, speed: 26, cost: 12, inv: 0.24, rest: 0.18 },
  energy: { max: 100, regen: 11, rest: 0.7 },
  fury: { dealt: 0.06, taken: 0.07, perk: 20, smash: 0.8 },
  guard: { max: 100, regen: 22, keep: 0.16, hit: 0.95, broken: 1.3, arc: 1.9 },
  hit: { stun: 0.34, heavyStun: 0.52, stopLight: 0.06, stopHeavy: 0.13, comboCap: 7, comboGap: 1.1, downTime: 0.65, rise: 0.5 },
  grab: { reach: 2.5, hold: 0.85, escape: 5, dmg: 85, speed: 23, cool: 0.9 },
  stale: { step: 0.16, floor: 0.45, guard: 0.2, keepArmor: 1 }, // the same heavy blow over and over gets weaker and easier to read
  crash: { dmg: 26, slow: 0.55, minSpeed: 7, power: 130 },
  beam: { windup: 0.38, range: 56, tick: 0.1, drain: 30, min: 14, clash: 0.9 },
  stomp: { low: 2.1, boss: 6.5, girth: 0.58, power: 400 },
  pickups: { heal: 260, energy: 70, fury: 35, respawn: 24, radius: 3.4 },
  waveHeal: 0.5, waveGap: 9, restBeforeArrive: 3,
  difficulty: {
    easy:   { dealt: 1.25, taken: 0.42, think: 0.5, guard: 0.12, aggro: 0.5 },
    normal: { dealt: 1.1, taken: 0.5, think: 0.3, guard: 0.3, aggro: 0.75 },
    hard:   { dealt: 1, taken: 0.68, think: 0.17, guard: 0.5, aggro: 1 },
  },
  army: { shell: 3.2, every: 2.6, range: 30 },
  score: { ko: 1000, dmg: 1, city: 4000, time: 600, timePar: 420 },
};
// Strikes. t0..t1 is when the blow can land; next is when the following one may start.
export const MOVES = {
  l1: { dur: 0.46, t0: 0.13, t1: 0.23, next: 0.26, reach: 3.2, arc: 1.2, dmg: 26, kb: 5, lunge: 9 },
  l2: { dur: 0.46, t0: 0.13, t1: 0.23, next: 0.27, reach: 3.2, arc: 1.2, dmg: 28, kb: 5, lunge: 9 },
  l3: { dur: 0.72, t0: 0.22, t1: 0.34, next: 0.55, reach: 3.6, arc: 1.5, dmg: 46, kb: 14, lunge: 12, heavy: true, launch: 7.2 },
  heavy: { dur: 0.98, t0: 0.42, t1: 0.56, next: 0.85, reach: 3.9, arc: 1.3, dmg: 82, kb: 21, lunge: 13, heavy: true, launch: 9.0, armor: true },
  upper: { dur: 0.84, t0: 0.26, t1: 0.4, next: 0.7, reach: 3.3, arc: 1.3, dmg: 62, kb: 5, lunge: 9, heavy: true, launch: 16.2 },
  tackle: { dur: 0.66, t0: 0.08, t1: 0.36, next: 0.58, reach: 2.5, arc: 1.3, dmg: 58, kb: 19, lunge: 25, heavy: true, launch: 7.2 },
  sweep: { dur: 0.86, t0: 0.26, t1: 0.52, next: 0.72, reach: 4.9, arc: 3.2, dmg: 54, kb: 16, lunge: 3, heavy: true, launch: 6.0 },
  air: { dur: 0.5, t0: 0.12, t1: 0.26, next: 0.32, reach: 3.3, arc: 1.5, dmg: 34, kb: 9, lunge: 8 },
  slam: { dur: 1.5, t0: 9, t1: 9, next: 1.3, reach: 6.9, arc: 7, dmg: 88, kb: 18, lunge: 0, heavy: true, launch: 10.8, armor: true },
};
