// Finishers. When a player lands the last blow the loser stands dazed, and a short sequence of
// presses sets off an ending that belongs to that beast alone. Nobody bleeds; everybody is embarrassed.
// t is in frames. cues are heard and seen; poses belong to the winner; shots move the camera.
export const DAZE = { frames: 330, mercyHold: 36 };
export const FINISH = {
  quillow: { name: 'Evergreen', line: 'Something finally grew on that grave.', keys: ['away', 'toward', 'blast'], len: 270, gap: 3.1,
    cues: [[6, 'charge'], [34, 'leap'], [48, 'needle'], [53, 'needle'], [58, 'needle'], [63, 'needle'], [68, 'needle'], [73, 'needle'], [92, 'land'], [126, 'stamp'], [128, 'grow'], [172, 'pop'], [180, 'pop'], [188, 'pop'], [200, 'title']],
    poses: [[0, 'gather'], [32, 'rise'], [46, 'spread'], [78, 'fall'], [92, 'crouch'], [108, 'stampUp'], [126, 'stampDown'], [160, 'proud']], shots: [[0, 'w', -0.6, 1.3], [44, 'both', 0.5, 1], [108, 'w', -0.4, 1.2], [128, 'l', 0.5, 2.1], [205, 'both', 0.3, 1.1]], hop: [34, 92, 2.7] },
  vesper: { name: 'Silk Lullaby', line: 'Nobody hears you in there.', keys: ['toward', 'away', 'blast'], len: 270, gap: 2.0,
    cues: [[4, 'charge'], [22, 'spin'], [58, 'spin'], [94, 'spin'], [130, 'spin'], [152, 'land'], [182, 'snap'], [186, 'moths'], [204, 'title']],
    poses: [[0, 'spread'], [20, 'dashF'], [150, 'blink'], [168, 'snapUp'], [182, 'snapDown'], [206, 'bow']], shots: [[0, 'w', -0.6, 1.3], [20, 'both', 0.4, 1.05], [150, 'l', 0.6, 1.5], [184, 'l', 0.2, 2.0], [214, 'both', 0.3, 1]], circle: [20, 150, 3] },
  brackjaw: { name: 'Anchors Down', line: 'The harbour takes everyone down.', keys: ['away', 'away', 'heavy'], len: 250, gap: 3.2,
    cues: [[8, 'growl'], [30, 'charge'], [62, 'whistle'], [112, 'boom'], [150, 'creak'], [176, 'title']],
    poses: [[0, 'gather'], [30, 'pullUp'], [98, 'pullDown'], [150, 'proud']], shots: [[0, 'w', 0.6, 1.25], [34, 'w', -0.3, 1.4], [62, 'l', 0.3, 1.5], [100, 'both', 0.6, 1.15], [180, 'both', 0.3, 1]] },
  skirl: { name: 'Paper Crane', line: 'Not even worth keeping.', keys: ['toward', 'toward', 'heavy'], len: 290, gap: 2.1,
    cues: [[6, 'charge'], [34, 'swipe'], [38, 'fold'], [64, 'swipe'], [68, 'fold'], [94, 'swipe'], [98, 'fold'], [120, 'pop'], [168, 'flap'], [186, 'flap'], [204, 'flap'], [206, 'title'], [222, 'flap']],
    poses: [[0, 'spread'], [26, 'swipeA'], [34, 'swipeB'], [56, 'swipeB'], [64, 'swipeA'], [86, 'swipeA'], [94, 'swipeB'], [122, 'blink'], [166, 'wave']], shots: [[0, 'w', -0.6, 1.3], [24, 'both', 0.4, 0.9], [112, 'l', 0.5, 0.95], [166, 'both', -0.3, 1.2]] },
  tallowmane: { name: 'Candle End', line: 'Screaming only feeds the flame.', keys: ['away', 'toward', 'heavy'], len: 290, gap: 2.5,
    cues: [[6, 'charge'], [30, 'pour'], [50, 'pour'], [70, 'pour'], [90, 'pour'], [128, 'snap'], [131, 'ignite'], [156, 'melt'], [200, 'melt'], [240, 'puff'], [210, 'title']],
    poses: [[0, 'gather'], [26, 'pullUp'], [104, 'blink'], [118, 'snapUp'], [128, 'snapDown'], [160, 'proud'], [240, 'bow']], shots: [[0, 'w', 0.6, 1.3], [26, 'both', 0.4, 1], [116, 'w', -0.35, 1.0], [130, 'l', 0.4, 1.7], [214, 'both', 0.4, 1.05]] },
  harrow: { name: 'One More Lantern', line: 'One more for the antlers.', keys: ['toward', 'away', 'heavy'], len: 300, gap: 3.3,
    cues: [[4, 'growl'], [24, 'charge'], [58, 'clang'], [104, 'stamp'], [108, 'ignite'], [140, 'lift'], [212, 'title']],
    poses: [[0, 'roar'], [30, 'pullUp'], [54, 'pullDown'], [84, 'stampUp'], [104, 'stampDown'], [140, 'proud']], shots: [[0, 'w', -0.5, 1.2], [36, 'both', 0.5, 1.1], [84, 'w', 0.4, 1.2], [106, 'l', -0.4, 1.7], [146, 'both', 0.3, 1.35]] },
};
// Reads presses as a list of steps: 'toward', 'away', or a button name
export class Sequence {
  constructor() { this.done = []; this.was = 0; this.hold = 0; }
  read(inp, keys, easy) {
    const now = inp.mx > 0.5 ? 1 : inp.mx < -0.5 ? -1 : 0, got = []; if (now && now !== this.was) got.push(now > 0 ? 'toward' : 'away'); this.was = now;
    for (const b of ['quick', 'heavy', 'blast', 'beam']) if (inp[b]) got.push(b);
    for (const g of got) { if (easy && g === 'beam') return true; this.done.push(g); while (this.done.length && this.done.some((x, i) => x !== keys[i])) this.done.shift(); if (this.done.length === keys.length) return true; }
    this.hold = inp.guard ? this.hold + 1 : 0; return false;
  }
}
