// Pickups, plants and the first-person hands.
import { Px, sheet, reseed, rnd } from './px.js';
import { shade } from './people.js';
const I = {
  honeycake(p) { p.ell(14, 19, 10.5, 6, 0xb9742e); p.poly([[4, 13], [9, 8], [19, 8], [24, 13], [24, 19], [19, 23], [9, 23], [4, 19]], 0xe2a24a, { round: 0.6 }); p.poly([[5, 12], [10, 7], [18, 7], [23, 12], [18, 16], [10, 16]], 0xffd169, { ny: 0.9 }); p.cap(9, 15, 9, 20, 1.6, 1.4, 0xffd169); p.cap(18, 15, 18, 18, 1.6, 1.4, 0xffd169); p.ell(14, 11, 2.4, 1.6, 0xd8573c); },
  oilflask(p) { p.ell(14, 18, 8.4, 7.6, 0x3d9aa8); p.ell(14, 20, 6.6, 5, 0xffc04a, { glow: 0.7, bot: 17 }); p.cap(14, 11, 14, 7, 2.8, 2.6, 0x3d9aa8); p.rect(11, 4, 6, 3, 0xb98350); p.rect(9, 14, 2, 4, 0xd9f6f2); },
  triplewick(p) { p.rect(12, 14, 4, 9, 0xd59a35); p.ell(14, 24, 7, 2.6, 0xd59a35); p.cap(5, 14, 23, 14, 1.6, 1.6, 0xd59a35); for (const x of [5, 14, 23]) { p.rect(x - 2, x === 14 ? 6 : 9, 4, 6, 0xf4ead2); p.ell(x, x === 14 ? 3 : 6, 2, 3, 0xffcf5a, { flat: true, glow: 1 }); } },
  quickboots(p) { for (const [x, y] of [[4, 2], [12, 0]]) { p.rect(x, 7 + y, 7, 11, 0xc8503c); p.cap(x + 3, 20 + y, x + 9, 21 + y, 3.4, 3, 0xc8503c); p.rect(x, 7 + y, 7, 3, 0xf0d9a0); p.rect(x, 23 + y, 12, 2, 0x4a2a24); } p.poly([[4, 13], [0, 8], [1, 15]], 0xffffff); p.poly([[4, 17], [0, 15], [2, 19]], 0xffffff); },
  handbell(p) { p.cap(14, 3, 14, 9, 2, 2, 0x7a4a2a); p.poly([[10, 10], [18, 10], [20, 17], [24, 22], [4, 22], [8, 17]], 0xe8b44a, { round: 1.2 }); p.ell(14, 22, 10, 2.4, 0xc88a2a); p.ell(14, 24, 2.4, 2.2, 0x7a4a2a); },
};
export const ITEM_ORDER = Object.keys(I);
export const itemSheet = () => sheet(ITEM_ORDER.map(k => { const p = new Px(28, 28); I[k](p); return p.finish(); }), 5);
const blobs = (p, list, col, n, r) => { for (const [x, y, rx, ry] of list) for (let i = 0; i < n; i++) { const a = rnd() * 6.3, d = Math.sqrt(rnd()); p.ell(x + Math.cos(a) * d * rx, y + Math.sin(a) * d * ry, r * (0.8 + rnd() * 0.6), r * (0.6 + rnd() * 0.4), shade(col, 0.82 + rnd() * 0.36 - (d * Math.sin(a) > 0.3 ? 0.18 : 0)), { noise: 0.9 }); } };
const PLANT = {
  willow(p) { p.cap(56, 146, 54, 80, 6, 4.4, 0x5b4a40, { noise: 0.5 }); p.cap(54, 84, 34, 52, 3.6, 2, 0x5b4a40); p.cap(55, 82, 78, 50, 3.6, 2, 0x5b4a40); blobs(p, [[56, 34, 30, 18], [32, 48, 18, 12], [80, 48, 18, 12]], 0x4f7d55, 22, 8); for (let i = 0; i < 26; i++) { const x = 12 + i * 3.5, y = 44 + Math.abs(i - 13) * 1.1, l = 26 + rnd() * 40 - Math.abs(i - 13) * 0.6; p.cap(x, y, x + (x - 56) * 0.06, y + l, 2.4, 1.2, shade(0x5f9160, 0.75 + rnd() * 0.45), { noise: 0.6 }); } },
  pine(p) { p.cap(56, 146, 56, 108, 4.4, 3.4, 0x5b4238, { noise: 0.5 }); for (let i = 0; i < 6; i++) { const y = 124 - i * 18, w = 38 - i * 5.8; for (let k = 0; k < 10; k++) { const t = k / 9 * 2 - 1; p.cap(56 + t * w * 0.35, y - 15 - (1 - t * t) * 7, 56 + t * w, y + 3 - Math.abs(t) * 5 + rnd() * 5, 5, 1.8, shade(0x2f6358, 0.8 + rnd() * 0.36), { noise: 0.8 }); } } p.cap(56, 22, 56, 7, 3.4, 1, 0x3a7265); },
  apple(p) { p.cap(56, 146, 56, 104, 5, 4, 0x6a4c3a, { noise: 0.5 }); p.cap(56, 108, 40, 88, 3, 2, 0x6a4c3a); p.cap(56, 108, 72, 86, 3, 2, 0x6a4c3a); blobs(p, [[56, 78, 28, 18], [38, 90, 14, 9], [75, 90, 14, 9], [56, 62, 18, 10]], 0x6d9446, 24, 8); for (let i = 0; i < 11; i++) p.ell(32 + rnd() * 50, 66 + rnd() * 32, 2.8, 2.8, 0xd9543f); },
};
export const treeSheet = () => { reseed(91); return sheet(Object.keys(PLANT).map(k => { const p = new Px(112, 150); PLANT[k](p); return p.finish(0x10202a); }), 3); };
const SMALL = [ // grass, tall grass, fern, reeds, cattails, white flowers, orange flowers, mushrooms
  p => { for (let i = 0; i < 9; i++) p.cap(8 + i * 2, 35, 5 + i * 2.7, 24 + rnd() * 6, 1.2, 0.6, shade(0x6e9a50, 0.8 + rnd() * 0.4)); },
  p => { for (let i = 0; i < 12; i++) p.cap(8 + i * 1.5, 35, 2 + i * 2.8, 14 + rnd() * 10, 1.3, 0.6, shade(0x86a255, 0.75 + rnd() * 0.45)); },
  p => { for (let i = 0; i < 7; i++) { const a = -0.3 - i * 0.42; for (let k = 0; k < 6; k++) p.ell(16 + Math.cos(a) * k * 2.7, 34 + Math.sin(a) * k * 2.9 + k * k * 0.12, 2, 1.3, shade(0x4f8a5c, 0.85 + rnd() * 0.3)); } },
  p => { for (let i = 0; i < 10; i++) p.cap(6 + i * 2.2, 35, 4 + i * 2.6, 3 + rnd() * 12, 1.1, 0.5, shade(0x9aa060, 0.7 + rnd() * 0.45)); },
  p => { for (let i = 0; i < 6; i++) { const x = 6 + i * 4, y = 6 + rnd() * 9; p.cap(x + 1, 35, x, y, 0.8, 0.7, 0x7d8f52); p.cap(x, y, x, y + 6, 1.7, 1.7, 0x7a4c30); } for (let i = 0; i < 5; i++) p.cap(8 + i * 3, 35, 5 + i * 5, 18, 1.1, 0.5, 0x8a9a58); },
  p => { SMALL[0](p); for (let i = 0; i < 6; i++) { const x = 6 + rnd() * 20, y = 20 + rnd() * 9; p.ell(x, y, 2.3, 1.9, 0xf2ead6); p.dot(x, y, 0xe8b44a); } },
  p => { SMALL[0](p); for (let i = 0; i < 6; i++) { const x = 6 + rnd() * 20, y = 19 + rnd() * 9; p.ell(x, y, 2.2, 1.8, 0xe5744a); p.dot(x, y, 0xffd98a); } },
  p => { for (const [x, h] of [[10, 8], [17, 13], [23, 6]]) { p.cap(x, 35, x, 35 - h, 1.6, 1.4, 0xe8dcc6); p.ell(x, 35 - h, 4.6, 3.2, 0x4fa9a0, { top: 35 - h, glow: 0.35 }); } },
];
export const smallSheet = () => { reseed(17); return sheet(SMALL.map(fn => { const p = new Px(32, 38); fn(p); return p.finish(0x16302e); }), 4); };
export function handsSheet() { // Wren's sleeve and the lantern-sling, seen down the barrel
  return sheet([0, 1].map(fire => {
    const p = new Px(150, 110), k = fire * 5;
    p.cap(140, 112, 98, 84 + k, 20, 13, 0x1f7a78); p.cap(104, 90 + k, 96, 82 + k, 13.5, 12.5, 0xe9b44c);
    p.cap(118, 98 + k, 72, 60 + k, 7, 6, 0x7a4a2a, { noise: 0.2 }); p.ell(66, 52 + k, 21, 22, 0xb97a22); p.ell(62, 48 + k, 17.5, 18.5, 0xd59a35); p.ell(60, 47 + k, 13.5, 14.5, 0x6a3c18); p.ell(60, 47 + k, 12, 13, fire ? 0xfff2b8 : 0xffc04a, { flat: true, glow: 1 }); p.ell(60, 50 + k, 6, 8, 0xfff6d0, { flat: true, glow: 1 }); p.cap(60, 33 + k, 60, 61 + k, 0.9, 0.9, 0x8a5a24); p.cap(47, 47 + k, 73, 47 + k, 0.9, 0.9, 0x8a5a24);
    p.cap(56, 27 + k, 74, 24 + k, 3.4, 3.4, 0xe8b44a); p.cap(66, 24 + k, 66, 15 + k, 2, 2, 0xb97a22); p.ell(66, 13 + k, 4, 3.4, 0xe8b44a); p.cap(84, 62 + k, 98, 52 + k, 2, 2, 0xb97a22); p.ell(99, 50 + k, 4, 4, 0x7a4a2a);
    p.cap(98, 80 + k, 88, 74 + k, 10, 8.5, 0x9a6242); for (let i = 0; i < 4; i++) p.cap(94 - i * 5, 84 - i * 5.4 + k, 82 - i * 4.4, 78 - i * 5 + k, 4.2, 3.6, 0x9a6242); return p.finish();
  }), 2);
}
