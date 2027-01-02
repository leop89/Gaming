// Brushes for painting shops: shelves, bottles, shoes, lamps, menus... Everything in metres, x to the right, y up.
export const W = 9.6,
  WALL = 3.6,
  FRONT = 1.8; // metres: shop width, wall height, height of the window display
let seed = 1;
export let g; // the canvas being painted on
export const paintOn = canvas => (g = canvas);
export const reseed = n => (seed = n);
export const R = (a = 0, b = 1) => {
    seed = (seed * 16807) % 2147483647;
    return a + ((seed - 1) / 2147483646) * (b - a);
  },
  pick = l => l[Math.floor(R(0, l.length))];
export const shade = (c, k) => {
  const n = parseInt(c.slice(1), 16),
    f = v => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};
// ---- brushes (x to the right, y up, from the floor)
export const rect = (x, y, w, h, c) => {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
};
export const lit = (x, y, w, h, c, k = 0.55) => {
  const a = g.createLinearGradient(0, y + h, 0, y);
  a.addColorStop(0, shade(c, 1.15));
  a.addColorStop(1, shade(c, k));
  g.fillStyle = a;
  g.fillRect(x, y, w, h);
};
export const round = (x, y, w, h, c) => {
  const a = g.createLinearGradient(x, 0, x + w, 0);
  a.addColorStop(0, shade(c, 0.5));
  a.addColorStop(0.35, shade(c, 1.25));
  a.addColorStop(1, shade(c, 0.45));
  g.fillStyle = a;
  g.fillRect(x, y, w, h);
};
export const oval = (x, y, rx, ry, c, hi = 1.35) => {
  const a = g.createRadialGradient(x - rx * 0.25, y + ry * 0.35, 0, x, y, Math.max(rx, ry));
  a.addColorStop(0, shade(c, hi));
  a.addColorStop(1, shade(c, 0.55));
  g.fillStyle = a;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, 7);
  g.fill();
};
export const shape = (pts, c) => {
  g.fillStyle = c;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
};
export const glow = (x, y, r, c, a = 0.5) => {
  const q = g.createRadialGradient(x, y, 0, x, y, r);
  q.addColorStop(0, `rgba(${c},${a})`);
  q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q;
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
};
export const words = (t, x, y, size, c, font = '700', align = 'center') => {
  g.save();
  g.translate(x, y);
  g.scale(0.01, -0.01);
  g.fillStyle = c;
  g.font = `${font} ${size * 100}px Georgia, serif`;
  g.textAlign = align;
  g.fillText(t, 0, 0);
  g.restore();
};
export const ring = (x, y, r, c, w) => {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.stroke();
};
// ---- things
export const bottle = (x, y, h, c) => {
  const w = h * 0.3;
  round(x, y, w, h * 0.68, c);
  round(x + w * 0.33, y + h * 0.66, w * 0.34, h * 0.28, c);
  rect(x + w * 0.3, y + h * 0.92, w * 0.4, h * 0.08, '#ddd6c4');
  rect(x + w * 0.1, y + h * 0.2, w * 0.8, h * 0.26, '#e8e2d2');
};
export const book = (x, y, w, h, c) => {
  lit(x, y, w * 0.92, h, c, 0.6);
  rect(x + w * 0.15, y + h * 0.72, w * 0.6, h * 0.05, '#d8c48a');
  rect(x + w * 0.15, y + h * 0.2, w * 0.6, h * 0.03, '#d8c48a');
};
export const loaf = (x, y, w, h, c = '#b8742f') => {
  oval(x, y + h * 0.5, w / 2, h / 2, c);
  g.strokeStyle = '#e8c088';
  g.lineWidth = h * 0.07;
  for (let i = -1; i < 2; i++) {
    g.beginPath();
    g.moveTo(x + i * w * 0.2 - h * 0.1, y + h * 0.55);
    g.lineTo(x + i * w * 0.2 + h * 0.14, y + h * 0.9);
    g.stroke();
  }
};
export const bagel = (x, y, r) => {
  ring(x, y, r * 0.66, shade('#c08238', 0.75), r * 0.72);
  ring(x, y + r * 0.08, r * 0.66, '#cf9146', r * 0.45);
  for (let i = 0; i < 7; i++) rect(x + R(-r, r) * 0.8, y + R(-r, r) * 0.8, r * 0.1, r * 0.06, '#f0e0b8');
};
export const shoe = (x, y, s, c, heel) => {
  const d = shade(c, 0.5);
  shape(
    heel
      ? [
          [x, y],
          [x + 0.03 * s, y],
          [x + 0.06 * s, y + 0.1 * s],
          [x + 0.2 * s, y + 0.02 * s],
          [x + 0.3 * s, y],
          [x + 0.31 * s, y + 0.03 * s],
          [x + 0.2 * s, y + 0.08 * s],
          [x + 0.08 * s, y + 0.17 * s],
          [x, y + 0.18 * s],
        ]
      : [
          [x, y],
          [x + 0.31 * s, y],
          [x + 0.32 * s, y + 0.05 * s],
          [x + 0.2 * s, y + 0.09 * s],
          [x + 0.12 * s, y + 0.16 * s],
          [x, y + 0.16 * s],
        ],
    c,
  );
  rect(x, y, 0.31 * s, 0.022 * s, heel ? d : '#e6e2d8');
};
export const gift = (x, y, w, h, c, r) => {
  lit(x, y, w, h, c);
  rect(x + w * 0.44, y, w * 0.12, h, r);
  rect(x, y + h * 0.44, w, h * 0.1, r);
  oval(x + w * 0.4, y + h * 1.06, w * 0.13, h * 0.09, r);
  oval(x + w * 0.6, y + h * 1.06, w * 0.13, h * 0.09, r);
};
export const plant = (x, y, s) => {
  round(x - 0.13 * s, y, 0.26 * s, 0.28 * s, '#b9a88e');
  for (let i = 0; i < 26; i++) {
    const a = R(0.25, 2.9),
      l = R(0.25, 0.75) * s;
    g.strokeStyle = shade(pick(['#3f6b34', '#2f5a2c', '#5b8442']), R(0.7, 1.15));
    g.lineWidth = 0.045 * s;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x, y + 0.26 * s);
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.4, y + 0.3 * s + l * 0.9, x + Math.cos(a) * l, y + 0.28 * s + Math.sin(a) * l);
    g.stroke();
  }
};
export const bouquet = (x, y, s, c) => {
  round(x - 0.11 * s, y, 0.22 * s, 0.34 * s, pick(['#8d9295', '#6f7a72', '#b8b0a0']));
  for (let i = 0; i < 12; i++) oval(x + R(-0.2, 0.2) * s, y + R(0.34, 0.5) * s, 0.05 * s, 0.04 * s, '#3d6b35');
  for (let i = 0; i < 24; i++) {
    const px = x + R(-0.24, 0.24) * s,
      py = y + R(0.44, 0.78) * s;
    oval(px, py, 0.055 * s, 0.05 * s, c);
    oval(px, py, 0.018 * s, 0.016 * s, '#f0d878');
  }
};
export const screen = (x, y, w, h) => {
  rect(x - 0.02, y - 0.02, w + 0.04, h + 0.04, '#0b0c0e');
  const c = pick([
      ['#2c6fb8', '#e8a25a'],
      ['#1f8a6b', '#e6e08a'],
      ['#8a2f6a', '#f0b070'],
      ['#244a9a', '#9fd0e8'],
      ['#b84a2a', '#f4d080'],
    ]),
    a = g.createLinearGradient(0, y + h, 0, y);
  a.addColorStop(0, c[0]);
  a.addColorStop(0.6, c[1]);
  a.addColorStop(1, '#1a2430');
  g.fillStyle = a;
  g.fillRect(x, y, w, h);
  shape(
    [
      [x, y],
      [x, y + h * R(0.2, 0.45)],
      [x + w * 0.3, y + h * R(0.3, 0.6)],
      [x + w * 0.6, y + h * R(0.15, 0.4)],
      [x + w, y + h * R(0.3, 0.55)],
      [x + w, y],
    ],
    'rgba(12,22,30,.75)',
  );
};
export const clock = (x, y, r, c = '#d8c38a') => {
  oval(x, y, r, r, c);
  oval(x, y, r * 0.84, r * 0.84, '#f2eee2', 1.02);
  g.strokeStyle = '#222';
  g.lineWidth = r * 0.07;
  for (const [a, l] of [
    [R(0, 6), 0.45],
    [R(0, 6), 0.68],
  ]) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * r * l, y + Math.sin(a) * r * l);
    g.stroke();
  }
};
export const coat = (x, y, w, h, c) => {
  shape(
    [
      [x + w * 0.3, y + h],
      [x + w * 0.7, y + h],
      [x + w, y + h * 0.78],
      [x + w * 0.94, y],
      [x + w * 0.06, y],
      [x, y + h * 0.78],
    ],
    c,
  );
  for (let i = 1; i < 4; i++) rect(x + (w * i) / 4, y, w * 0.05, h * 0.75, shade('#000000', 1).replace('rgb', 'rgba').replace(')', ',.22)'));
};
export const neon = (t, x, y, size, c, rgb) => {
  glow(x, y + size * 0.3, size * 2.2, rgb, 0.45);
  words(t, x, y, size, c, 'italic 700');
};
// ---- parts of a room
export const wall = (c, top = 1.05, low = 0.55) => {
  const a = g.createLinearGradient(0, WALL, 0, 0);
  a.addColorStop(0, shade(c, top));
  a.addColorStop(1, shade(c, low));
  g.fillStyle = a;
  g.fillRect(0, 0, W, WALL);
};
export const tiles = (c, w, h, y0 = 0, y1 = WALL) => {
  for (let y = y0, r = 0; y < y1; y += h, r++) for (let x = r % 2 ? -w / 2 : 0; x < W; x += w) rect(x, y, w * 0.95, h * 0.9, shade(c, R(0.9, 1.06)));
};
export const boards = (c, w) => {
  for (let x = 0; x < W; x += w) lit(x, 0, w * 0.96, WALL, shade2(c, R(0.85, 1.1)), 0.6);
};
export const shade2 = (c, k) => {
  const m = /(\d+),(\d+),(\d+)/.exec(shade(c, k));
  return '#' + [1, 2, 3].map(i => (+m[i]).toString(16).padStart(2, '0')).join('');
};
/** Shelves from x0 to x1 at these heights; `fill(x, y)` draws one thing and says how wide it was. */
export const shelves = (x0, x1, ys, wood, fill, back) => {
  if (back) rect(x0, ys[0] - 0.05, x1 - x0, ys.at(-1) - ys[0] + 0.65, back);
  for (const y of ys) {
    rect(x0, y - 0.2, x1 - x0, 0.16, 'rgba(0,0,0,.25)');
    for (let x = x0 + 0.04, n = 0; x < x1 - 0.06 && n < 300; n++) x += fill(x, y);
    lit(x0, y - 0.05, x1 - x0, 0.05, wood, 0.8);
  }
};
export const counter = (x0, x1, h, c, top = '#cfc8ba') => {
  lit(x0, 0, x1 - x0, h, c, 0.5);
  for (let x = x0 + 0.6; x < x1; x += 0.6) rect(x, 0.06, 0.015, h - 0.12, 'rgba(0,0,0,.3)');
  rect(x0 - 0.05, h, x1 - x0 + 0.1, 0.06, top);
};
export const glassCase = (x0, x1, y, h, fill) => {
  rect(x0, y, x1 - x0, h, '#efe6d2');
  glow((x0 + x1) / 2, y + h, (x1 - x0) * 0.6, '255,240,200', 0.5);
  for (const r of [0.06, 0.52]) {
    rect(x0, y + h * r - 0.02, x1 - x0, 0.02, '#9fa8a8');
    for (let x = x0 + 0.08; x < x1 - 0.1;) x += fill(x, y + h * r);
  }
  g.strokeStyle = '#d8dedd';
  g.lineWidth = 0.025;
  g.strokeRect(x0, y, x1 - x0, h);
  rect(x0 + 0.1, y, 0.12, h, 'rgba(255,255,255,.14)');
};
export const menu = (x, y, w, h, title, lines, c = '#1c1f1e') => {
  rect(x - 0.03, y - 0.03, w + 0.06, h + 0.06, '#5b4630');
  rect(x, y, w, h, c);
  words(title, x + w / 2, y + h - 0.22, 0.2, '#f0e6c8');
  lines.forEach((t, i) => {
    const yy = y + h - 0.42 - i * 0.15;
    if (yy < y + 0.04) return;
    words(t, x + 0.08, yy, 0.11, '#dcd6c6', '400', 'left');
    words('$' + Math.floor(R(3, 15)), x + w - 0.07, yy, 0.11, '#e8c878', '400', 'right');
  });
};
export const lamps = (n, c = '#22201d', y = 2.75) => {
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * W) / n;
    rect(x - 0.008, y, 0.016, WALL - y, '#1a1a1a');
    glow(x, y - 0.05, 0.75, '255,214,150', 0.55);
    shape(
      [
        [x - 0.19, y - 0.1],
        [x + 0.19, y - 0.1],
        [x + 0.06, y + 0.1],
        [x - 0.06, y + 0.1],
      ],
      c,
    );
    oval(x, y - 0.11, 0.1, 0.04, '#fff0cc');
  }
};
export const print = (x, y, w, h, c) => {
  rect(x - 0.04, y - 0.04, w + 0.08, h + 0.08, '#2a2622');
  lit(x, y, w, h, c, 0.7);
  for (let i = 0; i < 7; i++) rect(x + (w * i) / 7, y, w / 8, h * R(0.2, 0.65), shade(c, 0.45));
};
export const many = (n, f) => {
  for (let i = 0; i < n; i++) f(i);
};
