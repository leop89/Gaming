// Every number that tunes the game lives here. Balance changes should not need new code.
export const FPS = 60;
export const ARENA = { radius: 10, gravity: 22, wallBounce: 0.35 };

export const FIGHT = {
  timeLimit: 99, introFrames: 150, buffer: 9,
  maxGlow: 100, startGlow: 30,
  glowPerHit: 3.2, glowPerHurt: 1.8, glowGather: 34, glowPassive: 1.2,
  comboScale: 0.9, comboFloor: 0.35, comboLimit: 14,
  guardCut: 0.14, perfectWindow: 8, blinkCost: 10,
  chaseCost: 12, easyChaseCost: 5, chaseMax: 2, flurryCost: 10, airRecover: 30,
  beamCost: 40, blastCost: 4, blastChain: 5,
  kindleSeconds: 15, kindlePower: 1.25, kindleSpeed: 1.15,
  clashFrames: 260, clashMash: 0.045,
};

// startup / active / recover are in frames (60 per second)
export const MOVES = {
  q1:    { startup: 5,  active: 3, recover: 11, reach: 1.25, dmg: 20, stun: 24, push: 2.0, stop: 4, step: 5, next: 'q2' },
  q2:    { startup: 5,  active: 3, recover: 12, reach: 1.25, dmg: 20, stun: 24, push: 2.0, stop: 4, step: 5, next: 'q3' },
  q3:    { startup: 7,  active: 3, recover: 14, reach: 1.35, dmg: 26, stun: 28, push: 2.4, stop: 5, step: 5, next: 'q4' },
  q4:    { startup: 9,  active: 4, recover: 22, reach: 1.45, dmg: 42, launch: [9, 6.5],  stop: 9, step: 6 },
  heavy: { startup: 17, active: 4, recover: 24, reach: 1.55, dmg: 66, launch: [12, 6], stop: 11, step: 7, breaks: true },
  smash: { startup: 11, active: 4, recover: 22, reach: 1.5,  dmg: 58, launch: [12, 7], stop: 11, step: 7, breaks: true },
  sweep: { startup: 9,  active: 4, recover: 18, reach: 1.5,  dmg: 28, stun: 40, push: 1.0, stop: 6, step: 5, next: 'q1' },
  lift:  { startup: 12, active: 4, recover: 22, reach: 1.45, dmg: 50, launch: [2.6, 10.5], stop: 10, step: 6, breaks: true },
  rush:  { startup: 6,  active: 5, recover: 13, reach: 1.45, dmg: 26, stun: 28, push: 2.4, stop: 6, step: 9, next: 'q2' },
  a1:    { startup: 5,  active: 5, recover: 12, reach: 1.45, dmg: 22, stun: 28, push: 1.0, stop: 4, step: 4, next: 'a2', air: true, juggle: [0.5, 5.4] },
  a2:    { startup: 5,  active: 4, recover: 14, reach: 1.45, dmg: 24, stun: 32, push: 1.0, stop: 5, step: 4, next: 'a3', air: true, juggle: [0.5, 5.6] },
  a3:    { startup: 6,  active: 4, recover: 15, reach: 1.55, dmg: 30, stun: 34, push: 1.0, stop: 6, step: 4, air: true, juggle: [0.6, 6] },
  spike: { startup: 9,  active: 5, recover: 18, reach: 1.7,  dmg: 60, launch: [6, 5], juggle: [5, -15], stop: 14, step: 4, breaks: true, air: true },
  flurry:{ startup: 8,  active: 40, recover: 20, reach: 1.7, dmg: 11, stun: 26, push: 0.5, stop: 1, step: 6, multi: [9, 14, 19, 24, 29, 34, 39, 47], last: { dmg: 58, launch: [13, 7.5], stop: 14 } },
  chase1:{ startup: 9,  active: 4, recover: 14, reach: 2.2,  dmg: 46, launch: [11, 8],  stop: 10, step: 0 },
  chase2:{ startup: 9,  active: 4, recover: 20, reach: 2.2,  dmg: 60, launch: [5, -16], stop: 13, step: 0 },
};
// Combos with names, called out when every part lands. keys drive the Combos page and the practice coach;
// path is the list of moves the fighter really made. "toward+heavy" means both together.
export const COMBOS = [
  { name: 'Lantern Rush', keys: ['quick', 'quick', 'quick', 'quick', 'quick', 'quick'], path: 'q1 q2 q3 q4 chase chase', text: 'Just keep pressing' },
  { name: 'Signature Rush', keys: ['quick', 'quick', 'quick', 'heavy'], path: 'q1 q2 q3 flurry', text: 'Every beast has its own', glow: 10 },
  { name: 'Gatebreaker', keys: ['quick', 'quick', 'heavy', 'heavy'], path: 'q1 q2 smash chase', text: 'Launches early, then follows' },
  { name: 'Skyfall', keys: ['quick', 'heavy', 'heavy', 'heavy'], path: 'q1 smash chase chase', text: 'One strike, then up and over' },
  { name: 'Mountain Drop', keys: ['heavy', 'heavy', 'heavy'], path: 'heavy chase chase', text: 'Three buttons, all weight' },
  { name: 'Moonlift', keys: ['toward+heavy', 'heavy', 'heavy'], path: 'lift chase chase', text: 'Straight up, then down' },
  { name: 'Low Tide', keys: ['away+heavy', 'quick', 'quick', 'heavy'], path: 'sweep q1 q2 smash', text: 'Sweep the legs first' },
  { name: 'Undertow', keys: ['away+heavy', 'quick', 'quick', 'quick', 'heavy'], path: 'sweep q1 q2 q3 flurry', text: 'Sweep into your signature', glow: 10 },
  { name: 'Headlong', keys: ['dash', 'quick', 'quick', 'quick', 'heavy'], path: 'rush q2 q3 flurry', text: 'Start from a dash', glow: 10 },
  { name: 'Falling Star', keys: ['jump', 'quick', 'quick', 'heavy'], path: 'a1 a2 spike', text: 'From a jump, close in' },
  { name: 'Sparkburst', keys: ['quick', 'quick', 'blast', 'blast'], path: 'q1 q2 blast', text: 'Strikes straight into blasts', glow: 8 },
  { name: 'Stargazer', keys: ['quick', 'quick', 'heavy', 'blast'], path: 'q1 q2 smash blast', text: 'Shoot them out of the air', glow: 4 },
  { name: 'Firefly', keys: ['quick', 'quick', 'quick', 'quick', 'blast'], path: 'q1 q2 q3 q4 blast', text: 'Full chain, then shoot', glow: 4 },
  { name: 'Fireworks', keys: ['toward+heavy', 'blast'], path: 'lift blast', text: 'Up they go, and bang', glow: 4 },
  { name: 'Skylark', keys: ['toward+heavy', 'quick', 'quick', 'quick', 'heavy'], path: 'lift a1 a2 a3 spike', text: 'Follow them up and fight in the sky' },
  { name: 'Riptide', keys: ['away+heavy', 'toward+heavy', 'quick', 'quick', 'heavy'], path: 'sweep lift a1 a2 spike', text: 'Sweep, lift, sky, ground' },
  { name: 'Comet Tail', keys: ['dash', 'quick', 'toward+heavy', 'quick', 'quick', 'quick', 'heavy'], path: 'rush lift a1 a2 a3 spike', text: 'Dash in and never land' },
  { name: 'Festival Finish', keys: ['quick', 'quick', 'quick', 'beam'], path: 'q1 q2 q3 beam', text: 'Ends in your beam', glow: 40 },
  { name: 'Executioner', keys: ['quick', 'quick', 'quick', 'toward+blast'], path: 'q1 q2 q3 specialF', text: 'Strikes into your special blast', glow: 14 },
  { name: 'Grand Finale', keys: ['quick', 'quick', 'quick', 'heavy', 'beam'], path: 'q1 q2 q3 flurry beam', text: 'Signature rush straight into the beam', glow: 50 },
];
export const BEAM = { charge: 46, fire: 78, ticks: 9, dmg: 215, recover: 26, speed: 34, width: 0.75, blowback: [11, 6] };
export const TIMES = { guardBreak: 46, down: 34, rise: 22, blink: 16, dash: 15, kindle: 62, blast: 9, blastRecover: 15, dashSpeed: 2.7 };

