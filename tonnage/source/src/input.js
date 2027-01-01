// Keyboard, mouse, gamepad and touch all end up as the same set of wishes for a titan.
const SOLO = { KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyJ: 'light', KeyK: 'heavy', KeyL: 'grab', KeyF: 'grab', KeyU: 'beam', KeyE: 'beam', KeyI: 'signature', KeyR: 'signature', Space: 'jump', ShiftLeft: 'dash', ShiftRight: 'dash', KeyQ: 'block', KeyH: 'block', Tab: 'swap' };
const DUO = [{ KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right', KeyF: 'light', KeyG: 'heavy', KeyH: 'grab', KeyR: 'beam', KeyT: 'signature', Space: 'jump', ShiftLeft: 'dash', KeyV: 'block' }, { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyK: 'light', KeyL: 'heavy', Semicolon: 'grab', KeyI: 'beam', KeyO: 'signature', Enter: 'jump', ShiftRight: 'dash', KeyP: 'block' }];
const PAD = { 0: 'jump', 1: 'heavy', 2: 'light', 3: 'grab', 4: 'block', 5: 'dash', 6: 'block', 7: 'beam', 10: 'swap', 11: 'signature' }, MOUSE = { 0: 'light', 2: 'heavy', 1: 'grab' }, PRESS = ['light', 'heavy', 'grab', 'signature', 'jump', 'dash', 'swap'];
const blank = () => ({ held: {}, hit: {}, x: 0, y: 0 });
export class Input {
  constructor(canvas) {
    this.p = [blank(), blank()]; this.two = false; this.on = false; this.canvas = canvas; this.look = [0, 0]; this.onPause = () => {}; this.used = 'key'; this.padOld = [{}, {}]; this.touch = null; this.down = new Set(); addEventListener('keydown', (e) => this.down.add(e.code), true); addEventListener('keyup', (e) => this.down.delete(e.code), true); addEventListener('blur', () => this.down.clear());
    addEventListener('keydown', (e) => { if (!this.on) return; if (e.code === 'Escape' || e.code === 'KeyP' && !this.two) { e.preventDefault(); if (!e.repeat) this.onPause(); return; } const q = this.find(e.code); if (q) { e.preventDefault(); this.used = 'key'; if (!e.repeat) this.press(q[0], q[1]); } });
    addEventListener('keyup', (e) => { const q = this.find(e.code); if (q) this.p[q[0]].held[q[1]] = false; }); addEventListener('blur', () => { this.clear(); if (this.on) this.onPause(); });
    canvas.addEventListener('mousedown', (e) => { if (!this.on || this.two || this.touch?.active) return; e.preventDefault(); this.used = 'key'; if (!document.pointerLockElement) this.grab(); const a = MOUSE[e.button]; if (a) this.press(0, a); }); addEventListener('mouseup', (e) => { const a = MOUSE[e.button]; if (a) this.p[0].held[a] = false; });
    addEventListener('mousemove', (e) => { if (this.on && !this.two && !this.touch?.active && (document.pointerLockElement === canvas || e.buttons)) { this.look[0] += Math.max(-200, Math.min(200, e.movementX)); this.look[1] += Math.max(-200, Math.min(200, e.movementY)); } }); canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('pointerlockchange', () => { const on = document.pointerLockElement === canvas; if (!on && this.locked && this.on) { this.clear(); this.onPause(); } this.locked = on; });
  }
  grab() { try { const r = this.canvas.requestPointerLock?.(); r?.catch?.(() => {}); } catch { /* refused: dragging still looks around, and the next click asks again */ } }
  free() { this.locked = false; if (document.pointerLockElement) document.exitPointerLock(); }
  find(code) { if (!this.two) return SOLO[code] ? [0, SOLO[code]] : null; for (const i of [0, 1]) if (DUO[i][code]) return [i, DUO[i][code]]; return null; }
  press(i, a) { this.p[i].held[a] = true; this.p[i].hit[a] = true; }
  clear() { this.p = [blank(), blank()]; this.look = [0, 0]; }
  pads() { const list = navigator.getGamepads ? [...navigator.getGamepads()].filter((g) => g?.connected && g.mapping === 'standard') : []; list.slice(0, 2).forEach((g, n) => { const i = this.two ? (list.length === 1 ? 1 : n) : 0, q = this.p[i], old = this.padOld[n]; if (n && !this.two) return; g.buttons.forEach((b, k) => { const a = PAD[k]; if (b.pressed && !old[k]) { this.used = 'pad'; if (k === 9) { if (this.on) this.onPause(); } else if (a) this.press(i, a); } else if (!b.pressed && old[k] && a) q.held[a] = false; old[k] = b.pressed; }); const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v); q.x = dz(g.axes[0]); q.y = dz(g.axes[1]); if (!this.two) { this.look[0] += dz(g.axes[2]) * 14; this.look[1] += dz(g.axes[3]) * 9; } }); }
  wish(i, yaw) { // turns screen directions into world directions
    const q = this.p[i], h = q.held; let x = (h.right ? 1 : 0) - (h.left ? 1 : 0) + q.x, y = (h.up ? 1 : 0) - (h.down ? 1 : 0) - q.y; if (i === 0 && this.touch?.active) { x += this.touch.x; y += this.touch.y; } const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } const s = Math.sin(yaw), c = Math.cos(yaw), o = { mx: s * y - c * x, mz: c * y + s * x, beam: !!h.beam, block: !!h.block, jumpHold: !!h.jump }; for (const k of PRESS) o[k] = !!q.hit[k]; return o;
  }
  done() { for (const q of this.p) q.hit = {}; }
}
