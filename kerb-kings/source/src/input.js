// Keyboard, gamepad and touch, all turned into the same few controls.
export const KEYS = { KeyW: 'go', ArrowUp: 'go', KeyS: 'brake', ArrowDown: 'brake', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'drift', ShiftLeft: 'drift', ShiftRight: 'drift', KeyE: 'item', Enter: 'item', KeyC: 'look' };
export class Input {
  constructor(win) {
    this.down = new Set(); this.tap = new Set(); this.touch = { on: false, steer: 0, drift: false, brake: false, look: false }; this.sens = 1; this.onKey = null; this.pads = {};
    win.addEventListener('keydown', (e) => { if (this.onKey?.(e)) { e.preventDefault(); return; } const k = KEYS[e.code]; if (!k || e.ctrlKey || e.metaKey || e.altKey) return; if (this.active) e.preventDefault(); if (!e.repeat) { this.down.add(e.code); this.tap.add(k); } });
    win.addEventListener('keyup', (e) => this.down.delete(e.code)); win.addEventListener('blur', () => this.clear()); this.win = win;
  }
  clear() { this.down.clear(); this.tap.clear(); Object.assign(this.touch, { steer: 0, drift: false, brake: false, look: false }); }
  has(k) { for (const c of this.down) if (KEYS[c] === k) return true; return false; }
  pad() { const p = [...(this.win.navigator.getGamepads?.() || [])].find((g) => g && g.connected); if (!p) return null; const b = (i) => p.buttons[i]?.value > 0.3, x = Math.abs(p.axes[0]) > 0.14 ? p.axes[0] : 0; const o = { steer: b(14) ? -1 : b(15) ? 1 : x, go: p.buttons[7]?.value > 0.15 || b(0), brake: p.buttons[6]?.value > 0.15 || b(1), drift: b(5) || b(4), item: b(2) || b(3), look: b(11), start: b(9) }; o.itemTap = o.item && !this.pads.item; o.startTap = o.start && !this.pads.start; this.pads = o; return o; }
  read() {
    const g = this.pad(), t = this.touch, steer = (this.has('right') ? 1 : 0) - (this.has('left') ? 1 : 0), s = steer || (g?.steer ?? 0) || (t.on ? t.steer : 0), item = this.tap.has('item') || g?.itemTap || false; this.tap.clear();
    return { throttle: this.has('go') || g?.go || (t.on && !t.brake) ? 1 : 0, brake: this.has('brake') || g?.brake || (t.on && t.brake) ? 1 : 0, steer: Math.max(-1, Math.min(1, s * (this.sens > 1 ? 1 : 0.4 + 0.6 * this.sens))), drift: this.has('drift') || !!g?.drift || (t.on && t.drift), item, back: this.has('look') || !!g?.look || (t.on && t.look), pause: g?.startTap || false };
  }
}
