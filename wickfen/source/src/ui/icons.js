// Turns the game's own sprites into small pictures for menus and the display.
import { itemSheet, ITEM_ORDER } from '../art/props.js';
import { creatureSheet } from '../art/creatures.js';
const url = (s, col, row) => { const c = document.createElement('canvas'); c.width = s.w; c.height = s.h; const x = c.getContext('2d'), d = x.createImageData(s.w, s.h); for (let j = 0; j < s.h; j++) for (let i = 0; i < s.w; i++) { const a = ((s.H - 1 - (row * s.h + j)) * s.W + col * s.w + i) * 4, b = (j * s.w + i) * 4; for (let q = 0; q < 4; q++) d.data[b + q] = s.col[a + q]; } x.putImageData(d, 0, 0); return c.toDataURL(); };
export function makeIcons() { const I = {}, it = itemSheet(); ITEM_ORDER.forEach((k, i) => { I[k] = url(it, i, 0); }); for (const k of ['pip', 'blot', 'skitter', 'moth', 'hulk', 'snuffer']) { I[k] = url(creatureSheet(k, 1), 0, 0); I[k + '-'] = url(creatureSheet(k, 0), 0, 0); } return I; }
