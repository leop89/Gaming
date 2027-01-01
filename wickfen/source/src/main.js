// Ties the parts together and runs the clock.
import { createGame, stepGame } from './sim/game.js';
import { Stage } from './view/stage.js';
import { Sound } from './audio.js';
import { Input, touchPads } from './input.js';
import { Hud } from './ui/hud.js';
import { Menus } from './ui/menus.js';
import { makeIcons } from './ui/icons.js';
import { Pace } from './pace.js';
import { Store, cleanSettings, cleanRecords, recordRun, keepFriends, DEFAULTS } from './save.js';
const $ = id => document.getElementById(id), store = new Store(() => localStorage);
class App {
  constructor() { this.settings = cleanSettings(store.get('settings')); this.records = cleanRecords(store.get('records')); this.sound = new Sound(); this.mode = 'load'; this.touch = false; this.guessTouch = matchMedia('(pointer:coarse)').matches; this.fps = 60; this.slow = 0; this.pace = new Pace(); }
  upright() { return this.touch && innerHeight > innerWidth; } // phone held the tall way: hold the game
  first() { return this.settings.view === 'first'; }
  playing() { return this.mode === 'play'; }
  async boot() {
    try { this.stage = new Stage($('view')); } catch { return this.fail(); }
    await this.stage.build((v, t) => { $('loadBar').style.setProperty('--v', v); $('loadText').textContent = t; }); this.input = new Input($('view'), this); touchPads(this, this.input); const icons = makeIcons(); this.hud = new Hud(icons); this.menus = new Menus($('menu'), this, icons); this.auto = this.guessTouch ? 'medium' : 'high'; this.apply(); this.demo(); addEventListener('resize', () => this.stage.resize()); addEventListener('pointerdown', () => this.sound.start(), true); addEventListener('keydown', () => this.sound.start(), true); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.playing()) this.pause(); this.sound.ctx?.suspend?.(); } else this.sound.ctx?.resume?.(); }); addEventListener('blur', () => { if (this.playing() && !this.keepRunning) this.pause(); }); $('view').addEventListener('webglcontextlost', e => { e.preventDefault(); this.fail('The picture stopped working. Reload the page to carry on.'); });
    this.mode = 'menu'; this.menus.only('start'); $('load').remove(); requestAnimationFrame(t => { this.pace.start(t); this.loop(t); });
  }
  fail(t = 'This game needs WebGL, which this browser has switched off or doesn\'t have. Try a current version of Chrome, Edge, Firefox or Safari.') { const l = $('load') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'load' })); l.textContent = t; l.className = 'bad'; this.mode = 'dead'; }
  apply() { const S = this.settings, q = S.quality === 'auto' ? this.auto : S.quality; if (this.stage.qName !== q) { this.stage.scaleRes = 1; this.stage.setQuality(q); } this.stage.noShake = !S.shake; this.stage.wantFp = S.view === 'first' && this.mode !== 'menu'; this.sound.setVolume(S.volume / 100, S.music / 100); $('fps').hidden = !S.showFps; }
  set(k, v) { this.settings[k] = v; if (k === 'quality') this.auto = this.guessTouch ? 'medium' : 'high'; store.set('settings', this.settings); this.apply(); }
  resetSettings() { this.settings = { ...DEFAULTS }; store.set('settings', this.settings); this.apply(); }
  saveRecords() { store.set('records', this.records); }
  choose(touch) { this.touch = touch; document.body.classList.toggle('touch', touch); this.hud.touch = touch; this.sound.start(); this.menus.only('main'); }
  demo() { this.game = createGame({ difficulty: 'easy', seed: 9, demo: true }); this.game.lamps[0].light = 100; this.stage.reset(this.game); }
  play() { this.game = createGame({ difficulty: this.settings.difficulty, seed: Math.floor(Math.random() * 1e9), friends: this.records.friends, friend: this.records.friend, lesson: this.records.runs < 2 }); this.stage.reset(this.game); this.hud.reset(); this.input.clear(); this.input.used = this.records.runs > 1 ? { move: 1, fire: 1, flare: 1, dash: 1, swap: 1 } : {}; this.menus.close(); this.mode = 'play'; document.body.className = (this.touch ? 'touch ' : '') + 'playing'; this.apply(); this.sound.pause(false); $('view').focus(); this.endT = 0; if (this.first() && !this.touch) this.input.lock(); }
  pause() { if (!this.playing() || this.game.over) return; this.mode = 'pause'; this.input.unlock(); this.input.clear(); this.menus.only('pause'); this.sound.pause(true); this.sound.play('back'); }
  resume() { this.menus.close(); this.mode = 'play'; this.apply(); this.sound.pause(false); this.input.clear(); $('view').focus(); if (this.first() && !this.touch) this.input.lock(); }
  toMenu() { keepFriends(this.records, this.game); this.saveRecords(); this.input.unlock(); this.mode = 'menu'; document.body.className = this.touch ? 'touch' : ''; this.sound.danger = 0; this.sound.pause(false); this.demo(); this.apply(); this.menus.only('main'); }
  toggleView() { this.set('view', this.first() ? 'above' : 'first'); this.stage.look.pitch = 0; if (this.first()) { const p = this.game.player; this.stage.look.yaw = Math.atan2(-p.ax, -p.az); if (!this.touch) this.input.lock(); } else this.input.unlock(); this.sound.play('click'); this.hud.toast(this.first() ? 'First person' : '2.5D view'); }
  events() { const g = this.game; for (const e of g.events) { if (this.mode !== 'menu') { this.sound.play(e.type, e, g, this.stage.view.yaw); this.hud.onEvent(e, g); } this.stage.onEvent(e, g); if (e.type === 'befriend' && this.mode === 'play') { keepFriends(this.records, g); this.saveRecords(); } } g.events.length = 0; }
  finish() { this.mode = 'end'; this.input.unlock(); const news = recordRun(this.records, this.game); this.saveRecords(); document.body.classList.remove('playing'); this.menus.only('end', { g: this.game, news }); }
  tick(dt) {
    const g = this.game, o = { menu: this.mode === 'menu', touch: this.touch, fov: this.settings.fov, dim: this.mode === 'pause' };
    if (this.mode === 'play' && this.upright()) { this.input.clear(); this.stage.frame(g, 0, o); return; }
    if (this.mode === 'play') { const live = !g.over; stepGame(g, live ? this.input.read(g, dt) : {}, dt); if (g.over) { this.sound.danger = 0; if ((this.endT += dt) > (g.over === 'dawn' ? 4.5 : 2.2)) this.finish(); } else { const n = g.gloams.filter(e => !e.calm).length, low = g.lamps.some(l => l.light < 40) ? 0.15 : 0, want = g.waveState === 'lull' ? 0.05 : g.gloams.some(e => e.kind === 'snuffer') ? 1 : Math.min(0.85, 0.22 + n * 0.055 + low); this.sound.danger += (want - this.sound.danger) * Math.min(1, dt * 0.8); } }
    else if (this.mode === 'menu' || this.mode === 'end') { if (this.mode === 'menu') { g.waveT = 9; } stepGame(g, {}, dt); }
    this.events(); this.stage.frame(g, this.mode === 'pause' ? 0 : dt, o); if (this.mode === 'play' && !document.hidden) this.hud.update(g, dt, this.stage, { used: this.input.used, touch: this.touch, first: this.first() });
  }
  loop(now) {
    requestAnimationFrame(t => this.loop(t)); if (this.mode === 'dead') return; const ms = this.pace.due(now, this.settings.fps === 'max' ? 0 : 1000 / +this.settings.fps); if (!ms) return; const dt = Math.min(0.1, Math.max(0.001, ms / 1000)); this.tick(dt);
    this.fpsN = (this.fpsN || 0) + 1; if ((this.fpsT = (this.fpsT || 0) + ms / 1000) > 0.5) { this.fps = this.fpsN / this.fpsT; this.fpsT = this.fpsN = 0; if (this.settings.showFps) $('fps').textContent = `${Math.round(this.fps)} FPS`; } this.adapt(dt);
  }
  adapt(dt) { // auto graphics: if the game runs slow for two seconds, ask for less
    if (this.settings.quality !== 'auto' || document.hidden || this.noAdapt) return; const goal = Math.min(60, +this.settings.fps || 60); this.slow = this.fps < goal * 0.86 ? this.slow + dt : Math.max(0, this.slow - dt * 0.5); if (this.slow < 2) return; this.slow = 0; if (this.stage.scaleRes > 0.75) { this.stage.scaleRes -= 0.15; this.stage.resize(); } else if (this.auto !== 'low') { this.auto = this.auto === 'high' ? 'medium' : 'low'; this.apply(); } else if (this.stage.scaleRes > 0.55) { this.stage.scaleRes -= 0.1; this.stage.resize(); }
  }
}
const app = new App(); if (location.hash === '#test') window.wickfen = app; app.boot();
