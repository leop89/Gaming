// Every number that tunes the game lives here.
export const DT = 1 / 60;
export const RACERS = 8;
export const CAR = {
  top: 40, accel: 19, brake: 46, reverse: 9, drag: 7,       // metres and seconds
  steer: 1.3, steerLow: 2.0, driftBase: 0.85, driftAdd: 0.85,
  first: 6, rest: 3, back: 12, settle: 20, // steering: first bite, build-up to full lock, return to centre, how fast the car answers
  help: 2.6, helpGrip: 0.5,                 // steering help: straightens the car and eases it into bends
  offroad: 0.52, kerb: 0.97, radius: 1.22, gravity: 24, bolt: 0.32, maxBolts: 10,
};
export const BOOST = { top: 56, accel: 70, pad: 1.05, leap: 1.5, start: 1.2, draft: 0.9, trick: 0.8, hoop: 1.3, nitro: 1.5 };
export const DRIFT = { levels: [0.8, 1.75, 2.9], boosts: [0.55, 1.0, 1.7], minSpeed: 15, hop: 2.1 };
export const HIT = { spin: 1.15, safe: 2.2, keep: 0.25, bolts: 3, rescue: 2.2 };
export const ITEM = {
  roll: 1.1, boxBack: 2.2, tyreSpeed: 66, tyreLife: 7, tyreBounces: 5, hornetSpeed: 62, hornetLife: 12,
  oilLife: 45, airbag: 9, hornRadius: 15, cometTime: 4.6, cometTop: 66,
};
// Chance of each item, from first place to last. Each row is [front, middle, back].
export const ODDS = {
  oil: [34, 9, 0], airbag: [26, 11, 3], tyre: [22, 20, 6], horn: [10, 10, 5],
  nitro: [8, 24, 18], hornet: [0, 20, 20], nitro3: [0, 6, 28], comet: [0, 0, 20],
};
export const LEVELS = {
  easy: { speed: 0.865, react: 1.6, drift: 0.5, band: 0.06, aggro: 0.35, label: 'Easy' },
  normal: { speed: 0.965, react: 0.9, drift: 0.85, band: 0.05, aggro: 0.7, label: 'Normal' },
  hard: { speed: 1.012, react: 0.45, drift: 1, band: 0.045, aggro: 1, label: 'Hard' },
};
export const RACE = { laps: 3, countdown: 3.9, points: [15, 12, 10, 8, 6, 4, 2, 1] };
