// Eight original drivers. Stats run from 1 to 5; paint colours are [body, stripe, accent].
export const ROSTER = [
  { id: 'zizi', name: 'Zizi', animal: 'Fennec fox', body: 'corsa', car: 'Saetta GT', number: 7, paint: ['#d3120f', '#fff4df', '#ffc21a'], top: 4, accel: 3, grip: 3, weight: 2, line: 'Never brakes. Rarely apologises.' },
  { id: 'otto', name: 'Otto', animal: 'Brown bear', body: 'hammer', car: 'Hammer 427', number: 27, paint: ['#f07a08', '#15171c', '#ffffff'], top: 5, accel: 2, grip: 2, weight: 5, line: 'Big paws, bigger engine.' },
  { id: 'pesto', name: 'Pesto', animal: 'Tree frog', body: 'pike', car: 'Pike RS', number: 64, paint: ['#12a150', '#f6f2e4', '#ffe14a'], top: 2, accel: 5, grip: 5, weight: 1, line: 'Sticks to every corner.' },
  { id: 'duke', name: 'Duke', animal: 'Bulldog', body: 'baron', car: 'Baron 250', number: 12, paint: ['#0b4a3a', '#f3c13a', '#f5ecd2'], top: 4, accel: 3, grip: 2, weight: 4, line: 'Old money, old grudges.' },
  { id: 'nami', name: 'Nami', animal: 'Shark', body: 'vanta', car: 'Vanta LM', number: 1, paint: ['#1565ff', '#eaf3ff', '#ff3d2e'], top: 5, accel: 2, grip: 3, weight: 3, line: 'Smells a slipstream a mile off.' },
  { id: 'mochi', name: 'Mochi', animal: 'Tiger', body: 'kaze', car: 'Kaze R', number: 86, paint: ['#f4f5f7', '#e3122c', '#15171c'], top: 3, accel: 4, grip: 4, weight: 2, line: 'Sideways is a direction.' },
  { id: 'flip', name: 'Flip', animal: 'Penguin', body: 'corsa', car: 'Saetta Notte', number: 99, paint: ['#1b1d24', '#16d3d8', '#ff8a1f'], top: 3, accel: 4, grip: 3, weight: 2, line: 'Still cannot fly. Keeps trying.' },
  { id: 'ruby', name: 'Ruby', animal: 'Red panda', body: 'kaze', car: 'Kaze Rosa', number: 55, paint: ['#ff4fa0', '#ffffff', '#4a1d8f'], top: 3, accel: 3, grip: 5, weight: 2, line: 'Sweet until the lights go out.' },
];
export const byId = Object.fromEntries(ROSTER.map((r) => [r.id, r]));
// Turns 1 to 5 into a multiplier; 3 is exactly average.
export const stat = (v, spread) => 1 + (v - 3) * spread;
