// Starts everything and moves between menu, driver choice, race and results.
import * as THREE from 'three';
import { Race, theTrack } from './sim/race.js';
import { DT } from './tune.js';
import { ROSTER, byId } from './sim/roster.js';
import { Save } from './save.js';
import { Input } from './input.js';
import { Sound } from './audio/engine.js';
import { Music } from './audio/music.js';
import { buildWorld, QUALITY } from './view/world.js';
import { Post } from './view/post.js';
import { CarView } from './view/carview.js';
import { Props } from './view/props.js';
import { Effects } from './view/effects.js';
import { Life } from './view/life.js';
import { Places } from './view/places.js';
import { Spectacle } from './view/spectacle.js';
import { Stunts } from './view/stunts.js';
import { LEVELS_LIST, levelById } from './sim/levels.js';
import { Podium } from './view/podium.js';
import { Director } from './view/camera.js';
import { portraits } from './view/faces.js';
import { Menus } from './ui/menus.js';
import { Hud } from './ui/hud.js';
import { hear, teach } from './moments.js';
let store = null; try { store = window.localStorage; } catch { store = null; }

class Game {
  constructor() {
    this.save = new Save(store); const R = this.save.records; if (!levelById[R.track]) R.track = 'porto'; this.track = theTrack(R.track); this.sawIntro = new Set(); this.input = new Input(window); this.sound = new Sound(); this.music = new Music(this.sound); this.faces = {}; this.views = []; this.mode = 'load'; this.time = 0; this.acc = 0; this.scale = 1; this.freeze = 0; this.slowFor = 0; this.driver = byId[this.save.records.driver] ? this.save.records.driver : 'zizi';
    const ui = document.getElementById('ui'); this.hud = new Hud(ui, this); this.menus = new Menus(ui, this); this.phone = false; this.input.onKey = (e) => this.key(e); addEventListener('resize', () => this.resize()); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.mode === 'race') this.pause(); this.sound.ctx?.suspend(); } else this.sound.ctx?.resume(); }); addEventListener('pointerdown', () => { if (this.mode === 'intro') this.skip = true; });
  }
  async load() {
    const s = this.save.settings; this.q = { ...QUALITY[s.quality] }; const canvas = document.getElementById('view'); let r; try { r = new THREE.WebGLRenderer({ canvas, powerPreference: 'high-performance', antialias: false }); } catch { throw new Error('Your browser could not start 3D graphics. Try Chrome or Edge, and check that hardware acceleration is on.'); }
    r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.info.autoReset = false; this.r = r; canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.mode = 'lost'; this.menus.error('The graphics card stopped for a moment.'); });
    await Promise.all([600, 800, 900].map((w) => document.fonts.load(`${w > 600 ? 'italic ' : ''}${w} 20px "Barlow Condensed"`))); this.post = new Post(r, this.q); await this.settle(); this.faces = portraits(r, this.models, this.scene.environment); this.change('sound', s.sound); this.change('steer', s.steer); this.demo(); this.resize(); r.compile(this.scene, this.dir.cam); this.frame(0.016); this.curtain(false); this.menus.start(); this.lastT = performance.now(); this.r.setAnimationLoop((t) => this.loop(t));
  }
  // Builds the place for the current track and everything that lives in it.
  async settle() {
    const s = this.save.settings, t = this.track; this.world = await buildWorld(this.r, t, this.q, (p, w) => { document.querySelector('#bar i').style.transform = `scaleX(${p})`; document.querySelector('#load p').textContent = w; }); const w = this.world;
    this.models = { cars: w.cars, folk: w.folk, world: w.world, mats: w.mats }; this.scene = w.scene; this.props = new Props(this.scene, this.models, t); this.fx = new Effects(this.scene, t.id); this.life = new Life(this.scene, this.models, t, this.fx, w.yachts, s.quality === 'low' ? 0.5 : 1); this.places = new Places(this.scene, this.models, t, this.fx, w); this.show = new Spectacle(this.scene, this.models, t, this.fx, w); this.stunts = new Stunts(this.scene, this.models, t, this.fx); this.podium = new Podium(this.scene, t); this.dir = new Director(t, s); this.post.last.uniforms.expo.value = w.look.expo; this.music.tune = w.look.music;
    this.beam = null; if (w.look.night) { const b = this.beam = new THREE.SpotLight(0xffefcf, 620 * w.look.night, 75, 0.56, 0.7, 1.7); this.scene.add(b, b.target); }
  }
  curtain(on, name = '') { // the loading screen
    if (on) { document.getElementById('load')?.remove(); const l = document.createElement('div'); l.id = 'load'; l.innerHTML = `<h2 class="big">${name}</h2><div id="bar"><i></i></div><p role="status">Loading</p>`; document.body.append(l); return; }
    const l = document.getElementById('load'); if (!l) return; l.querySelector('#bar i').style.transform = 'scaleX(1)'; l.style.opacity = 0; setTimeout(() => l.remove(), 520);
  }
  // Swaps one place for another. The old one is cleared away first, so memory use stays the same.
  async enter(id) {
    if (id === this.track.id) return true; if (this.mode === 'load') return false; const old = this.track; this.mode = 'load'; this.menus.show(null); this.hud.show(false); this.sound.hush(); this.curtain(true, levelById[id].name); await new Promise((r) => setTimeout(r, 40)); this.clear(); this.world.free(); this.r.renderLists.dispose(); this.race = null; this.track = theTrack(id);
    try { await this.settle(); } catch (e) { console.warn(e.message); this.track = old; try { await this.settle(); } catch { this.menus.error('The track could not be loaded. Check your connection.'); return false; } this.missed = true; }
    this.save.records.track = this.track.id; this.save.write(); this.demo(); this.resize(); this.r.compile(this.scene, this.dir.cam); this.frame(0.016); this.lastT = performance.now(); this.curtain(false); if (this.music.on) this.music.play(0); return true;
  }
  tracks(trial) { this.trial = trial; if (this.mode !== 'menu') this.demo(); this.menus.tracks(trial, this.track.id); }
  async choose(id, trial) { if (!(await this.enter(id))) return; if (this.missed) { this.missed = false; this.menus.tracks(trial, this.track.id); this.hud.say('No connection'); return; } this.pick(trial); }
  async next() { const i = LEVELS_LIST.findIndex((l) => l.id === this.track.id), trial = this.trial; if (await this.enter(LEVELS_LIST[(i + 1) % LEVELS_LIST.length].id)) this.startRace({ trial }); }
  resize() { if (!this.post) return; const k = Math.min(devicePixelRatio || 1, this.phone ? 1.5 : 2) * this.q.scale, cap = Math.min(1, 2560 / (innerWidth * k)), w = Math.max(320, Math.round(innerWidth * k * cap)), h = Math.max(180, Math.round(innerHeight * k * cap)); this.r.setSize(w, h, false); this.post.size(w, h); this.dir.cam.aspect = innerWidth / innerHeight; this.dir.cam.updateProjectionMatrix(); }
  chooseDevice(d) { this.phone = d === 'phone'; document.body.classList.toggle('phone', this.phone); this.input.touch.on = this.phone; const first = !this.save.settings.device; this.save.set('device', d); if (this.phone) { document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); } this.resize(); this.music.play(0); if (first && this.phone && this.save.settings.quality === 'high') this.change('quality', 'low'); this.menus.main(); }
  change(k, v) {
    const s = this.save.settings, old = s[k]; v = this.save.set(k, v); if (this.dir) this.dir.set = this.save.settings; if (k === 'music' || k === 'sound') this.sound.levels(this.save.settings.music, this.save.settings.sound); if (k === 'steer' || k === 'help') this.wheel(); if (k === 'counter') this.hud.e.fps.classList.toggle('hide', !v); if (k === 'quality' && v !== old) this.reload();
  }
  wheel() { const c = this.race?.human, s = this.save.settings; if (c && !this.race.auto) { c.sens = 0.6 + 0.4 * s.steer; c.bite = s.steer; c.assist = s.help; } }
  reload() { const u = new URL(location.href); document.getElementById('ui').style.opacity = 0; setTimeout(() => location.replace(u.pathname), 60); }
  resetSettings() { const q = this.save.settings.quality; this.save.reset(); const s = this.save.settings; for (const k of ['sound', 'steer', 'help', 'counter']) this.change(k, s[k]); if (q !== s.quality) this.reload(); }
  clear() { for (const v of this.views) v.free(); this.views = []; this.props?.clear(); this.fx?.clear(); }
  stage(race) { this.clear(); this.podium?.hide(); this.race = race; this.views = race.cars.map((c) => new CarView(c, this.models, this.scene, this.q.far3d)); this.view = this.views[race.cars.indexOf(race.focus)]; this.acc = 0; this.freeze = 0; this.slowFor = 0; this.scale = 1; }
  demo() { this.stage(new Race({ track: this.track.id, player: this.driver, level: 'hard', seed: (Math.random() * 1e6) | 0, demo: true, laps: 99 })); this.race.time = -0.5; for (let i = 0; i < 420; i++) this.race.update(); this.race.drain(); this.views.forEach((v) => { v.snap(); v.snap(); }); this.mode = 'menu'; this.dir.cut('side'); this.dir.spot = null; this.hud.show(false); this.sound.hush(); }
  toMenu() { this.demo(); this.menus.main(); this.music.play(0, !this.music.on || this.music.bpm !== this.music.tune.bpm); }
  pick(trial) { this.trial = trial; if (this.mode !== 'pick') { this.mode = 'pick'; this.hud.show(false); this.sound.hush(); } if (!this.music.on) this.music.play(0); this.menus.pick(trial, this.driver); }
  preview(id) { this.driver = id; this.save.records.driver = id; this.save.write(); const r = new Race({ track: this.track.id, player: id, solo: true, seed: 3 }), c = r.human; this.stage(r); c.place(this.track.start - 46, -1); this.view.still = true; this.view.drop = 2.4; this.view.onDrop = () => { this.fx.event({ type: 'land', hard: 9 }, this.view); this.view.actor.act('cheer', 1.1); this.sound.play('land', 0.5); }; this.view.snap(); this.view.snap(); this.dir.cut('show'); this.dir.offset = this.phone ? [-1.25, -0.3] : innerWidth < 1100 ? [-0.9, -0.3] : [-0.95, -0.62]; this.dir.wide = innerWidth / innerHeight < 1.5; }
  startRace({ trial } = {}) { this.trial = trial ?? this.trial; const s = this.save.settings; this.menus.show(null); this.stage(new Race({ track: this.track.id, player: this.driver, level: s.level, laps: s.laps, seed: (Math.random() * 1e9) | 0, solo: this.trial })); this.wheel(); this.hud.reset(this.race); this.hud.show(true); this.sound.start(); this.sound.setCars(this.trial ? 1 : 4); this.input.clear(); this.input.active = true; this.ended = 0; this.skip = false; this.dir.offset = null; this.music.stop(); if (this.sawIntro.has(this.track.id)) this.grid(); else { this.sawIntro.add(this.track.id); this.mode = 'intro'; this.dir.cut('intro'); this.hud.intro(true); } }
  grid() { this.mode = 'race'; this.hud.intro(false); this.dir.cut('chase'); this.input.clear(); this.hud.teach('go', this.phone ? 'The car drives by itself. Slide your left thumb to steer' : 'Hold <kbd>W</kbd> to drive, <kbd>A</kbd> <kbd>D</kbd> to steer', 6); }
  restart() { this.startRace({}); }
  pause() { if (this.mode !== 'race' || this.race.over) return; this.mode = 'pause'; this.sound.hush(); this.input.clear(); this.input.active = false; const c = this.race.human; this.hud.show(false); this.menus.pause(`Lap ${Math.max(1, c.lap)} of ${this.race.laps}${this.trial ? '' : `, place ${c.rank} of ${this.race.cars.length}`}`); }
  resume() { this.menus.show(null); this.mode = 'race'; this.hud.show(true); this.input.clear(); this.input.active = true; this.lastT = performance.now(); }
  finish() { const r = this.race, c = r.human, best = Math.min(...c.laps), broke = this.save.finish({ track: this.track.id, mode: this.trial ? 'trial' : r.level, laps: r.laps, time: c.done, best, place: c.finish }); this.mode = 'end'; this.hud.show(false); this.input.active = false; const rows = r.results(); this.prize(rows); this.menus.end({ rows, me: c, time: c.done, best, broke, trial: this.trial }); }
  prize(rows) { this.sound.hush(); this.stage(this.podium.race(rows)); this.podium.g.visible = true; this.dir.stage = { x: this.podium.at.x, y: this.podium.at.y, z: this.podium.at.z, yaw: this.podium.g.rotation.y }; this.dir.cut('prize'); this.dir.offset = this.phone ? [0] : [-3.9]; this.music.play(1); }
  key(e) {
    if (this.mode === 'intro') { this.skip = true; return true; } if (e.code === 'Escape' || e.code === 'KeyP') { if (this.mode === 'race') this.pause(); else if (this.menus.back) { this.sound.play('back'); this.menus.back(); } return true; }
    if (this.mode === 'race' || !this.menus.page || e.target?.type === 'range') return false; const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.code]; if (d) { this.menus.rowKey = /Up|Down/.test(e.code); this.menus.move(d); return true; } return false;
  }
  loop(t) {
    const cap = this.save.settings.fps; if (cap && t - this.lastT < 1000 / cap - 1.5) return; const dt = Math.min(0.1, (t - this.lastT) / 1000); this.lastT = t; if (dt <= 0) return; this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + dt; if (this.fpsT > 0.5) { if (this.save.settings.counter) this.hud.e.fps.textContent = `${Math.round(this.fpsN / this.fpsT)} frames a second`; this.fpsN = this.fpsT = 0; }
    if (this.mode === 'race' && !document.hidden) this.ease(cap); this.frame(dt); this.music.tick();
  }
  // If the computer can't keep up, draw fewer pixels. A browser that is only limiting the page is left alone, and a change that didn't help is undone.
  ease(cap) {
    const now = performance.now(), e = (this.pace ||= { t: now, n: 0, low: 0 }); e.n++; if (now - e.t < 1500) return; const rate = e.n * 1000 / (now - e.t); e.t = now; e.n = 0; if (rate < 12 || e.stop) { e.low = 0; return; }
    if (e.was) { if (rate < e.was * 1.08) { this.q.scale = e.scale; this.resize(); e.stop = true; } e.was = 0; e.low = 0; return; }
    e.low = rate < (cap === 30 ? 26 : 48) ? e.low + 1 : 0; if (e.low < 2 || this.q.scale <= 0.5) return; e.was = rate; e.scale = this.q.scale; this.q.scale = Math.max(0.5, this.q.scale * 0.8); this.q.detail -= 25; this.resize();
  }
  frame(dt) {
    if (this.mode === 'lost' || this.mode === 'load' && !this.race) return; const live = this.mode !== 'pause', inp = this.input.read(); if (inp.pause && this.mode === 'race') return this.pause(); let step = 0;
    if (live) { this.time += dt; if (this.freeze > 0) this.freeze -= dt; else { const want = this.slowFor > 0 ? 0.42 : 1; this.slowFor -= dt; this.scale += (want - this.scale) * Math.min(1, dt * (want < 1 ? 16 : 7)); step = dt * this.scale; } }
    if (this.mode !== 'pick' && this.mode !== 'intro') { this.acc += step; let n = 0; while (this.acc >= DT && n++ < 7) { this.acc -= DT; this.advance(inp); inp.item = false; } if (n >= 7) this.acc = 0; }
    if (this.mode === 'intro') { if (this.dir.introDone || this.skip) { this.dir.introDone = false; this.grid(); } }
    const a = this.acc / DT; for (const v of this.views) v.draw(a, step || 1e-4, this.time, this.views); this.dir.update(this.view, live ? dt : 0, this.mode === 'race' && inp.back); const cam = this.dir.cam; for (const v of this.views) v.detail(cam.position); this.view && this.world.sun.follow(this.mode === 'intro' ? cam.position : this.focusPoint(cam)); this.world.update(this.time, cam, this.wind()); this.props.sync(this.race, this.time, step); this.fx.drive(this.views, step, cam.position); this.life.update(step, this.time, this.views, this.race, (n, x, z) => this.near(n, x, z)); this.places.update(step, this.time, this.race, cam, (n, x, z) => this.near(n, x, z)); this.show.update(step, this.time, this.race, cam, (n, x, z) => this.near(n, x, z)); this.stunts.update(step, this.time, this.race, cam); if (this.places.boom) { this.places.boom = false; if (this.mode === 'race') this.sound.play('fire', 0.6); } if (this.beam) this.shine(); this.podium.update(step, this.views, this.fx, (n) => this.sound.play(n), cam); this.fx.sparks.update(step);
    if (this.mode === 'race') { this.hud.update(this.race, this.race.human, dt); this.sound.drive(this.race, this.race.human, cam, dt); if (this.race.over && (this.ended += dt) > 3.2) this.finish(); } const u = this.post.last.uniforms; u.speed.value = this.dir.speed; u.punch.value = this.dir.punch; u.time.value = this.time; this.r.info.reset(); this.post.render(this.scene, cam);
  }
  wind() { const c = this.view?.car, v = this.gust ||= new THREE.Vector3(); return c && this.dir.mode === 'chase' ? v.set(Math.sin(c.yaw) * c.v, c.vy || 0, Math.cos(c.yaw) * c.v) : v.set(0, 0, 0); }
  shine() { const a = this.view.at, fx = Math.sin(a.yaw), fz = Math.cos(a.yaw); this.beam.position.set(a.x + fx * 1.4, a.y + 1.1, a.z + fz * 1.4); this.beam.target.position.set(a.x + fx * 16, a.y - 0.4, a.z + fz * 16); this.beam.target.updateMatrixWorld(); }
  focusPoint(cam) { const a = this.view.at, f = this.dir.mode === 'chase' ? 9 : 0; return new THREE.Vector3(a.x + Math.sin(a.yaw) * f, a.y, a.z + Math.cos(a.yaw) * f); }
  near(name, x, z) { if (this.mode !== 'race') return; const c = this.race.human, d = Math.hypot(x - c.x, z - c.z); if (d < 55) this.sound.play(name, 1 / (1 + d * 0.05)); }
  advance(inp) { const r = this.race; if (r.parade) return; r.update(this.mode === 'race' ? inp : null); for (const v of this.views) v.snap(); for (const e of r.drain()) { const v = e.car ? this.views[r.cars.indexOf(e.car)] : null; this.fx.event(e, v); if (this.mode === 'race') hear(this, e, v); } if (this.mode === 'race') teach(this); }
}
const game = window.game = new Game(); game.load().catch((e) => { console.error(e); document.getElementById('load')?.remove(); game.menus.error(e.message?.length < 160 ? e.message : 'Something went wrong while loading.'); });
