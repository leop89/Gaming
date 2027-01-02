// Checks every track's shape: wide enough bends, no part too close to another, sane slopes. Draws them all.
import { Track } from '../src/sim/track.js'; import { LEVELS_LIST } from '../src/sim/levels.js'; import fs from 'fs';
let bad = 0, svg = '';
LEVELS_LIST.forEach((L, k) => {
  const t = new Track(L.id); let R = 1e9, at = 0, gap = 1e9, slope = 0, side = 0; for (let i = 0; i < t.n; i++) { const r = 1 / Math.max(1e-6, Math.abs(t.curve[i])); if (r < R) { R = r; at = i * t.step; } side = Math.max(side, Math.abs(t.curve[i]) * Math.max(t.wallL[i], t.wallR[i])); const s = i * t.step; if (s < t.lip - 34 || s > t.land + 4) slope = Math.max(slope, Math.abs(t.y[(i + 1) % t.n] - t.y[i]) / t.step); for (let j = i + 45; j < t.n && t.n - j + i > 45; j += 3) gap = Math.min(gap, Math.hypot(t.x[i] - t.x[j], t.z[i] - t.z[j])); }
  let j = 0; for (let s = t.lip - 46; s < t.land + 24; s += 2) j = Math.max(j, Math.abs(t.get('curve', s))); const ok = R > 26 && gap > 40 && slope < 0.3 && side < 0.75 && (L.id === 'porto' || j < 0.0115); if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${L.id.padEnd(8)} ${t.len.toFixed(0)}m  tightest ${R.toFixed(0)}m at ${at.toFixed(0)}  closest ${gap.toFixed(0)}m  slope ${slope.toFixed(2)}  jump bend ${j.toFixed(4)}  drop ${(t.y[t.wrap(Math.round(t.lip / t.step) - 15)] - t.y[t.wrap(Math.round(t.land / t.step) + 2)]).toFixed(1)}`);
  const X = (k % 4) * 470 + 250, Y = Math.floor(k / 4) * 440 + 230, pt = (i) => `${(X + t.x[i % t.n] * 0.55).toFixed(1)},${(Y + (t.z[i % t.n] + (t.z[200] < 0 ? 180 : -170)) * 0.55).toFixed(1)}`; svg += `<polyline fill="none" stroke="#222" stroke-width="9" points="${Array.from({ length: t.n + 1 }, (_, i) => pt(i)).join(' ')}"/><circle cx="${pt(Math.round(t.lip / t.step)).split(',')[0]}" cy="${pt(Math.round(t.lip / t.step)).split(',')[1]}" r="8" fill="red"/><text x="${X - 60}" y="${Y}" font-size="26">${L.name}</text>`;
});
if (process.argv[2]) fs.writeFileSync(process.argv[2], `<svg xmlns="http://www.w3.org/2000/svg" width="1900" height="1330"><rect width="100%" height="100%" fill="#fff"/>${svg}</svg>`);
if (bad) { console.error(bad + ' tracks need work'); process.exit(1); }
