// Finishers. When a player lands the last blow the loser stands dazed, and a short sequence of
// presses sets off an ending that belongs to that beast alone: a beating first, then the killing blow.
// Bodies here are shells full of light. They crack, they shatter, they burn out. They do not bleed.
// t is in frames. cues are heard and seen. poses belong to the winner ("x:name" is a strike landing,
// "w:name" its wind-up), hurt to the loser. path places the winner: [t, distance, height, turns round
// the loser]; fall places the loser: [t, pushed back, height]. shots move the camera.
export const DAZE = { frames: 330, mercyHold: 36 };
export const FINISH = {
  quillow: { name: 'Ironwood Grave', line: 'Something finally grew on that grave.', keys: ['away', 'toward', 'blast'], len: 372, gap: 3.1,
    cues: [[6, 'charge'], [34, 'blow'], [50, 'blow'], [64, 'blow'], [84, 'crunch'], [112, 'leap'], [126, 'needle'], [131, 'needle'], [136, 'needle'], [141, 'needle'], [146, 'needle'], [151, 'needle'], [170, 'land'], [196, 'stamp'], [200, 'spikes'], [212, 'spikes'], [224, 'spikes'], [252, 'creak'], [276, 'snap'], [280, 'crush'], [283, 'shatter'], [304, 'title']],
    poses: [[0, 'gather'], [26, 'w:hook'], [33, 'x:hook'], [42, 'w:cross'], [49, 'x:cross'], [57, 'w:knee'], [63, 'x:knee'], [72, 'w:upper'], [83, 'x:upper'], [108, 'rise'], [122, 'spread'], [158, 'fall'], [170, 'crouch'], [184, 'stampUp'], [196, 'stampDown'], [240, 'proud'], [262, 'snapUp'], [276, 'snapDown'], [316, 'proud']],
    hurt: [[0, 'dazed'], [34, 'hitA'], [50, 'hitB'], [64, 'gut'], [84, 'fly'], [110, 'kneel'], [126, 'hitA'], [136, 'hitB'], [146, 'gut'], [160, 'kneel'], [200, 'hang']], path: [[0, 3.1, 0, 0], [20, 3.1, 0, 0], [28, 1.05, 0, 0], [96, 1.05, 0, 0], [110, 2.4, 0, 0], [130, 3.6, 3, 0], [156, 3.8, 2.8, 0], [170, 3.6, 0, 0]], fall: [[0, 0, 0], [84, 0.15, 0], [96, 0.4, 1.3], [110, 0.7, 0], [200, 0.7, 0], [216, 0.7, 0.5]],
    shots: [[0, 'w', -0.6, 1.3], [26, 'both', 0.3, 0.72], [64, 'l', 0.7, 1.1], [86, 'both', -0.5, 0.95], [122, 'w', 0.3, 1.5], [136, 'l', -0.5, 1.2], [184, 'w', -0.4, 1.1], [200, 'l', 0.5, 1.9], [262, 'w', 0.3, 0.9], [280, 'both', 0.5, 1.05]] },
  vesper: { name: 'Last Supper', line: 'Nobody hears you in there.', keys: ['toward', 'away', 'blast'], len: 376, gap: 2.0,
    cues: [[4, 'charge'], [24, 'slash'], [38, 'slash'], [52, 'slash'], [66, 'slash'], [80, 'slash'], [100, 'crunch'], [128, 'spin'], [156, 'spin'], [184, 'spin'], [212, 'land'], [236, 'squeeze'], [258, 'squeeze'], [276, 'squeeze'], [290, 'squeeze'], [300, 'squeeze'], [308, 'crush'], [311, 'ash'], [328, 'title']],
    poses: [[0, 'spread'], [20, 'swipeB'], [34, 'swipeA'], [48, 'swipeB'], [62, 'swipeA'], [76, 'swipeB'], [90, 'w:axe'], [99, 'x:axe'], [116, 'dashF'], [212, 'spread'], [228, 'squeezeA'], [236, 'squeezeB'], [248, 'squeezeA'], [258, 'squeezeB'], [268, 'squeezeA'], [276, 'squeezeB'], [284, 'squeezeA'], [290, 'squeezeB'], [296, 'squeezeA'], [300, 'squeezeB'], [326, 'bow']],
    hurt: [[0, 'dazed'], [24, 'hitA'], [38, 'turn'], [52, 'hitB'], [66, 'hitA'], [80, 'turn'], [100, 'gut'], [116, 'kneel'], [132, 'hang']], path: [[0, 2, 0, 0], [16, 2, 0, 0], [24, 1.3, 0.3, 0.05], [30, 2, 0.6, 0.5], [38, 1.3, 0.3, 0.55], [44, 2, 0.6, 1], [52, 1.3, 0.3, 1.05], [58, 2, 0.6, 1.5], [66, 1.3, 0.3, 1.55], [72, 2, 0.6, 2], [80, 1.3, 0.2, 2.05], [92, 1.25, 1.1, 2], [100, 1.1, 0.4, 2], [118, 1.9, 0.4, 2], [206, 1.9, 0.6, 6], [216, 2.3, 0, 6]], fall: [[0, 0, 0], [116, 0, 0], [150, 0, 1.1], [306, 0, 1.25]],
    shots: [[0, 'w', -0.6, 1.3], [18, 'both', 0.4, 0.85], [66, 'l', 0.5, 1.15], [92, 'both', -0.4, 0.8], [118, 'both', 0.4, 1.15], [212, 'w', -0.4, 1.0], [236, 'l', 0.6, 1.6], [276, 'w', 0.35, 0.95], [298, 'both', 0.5, 1.1]] },
  brackjaw: { name: 'Anchors Down', line: 'The harbour takes everyone down.', keys: ['away', 'away', 'heavy'], len: 380, gap: 3.2,
    cues: [[8, 'growl'], [36, 'blow'], [56, 'blow'], [84, 'crunch'], [110, 'bounce'], [132, 'crunch'], [176, 'charge'], [206, 'whistle'], [236, 'boom'], [256, 'haul'], [284, 'boom'], [304, 'haul'], [332, 'boom'], [335, 'shatter'], [350, 'title']],
    poses: [[0, 'gather'], [28, 'w:hook'], [35, 'x:hook'], [47, 'w:elbow'], [55, 'x:elbow'], [70, 'pullUp'], [83, 'pullDown'], [118, 'w:palms'], [131, 'x:palms'], [172, 'gather'], [200, 'pullUp'], [228, 'pullDown'], [256, 'pullUp'], [278, 'pullDown'], [304, 'pullUp'], [326, 'pullDown'], [352, 'proud']],
    hurt: [[0, 'dazed'], [36, 'hitA'], [56, 'hitB'], [84, 'lie'], [100, 'fly'], [118, 'kneel'], [132, 'gut'], [144, 'fly'], [166, 'lie'], [206, 'crawl'], [236, 'lie']], path: [[0, 3.2, 0, 0], [20, 3.2, 0, 0], [32, 1.0, 0, 0], [136, 1.0, 0, 0], [172, 2.3, 0, 0]], fall: [[0, 0, 0], [78, 0, 0], [84, 0, 0], [98, 0.1, 1.2], [116, 0.2, 0], [132, 0.2, 0], [148, 1.2, 0.9], [166, 1.9, 0]],
    shots: [[0, 'w', 0.6, 1.25], [26, 'both', 0.3, 0.75], [72, 'both', -0.5, 0.85], [118, 'l', 0.6, 1.1], [134, 'both', 0.5, 1.05], [176, 'w', -0.3, 1.1], [206, 'l', 0.3, 1.4], [228, 'both', 0.6, 1.05], [256, 'w', 0.4, 1.0], [276, 'both', -0.5, 0.95], [304, 'w', -0.35, 0.85], [324, 'both', 0.5, 1.15]] },
  skirl: { name: 'Nine Graves', line: 'Not even worth burying.', keys: ['toward', 'toward', 'heavy'], len: 366, gap: 2.4,
    cues: [[6, 'charge'], [30, 'crunch'], [64, 'slash'], [76, 'slash'], [87, 'slash'], [97, 'slash'], [106, 'slash'], [114, 'slash'], [121, 'slash'], [127, 'slash'], [162, 'bigslash'], [196, 'hush'], [236, 'split'], [256, 'split'], [272, 'split'], [286, 'shatter'], [306, 'title']],
    poses: [[0, 'spread'], [20, 'w:drop'], [29, 'x:drop'], [44, 'crouch'], [60, 'swipeA'], [68, 'swipeB'], [80, 'swipeA'], [91, 'swipeB'], [101, 'swipeA'], [110, 'swipeB'], [117, 'swipeA'], [124, 'swipeB'], [140, 'pullUp'], [160, 'swipeB'], [192, 'blink'], [226, 'bow'], [288, 'proud']],
    hurt: [[0, 'dazed'], [30, 'gut'], [44, 'hitA'], [64, 'hitA'], [76, 'hitB'], [87, 'turn'], [97, 'hitA'], [106, 'hitB'], [114, 'turn'], [121, 'hitA'], [127, 'gut'], [140, 'hang'], [162, 'hitA'], [176, 'stiff']], path: [[0, 2.4, 0, 0], [18, 2.4, 0, 0], [30, 1.3, 0.7, 0], [44, 2.8, 0, 0], [60, 2.8, 0, 0], [68, 2.8, 0, 0.5], [74, 2.8, 0.2, 0.5], [80, 2.8, 0.4, 1], [86, 2.8, 0.4, 1], [92, 2.8, 0, 1.5], [96, 2.8, 0, 1.5], [102, 2.8, 0.6, 2], [110, 2.8, 0.3, 2.5], [117, 2.8, 0, 3], [124, 2.8, 0.5, 3.5], [132, 2.8, 0, 4], [150, 2.8, 1.6, 4], [158, 2.6, 1.6, 4], [165, 2.6, 0, 4.5]], through: [[60, 68], [74, 80], [86, 92], [96, 102], [104, 110], [111, 117], [118, 124], [126, 132], [158, 165]], fall: [[0, 0, 0], [30, 0, 0], [40, 0.2, 0]],
    shots: [[0, 'w', -0.6, 1.3], [20, 'both', 0.35, 0.85], [56, 'both', 0.4, 1.0], [87, 'l', 0.5, 1.5], [106, 'both', -0.6, 1.0], [140, 'l', 0.3, 1.1], [156, 'both', 0.4, 1.05], [196, 'w', 0.5, 0.95], [232, 'l', -0.4, 0.95], [284, 'both', 0.35, 1.15]], faceOut: 166 },
  tallowmane: { name: 'Burned Alive', line: 'Screaming only feeds the flame.', keys: ['away', 'toward', 'heavy'], len: 380, gap: 2.5,
    cues: [[6, 'charge'], [34, 'blow'], [52, 'blow'], [70, 'blow'], [92, 'crunch'], [124, 'pour'], [136, 'pour'], [148, 'pour'], [160, 'pour'], [196, 'snap'], [200, 'ignite'], [222, 'burn'], [244, 'burn'], [264, 'burn'], [282, 'burn'], [312, 'crunch'], [315, 'shatter'], [318, 'pyre'], [336, 'title']],
    poses: [[0, 'gather'], [26, 'w:butt'], [33, 'x:butt'], [43, 'w:butt'], [51, 'x:butt'], [61, 'w:butt'], [69, 'x:butt'], [80, 'w:axe'], [91, 'x:axe'], [118, 'pullUp'], [170, 'blink'], [184, 'snapUp'], [196, 'snapDown'], [230, 'proud'], [298, 'w:round'], [311, 'x:round'], [336, 'proud']],
    hurt: [[0, 'dazed'], [34, 'hitA'], [52, 'hitA'], [70, 'hitA'], [92, 'kneel'], [124, 'crawl'], [150, 'kneel'], [200, 'burning'], [290, 'stiff']], path: [[0, 2.5, 0, 0], [20, 2.5, 0, 0], [30, 0.95, 0, 0], [96, 1.0, 0, 0], [118, 2.7, 0, 0], [290, 2.7, 0, 0], [306, 1.3, 0.3, 0], [314, 1.3, 0.2, 0], [330, 1.8, 0, 0]], fall: [[0, 0, 0], [34, 0.05, 0], [70, 0.25, 0]],
    shots: [[0, 'w', 0.6, 1.3], [26, 'both', 0.3, 0.72], [70, 'l', 0.6, 1.05], [84, 'both', -0.4, 0.9], [120, 'l', 0.4, 1.35], [180, 'w', -0.35, 0.95], [200, 'l', 0.4, 1.3], [244, 'both', 0.5, 0.95], [282, 'l', -0.5, 1.15], [298, 'both', 0.4, 1.0]] },
  harrow: { name: 'One More Lantern', line: 'One more for the antlers.', keys: ['toward', 'away', 'heavy'], len: 396, gap: 3.3,
    cues: [[4, 'growl'], [32, 'crunch'], [62, 'slam'], [88, 'slam'], [114, 'slam'], [140, 'slam'], [176, 'stamp'], [179, 'crunch'], [200, 'stamp'], [203, 'crunch'], [232, 'growl'], [240, 'soul'], [262, 'soul'], [284, 'soul'], [306, 'clang'], [309, 'shatter'], [326, 'ignite'], [348, 'title']],
    poses: [[0, 'roar'], [22, 'w:butt'], [31, 'x:butt'], [44, 'pullUp'], [58, 'pullDown'], [70, 'pullUp'], [84, 'pullDown'], [96, 'pullUp'], [110, 'pullDown'], [122, 'pullUp'], [136, 'pullDown'], [160, 'stampUp'], [175, 'stampDown'], [186, 'stampUp'], [199, 'stampDown'], [226, 'x:palms'], [300, 'squeezeB'], [326, 'pullUp'], [352, 'proud']],
    hurt: [[0, 'dazed'], [32, 'gut'], [44, 'fly'], [62, 'lie'], [70, 'fly'], [88, 'lie'], [96, 'fly'], [114, 'lie'], [122, 'fly'], [140, 'lie'], [176, 'lie'], [226, 'hang']], path: [[0, 3.3, 0, 0], [16, 3.3, 0, 0], [30, 1.2, 0, 0], [150, 1.2, 0, 0], [172, 0.9, 0, 0], [206, 0.9, 0, 0], [226, 1.7, 0, 0]], fall: [[0, 0, 0], [44, 0, 0.3], [53, -0.6, 2.6], [62, 0.9, 0], [79, -0.9, 2.8], [88, -1.9, 0], [105, 0, 3], [114, 0.9, 0], [131, 0, 3.3], [140, 0.5, 0], [214, 0.5, 0], [232, 0.5, 1.2], [310, 0.5, 1.4]],
    shots: [[0, 'w', -0.5, 1.2], [22, 'both', 0.35, 0.9], [44, 'both', 0.6, 1.1], [96, 'both', -0.5, 1.0], [150, 'w', 0.45, 1.0], [176, 'both', 0.4, 0.8], [226, 'both', -0.3, 1.0], [262, 'l', 0.5, 1.25], [298, 'w', -0.35, 0.95], [312, 'both', 0.4, 1.1]] },
};
// Smoothly reads a list of [t, a, b, ...] keys at time t
export function track(keys, t) {
  let i = 0; while (i < keys.length - 1 && keys[i + 1][0] <= t) i++; const a = keys[i], b = keys[i + 1]; if (!b) return a.slice(1);
  const k = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))), s = k * k * (3 - 2 * k); return a.slice(1).map((v, n) => v + (b[n + 1] - v) * s);
}
export const stepAt = (keys, t) => { let i = 0; while (i < keys.length - 1 && keys[i + 1][0] <= t) i++; return keys[i]; };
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
