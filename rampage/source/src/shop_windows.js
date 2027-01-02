// What stands in the window of each of the sixteen shops, in the order of SHOPS in shops.js.
import {
  W,
  R,
  rect,
  lit,
  round,
  oval,
  shape,
  words,
  bottle,
  loaf,
  bagel,
  shoe,
  gift,
  plant,
  bouquet,
  screen,
  clock,
  neon,
  many,
  pick,
  g,
} from './shop_brushes.js';
// ---- and the sixteen window displays (nothing painted = see through to the shop)
const table = (c = '#6a4a30', h = 0.28) => {
  lit(0, 0, W, h, c, 0.7);
  rect(0, h - 0.02, W, 0.03, 'rgba(255,255,255,.18)');
  return h;
};
const row = (y, gap, f) => {
  for (let x = 0.25; x < W - 0.35;) x += f(x, y) + gap;
};
export const FRONTS = [
  () => {
    const y = table('#d8d2c4');
    row(y, 0.18, (x, y) =>
      pick([
        () => {
          many(3, r => many(3 - r, k => round(x + r * 0.06 + k * 0.13, y + r * 0.16, 0.12, 0.155, pick(['#a8322a', '#d8a83a', '#3a6a3a']))));
          return 0.4;
        },
        () => (oval(x + 0.16, y + 0.11, 0.16, 0.11, '#e8c04a'), 0.34),
        () => (bottle(x, y, 0.42, '#6a7a2a'), bottle(x + 0.15, y, 0.38, '#8a5a1a'), 0.3),
      ])(),
    );
    many(8, i => {
      const x = 0.7 + i * 1.2;
      rect(x, 1.55, 0.012, 0.25, '#ccc');
      oval(x, 1.35, 0.1, 0.24, '#8a3a2a');
    });
  },
  () => {
    const y = table('#eef2f0');
    row(y, 0.5, (x, y) =>
      pick([
        () => {
          many(4, r =>
            many(4 - r, k => {
              lit(x + r * 0.07 + k * 0.145, y + r * 0.17, 0.135, 0.16, pick(['#f4f6f6', '#7fb8d8', '#8fc8a0']), 0.8);
              rect(x + r * 0.07 + k * 0.145 + 0.02, y + r * 0.17 + 0.05, 0.09, 0.04, '#1d7a4c');
            }),
          );
          return 0.6;
        },
        () => {
          rect(x, y, 0.62, 1.05, '#fff');
          lit(x + 0.04, y + 0.04, 0.54, 0.97, '#4aa88a', 0.8);
          words('Flu shots', x + 0.31, y + 0.6, 0.12, '#fff');
          words('today', x + 0.31, y + 0.44, 0.12, '#fff');
          return 0.64;
        },
      ])(),
    );
  },
  () => {
    const y = table('#a87c4a');
    row(y, 0.25, (x, y) => {
      lit(x, y, 0.95, 0.2, '#b8864c');
      for (let k = 0; k < 11; k++) bagel(x + 0.12 + (k % 6) * 0.145, y + 0.24 + Math.floor(k / 6) * 0.12, 0.085);
      return 0.95;
    });
    neon('HOT BAGELS', 4.8, 1.38, 0.24, '#ffd58a', '255,170,60');
  },
  () => {
    const y = table('#2f5a3a');
    row(y, 0.6, (x, y) =>
      pick([
        () => {
          many(5, r => {
            lit(x + R(-0.01, 0.01), y + r * 0.055, 0.46, 0.05, '#e8e0cc', 0.8);
            rect(x, y + r * 0.055 + 0.02, 0.46, 0.008, '#b8322a');
          });
          return 0.48;
        },
        () => {
          oval(x + 0.3, y + 0.3, 0.3, 0.29, '#d8a04a');
          oval(x + 0.3, y + 0.3, 0.25, 0.24, '#c84a2a');
          many(18, () => oval(x + 0.3 + R(-0.18, 0.18), y + 0.3 + R(-0.17, 0.17), 0.035, 0.03, pick(['#f6e2a8', '#8a2418', '#f6e2a8'])));
          return 0.62;
        },
      ])(),
    );
    neon('PIZZA', 2.2, 1.3, 0.34, '#ff9a80', '255,80,50');
    neon('BY THE SLICE', 7, 1.35, 0.22, '#9affc0', '60,230,130');
  },
  () => {
    const y = table('#4a3020');
    row(y, 0.35, (x, y) =>
      pick([
        () => {
          many(3, k => {
            lit(x + k * 0.22, y, 0.2, 0.36, pick(['#2e221a', '#c49a68', '#7a3a24']));
            rect(x + k * 0.22 + 0.03, y + 0.1, 0.14, 0.12, '#f0e6d0');
          });
          return 0.66;
        },
        () => (many(3, r => many(3 - r, k => round(x + r * 0.07 + k * 0.14, y + r * 0.11, 0.125, 0.1, '#f2eee4'))), 0.42),
        () => (plant(x + 0.2, y, 0.75), 0.45),
      ])(),
    );
  },
  () => {
    const y = table('#1e2238');
    row(y, 0.55, (x, y) => {
      shape(
        [
          [x, y],
          [x + 0.36, y],
          [x + 0.3, y + 0.34],
          [x + 0.25, y + 0.56],
          [x + 0.11, y + 0.56],
          [x + 0.06, y + 0.34],
        ],
        '#e8e2d6',
      );
      many(11, k =>
        oval(
          x + 0.18 + Math.cos(3.35 + k * 0.28) * 0.13,
          y + 0.42 + Math.sin(3.35 + k * 0.28) * 0.16,
          0.02,
          0.02,
          pick(['#fff8d8', '#f0d080', '#d8f0ff']),
          1.6,
        ),
      );
      return 0.38;
    });
  },
  () => {
    table('#b8a88c', 0.12);
  },
  () => {
    const y = table('#5a3d28');
    row(y, 0.16, (x, y) =>
      pick([
        () => {
          const c = pick(['#8a2f24', '#24506a', '#d8b04a', '#2f5a3a', '#e6ddc8', '#4a2f5a']);
          lit(x, y + 0.03, 0.3, 0.44, c, 0.7);
          rect(x + 0.04, y + 0.3, 0.22, 0.05, '#f4ecd6');
          rect(x + 0.04, y + 0.12, 0.15, 0.03, '#f4ecd6');
          return 0.32;
        },
        () => (many(6, r => lit(x + R(-0.02, 0.02), y + r * 0.05, 0.3, 0.046, pick(['#8a2f24', '#24506a', '#c9a84a', '#2f5a3a']), 0.8)), 0.34),
      ])(),
    );
    words('BESTSELLERS', 4.8, 1.3, 0.2, '#f0e0b8');
  },
  () => {
    table('#e0dace', 0.12);
    row(0.12, 0.34, (x, y) => {
      const h = pick([0.1, 0.3, 0.52]);
      lit(x, y, 0.42, h, '#f2eee6', 0.75);
      shoe(x + 0.05, y + h, 1.1, pick(['#1f1f22', '#7a4a2a', '#b83a34', '#e8e4dc', '#2f4a78', '#c9a070']), R() < 0.45);
      return 0.42;
    });
  },
  () => {
    const y = table('#a87f50');
    row(y, 0.15, (x, y) => {
      const s = R(0.24, 0.5);
      gift(x, y, s, s * R(0.6, 1), pick(['#b8322c', '#2f6a9a', '#3a7a4a', '#d8a83a', '#e8e0d0']), pick(['#f4ecd8', '#e8c860', '#b8322c']));
      return s;
    });
  },
  () => {
    table('#5a3826', 0.08);
    for (const x of [0.9, 4.8, 8.7]) plant(x, 0.08, 1.55);
    for (const x of [2.1, 6.2]) {
      lit(x, 0.08, 1.15, 0.42, '#6a2f34');
      lit(x, 0.3, 1.15, 0.62, '#7a3a3e', 0.7);
      lit(x - 0.1, 0.08, 0.2, 0.62, '#622a30');
      lit(x + 1.05, 0.08, 0.2, 0.62, '#622a30');
    }
  },
  () => {
    rect(0, 0, W, 0.5, '#e8e2d2');
    for (let x = 0, k = 0; x < W; x += 0.14, k++) rect(x, 0, 0.14, 0.5, k % 2 ? 'rgba(184,48,44,.85)' : 'rgba(244,240,230,.95)');
    rect(0, 0.5, W, 0.025, '#c8a85a');
    neon('OPEN', 1.6, 1.3, 0.34, '#ff8a80', '255,70,60');
    neon('24 HOURS', 7.7, 1.32, 0.26, '#8ad8ff', '60,170,255');
  },
  () => {
    const y = table('#7a5f40', 0.16);
    row(
      y,
      0.02,
      (x, y) => (bouquet(x + 0.24, y, R(0.95, 1.3), pick(['#d8484a', '#f0c83a', '#e88ab0', '#f4f0e6', '#8a5ab0', '#f08a3a', '#c23a6a'])), 0.5),
    );
  },
  () => {
    const y = table('#a8753e');
    row(y, 0.22, (x, y) =>
      pick([
        () => {
          many(3, r => round(x + r * 0.07, y + 0.1 + r * 0.17, 0.44 - r * 0.14, 0.16, ['#f6ece0', '#f2c8d0', '#f6ece0'][r]));
          rect(x + 0.18, y, 0.08, 0.1, '#ccc');
          oval(x + 0.22, y + 0.64, 0.035, 0.035, '#c8282a');
          return 0.46;
        },
        () => (loaf(x + 0.24, y, 0.48, 0.24), loaf(x + 0.24, y + 0.2, 0.4, 0.2), 0.5),
        () => (many(6, i => round(x + i * 0.055, y, 0.05, R(0.5, 0.62), '#c98a42')), lit(x - 0.02, y, 0.38, 0.24, '#8a5f34'), 0.38),
      ])(),
    );
  },
  () => {
    const y = table('#1b1e22', 0.2);
    row(y, 0.3, (x, y) =>
      pick([
        () => {
          const w = R(0.75, 1.05);
          rect(x + w * 0.35, y, w * 0.3, 0.05, '#222');
          screen(x, y + 0.08, w, w * 0.58);
          return w;
        },
        () => {
          lit(x, y, 0.3, 0.3, '#e4e8ea');
          g.strokeStyle = '#1a1a1c';
          g.lineWidth = 0.05;
          g.beginPath();
          g.arc(x + 0.15, y + 0.46, 0.12, 0, Math.PI);
          g.stroke();
          oval(x + 0.03, y + 0.43, 0.045, 0.07, '#b8322c');
          oval(x + 0.27, y + 0.43, 0.045, 0.07, '#b8322c');
          return 0.32;
        },
      ])(),
    );
  },
  () => {
    const y = table('#3e2a1e');
    row(y, 0.4, (x, y) => {
      lit(x, y, 0.3, 0.16, '#e6dcc8', 0.75);
      rect(x + 0.1, y + 0.14, 0.1, 0.42, pick(['#3a2418', '#1e1e20', '#a8aeb2']));
      clock(x + 0.15, y + 0.36, 0.13, pick(['#d8b860', '#c4c8cc']));
      return 0.32;
    });
  },
];
