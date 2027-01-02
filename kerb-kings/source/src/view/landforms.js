// The lie of the land for each kind of place. Given a spot and how far it is from the road, returns height, shore distance and paving.
import { smooth } from '../sim/track.js';
import { fbm } from './land.js';
const ridge = (x, z, n = 4) => 1 - Math.abs(fbm(x, z, n) * 2 - 1);
export const FORMS = {
  island: (x, z, d, b) => { const e = 62 - d + (fbm(x * 0.012, z * 0.012) - 0.5) * 46; return { h: e > 0 ? Math.min(b, 1 + e * 0.11) + (fbm(x * 0.03, z * 0.03) - 0.45) * 2.4 * smooth(e / 40) : -Math.min(14, 0.6 - e * 0.10), e }; },
  hills: (x, z, d, b) => ({ h: b + (fbm(x * 0.011, z * 0.011) - 0.45) * 26 * smooth((d - 14) / 90) + 46 * smooth((d - 190) / 300) * fbm(x * 0.005, z * 0.005), e: 60 }),
  plain: (x, z, d, b) => ({ h: b - 0.4 + (fbm(x * 0.02, z * 0.02) - 0.5) * 2 * smooth((d - 40) / 60) + 60 * smooth((d - 420) / 500) * fbm(x * 0.004, z * 0.004), e: 60 }),
  alps: (x, z, d, b) => { const k = smooth((d - 22) / 190), r = ridge(x * 0.0068 + 3, z * 0.0068, 4); return { h: b * (1 - k * 0.25) + k * (34 + 118 * r * r * (0.6 + 0.6 * fbm(x * 0.004, z * 0.004))) + 130 * smooth((d - 210) / 420) * r + (fbm(x * 0.03, z * 0.03) - 0.5) * 5, e: 60 }; },
  mesa: (x, z, d, b) => { const q = fbm(x * 0.0085 + 11, z * 0.0085 + 2, 4), t = smooth((q - 0.50) / 0.035) * 30 + smooth((q - 0.58) / 0.03) * 26 + smooth((q - 0.655) / 0.025) * 24; return { h: b + t * smooth((d - 26) / 26) + (fbm(x * 0.03, z * 0.03) - 0.5) * 3 + 14 * smooth((d - 260) / 300), e: 60 }; },
  city: (x, z, d, b) => ({ h: b - 0.3 + 0 * d, e: 60, pave: 1 }),
  jungle: (x, z, d, b) => ({ h: b + (fbm(x * 0.014, z * 0.014) - 0.42) * 34 * smooth((d - 16) / 70) + 90 * smooth((d - 170) / 330) * ridge(x * 0.006, z * 0.006, 3), e: 60 }),
  gloom: (x, z, d, b) => ({ h: b + (fbm(x * 0.013, z * 0.013) - 0.45) * 22 * smooth((d - 16) / 70) + 60 * smooth((d - 210) / 330) * ridge(x * 0.006, z * 0.006, 3), e: 60 }),
  volcano: (x, z, d, b) => { const R = Math.hypot(x + 20, z + 190), cone = Math.max(0, 128 - R) * 1.05, rim = R < 20 ? cone - (20 - R) * 3.2 : cone, e = 120 - d + (fbm(x * 0.012, z * 0.012) - 0.5) * 60; const lump = (ridge(x * 0.02, z * 0.02, 3) - 0.5) * 9 * smooth((d - 15) / 40); return { h: e > 0 || R < 130 ? Math.max(b * smooth((e + 10) / 40) + lump, rim * smooth((d - 20) / 30) + Math.min(b, 12)) : -Math.min(8, 0.8 - e * 0.08) + 70 * smooth((d - 480) / 300) * ridge(x * 0.006, z * 0.006, 3), e: R < 130 ? 60 : e }; },
  table: (x, z, d, b) => { const k = smooth((d - 16) / 60), w = fbm(x * 0.009, z * 0.009); return { h: b * (1 - 0.5 * smooth((d - 120) / 300)) + (Math.sin(x * 0.045 + w * 9) * Math.sin(z * 0.038 + w * 7) * 2.6 + (w - 0.45) * 12) * k, e: 60 }; }, // a rumpled tablecloth
  none: () => ({ h: -400, e: -60 }),
};
