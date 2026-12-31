// The display during a fight. Only touches the page when a value really changes.
import { FIGHT, GIFTS, COMBOS } from '../config.js'; import { keyName } from '../input.js'; import { ROSTER } from '../roster.js'; import { comboKeys } from './menus.js';
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
export class Hud {
  constructor(root) { this.root = root; this.el = null; }
  show(fight, portraits, names, opts) {
    this.hide(); this.o = opts; this.pics = portraits; this.v = {}; this.lag = [1, 1]; const side = (f, c, n) => `<div class="side ${c}" style="--c:${f.def.hex}"><img alt="" src="${portraits[f.def.id]}"><div class="nm"><span>${f.def.name}</span><em>${n}</em></div><div class="hp"><i class="lag"></i><i class="v"></i></div><div class="gl">${'<span><i></i></span>'.repeat(5)}<em></em></div></div>`;
    this.el = el(`<div id="hud">${side(fight.f[0], 'l', names[0])}${side(fight.f[1], 'r', names[1])}<div id="clock"></div><div class="combo l"></div><div class="combo r"></div><div id="shout"></div><div id="tip"></div><div id="tug" style="--a:${fight.f[0].def.hex};--b:${fight.f[1].def.hex}"><i></i></div><div id="fps"></div></div>`); this.root.append(this.el); const q = (s) => this.el.querySelector(s); this.side = ['.l', '.r'].map((c) => { const s = q('.side' + c); return { hp: s.querySelector('.hp'), v: s.querySelector('.v'), lag: s.querySelector('.lag'), gl: s.querySelector('.gl'), g: [...s.querySelectorAll('.gl i')], gt: s.querySelector('.gl em'), combo: q('.combo' + c) }; }); this.clock = q('#clock'); this.sh = q('#shout'); this.tip = q('#tip'); this.tug = q('#tug'); this.fpsEl = q('#fps'); this.tipT = 0; this.comboT = [0, 0]; this.best = [0, 0];
  }
  hide() { this.el?.remove(); this.el = null; }
  put(k, v, f) { if (this.v[k] !== v) { this.v[k] = v; f(v); } }
  update(fight, dt, fps) {
    if (!this.el) return; fight.f.forEach((f, i) => { const s = this.side[i], r = f.hp / f.def.hp; this.lag[i] = f.st === 'stun' || f.st === 'air' ? Math.max(this.lag[i], r) : Math.max(r, this.lag[i] - dt * 0.55); this.put('h' + i, r.toFixed(3), (v) => { s.v.style.transform = `scaleX(${v})`; s.hp.classList.toggle('low', r < 0.25); }); this.put('l' + i, this.lag[i].toFixed(3), (v) => (s.lag.style.transform = `scaleX(${v})`)); s.g.forEach((g, k) => this.put(`g${i}${k}`, Math.max(0, Math.min(1, (f.glow - k * 20) / 20)).toFixed(2), (v) => (g.style.transform = `scaleY(${v})`)));
      const full = f.glow >= FIGHT.maxGlow - 0.5; this.put('gt' + i, f.kindled > 0 ? 'Kindled' : full ? 'Ready to Kindle' : f.boost > 0 ? 'Pepper' : '', (v) => { s.gt.textContent = v; s.gl.classList.toggle('lit', !!v); });
      if (f.combo > 1) { this.comboT[i] = 0.9; this.put('c' + i, `${f.combo}|${Math.round(f.comboDmg)}`, () => (s.combo.innerHTML = `${f.combo} hits<small>${Math.round(f.comboDmg)} damage</small>`)); } this.comboT[i] -= dt; this.put('co' + i, this.comboT[i] > 0, (v) => s.combo.classList.toggle('on', v)); });
    this.put('t', fight.opts.endless ? '' : Math.ceil(fight.time), (v) => { this.clock.textContent = v; this.clock.classList.toggle('hurry', v !== '' && v <= 10); }); this.put('tug', !!fight.clash, (v) => (this.tug.style.display = v ? 'block' : 'none')); if (fight.clash) this.tug.firstChild.style.width = 50 + fight.clash.pos * 50 + '%';
    if (this.tipT > 0 && (this.tipT -= dt) <= 0) this.tip.classList.remove('on'); this.put('fps', this.o.showFps ? fps + ' frames a second' : '', (v) => (this.fpsEl.textContent = v));
  }
  // A slash of picture across the screen when somebody lets go of something big
  cut(f, title, portrait) { if (!this.el) return; this.el.querySelector('.cut')?.remove(); const d = el(`<div class="cut ${f.index ? 'r' : ''}" style="--c:${f.def.hex}"><img alt="" src="${portrait}"><b>${title}</b></div>`); this.el.append(d); setTimeout(() => d.remove(), 1050); }
  shout(t) { if (!this.el) return; this.sh.textContent = t; this.sh.classList.remove('on'); void this.sh.offsetWidth; this.sh.classList.add('on'); }
  say(html, s = 3, big = false) { if (!this.el) return; this.tip.innerHTML = html; this.tip.className = 'on' + (big ? ' big' : ''); this.tipT = s; }
  on(e, fight, me) { const w = fight.f[e.who], big = { beamCharge: w?.def.beam, signature: w?.def.rush, kindle: 'Kindle' }[e.type]; if (big) this.cut(w, big, this.pics[w.def.id]); if (e.type === 'ready') this.shout('Ready'); if (e.type === 'go') this.shout('Fight!'); if (e.type === 'ko') this.shout('Knockout'); if (e.type === 'timeUp') this.shout('Time'); if (e.type === 'named' && (e.who === 0 || me === 'both')) this.say(`<b>${e.name}!</b>`, 1.5, true); if (e.type === 'denied' && this.el && (e.who === 0 || me === 'both')) { const g = this.side[e.who].gl; g.classList.remove('no'); void g.offsetWidth; g.classList.add('no'); this.say({ beam: 'The beam needs two lit lanterns', blast: 'Not enough glow', kindle: 'Kindle needs all five lanterns lit' }[e.what], 1.3); } if (e.type === 'pickup') { const g = GIFTS[e.g.kind]; this.say(`<b>${g.name}</b> ${g.text}`, 2.4); } }
}
// The first fight teaches one thing at a time and moves on as soon as it has been done
export class Coach {
  constructor(hud, label) { const k = (a) => (label(a) ? `<kbd>${label(a)}</kbd>` : ''); this.hud = hud; this.i = 0; this.t = 0; this.done = 0; this.steps = () => [[`Move with ${k('left')} ${k('right')}`, (e, f) => Math.hypot(f.v.x, f.v.z) > 2], [`Strike with ${k('quick')} and keep pressing: the whole combo comes out`, (e, f) => e.some((x) => x.type === 'hit' && x.by === 0 && x.combo > 3)], [`${k('heavy')} hits hard and breaks a guard`, (e) => e.some((x) => x.type === 'swing' && x.who === 0 && ['heavy', 'smash', 'lift', 'sweep', 'spike'].includes(x.move))], [`Hold ${k('guard')} to guard`, (e, f) => f.st === 'guard'], [`Hold ${k('gather')} to gather glow, the lanterns under your health`, (e, f) => f.st === 'gather' && f.t > 25], [`Two lanterns lit? ${k('beam')} fires your beam`, (e) => e.some((x) => x.type === 'beamFire' && x.who === 0)], [`Double-tap ${k('left')} ${k('right')} to dash`, (e) => e.some((x) => x.type === 'dash' && x.who === 0)], [`Knocked into the air? ${k('jump')} lands you on your feet`, (e) => e.some((x) => x.type === 'recover' && x.who === 0)], [`All five lanterns lit? ${k('kindle')} makes you Kindle`, (e) => e.some((x) => x.type === 'kindle' && x.who === 0)]]; }
  update(events, fight, dt) { const steps = this.steps(); if (this.i >= steps.length || fight.phase !== 'fight') return; const [html, ok] = steps[this.i]; this.t += dt; if (this.done) { if ((this.done -= dt) <= 0) { this.done = 0; this.i++; this.t = 0; } return; } this.hud.say(html, 0.6); if (ok(events, fight.f[0]) && this.t > 0.7) this.done = 0.55; else if (this.t > 14) { this.i++; this.t = 0; } }
}
// Practice: shows one combo at a time and ticks off each part as it lands
export class Trainer {
  constructor(hud, key) { this.hud = hud; this.key = key; this.i = 0; this.wait = 0; this.el = document.createElement('div'); this.el.id = 'train'; hud.el.append(this.el); this.draw(); }
  draw() { const c = COMBOS[this.i]; this.el.innerHTML = `<small>Combo ${this.i + 1} of ${COMBOS.length}</small><h3>${c.name}</h3><div>${comboKeys(c, this.key)}</div>`; this.parts = c.path.split(' ').length; }
  update(events, fight, dt) {
    const f = fight.f[0]; if (f.glow < 60) f.glow = 60;
    if (this.wait > 0) { if ((this.wait -= dt) <= 0) { this.i = (this.i + 1) % COMBOS.length; this.el.classList.remove('done'); this.draw(); } return; }
    if (events.some((e) => e.type === 'named' && e.who === 0 && e.name === COMBOS[this.i].name)) { this.wait = 1.6; this.el.classList.add('done'); }
  }
  skip() { this.i = (this.i + 1) % COMBOS.length; this.wait = 0; this.el.classList.remove('done'); this.draw(); }
}
