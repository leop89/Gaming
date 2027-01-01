// Keyboard, mouse and gamepad. Turns screen directions into toward / away for each fighter.
import { emptyInput } from './sim/fighter.js';
export const P2 = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Enter', quick: 'KeyJ', heavy: 'KeyK', blast: 'KeyL', guard: 'KeyP', gather: 'KeyU', beam: 'KeyI', kindle: 'KeyO' };
export const P1 = { left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS', jump: 'Space', quick: 'KeyF', heavy: 'KeyG', blast: 'KeyH', guard: 'KeyQ', gather: 'KeyR', beam: 'KeyT', kindle: 'KeyY' };
const ACT = ['jump', 'quick', 'heavy', 'blast', 'beam', 'kindle'], PAD = { quick: 2, heavy: 3, jump: 0, blast: 1, guard: 5, gather: 4, beam: 7, kindle: 6 };
export const keyName = (c) => ({ Space: 'Space', ShiftLeft: 'Left Shift', ShiftRight: 'Right Shift', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', ControlLeft: 'Left Ctrl', ControlRight: 'Right Ctrl', AltLeft: 'Left Alt', AltRight: 'Right Alt', Enter: 'Enter', Semicolon: ';', Quote: '\'', Comma: ',', Period: '.', Slash: '/', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`' }[c] || c.replace(/^Key|^Digit/, '').replace('Numpad', 'Num '));
const PAD_NAME = { quick: 'X', heavy: 'Y', jump: 'A', blast: 'B', guard: 'Right bumper', gather: 'Left bumper', beam: 'Right trigger', kindle: 'Left trigger', left: 'Left stick' };
export class Input {
  // The name to show for an action on whatever the player last used
  label(map, a) { return this.usingPad ? PAD_NAME[a] || '' : keyName(map[a]); }
  constructor(el) {
    this.down = new Set(); this.hit = new Set(); this.taps = [{}, {}]; this.padWas = [[], []]; this.padHit = [[], []]; this.on = false;
    addEventListener('keydown', (e) => { if (!this.on) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'Slash', 'Quote'].includes(e.code)) e.preventDefault(); this.usingPad = false; if (!e.repeat) { this.down.add(e.code); this.hit.add(e.code); } });
    addEventListener('keyup', (e) => this.down.delete(e.code)); addEventListener('blur', () => this.clear());
    el.addEventListener('mousedown', (e) => { if (this.on) { const c = 'Mouse' + e.button; this.down.add(c); this.hit.add(c); } }); addEventListener('mouseup', (e) => this.down.delete('Mouse' + e.button)); addEventListener('contextmenu', (e) => { if (this.on) e.preventDefault(); });
  }
  clear() { this.down.clear(); this.hit.clear(); this.taps = [{}, {}]; }
  pads() { const l = [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected); return l; }
  // Gamepad steering for menus: returns the presses made since the last call
  menu(now) {
    const out = []; this.poll(); const p = this.pads()[0], h = this.padHit[0]; if (!p) return out;
    const b = (k) => p.buttons[k]?.pressed, x = p.axes[0] || 0, y = p.axes[1] || 0, d = b(12) || y < -0.55 ? 'ArrowUp' : b(13) || y > 0.55 ? 'ArrowDown' : b(14) || x < -0.55 ? 'ArrowLeft' : b(15) || x > 0.55 ? 'ArrowRight' : null;
    if (d && (d !== this.navWas || now > this.navAt)) { out.push(d); this.navAt = now + (d === this.navWas ? 140 : 380); } this.navWas = d;
    if (h[0]) out.push('Enter'); if (h[1]) out.push('Escape'); if (h[9]) out.push('Start'); this.padHit = [[], []]; return out;
  }
  poll() { this.pads().slice(0, 2).forEach((p, i) => { p.buttons.forEach((b, k) => { if (b.pressed && !this.padWas[i][k]) { this.padHit[i][k] = true; this.usingPad = true; } this.padWas[i][k] = b.pressed; }); }); }
  // Reads one simulation step. map = key layout, flip = true when the opponent is on the left of the screen
  read(slot, map, flip, invert, mouse, frame) {
    const o = emptyInput(), d = (k) => this.down.has(map[k]); let x = (d('right') ? 1 : 0) - (d('left') ? 1 : 0), y = (d('up') ? 1 : 0) - (d('down') ? 1 : 0); for (const a of ACT) o[a] = this.hit.has(map[a]); o.guard = d('guard'); o.gather = d('gather');
    if (mouse) { o.quick ||= this.hit.has('Mouse0'); o.heavy ||= this.hit.has('Mouse2'); o.blast ||= this.hit.has('Mouse1'); }
    const p = this.pads()[slot]; if (p) { const ax = (v) => (Math.abs(v) > 0.3 ? v : 0), b = (k) => p.buttons[k]?.pressed; x += ax(p.axes[0] || 0) + (b(15) ? 1 : 0) - (b(14) ? 1 : 0); y += -ax(p.axes[1] || 0) + (b(12) ? 1 : 0) - (b(13) ? 1 : 0); for (const a of ACT) o[a] ||= !!this.padHit[slot][PAD[a]]; o.guard ||= !!b(PAD.guard); o.gather ||= !!b(PAD.gather); }
    x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y)); o.mx = flip ? -x : x; o.mz = (flip ? 1 : -1) * y * (invert ? -1 : 1);
    const t = this.taps[slot], s = Math.abs(x) > 0.6 ? Math.sign(x) : 0; if (s && s !== t.was) { if (t.dir === s && frame - t.at < 16) { o.dash = flip ? -s : s; t.dir = 0; } else { t.dir = s; t.at = frame; } } t.was = s; const u = Math.abs(y) > 0.6 ? Math.sign(y) : 0; if (u && u !== t.wasY) { if (t.dirY === u && frame - t.atY < 16) { o.side = Math.sign(o.mz); t.dirY = 0; } else { t.dirY = u; t.atY = frame; } } t.wasY = u; return o;
  }
  endStep() { this.hit.clear(); this.padHit = [[], []]; }
}
