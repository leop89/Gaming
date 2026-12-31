// Original festival music in D minor pentatonic, played live by a small sequencer.
// heat 0 = menu plucks; 1 = fight drums; 2 = both fighters worn down; everything glides between.
const SC = [0, 3, 5, 7, 10], hz = (d, o = 0) => 146.83 * 2 ** ((SC[((d % 5) + 5) % 5] + 12 * (Math.floor(d / 5) + o)) / 12);
const A = [0, null, 2, null, 4, 3, null, 2, 5, null, 4, null, 2, null, 1, null], Bm = [7, null, 5, 4, null, 5, null, 2, 4, null, 3, null, 2, 1, null, 0], C = [4, 4, null, 5, 7, null, 5, null, 8, null, 7, 5, null, 4, null, 5], ROOT = [0, 0, -1, -1, -2, -2, 1, -1];
const DRUM = ['X..x..X.x.X...x.', 'X..x..X.x.X.xxx.'], HAT = '..h...h...h..hh.';
export class Music {
  constructor(ctx, bus, noise, rev) { this.c = ctx; this.bus = bus; this.noise = noise; this.rev = rev; this.step = 0; this.next = ctx.currentTime + 0.15; this.heat = 0; this.want = 0; this.duck = 1; this.g = ctx.createGain(); this.g.connect(bus); const w = ctx.createGain(); w.gain.value = 0.35; this.g.connect(w); w.connect(rev); this.timer = setInterval(() => this.run(), 40); }
  run() { const c = this.c; if (c.state !== 'running') return; if (this.next < c.currentTime - 0.4) this.next = c.currentTime + 0.05; while (this.next < c.currentTime + 0.16) { this.heat += (this.want - this.heat) * 0.09; this.tick(this.step++, this.next); this.next += 60 / (92 + this.heat * 22) / 4; } }
  env(o, t, v, d, a = 0.004) { const g = this.c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(this.g); }
  pluck(f, t, v, d = 0.7) { for (const [m, k, ty] of [[1, 1, 'triangle'], [2.003, 0.32, 'sine'], [3.01, 0.13, 'sine']]) { const o = this.c.createOscillator(); o.type = ty; o.frequency.setValueAtTime(f * m * 1.012, t); o.frequency.exponentialRampToValueAtTime(f * m, t + 0.04); this.env(o, t, v * k, d / m); o.start(t); o.stop(t + d + 0.05); } }
  flute(f, t, v, d) { const o = this.c.createOscillator(), l = this.c.createOscillator(), lg = this.c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * 0.97, t); o.frequency.linearRampToValueAtTime(f, t + 0.06); l.frequency.value = 5.4; lg.gain.value = f * 0.007; l.connect(lg); lg.connect(o.frequency); this.env(o, t, v, d, 0.05); o.start(t); l.start(t); o.stop(t + d + 0.05); l.stop(t + d + 0.05); }
  skin(t, v, f) { const o = this.c.createOscillator(); o.frequency.setValueAtTime(f * 1.9, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.07); this.env(o, t, v, 0.38); o.start(t); o.stop(t + 0.4); this.shh(t, v * 0.35, 900, 0.04); }
  shh(t, v, f, d) { const s = this.c.createBufferSource(), b = this.c.createBiquadFilter(); s.buffer = this.noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 0.8; s.connect(b); this.env(b, t, v, d); s.start(t, Math.random()); s.stop(t + d + 0.02); }
  tick(n, t) {
    const s = n % 16, bar = Math.floor(n / 16), sec = Math.floor(bar / 4) % 6, h = this.heat, mel = [A, Bm, A, C, Bm, C][sec], root = ROOT[bar % 8]; const sw = s % 2 ? 0.014 : 0; t += sw;
    if (mel[s] != null && !(sec === 0 && bar % 4 === 3 && s > 8)) this.pluck(hz(mel[s] + (bar % 4 === 2 ? 1 : 0), 1), t, 0.13 * (0.8 + 0.2 * (s % 4 === 0)), 0.75);
    if (s % 8 === 0 || (h > 0.5 && s % 8 === 6)) { const o = this.c.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(root, -1); this.env(o, t, 0.2, 0.55, 0.01); o.start(t); o.stop(t + 0.6); }
    if (h < 0.5) { if (s === 0 && bar % 2 === 0) this.flute(hz([2, 4, 3, 1][(bar / 2) % 4], 1), t, 0.045, 2.1); if (s === 12) this.shh(t, 0.03, 5200, 0.09); return; }
    const p = DRUM[bar % 4 === 3 ? 1 : 0][s]; if (p === 'X') this.skin(t, 0.42 * Math.min(1, h), 58); if (p === 'x') this.skin(t, 0.23 * Math.min(1, h), 98); if (HAT[s] === 'h') this.shh(t, 0.05, 6500, 0.05);
    if (sec % 2 && s % 8 === 0) this.flute(hz(mel[s] ?? 4, 2), t, 0.04, 0.8); if (h > 1.3) { if (s % 2 === 0) this.pluck(hz(root + (s % 4 ? 5 : 0), 0), t, 0.075, 0.2); if (s % 4 === 2) this.skin(t, 0.15, 140); }
  }
}
