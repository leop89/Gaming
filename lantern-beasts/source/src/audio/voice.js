// Plays recorded lines: finds the clip in the pack, decodes it once, and puts it in the arena with everything else.
const RATE = 6000; // bytes a second at 48 kbit/s
export class Voice {
  constructor(sound) { this.s = sound; this.vol = 0.9; this.ready = {}; this.now = null; this.count = {}; try { this.map = JSON.parse(document.getElementById('voicemap').textContent); } catch { this.map = {}; } }
  length(id) { const m = this.map[id]; return m ? m[1] / RATE : 0; }
  bytes(id) { const m = this.map[id]; if (!m) return null; if (!this.raw) { const t = atob(document.getElementById('voices').textContent), b = (this.raw = new Uint8Array(t.length)); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); } return this.raw.slice(m[0], m[0] + m[1]).buffer; }
  // Decoding takes a moment, so a fight's voices are made ready before it starts
  load(who) { const c = this.s.ctx; if (!c) return Promise.resolve(); return Promise.all(Object.keys(this.map).filter((k) => who.some((w) => k.startsWith(w + '_'))).map((id) => (this.ready[id] ||= c.decodeAudioData(this.bytes(id)).then((b) => (this.ready[id] = b)).catch(() => (this.ready[id] = null))))); }
  source(id, pan, wet, rate = 1, gain = 1) {
    const c = this.s.ctx, b = this.ready[id]; if (!c || !b || b.then || (c.state !== 'running' && !this.s.offline)) return null; const x = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(), w = c.createGain();
    x.buffer = b; x.playbackRate.value = rate; g.gain.value = gain; p.pan.value = Math.max(-0.6, Math.min(0.6, pan)); w.gain.value = wet; x.connect(g); g.connect(p); p.connect(this.s.talk); p.connect(w); w.connect(this.s.rev); x.start(); return { x, g };
  }
  // One speaker at a time. A more important line cuts a lesser one off; a lesser one gives way
  say(id, pan = 0, rank = 1) {
    const t = performance.now() / 1000; if (this.now && t < this.now.end && rank <= this.now.rank) return 0; this.hush(); const len = this.length(id); if (!len) return 0; this.count[id] = (this.count[id] || 0) + 1; this.now = { end: t + len, rank }; const big = id.startsWith('caller') || id.startsWith('harrow');
    if (this.vol > 0) { const q = this.source(id, pan, big ? 0.5 : 0.24, 1, this.vol * 1.25); if (q) { this.now.q = q; this.s.duck(0.55, len * 1.6); } } return len;
  }
  grunt(id, pan, gain, rate) { if (this.vol > 0 && !(this.now && performance.now() / 1000 < this.now.end)) return this.source(id, pan, 0.28, rate * (0.95 + Math.random() * 0.1), gain * this.vol); }
  hush() { const q = this.now?.q; if (q && this.s.ctx) { q.g.gain.setTargetAtTime(0, this.s.ctx.currentTime, 0.025); q.x.stop(this.s.ctx.currentTime + 0.15); } this.now = null; }
}
