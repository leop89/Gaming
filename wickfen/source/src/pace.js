// Keeps to a frame limit on any screen by carrying leftover time to the next frame.
export class Pace {
  constructor() { this.last = 0; this.prev = 0; }
  start(t) { this.last = this.prev = t; }
  due(now, cap) { // returns milliseconds since the last drawn frame, or 0 when it is too soon
    const ms = now - this.last; if (cap && ms < cap - 1.2) return 0; this.last = cap && ms > cap ? now - (ms % cap) : now; const real = now - this.prev; this.prev = now; return Math.max(0.01, real);
  }
}
