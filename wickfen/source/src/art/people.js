// People: one careful figure, many builds, faces, hair and clothes.
import { Px, sheet } from './px.js';
export const LOOKS = {
  wren: { skin: 0x9a6242, hair: 0xb9c2cf, style: 'braid', top: 0x1f7a78, coat: 46, leg: 0x3a3550, boot: 0x5c3a2a, trim: 0xe9b44c, scarf: 0xd8573c, w: 1, tall: 1, pack: true },
  marrow: { skin: 0xe0a886, hair: 0x7a3d22, style: 'bun', top: 0x8f3f4e, coat: 48, leg: 0x3d2f3f, boot: 0x3b2a26, trim: 0xe7dcc2, apron: 0xe7dcc2, w: 1.24, tall: 0.98 },
  odile: { skin: 0x6b4330, hair: 0x241c26, style: 'afro', top: 0x6a5aa8, coat: 50, leg: 0x2d2a44, boot: 0x2a2026, trim: 0xf0d9a0, glasses: true, w: 0.9, tall: 1.06 },
  bram: { skin: 0xc98d63, hair: 0x3a2b24, style: 'beard', top: 0xc28a3a, coat: 0, leg: 0x4a5a70, boot: 0x4d3524, trim: 0x7a4a2a, w: 1.32, tall: 1.05 },
  tansy: { skin: 0xf0c5a2, hair: 0xd9763a, style: 'tails', top: 0x4f8f4a, coat: 0, leg: 0x7d5a3c, boot: 0x3b2a26, trim: 0xf3e3b5, freckles: true, w: 0.86, tall: 0.8 },
  hollis: { skin: 0xd9ab8e, hair: 0xe9e6de, style: 'bald', top: 0x8a8f6a, coat: 47, leg: 0x54483e, boot: 0x33261f, trim: 0xd8c46a, hat: 0xdcbf72, stick: true, stoop: 2, w: 1, tall: 0.94 },
  ines: { skin: 0xb27a52, hair: 0x1f1a24, style: 'wrap', top: 0xd36b52, coat: 51, leg: 0x3a2a3e, boot: 0x2f2228, trim: 0x57b0a6, wrap: 0x57b0a6, w: 0.98, tall: 1 },
};
const W = 48, H = 64, G = 60, C = 24;
function legs(p, k, dir, s, act) {
  const hip = G - 21 * k.tall, r = 3 * Math.min(1.15, k.w), lift = Math.max(0, s) * 3, lift2 = Math.max(0, -s) * 3;
  const one = (x, fx, up, z) => { const col = z ? k.leg : k.leg; p.cap(x, hip, x + fx, G - 5 - up, r, r - 0.4, col); p.cap(x + fx, G - 3.4 - up, x + fx + (dir === 1 ? 2.6 : 0), G - 2.4 - up, r, 2.3, k.boot); };
  if (dir === 1) { one(C, -s * 6, lift2, 0); one(C, s * 6, lift, 1); } else { one(C - 3.6 * k.w, act ? -1 : 0, lift, 1); one(C + 3.6 * k.w, act ? 1 : 0, lift2, 1); }
}
function torso(p, k, dir, bob, s) {
  const top = G - 37 * k.tall + bob, hip = G - 19 * k.tall + bob * 0.5, w = 8 * k.w * (dir === 1 ? 0.78 : 1);
  p.cap(C, top + 4, C, hip - 2, w * 0.93, w * 0.9, k.top);
  if (k.coat) { const hem = G - (60 - k.coat) + bob * 0.4; p.poly([[C - w * 0.92, hip - 8], [C + w * 0.92, hip - 8], [C + w * 1.3 + s, hem], [C + w * 0.5, hem + 1.5], [C, hem], [C - w * 0.5, hem + 1.5], [C - w * 1.3 + s, hem]], k.top, { round: 0.9 }); if (dir === 0) p.rect(C - 0.5, top + 6, 1, hem - top - 7, 0x1b2740, { in: 0 }); }
  if (k.apron && dir !== 2) p.poly([[C - w * 0.55, top + 7], [C + w * 0.55, top + 7], [C + w * 0.8, hip + 9], [C - w * 0.8, hip + 9]], k.apron, { round: 0.5 });
  p.rect(C - w * 0.9, hip - 5, Math.round(w * 1.8), 2, k.trim);
  return { top, hip, w };
}
function arm(p, k, x, y, hx, hy, front) { p.cap(x, y, (x + hx) / 2 + (front ? 0 : 0.5), (y + hy) / 2, 3, 2.7, k.top); p.cap((x + hx) / 2, (y + hy) / 2, hx, hy - 1, 2.6, 2.3, k.top); p.ell(hx, hy + 1, 2.3, 2.3, k.skin); }
function face(p, k, dir, x, y, blink) {
  const dark = 0x1c1626;
  if (dir === 0) {
    for (const s of [-1, 1]) { if (blink) p.rect(x + s * 3 - 1, y + 2, 2, 1, dark); else { p.rect(x + s * 3 - 1, y, 2, 3, dark); p.dot(x + s * 3 - 1, y, 0xffffff); } p.rect(x + s * 3 - 1.4, y - 2, 3, 1, k.style === 'bald' ? 0xcfc8ba : k.hair); }
    p.dot(x, y + 3, shade(k.skin, 0.78)); p.rect(x - 1, y + 5, 3, 1, shade(k.skin, 0.55)); p.dot(x - 5, y + 3, mix(k.skin, 0xe0604a, 0.4)); p.dot(x + 5, y + 3, mix(k.skin, 0xe0604a, 0.4));
    if (k.freckles) { p.dot(x - 4, y + 4, 0xc07a4e); p.dot(x + 4, y + 4, 0xc07a4e); }
    if (k.glasses) { for (const s of [-1, 1]) { p.rect(x + s * 4 - 3, y - 2, 5, 6, k.trim); p.rect(x + s * 4 - 2, y - 1, 3, 4, 0xe4f0ee); p.rect(x + s * 4 - 1, y, blink ? 3 : 2, blink ? 1 : 3, dark); } p.rect(x - 1, y, 2, 1, k.trim); }
  } else if (dir === 1) {
    p.rect(x + 3, y, 2, 3, dark); p.dot(x + 4, y, 0xffffff); p.rect(x + 3, y - 2, 3, 1, k.style === 'bald' ? 0xcfc8ba : k.hair); p.ell(x + 8, y + 3, 1.6, 1.3, k.skin); p.rect(x + 4, y + 6, 3, 1, shade(k.skin, 0.55)); if (k.glasses) { p.rect(x + 2, y - 2, 5, 6, k.trim); p.rect(x + 3, y - 1, 3, 4, 0xe4f0ee); p.rect(x + 4, y, 2, 3, dark); p.rect(x - 3, y, 5, 1, k.trim); }
  }
}
export const shade = (h, k) => (Math.min(255, (h >> 16) * k) << 16) | (Math.min(255, ((h >> 8) & 255) * k) << 8) | Math.min(255, (h & 255) * k);
export const mix = (a, b, t) => { const f = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s; return f(16) | f(8) | f(0); };
function hairBack(p, k, dir, x, y, s) {
  if (k.style === 'afro') p.ell(x - (dir === 1 ? 1.5 : 0), y - 2, 11, 10.5, k.hair, { noise: 0.8 });
  if (k.style === 'tails') for (const q of dir === 1 ? [-1] : [-1, 1]) p.cap(x + q * 7, y - 1, x + q * 10, y + 9 + s, 3, 1.4, k.hair);
  if (k.style === 'bun') p.ell(x - (dir === 1 ? 5 : 0), y - 10, 4.4, 4, k.hair);
  if (k.style === 'braid' && dir === 0) p.cap(x + 7, y + 2, x + 9, y + 15 + s, 2.4, 1.6, k.hair);
}
function hairTop(p, k, dir, x, y, s) {
  const o = { top: dir === 2 ? y + 5 : y - 2 };
  if (k.style === 'bald') { if (dir === 2) p.ell(x, y + 2, 8, 5, k.hair, { bot: y + 1 }); else p.cap(x - 7, y + 1, x - 7, y + 4, 1.6, 1.6, k.hair); if (dir === 0) p.cap(x + 7, y + 1, x + 7, y + 4, 1.6, 1.6, k.hair); }
  else if (k.style === 'wrap') { p.ell(x, y - 2, 9.2, 8.4, k.wrap, { top: dir === 2 ? y + 4 : y - 2 }); p.cap(x - 7, y - 4, x + 7, y - 5.5, 1.3, 1.3, shade(k.wrap, 1.25)); p.ell(x - (dir === 1 ? 8 : 0), y - 10, 4, 3, k.wrap); }
  else if (k.style === 'afro') p.ell(x - (dir === 1 ? 2 : 0), y - 5, 10, 7, k.hair, { noise: 0.8, top: dir === 2 ? y + 6 : y - 3 });
  else { p.ell(x - (dir === 1 ? 1 : 0), y - 1.5, 8.9, 8.6, k.hair, o); if (dir !== 2) { p.cap(x - 6, y - 4, x + 2, y - 5, 2.2, 1.8, k.hair); if (dir === 1) p.cap(x - 6, y - 2, x - 5, y + 4, 3, 2.4, k.hair); else { p.cap(x - 7.6, y - 3, x - 7.8, y + 2, 1.4, 1, k.hair); p.cap(x + 7.6, y - 3, x + 7.8, y + 2, 1.4, 1, k.hair); } } else p.ell(x, y + 1, 8.4, 7, k.hair); }
  if (k.style === 'braid' && dir !== 0) { const bx = dir === 1 ? x - 8 : x; for (let i = 0; i < 4; i++) p.ell(bx - (dir === 1 ? i * 0.6 : 0) + s * 0.3 * i, y + 5 + i * 3.6, 2.8 - i * 0.3, 2.4, k.hair); p.rect(bx - 2, y + 19, 3, 2, k.scarf); }
  if (k.style === 'beard' && dir !== 2) { p.ell(x + (dir === 1 ? 2 : 0), y + 6, 7, 5.4, k.hair, { bot: y + 4 }); p.rect(x + (dir === 1 ? 4 : -1), y + 6, 3, 1, 0xa55e4c); }
  if (k.hat) { p.ell(x, y - 6, 8, 6, k.hat, { top: y - 5 }); p.ell(x, y - 4.4, 14, 3, k.hat); p.rect(x - 7, y - 7, 14, 2, 0x7a5a34); }
}
function sling(p, k, x, y, dir, up) { // Wren's lantern-sling: a brass lamp on a short crank stock
  if (dir === 1) { p.cap(x - 3, y + 1, x + 5, y, 1.8, 1.6, 0x7a4a2a); p.ell(x + 8, y - 1, 4, 4.4, 0xd59a35); p.ell(x + 9, y - 1, 2.4, 2.8, 0xffe08a, { flat: true, glow: 1 }); p.rect(x + 11, y - 2, 3, 3, 0xb97a22); }
  else if (dir === 0) { p.ell(x, y, 4.6, 5, 0xd59a35); p.ell(x, y, 3, 3.4, 0xffe08a, { flat: true, glow: 1 }); p.rect(x - 2, y - 7, 4, 2, 0x7a4a2a); }
  else p.ell(x, y, 3.6, 4, 0xd59a35);
}
function person(k, dir, f) {
  const p = new Px(W, H), walk = f < 4, act = f === 4, cower = f === 5, s = walk ? [0, 1, 0, -1][f] : 0, bob = (walk ? [0, -1, 0, -1][f] : 0) + (cower ? 9 : 0), K = cower ? { ...k, coat: k.coat ? k.coat + 5 : 0 } : k;
  const stoop = k.stoop && dir === 1 ? k.stoop : 0;
  const hx = C + (dir === 1 ? 1 + stoop : 0), hy = G - 45 * k.tall + bob + (k.stoop ? 2 : 0);
  if (dir !== 2) hairBack(p, K, dir, hx, hy, s);
  const sh = G - 34 * k.tall + bob, ax = 8.4 * k.w, hand = G - 20 * k.tall + bob;
  if (k.pack && dir === 0) p.cap(C - 8, sh + 2, C - 8, sh + 9, 3, 3, 0x6b4a2e);
  if (dir === 1) arm(p, K, C, sh + 1, act ? C + 11 : C + s * 6, act ? sh + 6 : hand);
  legs(p, K, dir, s, act); const T = torso(p, K, dir, bob, s);
  if (dir === 1) { if (act && k.pack) sling(p, k, C + 10, sh + 6, 1); if (act || cower) arm(p, K, C, sh + 1, C + (cower ? 7 : 9), cower ? sh - 6 : sh + 6, 1); else arm(p, K, C, sh + 1, C - s * 6, hand, 1); if (!act && k.pack) sling(p, k, C - s * 6 + 1, hand + 2, 1); }
  else {
    const m = dir === 2 ? -1 : 1;
    if (cower) { arm(p, K, C - ax, sh + 2, C - 7, sh - 7); arm(p, K, C + ax, sh + 2, C + 7, sh - 7); }
    else if (act) { arm(p, K, C - ax, sh + 2, C - 3, sh + 10); arm(p, K, C + ax, sh + 2, C + (k.pack ? 3 : 12), k.pack ? sh + 10 : sh - 8); if (k.pack && dir === 0) sling(p, k, C, sh + 12, 0); }
    else { arm(p, K, C - ax, sh + 2, C - ax - 2, hand + s * 1.5); arm(p, K, C + ax, sh + 2, C + ax + 2, hand - s * 1.5); if (k.pack) sling(p, k, C + m * (ax + 2), hand + 3 - m * s * 1.5, dir); }
  }
  if (k.stick) { const x = dir === 1 ? C + 9 : C + (dir ? -1 : 1) * (ax + 4); p.cap(x, hand - 5, x, G - 1, 1.1, 1.1, 0x7a5232); }
  if (k.pack && dir === 2) { p.poly([[C - 6, sh + 3], [C + 6, sh + 3], [C + 7, sh + 14], [C - 7, sh + 14]], 0x6b4a2e, { round: 0.8 }); p.rect(C - 5, sh + 7, 10, 2, k.trim); }
  p.cap(C + (dir === 1 ? stoop * 0.5 : 0), T.top + 1, hx, hy + 5, 3, 3, k.skin);
  if (k.scarf) { p.cap(C - 5, T.top + 1.5, C + 5, T.top + 1.5, 2.6, 2.6, k.scarf); if (dir === 1) p.cap(C - 5, T.top + 2, C - 12, T.top + 5 + s, 2.2, 1.6, k.scarf); if (dir === 2) p.cap(C + 2, T.top + 2, C + 4, T.top + 11, 2.2, 1.6, k.scarf); }
  if (dir === 0) { p.ell(hx - 8, hy + 2, 1.6, 2.2, k.skin); p.ell(hx + 8, hy + 2, 1.6, 2.2, k.skin); }
  p.ell(hx, hy + 0.5, 8, 8.6, k.skin); if (dir === 1) p.ell(hx - 1, hy + 2, 1.7, 2.2, shade(k.skin, 0.9)); face(p, k, dir, hx, hy + 1, cower); hairTop(p, k, dir, hx, hy, s);
  return p.finish();
}
export const personSheet = name => sheet([0, 1, 2].flatMap(d => [0, 1, 2, 3, 4, 5].map(f => person(LOOKS[name], d, f))), 6);
