// Ties it together: loading, the main loop, and moving between menus and fights.
import { FPS, LEVELS, LADDER_RAMP, FIGHT } from './config.js'; import { ROSTER, byId } from './roster.js'; import { Fight, scoreFight } from './sim/fight.js'; import { Brain } from './sim/ai.js'; import { emptyInput } from './sim/fighter.js';
import { Stage } from './gfx/stage.js'; import { Effects } from './gfx/effects.js'; import { M, V } from './gfx/math.js'; import { Sound } from './audio/sound.js'; import { Input, P1, P2, keyName } from './input.js'; import { Menus } from './ui/menus.js'; import { Hud, Coach, Trainer } from './ui/hud.js'; import { readChallenge } from './share.js'; import { load, store } from './save.js'; import { lerp, clamp } from './util.js';
const STEP = 1 / FPS, DUMMY = [['stand', 'stands still'], ['guard', 'guards'], ['fight', 'fights back']];
class App {
  constructor() { this.save = load(); this.sound = new Sound(); this.canvas = document.getElementById('view'); this.ui = document.getElementById('ui'); this.mode = 'boot'; this.view = 'menu'; this.acc = 0; this.last = null; this.lastT = 0; this.due = 0; this.fpsN = 60; this.slowT = 0; this.dummy = 0; this.times = []; this.steps = [0, 0]; }
  async boot() {
    const bar = document.querySelector('#load i'); try { this.stage = new Stage(this.canvas); } catch (e) { return this.fail(e.message === 'no-webgl2' ? 'This browser cannot draw 3D (WebGL 2 is off or missing). Try an up-to-date Chrome, Edge, Firefox or Safari.' : 'The picture could not start: ' + e.message); }
    let n = 0; for (const _ of this.stage.build()) { bar.style.width = Math.min(100, ++n * 8) + '%'; await new Promise((r) => setTimeout(r)); } this.stage.quality('high'); this.stage.toon = this.save.settings.look === 'anime'; for (const r of ROSTER) { this.stage.portrait(r.id); await new Promise((r2) => setTimeout(r2)); }
    this.input = new Input(this.canvas); this.fx = new Effects(this.stage); this.hud = new Hud(this.ui); this.menus = new Menus(this.ui, this); this.apply(); this.scene('menu'); document.getElementById('load').remove(); this.menus.title(); const go = () => { const c = readChallenge(location.hash); if (c) this.dare = c; }; go(); addEventListener('hashchange', () => { go(); if (this.dare && this.view !== 'fight') this.openDare(); });
    addEventListener('keydown', (e) => { if (e.code === 'Escape' && !e.repeat && this.playing) { e.stopImmediatePropagation(); this.pause(); } }, true); addEventListener('blur', () => this.playing && this.pause()); document.addEventListener('visibilitychange', () => { if (document.hidden && this.playing) this.pause(); this.sound.suspend(document.hidden); });
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.fail('The graphics card stopped responding. Reload the page to carry on; your scores are saved.'); }); this.ready = true; requestAnimationFrame((t) => this.frame(t));
  }
  fail(t) { this.dead = true; const d = document.createElement('div'); d.className = 'page full'; d.innerHTML = '<h2 style="margin-top:auto">The lanterns will not light</h2><p class="lead" style="margin-bottom:auto"></p>'; d.querySelector('p').textContent = t; this.ui.append(d); document.getElementById('load')?.remove(); }
  apply() { const s = this.save.settings; if (this.q !== s.quality) { this.q = s.quality; this.stage.auto = 1; this.stage.quality(s.quality); } this.stage.toon = s.look === 'anime'; this.stage.cam.fov = s.fov; this.stage.cam.speed = 1.5 + s.camSpeed * 0.7; this.stage.calm = !s.shake; this.sound.volume(s.volume / 100, s.music / 100); if (this.hud.o) this.hud.o.showFps = s.showFps; store(this.save); }

  /* ---- what is behind the menus ---- */
  scene(v, a, b) { this.view = v; this.hud.hide(); this.input.on = false; this.paused = false; this.mode = 'menu'; if (v === 'menu') this.run = null; this.target = null; if (v === 'menu' && !this.demo) this.newDemo(); if (v === 'versus' || v === 'pick') { this.demo = false; this.setup(byId(a || 'quillow'), byId(b || 'vesper'), { intro: false, endless: true, gifts: false }); this.stage.cam.snap = true; } }
  newDemo() { const r = [...ROSTER].sort(() => Math.random() - 0.5); this.demo = true; this.setup(r[0], r[1], { intro: false, gifts: true, seed: Math.random() * 1e6 }); this.brains = [0, 1].map((i) => new Brain('normal', {}, Math.random() * 1e6 + i)); this.stage.cam.snap = true; }
  setup(a, b, opts) { this.fight = new Fight(a, b, opts); this.stage.actors = [this.stage.actor(a.id), this.stage.actor(b.id)]; this.fx.reset(); this.acc = 0; this.steps = [0, 0]; }
  showcase(id, dark) { this.show = { id, dark }; const f = this.fight; f.f[0].def = byId(id); this.stage.actors[0] = this.stage.actor(id); f.f[0].p = { x: 0, y: 0, z: 0 }; f.f[1].p = { x: 9, y: 0, z: 0 }; this.stage.dim = 1; this.stage.actors[0].tint = dark ? [0.03, 0.03, 0.05] : null; }

  /* ---- starting fights ---- */
  festival(me) { const foes = ROSTER.filter((r) => r.id !== me && !r.boss).map((r) => r.id); const order = ['vesper', 'quillow', 'skirl', 'tallowmane', 'brackjaw'].filter((x) => foes.includes(x)).slice(0, 4); this.run = { me, foes: [...order, me === 'harrow' ? 'quillow' : 'harrow'], i: 0, score: 0, tries: 0, level: this.save.settings.difficulty }; this.menus.ladder(this.run); }
  ladderFight() { const r = this.run; this.begin('festival', r.me, r.foes[r.i], LADDER_RAMP[r.i]); }
  match(mode, a, b) { this.run = null; this.begin(mode, a, b, {}); }
  begin(mode, a, b, ramp) {
    this.menus.close(); this.demo = false; this.mode = mode; this.args = [mode, a, b, ramp]; const s = this.save.settings, seed = (Math.random() * 1e9) | 0; this.level = this.target ? this.target.level : this.run ? this.run.level : s.difficulty; this.setup(byId(a), byId(b), { seed, gifts: s.gifts && mode !== 'practice', endless: mode === 'practice' }); this.brains = [null, new Brain(this.level, ramp, seed + 1)]; if (mode !== 'two') this.fight.f[1].dmgOut = this.brains[1].k.dmg; this.fight.f[0].easy = s.easy; if (mode === 'two') this.fight.f[1].easy = s.easy; this.view = 'fight'; this.paused = false; this.stage.cam.snap = true; this.input.clear(); this.input.on = true;
    const names = mode === 'two' ? ['Player 1', 'Player 2'] : mode === 'practice' ? ['You', 'Practice'] : ['You', LEVELS[this.level].label]; this.hud.show(this.fight, this.stage.portraits, names, s); this.coach = mode === 'practice' ? new Trainer(this.hud, (k) => `<kbd>${this.input.label(this.save.keys, k)}</kbd>`) : mode !== 'two' && !this.save.seenHelp ? new Coach(this.hud, (a) => this.input.label(this.save.keys, a)) : null; document.activeElement?.blur?.();
  }
  openDare() { const c = this.dare; this.dare = null; history.replaceState(null, '', location.pathname + location.search); this.menus.challenge(c); }
  takeChallenge(c) { this.run = null; this.target = c; this.begin('single', c.me, c.foe, {}); }
  restart() { const r = this.run; if (r && this.fight.phase !== 'done') { r.tries++; r.score = Math.round(r.score * 0.9); } this.begin(...this.args); }
  get playing() { return this.view === 'fight' && !this.paused && !this.menus.open; }
  pause() { if (!this.playing || this.fight.phase === 'done') return; this.paused = true; this.input.on = false; this.input.clear(); this.sound.play('back'); this.sound.hold('g0', false); this.sound.hold('g1', false); this.menus.pause(); }
  resume() { this.menus.close(); this.paused = false; this.input.clear(); this.input.on = true; document.activeElement?.blur?.(); }
  toMenu() { this.demo = false; this.menus.main(); }
  quit() { this.sound.suspend(true); }
  dummyName() { return DUMMY[this.dummy][1]; } nextDummy() { this.dummy = (this.dummy + 1) % 3; }

  finish() {
    this.input.on = false; const f = this.fight, w = f.result.winner, me = f.f[0], sv = this.save, lv = LEVELS[this.level], news = []; if (this.mode === 'two') return this.menus.end({ title: w < 0 ? 'A draw' : `Player ${w + 1} wins`, text: w < 0 ? 'Neither would fall.' : `${f.f[w].def.name} stands with ${Math.ceil((100 * f.f[w].hp) / f.f[w].def.hp)}% health.`, stats: me.stats, news, mult: 1, go: 'Rematch', fn: () => this.restart() });
    const sc = scoreFight(f, 0, lv.score); if (sc.won) sv.seenHelp = true; if (me.stats.bestCombo > sv.combo && me.stats.bestCombo > 2) { sv.combo = me.stats.bestCombo; news.push(`New longest combo: ${sv.combo} hits`); } const base = { score: sc, stats: me.stats, news, mult: lv.score }, foe = f.f[1].def.name, r = this.run;
    if (!r) { const t = this.target; if (t && sc.won) news.unshift(sc.total > t.score ? `Challenge beaten by ${(sc.total - t.score).toLocaleString('en-US')} points` : `${(t.score - sc.total + 1).toLocaleString('en-US')} more points to beat the challenge`); if (sc.won && this.mode === 'single') base.challenge = { me: me.def.id, foe: f.f[1].def.id, level: this.level, score: Math.min(999999, sc.total) }; this.menus.end({ ...base, title: sc.won ? 'You win' : w < 0 ? 'A draw' : 'You lose', text: sc.won ? `${foe} is down after ${Math.round(f.result.time)} seconds.` : `${foe} had ${Math.ceil((100 * f.f[1].hp) / f.f[1].def.hp)}% health left.`, go: sc.won ? 'Play again' : 'Try again', fn: () => this.restart() }); store(sv); return; }
    if (!sc.won) { r.tries++; r.score = Math.round(r.score * 0.9); this.menus.end({ ...base, title: 'Knocked out of the ring', text: `${foe} had ${Math.ceil((100 * f.f[1].hp) / f.f[1].def.hp)}% health left. Trying again costs a tenth of your score.`, total: r.score, go: 'Try again', midrun: true, fn: () => this.ladderFight() }); store(sv); return; }
    r.score += sc.total; r.i++; if (r.i < r.foes.length) { this.menus.end({ ...base, title: `${foe} bows out`, text: `Beaten in ${Math.round(f.result.time)} seconds.`, total: r.score, go: 'Next fight', midrun: true, fn: () => this.menus.ladder(r) }); store(sv); return; }
    if (!sv.cleared) { sv.cleared = true; news.push('Old Harrow has joined your side. Choose him from any fighter page.'); } if (r.score > sv.best[this.level]) { sv.best[this.level] = r.score; news.push(`New best festival score on ${lv.label}`); this.sound.play('record'); } store(sv);
    this.menus.end({ ...base, title: 'The lantern is yours', text: `${byId(r.me).name} carries the light down the mountain. ${r.tries ? `It took ${r.tries} extra ${r.tries > 1 ? 'tries' : 'try'}.` : 'Not one fight lost.'}`, total: r.score, go: 'New festival', fn: () => this.menus.pick('festival') });
  }

  /* ---- the loop ---- */
  inputs() {
    const f = this.fight, r = this.stage.cam.right, d = f.f[0].dir, flip = d.x * r[0] + d.z * r[2] < 0, inv = this.save.settings.invert, two = this.mode === 'two'; if (this.view !== 'fight') return this.demo ? this.brains.map((b, i) => b.think(f.f[i], f.f[1 - i], f)) : [emptyInput(), emptyInput()]; this.input.poll(); const a = this.input.read(0, two ? P1 : this.save.keys, flip, inv, !two, f.frame); if (two) return [a, this.input.read(1, P2, !flip, inv, false, f.frame)];
    const k = this.mode === 'practice' ? DUMMY[this.dummy][0] : 'fight', b = k === 'fight' ? this.brains[1].think(f.f[1], f.f[0], f) : emptyInput(); if (k === 'guard') b.guard = true; if (this.bot) return [this.bot.think(f.f[0], f.f[1], f), b]; return [a, b];
  }
  step() {
    const f = this.fight, evs = []; if (f.slow > 0 && f.slow-- % 3) return; const ins = this.inputs(); f.step(ins); this.input.endStep(); if (this.mode === 'practice') f.f.forEach((x) => { if (x.st === 'free' && x.hp < x.def.hp) x.hp = Math.min(x.def.hp, x.hp + 6); if (x.index === 0) x.glow = Math.min(100, x.glow + 0.12); });
    for (const e of f.drain()) { evs.push(e); this.fx.on(e, f); if (this.view === 'fight') { if (e.type === 'denied' && e.who && this.mode !== 'two') continue; this.sound.on(e, f, (p) => this.pan(p)); this.hud.on(e, f, this.mode === 'two' ? 'both' : 0); } else if (['hit', 'slam', 'beamFire'].includes(e.type) && this.demo) this.sound.play(e.type === 'hit' ? 'quick' : 'slam', 0, 0.16); if (e.type === 'clash' && this.view === 'fight') this.hud.say(this.mode === 'two' ? `Mash ${kbd(P1.quick)} or ${kbd(P2.quick)}` : `Mash <kbd>${this.input.label(this.save.keys, 'quick')}</kbd> to push!`, 4.2, true); if (e.type === 'clashEnd') this.hud.tipT = 0.01; if (e.type === 'done') this.over = true; }
    this.coach?.update(evs, f, STEP); if (this.view === 'fight') this.footsteps(f);
  }
  footsteps(f) { f.f.forEach((x, i) => { const n = Math.floor(x.stepDist / (x.def.height * 0.62)); if (n !== this.steps[i]) { this.steps[i] = n; if (x.st === 'free') this.sound.play('step', this.pan(x.p), 0.7 + x.def.radius, Math.max(0, x.def.height - 1.6)); } this.sound.hold('g' + i, x.st === 'gather' && !this.paused, this.pan(x.p)); }); }
  pan(p) { const v = V.sub([p.x, 0, p.z], this.stage.cam.at), r = this.stage.cam.right; return clamp((v[0] * r[0] + v[2] * r[2]) / 7, -1, 1); }
  frame(t) {
    if (this.dead) return; requestAnimationFrame((x) => this.frame(x)); const cap = { 30: 1000 / 30, 60: 1000 / 60, max: 0 }[this.save.settings.fps]; if (cap && t < this.due - 1.5) return; this.due = Math.max(this.due + cap, t - cap); const raw = (t - this.lastT) / 1000, dt = Math.min(0.1, raw || STEP); this.lastT = t; this.watch(raw); if (!this.manual) this.tick(dt);
  }
  tick(dt) {
    if (this.playing) { this.input.poll(); if (this.input.padHit[0][9]) { this.input.padHit = [[], []]; this.pause(); } } else for (const c of this.input.menu(performance.now())) this.menus.pad(c === 'Start' ? (this.paused ? 'Escape' : 'Enter') : c);
    if (!this.paused) { this.acc = Math.min(this.acc + dt, 0.12); while (this.acc >= STEP) { this.acc -= STEP; this.step(); } } this.draw(this.paused ? 0 : dt);
    if (this.over) { this.over = false; if (this.view === 'fight') this.finish(); else if (this.demo) this.newDemo(); }
  }
  // Keeps the game smooth: if frames run long for two seconds, draw slightly fewer pixels
  watch(raw) { if (raw > 0 && raw < 0.5) { this.fpsN = lerp(this.fpsN, 1 / raw, 0.05); if (this.log) this.log.push(raw * 1000); } const want = this.save.settings.fps === '30' ? 27 : 52; if (this.fpsN < want) this.slowT += raw; else this.slowT = Math.max(0, this.slowT - raw); this.fastT = this.fpsN > want + 6 ? (this.fastT || 0) + raw : 0; if (this.fastT > 10 && this.stage.auto < 1 && (this.raised || 0) < 3) { this.raised = (this.raised || 0) + 1; this.fastT = 0; this.stage.auto = Math.min(1, this.stage.auto + 0.12); } if (this.slowT > 2 && this.stage.auto > 0.55 && !this.noAuto) { this.stage.auto = Math.max(0.55, this.stage.auto - 0.12); this.slowT = 0; } }
  draw(dt) {
    const s = this.stage, f = this.fight, al = f.freeze > 0 || this.paused ? 1 : this.acc / STEP; s.time += dt; f.f.forEach((x, i) => s.poseActor(s.actors[i], x, { x: lerp(x.prev.x, x.p.x, al), y: lerp(x.prev.y, x.p.y, al), z: lerp(x.prev.z, x.p.z, al) }, f.freeze > 0 ? dt * 0.25 : dt));
    s.crowd.update(dt, s.time, s.cam.at.map((v, i) => (i === 1 ? v : v * 0.6))); const gifts = this.fx.frame(f, dt, s.time, al); if (this.view === 'pick') { s.actors[1].hide = 1; s.sprites = s.sprites.filter((q) => q.x < 5); if (this.show?.dark) s.actors[0].tint = [0.03, 0.03, 0.05]; }
    s.cam.update(this.shot(dt), dt, s.time, (this.canvas.clientWidth || 16) / (this.canvas.clientHeight || 9), this.save.settings.shake); s.render(s.actors, gifts); this.hud.update(f, dt, Math.round(this.fpsN)); if (this.sound.music) { const low = Math.min(...f.f.map((x) => x.hp / x.def.hp)); this.sound.music.want = this.view !== 'fight' || f.phase === 'ending' ? 0 : low < 0.35 || f.time < 20 || f.f.some((x) => x.kindled > 0) ? 2 : 1; }
  }
  shot(dt) {
    const s = this.stage, c = s.cam, f = this.fight, A = s.actors.map((a, i) => ({ ...a.p, h: a.def.height })), F = f.f; if (this.view === 'menu') { const g = c.goal('menu', A, s.time, dt); g.k = 0.4; return shift(g, 1.7); } if (this.view === 'pick') { const g = c.close(A[0], { x: 1, z: 0 }, F[0].def.height, -0.5 + Math.sin(s.time * 0.5) * 0.12, 1.12); return shift(g, F[0].def.height * 0.46); } if (this.view === 'versus') { const g = c.close(A[1], F[1].dir, F[1].def.height, 0.6 + Math.sin(s.time * 0.4) * 0.08, 1.35); return shift(g, F[1].def.height * 0.6); }
    if (f.phase === 'intro') { c.goal('fight', A, s.time, dt); const i = f.phaseT < 58 ? 1 : f.phaseT < 100 ? 0 : -1; if (i >= 0) return { ...c.close(A[i], F[i].dir, F[i].def.height, i ? 0.55 : -0.55, 1.25), k: f.phaseT < 3 || Math.abs(f.phaseT - 58) < 3 ? 9 : 0.8 }; }
    if (f.phase === 'ending' && f.phaseT > 45 && f.result.winner >= 0) { c.goal('fight', A, s.time, dt); const i = f.result.winner; return { ...c.close(A[i], F[i].dir, F[i].def.height, i ? 0.6 : -0.6, 1.5), k: 0.6 }; } if (this.paused || this.menus.open) return shift(c.goal('fight', A, s.time, dt), 1.6); return c.goal('fight', A, s.time, dt);
  }
}
const kbd = (c) => `<kbd>${keyName(c)}</kbd>`;
// Slides the camera sideways so the subject sits to the right of the menu text
const shift = (g, k) => { const d = V.norm(V.sub(g.a, g.e)), r = V.norm(V.cross(d, [0, 1, 0])); return { ...g, e: V.sub(g.e, V.mul(r, k)), a: V.sub(g.a, V.mul(r, k)) }; };
const app = new App(); window.lanternBeasts = app; app.boot();
