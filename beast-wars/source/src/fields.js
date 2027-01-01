// The battlefields. Each one has pillars to throw people through and a danger that wakes up mid-fight.
// Once either fighter drops below half health the field itself breaks, and the danger comes faster.
export const FIELDS = [
  { id: 'terrace', name: 'The Terrace', line: 'The storm has found the festival.', hazard: 'bolt', count: [1, 3], radius: 1.45, dmg: 42, grip: 1 },
  { id: 'pit', name: 'Ember Pit', line: 'The floor is only a lid.', hazard: 'geyser', count: [2, 4], radius: 1.35, dmg: 46, grip: 1 },
  { id: 'harbour', name: 'Drowned Harbour', line: 'The tide comes in sideways. Jump it.', hazard: 'wave', count: [1, 2], radius: 0.75, dmg: 38, grip: 1 },
  { id: 'chapel', name: 'Frozen Chapel', line: 'Thin ice, heavy bells.', hazard: 'icicle', count: [2, 5], radius: 1.1, dmg: 36, grip: 0.42 },
];
export const fieldById = (id) => FIELDS.find((f) => f.id === id) || null;
export const HAZARD = { first: 11, calm: [10, 14], angry: [5, 7.5], warn: 78, waveSpeed: 13, breakAt: 0.5 };
export const PILLAR = { ring: 7.7, radius: 0.55, height: 2.5, count: 4, dmg: 48, speed: 6 };
