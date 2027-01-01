// The gloams: household things that have gone out. Each has a dark palette and the warm one it wakes up to.
import { Px, sheet } from './px.js';
import { shade } from './people.js';
const PAL = {
  blot: [{ a: 0x39366b, b: 0x54718c, rim: 0x7f9fb0, eye: 0xd9f3ff }, { a: 0xf0a93b, b: 0xf6e2b0, rim: 0xffffff, eye: 0x3a2030 }],
  skitter: [{ a: 0x3a3340, b: 0x7b6a62, hot: 0x8fd0ff, eye: 0xd9f3ff, leg: 0x4c4048 }, { a: 0xe2543a, b: 0xecc98a, hot: 0xffd25e, eye: 0x2a1622, leg: 0xb98a52 }],
  moth: [{ a: 0x55546f, b: 0x9b9db5, ink: 0x3b3a58, eye: 0xd9f3ff }, { a: 0xe08a5a, b: 0xfff0cc, ink: 0xd8573c, eye: 0x2a1622 }],
  hulk: [{ a: 0x3f5a50, b: 0x2c3f3c, log: 0x5c5058, ash: 0x9a98a8, eye: 0xd9f3ff, moss: 0x5d7a4c }, { a: 0x9a7a46, b: 0x6d5434, log: 0xb0703c, ash: 0xffb84a, eye: 0x2a1622, moss: 0x9dbb52 }],
  snuffer: [{ a: 0x6f6a78, b: 0x484456, brass: 0x4f8a80, trim: 0xb9b2ae, eye: 0xc8f0ff }, { a: 0x9a4a3c, b: 0x6d2f34, brass: 0xe8b44a, trim: 0xf0d9a0, eye: 0xffffff }],
};
const eyes = (p, x, y, s, c, dir, w = 2, h = 3) => { const o = { glow: c > 0x800000 ? 1 : 0 }; if (dir === 0) { p.rect(x - s - w / 2, y, w, h, c, o); p.rect(x + s - w / 2, y + 1, w, h, c, o); } else if (dir === 1) p.rect(x + s, y, w, h, c, o); };
function blot(c, dir, f) { // spilled ink living in a chipped ink pot
  const p = new Px(44, 40), q = [0, 1.5, 0, -1.5, 3][f], G = 37, C = 22, fx = dir === 1 ? 3 : 0;
  for (const s of [-1, 1]) p.ell(C + s * 6 + fx, G - 2 - (f === (s > 0 ? 1 : 3) ? 2 : 0), 4, 2.4, c.a);
  p.cap(C, 17 + q, C + fx, 22, 8.5 - q * 0.4, 9.5, c.a); p.cap(C - fx, 11 + q, C + 4 - fx * 2, 5 + q, 3, 1, c.a); p.ell(C + 5 - fx * 2, 4 + q, 1.8, 1.8, c.a);
  p.ell(C, 28, 13, 8.5, c.b, { bot: 24 }); p.cap(C - 10, 23, C + 10, 23, 2, 2, c.rim); for (const x of [-7, 1, 6]) p.cap(C + x, 23, C + x, 26 + (x & 3), 1.8, 1.4, c.a);
  if (dir !== 1) p.poly([[C + 9, 21], [C + 13, 21], [C + 10, 26]], c.a); p.rect(C - 9, 27, 2, 4, c.rim);
  eyes(p, C + fx, 14 + q, dir === 1 ? 3 : 4, c.eye, dir, 3, f === 4 ? 2 : 4); if (dir !== 2 && f === 4) p.ell(C + fx * 2, 20 + q, 3, 1.8, 0x14101e, { flat: true }); return p.finish();
}
function skitter(c, dir, f) { // a burnt match on four splinter legs
  const p = new Px(56, 38), G = 35, C = 28, s = [0, 1, 0, -1, 0][f], y = f === 4 ? 20 : 17 + Math.abs(s) * 0.6;
  const leg = (x, k, l) => { p.cap(x, y, x + k * 9, y - 7 + l, 1.3, 1.1, c.leg); p.cap(x + k * 9, y - 7 + l, x + k * 14, G - 1 - Math.max(0, l * 1.5), 1.1, 0.8, c.leg); };
  if (dir === 1) {
    leg(C - 6, -1, s * 2); leg(C + 4, 0.7, -s * 2); p.cap(C - 15, y - 3, C + 6, y, 2.4, 2.6, c.b); p.cap(C - 1, y - 0.6, C + 6, y, 2.7, 2.8, c.a); p.ell(C + 11, y - 1, 7, 6.2, c.a, { noise: 0.5 });
    p.rect(C + 8, y - 5, 1, 3, c.hot, { glow: 1 }); p.rect(C + 13, y + 2, 2, 1, c.hot, { glow: 1 }); leg(C - 3, -0.8, -s * 2); leg(C + 6, 1, s * 2); eyes(p, C + 8, y - 3, 4, c.eye, 1, 3, 3);
  } else {
    leg(C - 4, -1.4, s * 2); leg(C + 4, 1.4, -s * 2); leg(C - 4, -0.8, -s * 2); leg(C + 4, 0.8, s * 2); if (dir === 2) p.ell(C, y - 1, 7, 6.4, c.a, { noise: 0.5 }); p.cap(C, y - 6, C, y - 1, 2.6, 2.8, c.b);
    if (dir === 0) { p.ell(C, y, 7.4, 6.8, c.a, { noise: 0.5 }); p.rect(C + 3, y - 5, 1, 3, c.hot, { glow: 1 }); p.rect(C - 5, y + 3, 2, 1, c.hot, { glow: 1 }); eyes(p, C, y - 2, 3.4, c.eye, 0, 3, 3); }
  } return p.finish();
}
function moth(c, dir, f) { // a moth with wings of torn letter paper
  const p = new Px(64, 44), C = 32, y = 21, u = [-9, -3, 5, -3, -13][f], wing = k => {
    p.poly([[C + k * 3, y - 1], [C + k * 13, y - 9 + u], [C + k * 26, y - 7 + u * 1.3], [C + k * 28, y + 1 + u], [C + k * 24, y + 2 + u], [C + k * 25, y + 6 + u * 0.8], [C + k * 14, y + 6 + u * 0.4], [C + k * 3, y + 4]], c.b, { round: 0.3, ny: 0.5 });
    p.poly([[C + k * 3, y + 3], [C + k * 15, y + 6 + u * 0.4], [C + k * 17, y + 13 + u * 0.3], [C + k * 12, y + 12], [C + k * 10, y + 16], [C + k * 4, y + 9]], shade(c.b, 0.85), { round: 0.3 });
    for (let i = 0; i < 3; i++) p.cap(C + k * 10, y - 4 + i * 3 + u * 0.5, C + k * (22 - i * 2), y - 4 + i * 3 + u * 1.05, 0.7, 0.7, c.ink, { flat: true });
  };
  if (dir === 1) { wing(-0.72); } else { wing(-1); wing(1); }
  p.cap(C, y - 2, C - (dir === 1 ? 5 : 0), y + 11, 4.6, 2.6, c.a, { noise: 0.5 }); p.ell(C + (dir === 1 ? 3 : 0), y - 5, 5.4, 5, c.a, { noise: 0.5 }); if (dir === 1) wing(-0.55);
  for (const k of dir === 1 ? [1.3, 0.7] : [-1, 1]) { p.cap(C + k * 2, y - 9, C + k * 7, y - 16, 0.9, 0.9, c.a); p.cap(C + k * 5, y - 14, C + k * 9, y - 14, 0.8, 0.8, c.a); }
  eyes(p, C + (dir === 1 ? 2 : 0), y - 7, 3, c.eye, dir, 3, f === 4 ? 4 : 3); return p.finish();
}
function hulk(c, dir, f) { // a bog brute carrying a drowned bonfire
  const p = new Px(92, 84), G = 80, C = 46, s = [0, 1, 0, -1, 0][f], b = f === 4 ? 5 : Math.abs(s), side = dir === 1, fx = side ? 6 : 0;
  const logs = () => { const m = fx * 1.6; for (const [x1, y1, x2, y2, r, hot] of [[-24, 27, 16, 13, 4.6, 1], [22, 27, -12, 10, 4.4, 1], [-20, 20, 22, 20, 4.2, 0], [-3, 24, 6, 3, 3.6, 1]]) { p.cap(C + x1 - m, y1 + b, C + x2 - m, y2 + b, r, r - 0.7, c.log, { noise: 0.4 }); p.ell(C + x2 - m, y2 + b, r - 0.6, r - 1, c.ash, { noise: 0.5, glow: hot && c.ash === 0xffb84a ? 0.8 : 0 }); } };
  if (dir !== 2) logs();
  for (const k of [-1, 1]) { const st = side ? k * s * 7 : 0, up = Math.max(0, k * s) * 4; p.cap(C + (side ? k * 4 : k * 12), 62, C + (side ? k * 4 + st : k * 13), G - 6 - up, 8, 8.5, c.b); p.ell(C + (side ? k * 4 + st + 2 : k * 14), G - 4 - up, 9.5, 4.5, c.b); }
  p.ell(C, 48 + b, side ? 22 : 27, 23, c.a, { noise: 0.3 }); p.ell(C + fx, 54 + b, side ? 14 : 18, 14, shade(c.a, 1.12), { noise: 0.2 });
  for (const [x, y] of [[-20, 36], [-9, 29], [6, 28], [18, 35]]) p.ell(C + x * (side ? 0.8 : 1), y + b, 8, 5, c.moss, { noise: 0.7 });
  if (dir === 2) logs();
  if (dir !== 2) { const hx = C + fx * 2; p.ell(hx, 41 + b, 13, 10, shade(c.a, 0.86), { noise: 0.2 }); p.cap(hx - 9, 36 + b, hx + 9, 36 + b, 2.6, 2.6, c.moss, { noise: 0.6 }); eyes(p, hx, 39 + b, side ? 4 : 5, c.eye, dir, 4, 3); p.rect(hx - (side ? 0 : 5), 47 + b, 11, f === 4 ? 4 : 2, 0x161420); for (const x of [-3, 2]) p.rect(hx + x + (side ? 4 : 0), 47 + b, 2, 2, 0xd8d2bc); }
  for (const k of side ? [1] : [-1, 1]) { const ax = side ? C - 2 : C + k * 25, hy = f === 4 ? 34 : 64 + k * s * 3, hx = side ? C + 6 - s * 8 + (f === 4 ? 16 : 0) : C + k * (f === 4 ? 36 : 31); p.cap(ax, 42 + b, (ax + hx) / 2 + (side ? 0 : k * 3), (44 + hy) / 2, 7.5, 7, c.a, { noise: 0.3 }); p.cap((ax + hx) / 2 + (side ? 0 : k * 3), (44 + hy) / 2, hx, hy, 6.4, 8, c.a, { noise: 0.3 }); p.ell(hx, hy + 4, 7.5, 6.5, c.b); }
  return p.finish();
}
function snuffer(c, dir, f) { // a stooped giant whose head is a candle-snuffer's bell
  const p = new Px(140, 150), G = 146, C = 66, s = [0, 1, 0, -1, 0][f], up = f === 4, side = dir === 1, k = side ? 1 : 0;
  const hem = []; for (let i = 0; i <= 10; i++) hem.push([C + 34 - i * 6.8 + s * 2, G - (i % 2 ? 9 : 1) - Math.max(0, Math.sin(i + f) * 3)]);
  for (const q of [-1, 1]) p.cap(C + q * 10 + s * q * 4, G - 16, C + q * 11 + s * q * 5, G - 4, 4, 6, c.b);
  p.poly([[C - 13, 66], [C + 15, 64], [C + 24, 96], ...hem, [C - 22, 98]], c.a, { round: 1.1 });
  for (const x of [-18, -7, 5, 17]) p.cap(C + x * 0.5, 76, C + x * 1.25 + s, G - 13, 1, 1.4, c.b); p.cap(C - 28, G - 16, C + 28, G - 16, 1.2, 1.2, c.trim);
  p.ell(C - k * 3, 66, side ? 18 : 23, 13, c.a); p.ell(C - k * 3, 62, side ? 15 : 19, 8, c.b, { noise: 0.4 });
  const hx = C + (side ? 26 : 0), hy = up ? 22 : 34 + Math.abs(s), nx = C + (side ? 6 : dir === 2 ? 0 : 0); // the handle-neck and bell
  p.cap(nx, 62, nx + (side ? 7 : 0), hy + 4, 5, 4, c.trim, { noise: 0.4 }); // neck of old wax, long side handle, wide squat bell
  p.cap(hx, hy - 6, hx - 30, hy - 17, 2.2, 2.2, c.brass); p.ell(hx - 33, hy - 18, 5, 5, c.brass); p.ell(hx - 33, hy - 18, 2.4, 2.4, 0x1a1826, { flat: true });
  p.poly([[hx - 11, hy - 8], [hx + 11, hy - 8], [hx + 20, hy + 2], [hx + 26, hy + 16], [hx - 26, hy + 16], [hx - 20, hy + 2]], c.brass, { round: 1.3, ny: 0.4 }); p.ell(hx, hy - 8, 11.5, 5, shade(c.brass, 1.12)); for (const x of [-16, -6, 6, 16]) p.cap(hx + x * 0.6, hy - 4, hx + x, hy + 12, 0.9, 0.9, shade(c.brass, 0.8));
  p.ell(hx, hy + 16, 27, 5.5, shade(c.brass, 1.15)); if (dir !== 2) { p.ell(hx, hy + 17, 23, 4.4, 0x0e0b18, { flat: true }); const ex = hx + (side ? 9 : 0); p.ell(ex, hy + 18, up ? 8 : 6.5, up ? 6 : 4.4, 0x3c5f86, { flat: true, glow: 0.5 }); p.ell(ex, hy + 18, up ? 5 : 4, up ? 4 : 2.8, c.eye, { flat: true, glow: 1 }); p.rect(ex - 1, hy + 16, 2, 4, 0x14101f); }
  for (const x of [-15, -4, 9]) p.cap(C + x, 68, C + x * 1.1, 84 + (x & 7) * 2, 2.6, 1.8, c.trim); // wax runs down the shoulders
  for (const q of side ? [1] : [-1, 1]) { const ax = C + (side ? 0 : q * 20), hx2 = up ? C + (side ? 34 : q * 42) : C + (side ? 14 - s * 5 : q * 33), hy2 = up ? 40 : 112 + q * s * 3, ex = (ax + hx2) / 2 + q * 5, ey = (68 + hy2) / 2 + 4; p.cap(ax, 68, ex, ey, 6, 4.4, c.a); p.cap(ex, ey, hx2, hy2, 5, 7, c.a); p.ell(hx2, hy2 + 5, 4, 4, c.trim); for (const g of [-3, 0, 3]) p.cap(hx2 + g, hy2 + 6, hx2 + g * 1.7, hy2 + 14, 1.4, 0.9, c.trim); }
  return p.finish();
}
function pip(c, dir, f) { // Wren's first friend: a moss toad with a lamp strapped to its back
  const p = new Px(40, 38), G = 35, s = [0, 1, 0, -1, 0][f], y = 25 - Math.abs(s) * 2 - (f === 4 ? 1 : 0), C = 20, a = 0x7ba648, belly = 0xe6e2a8;
  const lamp = () => { const x = C - (dir === 1 ? 6 : 0); p.rect(x - 5, y - 9, 10, 2, 0x8a5a24); p.rect(x - 4, y - 18, 8, 9, 0xffdf86, { glow: 1 }); p.rect(x - 1, y - 15, 2, 5, 0xffffff, { glow: 1 }); for (const q of [-5, 4]) p.rect(x + q, y - 18, 1, 9, 0xb97a22); p.poly([[x - 6, y - 18], [x + 6, y - 18], [x + 2, y - 22], [x - 2, y - 22]], 0xd59a35); p.ell(x, y - 23, 2, 1.6, 0xd59a35); };
  if (dir === 0) lamp();
  for (const q of [-1, 1]) p.ell(C + q * (dir === 1 ? 6 : 9) + (dir === 1 ? s * q * 2 : 0), G - 3 - Math.max(0, s * q) * 2, 4.5, 3, shade(a, 0.85));
  p.ell(C, y + 1, 12, 9, a, { noise: 0.25 }); if (dir === 0) p.ell(C, y + 5, 8, 5, belly); if (dir === 1) p.ell(C + 5, y + 5, 6, 4, belly); p.cap(C - 9, y - 4, C + (dir === 1 ? 2 : 9), y - 5, 1.2, 1.2, 0x8a5a24); if (dir) lamp();
  if (dir === 0) for (const q of [-1, 1]) { p.ell(C + q * 7, y - 7, 4, 4, a); p.ell(C + q * 7, y - 7, 2.4, 2.6, 0xf8edc4, { flat: true }); p.rect(C + q * 7 - 1, y - 8, 2, 3, 0x221a2c); } else if (dir === 1) { p.ell(C + 7, y - 6, 4, 4, a); p.ell(C + 8, y - 6, 2.4, 2.6, 0xf8edc4, { flat: true }); p.rect(C + 8, y - 7, 2, 3, 0x221a2c); }
  if (dir === 0) p.rect(C - 4, y + 1, 9, 1, 0x3d5a2c); if (dir === 1) p.rect(C + 5, y + 1, 6, 1, 0x3d5a2c); for (const [x, z] of [[-8, 1], [3, -5], [9, 2]]) p.dot(C + x, y + z, 0xa9cc62); return p.finish();
}
const DRAW = { blot, skitter, moth, hulk, snuffer, pip };
export const creatureSheet = (kind, warm = 0) => sheet([0, 1, 2].flatMap(d => [0, 1, 2, 3, 4].map(f => DRAW[kind](PAL[kind]?.[warm], d, f))), 5);
