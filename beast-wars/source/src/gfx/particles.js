// One pool of flat sprites for sparks, smoke, rings, marks, leaves and sky lanterns.
export const K = { glow: 0, streak: 1, smoke: 2, ring: 3, scorch: 4, gring: 5, shade: 6, star: 7, leaf: 8, chunk: 9, lantern: 10, splash: 11, burst: 12, flame: 13 };
const FL = 12, MAX = 1400;
export class Particles {
  constructor(gl) { this.gl = gl; this.list = []; const g = gl.g; this.buf = g.createBuffer(); this.vao = g.createVertexArray(); this.arr = new Float32Array(MAX * FL); g.bindVertexArray(this.vao); g.bindBuffer(g.ARRAY_BUFFER, this.buf); g.bufferData(g.ARRAY_BUFFER, this.arr.byteLength, g.DYNAMIC_DRAW); for (let i = 0; i < 3; i++) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 4, g.FLOAT, false, FL * 4, i * 16); g.vertexAttribDivisor(i, 1); } g.bindVertexArray(null); this.density = 1; }
  add(o) { if (this.list.length > 1100) { const k = this.list.findIndex((p) => !p.keep); if (k >= 0) this.list.splice(k, 1); } this.list.push({ kind: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0.2, s1: null, life: 0.5, t: 0, c: [1, 1, 1], a: 1, g: 0, drag: 0, rot: 0, vr: 0, add: true, len: 0, floor: false, ...o }); }
  burst(n, f) { n = Math.max(1, Math.round(n * this.density)); for (let i = 0; i < n; i++) this.add(f(i, n)); }
  update(dt) {
    for (const p of this.list) { p.t += dt; const d = Math.exp(-p.drag * dt); p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.vr * dt; if (p.sway) { p.x += Math.sin(p.t * 2 + p.sway) * dt * 0.6; p.z += Math.cos(p.t * 1.6 + p.sway) * dt * 0.6; } if (p.floor && p.y < 0.03) { p.y = 0.03; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; p.vr *= 0.5; } }
    this.list = this.list.filter((p) => p.t < p.life);
  }
  draw(prog, extra, add) {
    let n = 0; const a = this.arr; for (const set of [extra, this.list]) for (const p of set) { if ((p.add !== false) !== add || n >= MAX) continue; const k = p.life ? p.t / p.life : 0, o = n++ * FL, s = p.s1 == null ? p.s : p.s + (p.s1 - p.s) * (1 - (1 - k) * (1 - k)), f = p.life ? Math.min(1, (1 - k) * (p.hold || 1.6)) * Math.min(1, (p.fadeIn ? p.t / p.fadeIn : 1)) : 1;
      a[o] = p.x; a[o + 1] = p.y; a[o + 2] = p.z; a[o + 3] = s; a[o + 4] = p.c[0]; a[o + 5] = p.c[1]; a[o + 6] = p.c[2]; a[o + 7] = (p.a ?? 1) * f; a[o + 8] = p.kind; if (p.kind === 1) { a[o + 9] = p.vx * p.len; a[o + 10] = p.vy * p.len; a[o + 11] = p.vz * p.len; } else a[o + 9] = p.rot || 0; }
    if (!n) return; const g = this.gl.g; g.bindVertexArray(this.vao); g.bindBuffer(g.ARRAY_BUFFER, this.buf); g.bufferSubData(g.ARRAY_BUFFER, 0, a, 0, n * FL); g.uniform1f(prog.u.uAdd, add ? 1 : 0); g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, n); this.gl.calls++;
  }
}