export const LEVELS = {
  easy:   { label: 'Easy',   react: 26, guard: 0.16, perfect: 0.0,  aggression: 0.42, chain: 0.45, mash: 4.2, dmg: 0.62, specials: 0.35, score: 1 },
  normal: { label: 'Normal', react: 16, guard: 0.38, perfect: 0.05, aggression: 0.66, chain: 0.72, mash: 6.2, dmg: 0.85, specials: 0.65, score: 1.5 },
  hard:   { label: 'Hard',   react: 9,  guard: 0.60, perfect: 0.16, aggression: 0.85, chain: 0.93, mash: 8.2, dmg: 1.0,  specials: 0.95, score: 2.2 },
};
// The festival gets harder one step at a time, whatever the chosen difficulty.
export const LADDER_RAMP = [
  { dmg: 0.75, react: 12, aggression: -0.18 }, { dmg: 0.85, react: 7, aggression: -0.08 },
  { dmg: 0.95, react: 3, aggression: 0 }, { dmg: 1.0, react: 0, aggression: 0.05 }, { dmg: 1.08, react: -2, aggression: 0.1 },
];

export const GIFTS = {
  gourd:  { name: 'Honey gourd',  text: 'Health restored', heal: 130 },
  oil:    { name: 'Lamp oil',     text: 'Glow filled up',  glow: 45 },
  pepper: { name: 'Ember pepper', text: 'Harder hits for 10 seconds', boost: 10 },
};
export const GIFT_RULES = { first: 14, every: [17, 26], life: 13, radius: 6.5, clear: 2.4, pickup: 1.25, flight: 1.3, boostPower: 1.3 };

export const SCORE = { win: 1000, health: 1.5, second: 12, combo: 40, perfect: 1000, blink: 60, finisher: 600, mercy: 600 };

export const DEFAULTS = {
  difficulty: 'easy', quality: 'high', fps: '60', fov: 46, camSpeed: 5, invert: false,
  volume: 80, music: 60, voice: 90, talk: true, shake: true, gifts: true, easy: true, look: 'anime', finishers: true, brutal: true, showFps: false,
};
