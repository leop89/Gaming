// What you see at the back of each of the sixteen shops, in the order of SHOPS in shops.js.
import {
  W,
  R,
  rect,
  lit,
  round,
  oval,
  shape,
  glow,
  words,
  ring,
  bottle,
  book,
  loaf,
  bagel,
  shoe,
  gift,
  plant,
  bouquet,
  screen,
  clock,
  coat,
  neon,
  wall,
  tiles,
  boards,
  shade2,
  shelves,
  counter,
  glassCase,
  menu,
  lamps,
  print,
  many,
  WALL,
  pick,
  g,
} from './shop_brushes.js';
// ---- the sixteen back walls
export const WALLS = [
  () => {
    wall('#d9d4c6');
    tiles('#dedace', 0.3, 0.15, 1.05, 2.5);
    rect(0, 2.5, W, 0.07, '#7a1f1a');
    menu(0.6, 2.62, 2.2, 0.85, 'SANDWICHES', ['Pastrami on rye', 'Turkey club', 'Reuben']);
    menu(6.8, 2.62, 2.2, 0.85, 'SALADS', ['Egg salad', 'Greek', 'Tuna']);
    rect(3.2, 2.5, 3.2, 0.04, '#333');
    many(13, i => {
      const x = 3.3 + i * 0.24;
      rect(x + 0.05, 2.35, 0.01, 0.15, '#ccc');
      oval(x + 0.055, 2.08, 0.065, i % 3 ? 0.27 : 0.2, pick(['#8a3324', '#6f2a1c', '#a8503a']));
    });
    shelves(0.5, 9.1, [1.45, 1.85], '#8a6a44', (x, y) => {
      const h = R(0.16, 0.3);
      pick([
        () => round(x, y, 0.14, h, pick(['#a33a22', '#c9a13a', '#3f6b3a', '#e4dcc4'])),
        () => bottle(x, y, h + 0.06, pick(['#5a7a2a', '#8a5a1a', '#a8281e'])),
      ])();
      return 0.19;
    });
    glassCase(0.3, 9.3, 0.55, 0.6, (x, y) => {
      pick([
        () => oval(x + 0.13, y + 0.07, 0.13, 0.07, '#b8503e'),
        () => lit(x, y, 0.24, 0.13, '#e8c45a'),
        () => oval(x + 0.12, y + 0.08, 0.11, 0.08, '#d98a72'),
        () => lit(x, y, 0.24, 0.09, '#7fa04a'),
      ])();
      return 0.3;
    });
    counter(0.3, 9.3, 0.55, '#e0dccf');
  },
  () => {
    wall('#e4ece8');
    rect(0, 2.75, W, 0.5, '#1d7a4c');
    words('PRESCRIPTIONS', 4.8, 2.88, 0.27, '#f4fff8');
    for (const x of [1.3, 8.3]) {
      rect(x - 0.06, 2.84, 0.12, 0.34, '#fff');
      rect(x - 0.17, 2.95, 0.34, 0.12, '#fff');
    }
    shelves(
      0.25,
      9.35,
      [0.35, 0.8, 1.25, 1.7, 2.15],
      '#f2f4f2',
      (x, y) => {
        const h = R(0.14, 0.3),
          c = pick(['#f4f6f6', '#7fb8d8', '#e87a5a', '#8fc8a0', '#f0d070', '#b89ad0', '#3a78a8']);
        if (R() < 0.35) bottle(x, y, h + 0.05, c);
        else {
          lit(x, y, 0.13, h, c, 0.8);
          rect(x + 0.02, y + h * 0.35, 0.09, h * 0.2, '#fff');
        }
        return 0.155;
      },
      '#c9d6d0',
    );
    counter(3, 6.6, 1.0, '#f0f3f1', '#1d7a4c');
  },
  () => {
    wall('#d8cdb4');
    tiles('#3f6f9a', 0.24, 0.24, 0, 1.3);
    many(3, i =>
      menu(
        0.5 + i * 3.1,
        2.55,
        2.4,
        0.9,
        ['BAGELS', 'SPREADS', 'COFFEE'][i],
        [
          ['Everything', 'Sesame', 'Poppy'],
          ['Plain cream cheese', 'Scallion', 'Lox'],
          ['Small', 'Large', 'Iced'],
        ][i],
      ),
    );
    for (const y of [1.35, 1.95])
      many(8, i => {
        const x = 0.4 + i * 1.13;
        rect(x, y, 1.02, 0.42, '#8a6a42');
        for (let k = 0; k < 9; k++) bagel(x + 0.13 + (k % 5) * 0.19, y + 0.14 + Math.floor(k / 5) * 0.15, 0.1);
        for (let k = 0; k < 9; k++) rect(x + k * 0.127, y, 0.012, 0.22, '#c9a06a');
        rect(x, y + 0.2, 1.02, 0.02, '#c9a06a');
      });
    counter(0.4, 9.2, 1.0, '#caa878');
  },
  () => {
    wall('#9a4a34');
    tiles('#a2523a', 0.28, 0.1);
    g.fillStyle = '#4a2a20';
    g.beginPath();
    g.arc(2.3, 1.25, 1.05, 0, Math.PI);
    g.fill();
    g.fillStyle = '#140a06';
    g.beginPath();
    g.arc(2.3, 1.25, 0.72, 0, Math.PI);
    g.fill();
    glow(2.3, 1.45, 0.75, '255,130,40', 0.95);
    glow(2.3, 1.35, 0.35, '255,220,130', 1);
    menu(4.1, 2.1, 2.3, 1.25, 'PIES', ['Cheese', 'Pepperoni', 'White', 'Sausage', 'Veggie'], '#20302a');
    menu(6.8, 2.1, 2.3, 1.25, 'SLICES', ['Plain', 'Sicilian', 'Grandma', 'Garlic knots'], '#20302a');
    shelves(4.1, 9.1, [1.6], '#4a3220', (x, y) => (bottle(x, y, 0.3, pick(['#3a6a2a', '#9a2a1a', '#c9a84a'])), 0.16));
    glassCase(0.3, 9.3, 0.6, 0.55, (x, y) => {
      oval(x + 0.28, y + 0.06, 0.28, 0.06, '#d8a04a');
      oval(x + 0.28, y + 0.08, 0.24, 0.045, '#c8402a');
      many(6, () => oval(x + R(0.1, 0.45), y + 0.09, 0.03, 0.015, pick(['#f4e0a0', '#8a2418'])));
      return 0.66;
    });
    counter(0.3, 9.3, 0.6, '#2f5a3a');
  },
  () => {
    boards('#5a3d28', 0.34);
    menu(3.2, 1.95, 3.2, 1.35, 'COFFEE', ['Espresso', 'Americano', 'Flat white', 'Cappuccino', 'Cold brew'], '#16191a');
    for (const x0 of [0.3, 6.8])
      shelves(x0, x0 + 2.5, [1.6, 2.1, 2.6], '#8a6038', (x, y) =>
        pick([
          () => (round(x, y, 0.13, 0.12, '#f0ece2'), 0.17),
          () => (lit(x, y, 0.17, 0.3, pick(['#3a2a20', '#b89060', '#7a3a24'])), rect(x + 0.03, y + 0.1, 0.11, 0.09, '#efe6d0'), 0.21),
        ])(),
      );
    counter(0.3, 9.3, 1.05, '#3a2a20', '#c9a878');
    many(2, i => {
      const x = 2.2 + i * 3.8;
      lit(x, 1.11, 1.2, 0.5, '#c4c8c8', 0.45);
      rect(x + 0.1, 1.2, 1.0, 0.16, '#26292b');
      many(3, k => rect(x + 0.22 + k * 0.34, 1.18, 0.08, 0.14, '#111'));
      glow(x + 0.3, 1.5, 0.2, '255,255,255', 0.8);
    });
    lamps(5);
  },
  () => {
    wall('#232a44');
    many(6, i => {
      const x = 0.3 + i * 1.53;
      lit(x, 1.3, 1.36, 1.75, '#2f3858', 0.6);
      rect(x, 1.3, 1.36, 0.03, '#c9a85a');
      rect(x, 3.02, 1.36, 0.03, '#c9a85a');
      glow(x + 0.68, 2.7, 0.8, '255,236,200', 0.5);
      shape(
        [
          [x + 0.48, 1.55],
          [x + 0.88, 1.55],
          [x + 0.8, 2.15],
          [x + 0.56, 2.15],
        ],
        '#10131e',
      );
      g.strokeStyle = '#f0d48a';
      g.lineWidth = 0.03;
      g.beginPath();
      g.arc(x + 0.68, 2.15, 0.2, 3.3, 6.1);
      g.stroke();
      many(9, k => oval(x + 0.68 + Math.cos(3.4 + k * 0.33) * 0.2, 2.15 + Math.sin(3.4 + k * 0.33) * 0.2, 0.022, 0.022, '#ffffff'));
    });
    glassCase(0.3, 9.3, 0.55, 0.55, (x, y) => {
      ring(x + 0.07, y + 0.07, 0.045, '#e8c870', 0.018);
      oval(x + 0.07, y + 0.125, 0.025, 0.025, '#dff4ff', 1.6);
      return 0.2;
    });
    counter(0.3, 9.3, 0.55, '#3a2418', '#c9a85a');
    many(4, i => glow(1.5 + i * 2.2, 3.5, 0.9, '255,230,180', 0.6));
  },
  () => {
    wall('#d8cfc2');
    for (const [x0, x1] of [
      [0.4, 3.2],
      [6.3, 9.2],
    ]) {
      rect(x0, 1.92, x1 - x0, 0.035, '#8a7448');
      for (let x = x0 + 0.05; x < x1 - 0.3; x += 0.135)
        coat(
          x,
          1.9 - R(0.75, 1.15),
          0.34,
          R(0.75, 1.1),
          pick(['#22262e', '#6a2430', '#c8b698', '#4a5a4c', '#e6e0d4', '#7a5a40', '#2f4460', '#a86a5a']),
        );
    }
    rect(3.7, 0.5, 1.0, 2.1, '#a8905c');
    lit(3.77, 0.57, 0.86, 1.96, '#a9b8bd', 0.7);
    lit(5.1, 0, 0.95, 0.45, '#7a5f54');
    print(5.1, 1.6, 0.9, 0.9, '#c09a7a');
    shelves(
      0.4,
      3.2,
      [2.35],
      '#c4b292',
      (x, y) => (lit(x, y, 0.3, 0.2, pick(['#5a2f24', '#2a2a2e', '#b08a5a'])), ring(x + 0.15, y + 0.2, 0.08, '#3a2a20', 0.02), 0.45),
    );
    many(4, i => glow(1.3 + i * 2.3, 3.4, 1, '255,240,214', 0.6));
  },
  () => {
    wall('#5a4230');
    shelves(
      0.1,
      9.5,
      [0.1, 0.52, 0.94, 1.36, 1.78, 2.2, 2.62],
      '#8a623c',
      (x, y) => {
        const w = R(0.035, 0.075);
        if (R() < 0.05) {
          book(x, y, 0.24, 0.3, pick(['#8a2f24', '#24506a', '#d8b04a']));
          return 0.27;
        }
        book(
          x,
          y,
          w,
          R(0.24, 0.34),
          pick(['#8a2f24', '#24506a', '#2f5a3a', '#c9a84a', '#e0d6c0', '#3a2f4a', '#a8552a', '#1f2a38', '#7a7f86', '#b8433a']),
        );
        return w;
      },
      '#2e2018',
    );
    for (let x = 0; x < W; x += 1.6) lit(x, 0, 0.08, 3.05, '#7a5432');
    rect(0, 3.05, W, 0.35, '#6a482c');
    many(3, i => words(['FICTION', 'NEW YORK', 'CHILDREN'][i], 1.6 + i * 3.2, 3.13, 0.2, '#f0e0b8'));
    g.strokeStyle = '#a87a4a';
    g.lineWidth = 0.05;
    for (const o of [0, 0.4]) {
      g.beginPath();
      g.moveTo(6.9 + o, 0);
      g.lineTo(7.3 + o, 2.9);
      g.stroke();
    }
    many(9, i => rect(6.95 + i * 0.044, 0.25 + i * 0.3, 0.42, 0.035, '#a87a4a'));
  },
  () => {
    wall('#cfc9c0');
    for (let y = 0.35; y < 2.9; y += 0.52)
      for (let x = 0.3; x < 9; x += 0.66) {
        rect(x, y, 0.6, 0.46, '#3f3a36');
        glow(x + 0.3, y + 0.44, 0.35, '255,232,190', 0.75);
        const c = pick(['#1f1f22', '#7a4a2a', '#b83a34', '#e8e4dc', '#2f4a78', '#c9a070', '#d8d848', '#3f6a58']),
          h = R() < 0.35;
        shoe(x + 0.05, y + 0.03, 1, c, h);
        shoe(x + 0.24, y + 0.03, 0.98, shade2(c, 0.85), h);
      }
    lit(3, 0, 3.6, 0.42, '#8a3a34');
    words('NEW SEASON', 4.8, 3.1, 0.28, '#3a322c');
  },
  () => {
    wall('#d6c7ae');
    shelves(0.3, 9.3, [0.4, 0.95, 1.5, 2.05], '#a87f50', (x, y) =>
      pick([
        () => {
          const s = R(0.2, 0.34);
          gift(x, y, s, s * R(0.7, 1.1), pick(['#b8322c', '#2f6a9a', '#3a7a4a', '#d8a83a']), pick(['#f4ecd8', '#e8c860']));
          return s + 0.06;
        },
        () => {
          oval(x + 0.13, y + 0.12, 0.11, 0.12, '#9a6a3c');
          oval(x + 0.13, y + 0.29, 0.09, 0.085, '#a87848');
          oval(x + 0.06, y + 0.36, 0.03, 0.03, '#9a6a3c');
          oval(x + 0.2, y + 0.36, 0.03, 0.03, '#9a6a3c');
          oval(x + 0.13, y + 0.27, 0.04, 0.03, '#e0c090');
          return 0.3;
        },
        () => {
          round(x + 0.03, y, 0.18, 0.06, '#5a3a24');
          oval(x + 0.12, y + 0.16, 0.11, 0.11, '#bcd8e6', 1.3);
          many(3, i => rect(x + 0.06 + i * 0.04, y + 0.09, 0.025, R(0.04, 0.11), '#4a5a68'));
          return 0.28;
        },
        () => {
          round(x, y, 0.13, 0.15, pick(['#e8e2d4', '#c8443a', '#2f4f7a']));
          return 0.19;
        },
      ])(),
    );
    many(5, i => print(0.5 + i * 1.85, 2.62, 1.3, 0.65, pick(['#d88a5a', '#6a9ab8', '#c8b070', '#8a7aa8'])));
  },
  () => {
    wall('#cbbda6');
    many(8, i => {
      const x = i * 1.2;
      lit(x + 0.02, 0, 1.16, WALL, shade2('#c4b49a', R(0.92, 1.08)), 0.7);
      g.strokeStyle = 'rgba(120,98,70,.35)';
      g.lineWidth = 0.02;
      g.beginPath();
      g.moveTo(x + R(0, 1), 0);
      g.bezierCurveTo(x + R(0, 1), 1.2, x + R(0, 1), 2.2, x + R(0.2, 1.1), WALL);
      g.stroke();
    });
    rect(0, 2.75, W, 0.05, '#b8934a');
    many(4, i => {
      clock(2.85 + i * 1.3, 2.35, 0.24, '#b8934a');
      words(['NEW YORK', 'LONDON', 'PARIS', 'TOKYO'][i], 2.85 + i * 1.3, 1.95, 0.12, '#4a3a24');
    });
    rect(3.2, 1.2, 3.2, 0.62, '#4a3020');
    for (let x = 3.25; x < 6.3; x += 0.2)
      for (let y = 1.24; y < 1.7; y += 0.19) {
        rect(x, y, 0.17, 0.16, '#1e130c');
        if (R() < 0.6) rect(x + 0.07, y + 0.03, 0.03, 0.09, '#d8b860');
      }
    counter(2.4, 7.2, 1.1, '#5a3826', '#e0d4be');
    rect(2.4, 0.96, 4.8, 0.03, '#b8934a');
    for (const x of [0.9, 8.7]) plant(x, 0, 1.6);
    for (const x of [3, 6.6]) {
      rect(x - 0.01, 1.16, 0.02, 0.28, '#b8934a');
      glow(x, 1.5, 0.4, '255,220,160', 0.9);
      shape(
        [
          [x - 0.14, 1.42],
          [x + 0.14, 1.42],
          [x + 0.08, 1.6],
          [x - 0.08, 1.6],
        ],
        '#f4e2b8',
      );
    }
    many(3, i => glow(1.6 + i * 3.2, 3.4, 1.1, '255,226,170', 0.7));
  },
  () => {
    wall('#e2dccd');
    for (let x = 0, k = 0; x < W; x += 0.2, k++) for (let r = 0; r < 2; r++) rect(x, 1.18 + r * 0.14, 0.2, 0.14, (k + r) % 2 ? '#1c1c1e' : '#f2efe6');
    rect(0, 2.52, W, 0.05, '#c8ccd0');
    rect(0, 2.66, W, 0.05, '#b8302c');
    menu(0.5, 1.62, 2.1, 0.85, 'ALL DAY', ['Pancakes', 'Two eggs', 'Corned beef'], '#7a1e1c');
    menu(7, 1.62, 2.1, 0.85, 'GRILL', ['Cheeseburger', 'Tuna melt', 'Fries'], '#7a1e1c');
    rect(3.3, 1.5, 3, 0.85, '#aab0b2');
    lit(3.4, 1.56, 2.8, 0.72, '#34383a');
    many(4, i => round(3.6 + i * 0.66, 1.6, 0.32, 0.3, '#c4c8c8'));
    neon('DINER', 4.8, 2.85, 0.42, '#ff8a80', '255,70,60');
    counter(0.4, 9.2, 1.0, '#c0c6c8', '#b8302c');
    many(9, i => {
      const x = 0.9 + i * 0.98;
      rect(x - 0.025, 0, 0.05, 0.62, '#b8bec0');
      oval(x, 0.68, 0.2, 0.075, '#b8302c');
      rect(x - 0.17, 0.02, 0.34, 0.03, '#9aa0a2');
    });
  },
  () => {
    wall('#b9c0ac');
    boards('#9aa58c', 0.5);
    many(3, r => {
      lit(0.2, r * 0.55, 9.2, 0.08, '#7a5f40');
      many(16, i =>
        bouquet(0.55 + i * 0.57, 0.08 + r * 0.55, 0.85, pick(['#d8484a', '#f0c83a', '#e88ab0', '#f4f0e6', '#8a5ab0', '#f08a3a', '#c23a6a'])),
      );
    });
    many(8, i => {
      const x = 0.6 + i * 1.2;
      rect(x, 2.95, 0.01, 0.65, '#555');
      round(x - 0.11, 2.8, 0.22, 0.17, '#a8693c');
      many(13, () => {
        g.strokeStyle = pick(['#4a7a3a', '#6a9a4c', '#35602f']);
        g.lineWidth = 0.03;
        g.beginPath();
        g.moveTo(x + R(-0.1, 0.1), 2.95);
        g.quadraticCurveTo(x + R(-0.4, 0.4), 2.9, x + R(-0.32, 0.32), R(2.1, 2.7));
        g.stroke();
      });
    });
  },
  () => {
    wall('#e0cfae');
    tiles('#e9e0cc', 0.2, 0.2, 0.9, 1.5);
    shelves(
      0.3,
      9.3,
      [1.55, 2.0, 2.45],
      '#a8753e',
      (x, y) =>
        pick([
          () => (loaf(x + 0.2, y, 0.38, 0.19), 0.43),
          () => (oval(x + 0.15, y + 0.13, 0.15, 0.13, '#a8622a'), 0.34),
          () => {
            many(5, i => {
              g.save();
              g.translate(x + 0.05 + i * 0.05, y);
              g.rotate(-0.06 * (i - 2));
              round(0, 0, 0.045, 0.4, '#c98a42');
              g.restore();
            });
            return 0.34;
          },
        ])(),
      '#8a6236',
    );
    words('Fresh every morning', 4.8, 3.05, 0.27, '#6a3f1c', 'italic 700');
    glassCase(0.3, 9.3, 0.55, 0.62, (x, y) =>
      pick([
        () => {
          round(x, y, 0.26, 0.14, pick(['#f4e6d8', '#e8a0b0', '#6a3a24']));
          oval(x + 0.13, y + 0.16, 0.035, 0.035, '#c8282a');
          return 0.33;
        },
        () => {
          shape(
            [
              [x, y],
              [x + 0.11, y],
              [x + 0.13, y + 0.08],
              [x - 0.02, y + 0.08],
            ],
            '#c8a070',
          );
          oval(x + 0.055, y + 0.12, 0.075, 0.06, pick(['#f2c0cc', '#fff4e0', '#8a5a3a']));
          return 0.19;
        },
        () => (loaf(x + 0.11, y, 0.2, 0.11, '#d8964a'), 0.25),
      ])(),
    );
    counter(0.3, 9.3, 0.55, '#c8a06a', '#f0e8d8');
    lamps(4, '#8a5a30');
  },
  () => {
    wall('#26292e');
    for (let y = 1.2; y < 3.1; y += 0.74) for (let x = 0.25; x < 9; x += 1.18) screen(x, y, 1.06, 0.62);
    rect(0, 3.18, W, 0.06, '#3aa0e0');
    glow(4.8, 3.2, 3.5, '60,160,230', 0.35);
    many(4, i => {
      const x = 0.5 + i * 2.25;
      lit(x, 0, 1.9, 0.82, '#dfe3e6', 0.6);
      many(6, k => {
        rect(x + 0.1 + k * 0.3, 0.84, 0.16, 0.2, '#101216');
        rect(x + 0.115 + k * 0.3, 0.86, 0.13, 0.16, pick(['#4aa0e0', '#e0a04a', '#7ac08a']));
      });
    });
  },
  () => {
    boards('#3e2a1e', 0.6);
    many(5, i => {
      const x = 0.35 + i * 1.85;
      rect(x, 1.25, 1.5, 1.5, '#b08a4a');
      rect(x + 0.05, 1.3, 1.4, 1.4, '#e8dcc4');
      glow(x + 0.75, 2.6, 0.9, '255,244,214', 0.8);
      for (let r = 0; r < 3; r++)
        for (let k = 0; k < 4; k++) {
          const cx = x + 0.24 + k * 0.34,
            cy = 1.55 + r * 0.44;
          rect(cx - 0.035, cy - 0.16, 0.07, 0.32, pick(['#3a2418', '#1e1e20', '#9aa0a4']));
          clock(cx, cy, 0.085, pick(['#d8b860', '#c4c8cc']));
        }
    });
    clock(4.8, 3.15, 0.33);
    glassCase(0.3, 9.3, 0.55, 0.5, (x, y) => {
      clock(x + 0.08, y + 0.1, 0.06, pick(['#d8b860', '#c4c8cc']));
      return 0.24;
    });
    counter(0.3, 9.3, 0.55, '#4a2f1e', '#b08a4a');
  },
];
