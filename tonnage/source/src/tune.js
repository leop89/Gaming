// Every number that changes how the game plays lives here. 1 unit = 10 metres.
export const T = {
  step: 1 / 60,
  world: { edge: 102, sea: 0, wade: -2.3, cityX: 48, cityZ: 36, pitch: 12, road: 3.4, quay: 50 },
  move: { accel: 9, airAccel: 2.5, walk: 7.2, water: 0.62, gravity: 26, jump: 12.5, hover: 5.5, hoverCost: 16, turn: 7.5 },
  dash: { time: 0.34, speed: 21, cost: 12, inv: 0.24, rest: 0.18 },
  energy: { max: 100, regen: 11, rest: 0.7 },
  fury: { dealt: 0.06, taken: 0.07, perk: 20, smash: 0.8 },
  guard: { max: 100, regen: 22, keep: 0.16, hit: 0.95, broken: 1.3, arc: 1.9 },
  hit: { stun: 0.34, heavyStun: 0.52, stopLight: 0.06, stopHeavy: 0.13, comboCap: 7, comboGap: 1.1, downTime: 0.65, rise: 0.5 },
  grab: { reach: 1.7, hold: 0.85, escape: 5, dmg: 85, speed: 19, cool: 0.9 },
  stale: { step: 0.16, floor: 0.45, guard: 0.2, keepArmor: 1 }, // the same heavy blow over and over gets weaker and easier to read
  crash: { dmg: 26, slow: 0.55, minSpeed: 7, power: 130 },
  beam: { windup: 0.38, range: 46, tick: 0.1, drain: 30, min: 14, clash: 0.9 },
  stomp: { low: 1.9, power: 400 },
  pickups: { heal: 260, energy: 70, fury: 35, respawn: 24, radius: 2.6 },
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
  l1: { dur: 0.46, t0: 0.13, t1: 0.23, next: 0.26, reach: 2.1, arc: 1.2, dmg: 26, kb: 4, lunge: 7 },
  l2: { dur: 0.46, t0: 0.13, t1: 0.23, next: 0.27, reach: 2.1, arc: 1.2, dmg: 28, kb: 4, lunge: 7 },
  l3: { dur: 0.72, t0: 0.22, t1: 0.34, next: 0.55, reach: 2.4, arc: 1.5, dmg: 46, kb: 11, lunge: 9, heavy: true, launch: 6 },
  heavy: { dur: 0.98, t0: 0.42, t1: 0.56, next: 0.85, reach: 2.6, arc: 1.3, dmg: 82, kb: 17, lunge: 10, heavy: true, launch: 7.5, armor: true },
  upper: { dur: 0.84, t0: 0.26, t1: 0.4, next: 0.7, reach: 2.2, arc: 1.3, dmg: 62, kb: 4, lunge: 7, heavy: true, launch: 13.5 },
  tackle: { dur: 0.66, t0: 0.08, t1: 0.36, next: 0.58, reach: 1.7, arc: 1.3, dmg: 58, kb: 15, lunge: 19, heavy: true, launch: 6 },
  sweep: { dur: 0.86, t0: 0.26, t1: 0.52, next: 0.72, reach: 3.3, arc: 3.2, dmg: 54, kb: 13, lunge: 2, heavy: true, launch: 5 },
  air: { dur: 0.5, t0: 0.12, t1: 0.26, next: 0.32, reach: 2.2, arc: 1.5, dmg: 34, kb: 7, lunge: 6 },
  slam: { dur: 1.5, t0: 9, t1: 9, next: 1.3, reach: 4.6, arc: 7, dmg: 88, kb: 14, lunge: 0, heavy: true, launch: 9, armor: true },
};
