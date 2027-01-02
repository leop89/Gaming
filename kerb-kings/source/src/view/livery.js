// Draws each car's stripes, numbers, made-up sponsors and panel gaps. Top half: seen from the side. Bottom half: seen from above.
import * as THREE from 'three';
const S = 1024, H = 512, px = (z) => (z / 4 + 0.5) * S, sy = (y) => S - (y / 2) * H, ty = (x) => H - (x / 4 + 0.25) * S; // metres to pixels
const font = (n, w = 800) => `italic ${w} ${n}px "Barlow Condensed", sans-serif`;
const lum = (c) => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11) / 255; };
const poly = (g, p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const line = (g, p, w = 2.6, c = 'rgba(6,6,8,.82)') => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const side = (p) => p.map(([z, y]) => [px(z), sy(y)]), top = (p) => p.map(([z, x]) => [px(z), ty(x)]);
function roundel(g, x, y, r, n, a, b) { g.fillStyle = a; g.beginPath(); g.ellipse(x, y, r, r, 0, 0, 7); g.fill(); g.fillStyle = b; g.font = font(r * 1.55, 900); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, x - r * 0.06, y + r * 0.08); }
const WORDS = ['GELATI NOVE', 'PORTO SOLE', 'VELOCE', 'BRISA', 'LIMONATA', 'KURB KINGS'];
const STYLE = {
  corsa(g, [, b, c]) { for (const q of [-1, 1]) poly(g, top([[2, q * 0.10], [2, q * 0.34], [-2, q * 0.24], [-2, q * 0.10]]), q > 0 ? b : c); poly(g, side([[0.9, 0.1], [0.7, 0.22], [-0.4, 0.27], [-1.5, 0.45], [-1.5, 0.1]]), b); poly(g, side([[0.9, 0.20], [-0.4, 0.27], [-1.5, 0.45], [-1.5, 0.51], [-0.4, 0.32], [0.9, 0.235]]), c); },
  baron(g, [, b]) { poly(g, top([[2, -0.17], [2, 0.17], [-2, 0.17], [-2, -0.17]]), b); for (const q of [-1, 1]) poly(g, top([[2, q * 0.21], [2, q * 0.235], [-2, q * 0.235], [-2, q * 0.21]]), b); },
  hammer(g, [, b, c]) { for (const q of [-1, 1]) { poly(g, top([[2, q * 0.07], [2, q * 0.33], [-2, q * 0.33], [-2, q * 0.07]]), b); poly(g, top([[2, q * 0.36], [2, q * 0.385], [-2, q * 0.385], [-2, q * 0.36]]), c); } poly(g, side([[1.9, 0.24], [1.9, 0.29], [-1.9, 0.29], [-1.9, 0.24]]), b); },
  pike(g, [, b, c]) { poly(g, side([[0.3, 0.1], [0.7, 1.1], [-0.05, 1.1], [-0.5, 0.1]]), b); poly(g, side([[-0.6, 0.1], [-0.15, 1.1], [-0.35, 1.1], [-0.8, 0.1]]), c); poly(g, top([[2, -1], [2, 1], [1.05, 0.5], [0.9, 0], [1.05, -0.5]]), b); },
  vanta(g, [, b, c]) { poly(g, side([[2, 0.05], [2, 0.3], [0.6, 0.36], [-0.6, 0.9], [-2, 0.95], [-2, 0.05]]), b); poly(g, side([[2, 0.3], [0.6, 0.36], [-0.6, 0.9], [-0.75, 0.9], [0.55, 0.31], [2, 0.26]]), c); for (const q of [-1, 1]) poly(g, top([[2, q * 0.03], [2, q * 0.26], [0.3, q * 0.1], [0.3, q * 0.03]]), b); },
  kaze(g, [, b, c]) { poly(g, side([[0.9, 0.1], [0.2, 0.9], [-0.5, 0.9], [0.2, 0.1]]), b); poly(g, side([[0.05, 0.1], [-0.65, 0.9], [-0.9, 0.9], [-0.2, 0.1]]), c); poly(g, top([[2, 0.05], [2, 0.5], [0.3, 0.9], [-2, 0.9], [-2, 0.42], [0.3, 0.4]]), b); poly(g, top([[2, -0.02], [2, 0.03], [0.3, 0.37], [-2, 0.39], [-2, 0.32], [0.3, 0.32]]), c); },
};
function gaps(g, body) { // door, bonnet and boot lines
  const f = body === 'pike' ? 0.34 : 0.40; line(g, side([[f, 0.20], [f + 0.02, 0.5], [f - 0.02, 1]])); line(g, side([[-0.50, 1], [-0.50, 0.55], [-0.40, 0.3], [-0.28, 0.20], [f, 0.20]])); g.fillStyle = 'rgba(8,8,10,.8)'; g.fillRect(px(-0.42), sy(0.60), 30, 7);
  for (const q of [-1, 1]) line(g, top([[1.5, q * 0.42], [1.2, q * 0.56], [0.52, q * 0.58]])); line(g, top([[0.52, -0.58], [0.50, 0], [0.52, 0.58]])); line(g, top([[1.5, -0.42], [1.53, 0], [1.5, 0.42]])); line(g, top([[-0.72, -0.6], [-0.72, 0.6]]));
  g.fillStyle = 'rgba(12,12,14,.75)'; for (const [z, x] of [[1.3, 0.46], [1.3, -0.46], [0.6, 0.5], [0.6, -0.5]]) { g.beginPath(); g.arc(px(z), ty(x), 4, 0, 7); g.fill(); }
}
export function drawLivery(who) {
  const c = document.createElement('canvas'); c.width = c.height = S * 2; const g = c.getContext('2d'), [a, b, d] = who.paint, dark = '#121317'; g.scale(2, 2);
  g.save(); g.beginPath(); g.rect(0, 0, S, H); g.clip(); STYLE[who.body](g, who.paint); g.restore();
  // the side half is redrawn on its own canvas so nothing from above leaks into it
  const t = document.createElement('canvas'); t.width = t.height = S * 2; const k = t.getContext('2d'); k.scale(2, 2); STYLE[who.body](k, who.paint); g.clearRect(0, 0, S, S);
  g.drawImage(t, 0, 0, S, S);
  const disc = lum(a) > 0.75 ? dark : '#fbf7ec', ink = lum(a) > 0.75 ? '#fff' : dark; roundel(g, px(-0.04), sy(0.455), 43, who.number, disc, ink);
  if (who.body === 'vanta') { g.save(); g.translate(px(0.98), ty(0)); g.rotate(-Math.PI / 2); roundel(g, 0, 0, 56, who.number, disc, ink); g.restore(); }
  g.textBaseline = 'middle'; g.textAlign = 'center'; const w = WORDS[who.number % WORDS.length]; g.font = font(25); g.fillStyle = lum(b) > 0.5 ? dark : '#fff';
  g.fillStyle = lum(a) > 0.5 ? dark : '#fff'; g.fillText(w, px(-1.02) + 2, sy(0.155)); g.font = font(21); g.fillText(WORDS[(who.number + 2) % 6], px(0.62), sy(0.60));
  gaps(g, who.body); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; x.generateMipmaps = true; return x;
}
