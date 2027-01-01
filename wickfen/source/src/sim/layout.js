// The village plan, in metres. x is east, z is south. Shared by the rules and the pictures.
export const ISLE = { rx: 23, rz: 19 };
export const isleF = (x, z) => Math.abs(x / ISLE.rx) ** 3 + Math.abs(z / ISLE.rz) ** 3 + 0.035 * Math.sin(x * 0.9) + 0.035 * Math.sin(z * 1.1 + 1);
export const LAMPS = [
  { x: -12.5, z: -7.5, name: 'Mill lamp' }, { x: 12.5, z: -7.5, name: 'Inn lamp' },
  { x: -11.5, z: 8.5, name: 'Boat lamp' }, { x: 12, z: 8.5, name: 'Orchard lamp' },
];
// w along x, d along z, h wall height; roof ridge direction; tint indexes a palette
export const HOUSES = [
  { x: -4.6, z: -12.4, w: 5.6, d: 4.4, h: 2.9, ridge: 'x', wall: 0, roof: 0, door: 1.2 },
  { x: 4.6, z: -12.8, w: 7.2, d: 5.0, h: 4.6, ridge: 'x', wall: 1, roof: 1, door: -1.6, inn: true },
  { x: -18.0, z: 0.6, w: 4.4, d: 5.4, h: 2.8, ridge: 'z', wall: 2, roof: 2, door: 0 },
  { x: 18.0, z: 0.2, w: 4.4, d: 5.8, h: 3.0, ridge: 'z', wall: 0, roof: 1, door: 0 },
  { x: -4.4, z: 12.2, w: 5.2, d: 4.0, h: 2.7, ridge: 'x', wall: 1, roof: 2, door: -1 },
  { x: 4.8, z: 12.6, w: 4.6, d: 4.0, h: 2.8, ridge: 'x', wall: 2, roof: 0, door: 0.8 },
];
export const MILL = { x: -11.6, z: -13.2, r: 2.1 };
export const WELL = { x: -2.6, z: -2.2, r: 1.0 };
export const STALLS = [{ x: 5.6, z: -4.6, w: 2.8, d: 1.3, c: 0 }, { x: -7.6, z: 2.4, w: 2.8, d: 1.3, c: 1 }];
export const CRATES = [[7.6, -4.4], [8.4, -3.9], [-9.8, 2.2], [1.5, -9.7], [-8.4, 11.2], [8.4, 11.6], [15.2, 4.2], [-15.0, -3.6]];
export const BARRELS = [[-1.4, -9.7], [9.0, -11.4], [-15.1, 3.4], [15.1, -3.0], [1.6, 11.4], [-7.6, 9.9]];
export const BENCHES = [{ x: 2.6, z: 3.4 }, { x: -2.8, z: 5.6 }];
export const POSTS = [[-3.2, 1.6], [3.8, 0.6], [0.4, -5.8], [0.8, 8.2]];
export const FENCES = [ // x1,z1,x2,z2
  [8.6, 14.2, 13.4, 14.2], [16.4, 5.6, 16.4, 9.6], [-16.2, -6.2, -16.2, -10.4], [-13.6, 13.6, -9.4, 13.6],
];
// kind: 0 willow, 1 pine, 2 apple
export const TREES = [
  [-19.4, -7, 1], [-20.4, -4, 0], [-20.2, 6.4, 0], [-17.4, 11.2, 1], [-15.8, 13.6, 0], [-0.2, 15.6, 1], [10.2, 16.2, 2], [13.0, 16.0, 2],
  [16.6, 12.6, 2], [19.2, 8.6, 1], [20.6, 5.4, 0], [20.4, -5.2, 0], [18.6, -9.8, 1], [15.8, -13.2, 0], [12.4, -15.2, 1], [9.8, -16.2, 1],
  [-0.2, -16.6, 1], [-7.9, -16.2, 1], [-16.4, -13.2, 0], [9.0, 5.6, 2], [-6.6, -7.4, 2], [15.0, 11.4, 2],
];
export const DOCKS = [{ x: -19.2, z: 13.4, w: 5, d: 1.5 }, { x: 22.6, z: 1.4, w: 5, d: 1.5 }];
export const SPAWNS = [[-23.5, -8], [-24, 3.4], [-14.5, 18], [0.2, 20], [14.5, 18.4], [24, 6.6], [23.6, -7], [8.4, -20], [-4.4, -20]];
export const START = { x: 0.6, z: 1.6 };
export const DOORS = HOUSES.map(h => ({ x: h.x + h.door, z: h.z + h.d / 2 + 0.95 }));

export function buildSolids() {
  const s = [];
  const circle = (x, z, r, tag) => { const o = { x, z, r, tag, on: true }; s.push(o); return o; };
  const box = (x, z, w, d, tag) => { const o = { x, z, hw: w / 2, hd: d / 2, tag, on: true }; s.push(o); return o; };
  HOUSES.forEach(h => box(h.x, h.z, h.w + 0.2, h.d + 0.2, 'house'));
  circle(MILL.x, MILL.z, MILL.r + 0.15, 'mill');
  circle(WELL.x, WELL.z, WELL.r, 'well');
  STALLS.forEach(t => box(t.x, t.z, t.w, t.d, 'stall'));
  LAMPS.forEach(l => circle(l.x, l.z, 0.6, 'lamp'));
  BARRELS.forEach(b => circle(b[0], b[1], 0.42, 'barrel'));
  BENCHES.forEach(b => box(b.x, b.z, 1.6, 0.5, 'bench'));
  POSTS.forEach(p => circle(p[0], p[1], 0.14, 'post'));
  TREES.forEach(t => circle(t[0], t[1], 0.36, 'tree'));
  FENCES.forEach(f => box((f[0] + f[2]) / 2, (f[1] + f[3]) / 2, Math.abs(f[2] - f[0]) + 0.15, Math.abs(f[3] - f[1]) + 0.15, 'fence'));
  const crates = CRATES.map(c => box(c[0], c[1], 0.8, 0.8, 'crate'));
  return { solids: s, crates };
}
