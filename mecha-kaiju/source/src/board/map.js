// The board: 24 spaces round the edge, each one a real place on the island.
// x, z: where a fight over it happens. across: the two sides start east and west instead of north and south.
const D = (name, area, price, x, z, across) => ({ type: 'district', name, area, price, x, z, across }), M = (name, price, power, text, x, z, across) => ({ type: 'landmark', name, price, power, text, x, z, across }), A = () => ({ type: 'alert', name: 'Alert' });
export const AREAS = { dock: { name: 'the docks', hex: '#4cc3c9' }, old: { name: 'Old Town', hex: '#f3b61f' }, hill: { name: 'the hills', hex: '#7cc06a' }, city: { name: 'Downtown', hex: '#e23a22' } };
export const SPACES = [
  { type: 'harbour', name: 'Harbour' }, D('Crane Row', 'dock', 100, -30, 32), A(), D('Fish Market', 'dock', 100, -6, 32), M('The Big Wheel', 160, 'wheel', 'Pays its owner 30 energy every turn.', 30, 30), D('Warehouse Nine', 'dock', 120, 18, 32),
  { type: 'lair', name: 'The Lair' }, D('Lantern Street', 'old', 140, -42, 18), D('Bathhouse Lane', 'old', 140, -42, 0), M('Tidewater Stadium', 160, 'stadium', 'Its owner gets half as much again for winning a clash.', -42, -18), A(), D('Paper Mill', 'old', 160, -30, -12),
  { type: 'army', name: 'Army Base' }, D('Cedar Steps', 'hill', 180, -18, -32), M('Ridge Castle', 160, 'castle', 'Its owner takes 15% less damage in fights.', 6, -50, true), D('Tea Terraces', 'hill', 180, 6, -32), A(), D('Observatory Road', 'hill', 200, 30, -32),
  { type: 'volcano', name: 'The Volcano' }, D('Neon Mile', 'city', 220, 18, -6), M('Hibana Power', 160, 'power', 'Its owner hits 15% harder in fights.', 54, -4), D('Glass Quarter', 'city', 220, 18, 12), A(), D('Crown Tower', 'city', 260, -18, 6),
];
SPACES.forEach((s, i) => { s.i = i; });
export const ARENA = { name: 'Pagoda Square', x: 6, z: 6 }, CRATER = { name: 'The Volcano', x: 6, z: 42 };
const LAND = SPACES.filter((s) => s.type === 'district' || s.type === 'landmark');
// every building belongs to the nearest space, if it is close enough to matter
export function owners(world) { const m = new Map(LAND.map((s) => [s.i, { ids: [], total: 0, w: {} }])); for (const b of world.buildings) { let best = null, bd = 17; for (const s of LAND) { const d = Math.hypot(b.x - s.x, b.z - s.z) * (b.type === 'landmark' && s.type === 'landmark' ? 0.6 : 1); if (d < bd) { bd = d; best = s; } } if (best) { const q = m.get(best.i); q.ids.push(b.id); q.w[b.id] = b.max; q.total += b.max; } } return m; }
