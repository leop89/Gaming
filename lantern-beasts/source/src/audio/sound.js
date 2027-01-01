// Every effect is synthesised here; only the voices are recordings (voice.js). Impacts are built from layers:
// a crack, a body, a deep thump and debris, so the same punch never sounds quite the same twice.
import { Music } from './music.js'; import { bank } from './bank.js'; import { TRIM } from './trim.js'; import { Voice } from './voice.js';
export class Sound {
  constructor() { this.ctx = null; this.vol = 0.8; this.mus = 0.6; this.last = {}; this.loops = {}; this.count = {}; this.voice = new Voice(this); }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; this.wire(new C()); if (this.want) this.room(this.want); this.place(); this.voice.load(['caller', ...(this.cast || [])]); this.music = new Music(this.ctx, this.musicBus, this.noise, this.rev, this.duckBus);
  }
  // Mixer: effects and music each have a bus; big hits push the music down for a moment
  wire(c) {
    this.ctx = c; const G = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    this.master = G(1, c.destination); const lim = c.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 4; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.12; // A soft ceiling for the spikes too short for the limiter to catch
    const top = c.createWaveShaper(), half = G(0.5, top), cap = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i / 1024 - 1) * 2, m = Math.abs(x); cap[i] = Math.sign(x) * (m < 0.75 ? m : 0.75 + 0.2 * Math.tanh((m - 0.75) / 0.2)); } top.curve = cap; top.connect(this.master); lim.connect(half);
    // Effects run twice: once clean, once crushed hard underneath, which is what makes a punch feel heavy
    const EQ = (type, f, g, to) => { const q = c.createBiquadFilter(); q.type = type; q.frequency.value = f; q.Q.value = 0.8; q.gain.value = g; q.connect(to); return q; }, tone = EQ('lowshelf', 95, 3.5, EQ('peaking', 380, -2.5, EQ('peaking', 3600, 2, lim))), crush = c.createDynamicsCompressor(); crush.threshold.value = -34; crush.ratio.value = 16; crush.knee.value = 6; crush.attack.value = 0.006; crush.release.value = 0.16; crush.connect(G(0.3, tone));
    this.fx = G(0.66, tone); this.fx.connect(crush); this.talk = G(0.95, lim); this.duckBus = G(1, lim); this.musicBus = G(1, this.duckBus);
    const cv = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 3.4) * 0.8; } this.curve = cv; this.trim = 1;
    const n = c.sampleRate * 2, b = (this.noise = c.createBuffer(1, n, c.sampleRate)), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.lim = lim; this.rev = c.createConvolver(); this.room('terrace'); this.rev.connect(G(0.3, lim)); this.volume(this.vol, this.mus);
  }
  // Each battlefield has its own echo: [seconds, brightness, early slaps in ms, strength]
  room(id) {
    const c = this.ctx; if (!c) { this.want = id; return; } if (this.roomId === id) return; this.roomId = id; const [secs, air, slaps, amt] = { terrace: [2.1, 0.5, [23, 41, 67, 103], 1], harbour: [1.5, 0.34, [61, 128, 197], 0.8], chapel: [3.6, 0.62, [17, 29, 43, 59, 83], 1.15], pit: [2.8, 0.26, [12, 21, 37, 52], 1.2] }[id] || [2.1, 0.5, [23, 41, 67], 1];
    const len = Math.floor(c.sampleRate * secs), rv = c.createBuffer(2, len, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const x = rv.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const t = i / len; lp += ((Math.random() * 2 - 1) - lp) * (air - air * 0.8 * t); x[i] = lp * (1 - t) ** 3.6 * 0.8 * amt; } slaps.forEach((ms, n) => (x[Math.floor(((ms + ch * 7) / 1000) * c.sampleRate)] += (0.5 * amt) / (1 + n * 0.5))); } this.rev.buffer = rv;
  }
  // A fresh overdrive for each sound, so each can sit at its own level
  get dirt() { const w = this.ctx.createWaveShaper(), g = this.ctx.createGain(); w.curve = this.curve; w.oversample = '2x'; g.gain.value = this.trim; w.connect(g); g.connect(this.fx); return w; }
  volume(v, m) { this.vol = v; this.mus = m; if (!this.ctx) return; const t = this.ctx.currentTime; this.master.gain.setTargetAtTime(v * v, t, 0.03); this.musicBus.gain.setTargetAtTime(m * m * 0.95, t, 0.05); }
  suspend(on) { if (this.ctx) on ? this.ctx.suspend() : this.ctx.resume(); }
  duck(k, s = 0.5) { if (!this.ctx) return; const g = this.duckBus.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(1 - k, t, 0.012); g.setTargetAtTime(1, t + s * 0.35, s * 0.4); }
  out(pan = 0, wet = 0.3) { const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, pan)); const lv = this.ctx.createGain(); lv.gain.value = this.trim; p.connect(lv); lv.connect(this.fx); if (wet) { const g = this.ctx.createGain(); g.gain.value = wet; lv.connect(g); g.connect(this.rev); } return p; }
  play(name, pan = 0, k = 1, big = 0, who = '') {
    this.count[name] = (this.count[name] || 0) + 1; const c = this.ctx; if (!c || (c.state !== 'running' && !this.offline)) return;
    const now = c.currentTime, gap = { step: 0.05, burst: 0.03, beamhit: 0.05, mash: 0.03, quick: 0.03 }[name] ?? 0.02; if (!this.offline && now - (this.last[name] ?? -1) < gap) return; this.last[name] = now; const f = bank[name]; if (!f) return; this.trim = 10 ** ((TRIM[`${name}:${who}`] ?? TRIM[name] ?? 0) / 20); f(this, pan, k, big, who); this.trim = 1;
  }
  hold(name, on, pan = 0) {
    if (!this.ctx) return; let l = this.loops[name];
    if (on && !l) { const c = this.ctx, g = c.createGain(), p = c.createStereoPanner(), os = [98, 98.7, 147.2, 196.5].map((f, i) => { const o = c.createOscillator(); o.type = i < 2 ? 'sawtooth' : 'triangle'; o.frequency.value = f; return o; }), s = c.createBufferSource(), f = c.createBiquadFilter(), lp = c.createBiquadFilter(), ng = c.createGain(), tr = c.createOscillator(), tg = c.createGain(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 300; lp.Q.value = 3; s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.4; ng.gain.value = 0.4; tr.frequency.value = 9; tg.gain.value = 0.03; os.forEach((o) => { o.connect(lp); o.start(); }); lp.connect(g); s.connect(f); f.connect(ng); ng.connect(g); tr.connect(tg); tg.connect(g.gain); g.connect(p); p.connect(this.fx); s.start(); tr.start(); l = this.loops[name] = { g, p, os, f, lp, tr, on: false }; }
    if (!l) return; const t = this.ctx.currentTime; l.p.pan.setTargetAtTime(pan * 0.7, t, 0.05); if (l.on === on) return; l.on = on;
    l.g.gain.setTargetAtTime(on ? 0.1 : 0, t, on ? 0.12 : 0.05); l.os.forEach((o, i) => o.frequency.setTargetAtTime([98, 98.7, 147.2, 196.5][i] * (on ? 2 : 1), t, on ? 1.1 : 0.05)); l.lp.frequency.setTargetAtTime(on ? 2400 : 300, t, on ? 1.2 : 0.05); l.f.frequency.setTargetAtTime(on ? 3000 : 800, t, 1); l.tr.frequency.setTargetAtTime(on ? 19 : 9, t, 1);
  }
  place() {
    const c = this.ctx, mk = (type, f, q, vol, rate, depth) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = this.noise; s.loop = true; s.playbackRate.value = 0.8 + Math.random() * 0.3; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = vol; l.frequency.value = rate; lg.gain.value = depth; l.connect(lg); lg.connect(g.gain); s.connect(fl); fl.connect(g); g.connect(this.fx); s.start(0, Math.random()); l.start(); };
    mk('lowpass', 340, 0.6, 0.05, 0.07, 0.022); mk('bandpass', 420, 2.2, 0.03, 0.31, 0.01); mk('bandpass', 690, 3, 0.02, 0.47, 0.009); mk('bandpass', 1050, 3.5, 0.011, 0.73, 0.005);
    const cr = c.createOscillator(), am = c.createOscillator(), ag = c.createGain(), g = c.createGain(), sl = c.createOscillator(), sg = c.createGain(); cr.frequency.value = 4150; am.type = 'square'; am.frequency.value = 23; ag.gain.value = 0.0022; g.gain.value = 0.0022; sl.frequency.value = 0.37; sg.gain.value = 0.0016; am.connect(ag); ag.connect(g.gain); sl.connect(sg); sg.connect(g.gain); cr.connect(g); g.connect(this.fx); cr.start(); am.start(); sl.start();
  }
  // Which sound belongs to which event in a fight
  on(e, fight, panOf) {
    const f = fight.f[e.who], pan = f ? panOf(f.p) : 0, big = f ? Math.min(1, Math.max(0, f.def.height - 1.6)) : 0, id = f?.def.id, P = (n, k = 1, w = id) => this.play(n, pan, k, big, w);
    switch (e.type) {
      case 'hit': { const heavy = e.kind === 'heavy' || e.launch; P(e.kind === 'beam' ? 'beamhit' : heavy ? 'heavy' : e.kind === 'blast' ? 'burst' : 'quick', heavy ? Math.min(1.25, 0.85 + e.dmg / 160) : 0.8 + Math.min(0.3, e.combo * 0.03)); if (heavy) { this.duck(0.45); P('hurt'); } else if (e.kind !== 'beam' && Math.random() < 0.3) P('hurt', 0.6); if (e.launch && e.combo > 4) this.play('cheer', 0, 0.6); break; }
      case 'swing': { const lite = ['q1', 'q2', 'q3', 'a1', 'a2', 'rush'].includes(e.move); P(lite ? 'whoosh' : 'bigwhoosh'); if (!lite || Math.random() < 0.35) P('effort', lite ? 0.55 : 0.95); break; }
      case 'taunt': P('roar', 1); break; case 'signature': P('roar', 0.9); P('charge', 0.6); break; case 'beat': P('whoosh', 1.1); if (e.last) P('roar'); break; case 'guarded': P('guard'); break; case 'guardBreak': P('break'); this.play('gasp', 0, 0.8); break; case 'blink': P('blink'); if (e.answer) this.play('cheer', 0, 0.6); break; case 'jump': P('jump'); break; case 'land': P('land', 0.7 + big * 0.5); break; case 'slam': P('slam', Math.min(1.1, 0.4 + e.speed / 18)); if (e.speed > 9) this.duck(0.3); break; case 'dash': P('dash'); break; case 'shoot': P('shoot'); break; case 'burst': this.play('burst', panOf(e.at), 0.6); break;
      case 'beamCharge': P('charge'); break; case 'beamFire': P('beam'); P('roar'); this.duck(0.55, 1.4); break; case 'clash': P('clash'); this.play('gasp'); this.duck(0.5, 1); break; case 'clashEnd': P('clash'); this.play('cheer'); break; case 'mash': P('mash'); break; case 'kindle': P(e.tier === 2 ? 'ascend' : 'kindle'); this.duck(0.6, 1.3); break; case 'sway': case 'run': case 'evade': case 'crash': P(e.type); break; case 'special': P('effort', 1.2); P('charge', 0.5); break; case 'cast': P('cast'); break; case 'warn': this.play('warn'); break; case 'strike': this.play('s_' + e.hazard, panOf(e.at)); this.duck(0.25); break; case 'burned': P('burned'); break; case 'pillar': this.play('pillar', panOf(e.at)); break; case 'fieldBreak': this.play('fbreak'); break; case 'shock': P('roar', 1.1); this.play('cheer'); break; case 'kindleEnd': P('dim'); break; case 'glowFull': if (!f.fullOnce || fight.frame - f.fullOnce > 240) P('full'); f.fullOnce = fight.frame; break; case 'denied': P('no'); break; case 'named': this.play('named'); break;
      case 'gift': this.play('toss', panOf(e.g)); break; case 'pickup': P(e.g.kind); break; case 'ward': P('ward'); break; case 'recover': P('recover'); break; case 'ready': this.play('drum'); break; case 'go': this.play('gong'); this.play('cheer'); break; case 'tick': this.play('tick'); break;
      case 'ko': case 'closed': this.play('gong'); this.play('cheer', 0, 1.2); break; case 'timeUp': this.play('gong'); break; case 'dazed': P('dazed'); this.play('gasp', 0, 1.2); this.duck(0.8, 1.6); break; case 'finisher': P('roar', 1.1); this.play('finstart'); break; case 'mercy': this.play('mercy'); break; case 'cue': P('f_' + e.cue); break;
    }
  }
}
