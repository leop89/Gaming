// What you see while racing, and the touch buttons.
import { ICON, ITEM_NAME } from './icons.js';
import { clock } from '../save.js';
import { place } from './menus.js';
const ITEMS = Object.keys(ITEM_NAME), $ = (q) => document.querySelector(q);
export class Hud {
  constructor(root, game) {
    this.g = game; root.insertAdjacentHTML('beforeend', `<div id="hud" class="hide"><div id="bars" class="hide"></div><div id="slot"></div><div id="slotkey"></div><div id="rank"></div><div id="laps"><b></b><span></span><small></small></div><canvas id="map" width="380" height="300"></canvas><div id="speed"><div id="nuts">${ICON.nut}<span>0</span></div><b>0</b><small>km/h</small><div id="gauge"><i></i></div></div><div id="msg" role="status"></div><div id="count"></div><div id="warn" class="hide">Wrong way</div><div id="tip" class="hide"></div><div id="fps" class="hide"></div><div id="skip" class="hide"></div></div><div id="touch" class="hide"><div id="steer"></div><div id="ringpad"><i></i></div><button class="tb" id="tlook" aria-label="Look behind">${ICON.look}</button><button class="tb" id="tbrake" aria-label="Brake">${ICON.brake}</button><button class="tb" id="titem" aria-label="Use item"></button><button class="tb" id="tdrift">Drift</button><button class="tb" id="tpause" aria-label="Pause">${ICON.pause}</button></div>`);
    this.e = Object.fromEntries(['hud', 'slot', 'slotkey', 'rank', 'laps', 'map', 'speed', 'nuts', 'gauge', 'msg', 'count', 'warn', 'tip', 'fps', 'skip', 'bars', 'touch', 'titem', 'ringpad'].map((k) => [k, $('#' + k)])); this.last = {}; this.seen = new Set(); this.touchSetup();
  }
  put(k, node, v) { if (this.last[k] === v) return false; this.last[k] = v; node.textContent = v; return true; }
  show(on) { this.e.hud.classList.toggle('hide', !on); this.e.touch.classList.toggle('hide', !on || !this.g.phone); document.body.classList.toggle('racing', on); }
  reset(race) { this.last = {}; this.e.msg.className = ''; this.e.msg.textContent = ''; this.e.count.textContent = ''; this.e.count.className = ''; this.e.warn.classList.add('hide'); this.tip(''); this.drawMap(race.track); this.e.slot.innerHTML = ''; this.e.titem.innerHTML = ''; this.item = undefined; this.e.rank.classList.toggle('hide', race.solo); }
  finish() { this.tip(''); for (const k of ['slot', 'slotkey', 'map', 'speed', 'warn', 'touch']) this.e[k].style.visibility = 'hidden'; }
  intro(on) { this.e.warn.style.visibility = ''; for (const k of ['slot', 'slotkey', 'rank', 'laps', 'map', 'speed']) this.e[k].style.visibility = on ? 'hidden' : ''; this.e.bars.classList.toggle('hide', !on); this.e.skip.classList.toggle('hide', !on); this.e.skip.textContent = this.g.phone ? 'Tap to skip' : 'Press any key to skip'; this.e.touch.style.visibility = on ? 'hidden' : ''; }
  bounce(k) { const n = this.e[k]; n.classList.remove('hop'); void n.offsetWidth; n.classList.add('hop'); }
  say(t) { const m = this.e.msg; m.textContent = t; m.className = ''; void m.offsetWidth; m.className = 'show'; }
  countdown(t) { const c = this.e.count; c.textContent = t; c.className = ''; void c.offsetWidth; c.className = 'tick'; }
  tip(h, secs = 0) { this.e.tip.innerHTML = h; this.e.tip.classList.toggle('hide', !h); this.tipT = secs; }
  teach(key, html, secs = 4.5) { if (this.seen.has(key) || this.tipT > 0) return; this.seen.add(key); this.tipKey = key; this.tip(html, secs); }
  update(race, me, dt) {
    const e = this.e, n = race.laps, [b, s, sm] = e.laps.children; if (!race.solo && this.put('rank', e.rank, '') | 0) { /* drawn below */ }
    if (!race.solo && this.rankNow !== me.rank + '/' + !!this.last.r) { const p = place(me.rank); e.rank.innerHTML = `${me.rank}<small>${p.slice(-2)}</small>`; e.rank.className = me.rank === 1 ? 'first pop' : 'pop'; this.rankNow = me.rank + '/' + !!this.last.r; }
    this.put('lap', b, `Lap ${Math.max(1, Math.min(n, me.lap))}/${n}`); this.put('time', s, clock(Math.max(0.0001, me.done || race.time)) === '–' ? '0:00.00' : clock(Math.max(0.0001, me.done || race.time))); this.put('bl', sm, me.laps.length ? `Best ${clock(Math.min(...me.laps))}` : '');
    const k = Math.round(Math.abs(me.v) * 5.2); this.put('kmh', e.speed.querySelector('b'), k); this.put('nuts', e.nuts.lastElementChild, me.bolts); const q = Math.min(1, Math.abs(me.v) / 58); e.gauge.firstChild.style.transform = `scaleX(${q.toFixed(3)})`; e.gauge.classList.toggle('hot', me.boost > 0 || me.comet > 0); e.speed.classList.toggle('fast', me.boost > 0 || me.comet > 0);
    this.slot(me); e.warn.classList.toggle('hide', !(me.wrong > 0.9)); if (this.tipT > 0 && ((this.tipT -= dt) <= 0 || (this.tipKey === 'item' && !me.item))) this.tip(''); this.mapDots(race, me);
  }
  slot(me) {
    const e = this.e, rolling = me.roll > 0, id = rolling ? ITEMS[Math.floor(performance.now() / 75) % ITEMS.length] : me.item, key = id + (rolling ? 'r' : '') + me.count; if (key === this.item) return; if (rolling) this.g.sound.play('roll'); this.item = key; const h = id ? ICON[id === 'nitro3' && me.count === 1 ? 'nitro' : id] : ''; e.slot.innerHTML = h; e.titem.innerHTML = h; e.slot.className = id ? (rolling ? 'rolling' : 'full') : 'none'; e.slotkey.innerHTML = id && !rolling ? `<b>${ITEM_NAME[id]}${me.count > 1 ? ' ×' + me.count : ''}</b>${this.g.padUsed ? 'X' : 'E'} to use` : '';
  }
  drawMap(t) { // the circuit's outline, drawn once
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < t.n; i++) { x0 = Math.min(x0, t.x[i]); x1 = Math.max(x1, t.x[i]); z0 = Math.min(z0, t.z[i]); z1 = Math.max(z1, t.z[i]); } const k = Math.min(340 / (x1 - x0), 260 / (z1 - z0)); this.mp = (x, z) => [190 + (x - (x0 + x1) / 2) * k, 150 + (z - (z0 + z1) / 2) * k];
    const c = this.base = document.createElement('canvas'); c.width = 380; c.height = 300; const g = c.getContext('2d'); g.lineJoin = 'round'; const path = () => { g.beginPath(); for (let i = 0; i <= t.n; i += 3) g[i ? 'lineTo' : 'moveTo'](...this.mp(t.x[i % t.n], t.z[i % t.n])); g.closePath(); }; path(); g.strokeStyle = '#12182a'; g.lineWidth = 19; g.stroke(); path(); g.strokeStyle = '#fff6e0'; g.lineWidth = 9; g.stroke(); const a = t.point(t.start, -14), b = t.point(t.start, 14); g.beginPath(); g.moveTo(...this.mp(a.x, a.z)); g.lineTo(...this.mp(b.x, b.z)); g.strokeStyle = '#e3122c'; g.lineWidth = 8; g.stroke();
  }
  mapDots(race, me) { if ((this.mt = (this.mt || 0) + 1) % 3) return; const g = this.e.map.getContext('2d'); g.clearRect(0, 0, 380, 300); g.drawImage(this.base, 0, 0); for (const c of [...race.cars.filter((o) => o !== me), me]) { const [x, y] = this.mp(c.x, c.z), r = c === me ? 15 : 10; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c.who.paint[0]; g.fill(); g.lineWidth = c === me ? 6 : 4; g.strokeStyle = c === me ? '#ffd21f' : '#12182a'; g.stroke(); } }
  touchSetup() {
    const t = this.g.input.touch, pad = $('#steer'), knob = this.e.ringpad.firstChild; let id = null, x0 = 0; const set = (v) => { t.steer = v; knob.style.transform = `translateX(${v * 38}px)`; };
    pad.addEventListener('pointerdown', (e) => { id = e.pointerId; x0 = e.clientX; try { pad.setPointerCapture(id); } catch { /* pointer already gone */ } set(0); }); pad.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const d = e.clientX - x0, v = Math.max(-1, Math.min(1, d / 52)); if (Math.abs(d) > 74) x0 = e.clientX - Math.sign(d) * 74; set(Math.sign(v) * Math.abs(v) ** 1.25); }); const end = (e) => { if (e.pointerId === id) { id = null; set(0); } }; pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
    for (const [q, k] of [['#tdrift', 'drift'], ['#tbrake', 'brake'], ['#tlook', 'look']]) { const b = $(q), f = (v) => (e) => { e.preventDefault(); t[k] = v; b.classList.toggle('on', v); if (v) try { b.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } }; b.addEventListener('pointerdown', f(true)); b.addEventListener('pointerup', f(false)); b.addEventListener('pointercancel', f(false)); } $('#titem').addEventListener('pointerdown', (e) => { e.preventDefault(); this.g.input.tap.add('item'); }); $('#tpause').addEventListener('click', () => this.g.pause());
  }
}
