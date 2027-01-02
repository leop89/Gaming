// The sixteen kinds of shop, and the sheet of pictures that the windows in facades.js look into. Painted once, when the game loads.
import * as THREE from 'three';
import { isTouch } from './touch.js';
import { WALLS } from './shop_walls.js';
import { FRONTS } from './shop_windows.js';
import { W, WALL, FRONT, g, paintOn, reseed } from './shop_brushes.js';

export const SHOPS = [
  'DELI',
  'PHARMACY',
  'BAGELS',
  'PIZZA',
  'COFFEE',
  'JEWELERS',
  'BOUTIQUE',
  'BOOKS',
  'SHOES',
  'GIFTS',
  'HOTEL',
  'DINER',
  'FLOWERS',
  'BAKERY',
  'ELECTRONICS',
  'WATCHES',
];
/** Which shop is where: its number along the street and the side of the street. facades.js works out the same number in the shader. */
export const shopAt = (n, side) => (((n * 5 + (side > 0 ? 5 : 9)) % 16) + 16) % 16;

let pictures = null;
/** One tall sheet: left half the back walls, right half the window displays, one row per shop. */
export function shopPictures() {
  if (pictures) return pictures;
  const k = isTouch() ? 0.5 : 1,
    CW = 1024 * k,
    CH = 256 * k,
    c = document.createElement('canvas');
  c.width = CW * 2;
  c.height = CH * 16;
  paintOn(c.getContext('2d'));
  const paint = (list, col, tall) =>
    list.forEach((draw, i) => {
      reseed(1 + i * 7919 + col * 104729);
      g.save();
      g.beginPath();
      g.rect(col * CW, i * CH, CW, CH);
      g.clip();
      g.setTransform(CW / W, 0, 0, -CH / tall, col * CW, (i + 1) * CH);
      draw();
      g.restore();
    });
  paint(WALLS, 0, WALL);
  paint(FRONTS, 1, FRONT);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.premultiplyAlpha = false;
  paintOn(null);
  return (pictures = t);
}
