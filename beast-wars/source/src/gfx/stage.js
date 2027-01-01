// Puts everything on screen each frame: shadows, world, fighters, crowd, glows, particles, bloom.
import { GL } from './gl.js'; import * as SH from './shaders.js'; import { M, V } from './math.js';
import { buildArena, buildGifts, buildShapes, FLOOR } from './arena.js'; import { LIGHT2 } from '../specials.js'; import { LOOK, buildField, buildPillars } from './fields.js'; import { buildProps } from './props.js'; import { buildMovers } from './scenery.js'; import { rng } from '../util.js'; import { BEASTS } from './beasts.js'; import { Crowd } from './people.js';
import { Particles } from './particles.js'; import { Camera } from './camera.js'; import { solve } from './rig.js'; import { animate, newView, PORTRAIT } from './anim.js'; import { ROSTER, byId } from '../roster.js'; import { clamp } from '../util.js';
export const QUALITY = { low: { shells: 0, scale: 0.7, msaa: 0, shadow: 1024, soft: 0, bloom: 0, crowd: 0.5, density: 0.5 }, medium: { shells: 7, scale: 0.9, msaa: 2, shadow: 1536, soft: 1, bloom: 0.8, crowd: 0.8, density: 0.8 }, high: { shells: 14, scale: 1, msaa: 4, shadow: 2048, soft: 1, bloom: 1, crowd: 1, density: 1 } };
const SUN = V.norm([-0.62, 0.42, -0.66]), SUNC = [2.3, 1.08, 0.52], ID = M.ident();

export class Stage {
  constructor(canvas) { this.canvas = canvas; this.gl = new GL(canvas); this.cam = new Camera(); this.beasts = {}; this.time = 0; this.auto = 1; this.lights = []; this.glows = []; this.sprites = []; this.hurt = 0; this.portraits = {}; this.dim = 1; }
  // Built in small steps so the loading bar can move
  *build() {
    const gl = this.gl; this.p = { lit: gl.program(SH.LIT_VS(false), SH.LIT_FS), beast: gl.program(SH.LIT_VS(true), SH.BEAST_FS), dep: gl.program(SH.DEPTH_VS(false), SH.DEPTH_FS), depS: gl.program(SH.DEPTH_VS(true), SH.DEPTH_FS), sky: gl.program(SH.QUAD_VS, SH.SKY_FS), glow: gl.program(SH.GLOW_VS, SH.GLOW_FS), part: gl.program(SH.PART_VS, SH.PART_FS), blur: gl.program(SH.QUAD_VS, SH.BLOOM_FS), post: gl.program(SH.QUAD_VS, SH.POST_FS) }; yield;
    const ar = buildArena(); this.arena = { props: gl.mesh(ar.props), ring: gl.mesh(ar.ring), land: gl.mesh(ar.land), flat: gl.mesh(ar.flat), base: Object.fromEntries(Object.entries(ar.base).map(([k, m]) => [k, gl.mesh(m)])) }; yield; this.dress = { terrace: this.arena.props }; for (const id of ['pit', 'harbour', 'chapel']) { this.dress[id] = gl.mesh(buildField(id)); yield; } this.movers = {}; for (const id of Object.keys(LOOK)) this.movers[id] = buildMovers(id, rng(31)).map(([m, f]) => ({ mesh: gl.mesh(m), f })); this.pillarMesh = Object.fromEntries(Object.entries(buildPillars()).map(([k, q]) => [k, { up: gl.mesh(q.up), low: gl.mesh(q.low) }])); this.field('terrace'); yield;
    const each = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, gl.mesh(m)])); this.giftMesh = each(buildGifts()); this.propMesh = each(buildProps()); this.shape = each(buildShapes()); yield;
    for (const d of ROSTER) { const b = BEASTS[d.id](); this.beasts[d.id] = { rig: b.rig, face: b.face, tris: b.mesh.i.length / 3, mesh: gl.mesh(b.mesh), form: b.form ? gl.mesh(b.form) : null, form2: b.form2 ? gl.mesh(b.form2) : null }; yield; }
    this.crowd = new Crowd(); for (const m of this.crowd.models) m.gpu = gl.mesh(m.mesh); this.parts = new Particles(gl); yield;
  }
  field(id) { this.fieldId = LOOK[id] ? id : 'terrace'; this.look = LOOK[this.fieldId]; this.heat = 0; this.bolt = 0; }
  // Colours that belong to the battlefield
  paint(p) { const g = this.gl.g, k = this.look; if (p.u.uSk) g.uniform3fv(p.u.uSk, k.sky.flat()); if (p.u.uFg) { g.uniform3fv(p.u.uFg, k.fog.flat()); g.uniform3fv(p.u.uAm, k.amb.flat()); } if (p.u.uSt) g.uniform3fv(p.u.uSt, [...k.stone.flat(), ...k.mark, ...k.joint]); if (p.u.uField) g.uniform1i(p.u.uField, k.kind); if (p.u.uHeat) g.uniform1f(p.u.uHeat, this.heat || 0); if (p.u.uBolt) g.uniform1f(p.u.uBolt, this.bolt || 0); if (p.u.uForm2) g.uniform1f(p.u.uForm2, 0); }
  quality(name) { const q = QUALITY[name] || QUALITY.high; this.q = q; if (this.sh) { this.gl.free(this.sh); } this.sh = this.gl.shadow(q.shadow); if (this.parts) this.parts.density = q.density; this.size = ''; }
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = this.canvas.clientWidth || 1280, ch = this.canvas.clientHeight || 720, w = Math.max(2, Math.round(cw * dpr)), h = Math.max(2, Math.round(ch * dpr)), k = this.q.scale * this.auto, key = `${w}x${h}x${k}x${this.q.msaa}`; if (key === this.size) return;
    this.size = key; this.canvas.width = w; this.canvas.height = h; const g = this.gl; for (const t of ['rt', 'b1', 'b1t', 'b2', 'b2t']) { g.free(this[t]); this[t] = null; }
    const rw = Math.max(2, Math.round(w * k)), rh = Math.max(2, Math.round(h * k)); this.rt = g.target(rw, rh, this.q.msaa, true); if (this.q.bloom) { const s = (n) => [Math.max(2, rw >> n), Math.max(2, rh >> n)]; this.b1 = g.target(...s(2)); this.b1t = g.target(...s(2)); this.b2 = g.target(...s(4)); this.b2t = g.target(...s(4)); }
  }
  actor(id) { return { id, def: byId(id), view: newView(), bones: new Float32Array(18 * 16), yaw: 0, flash: 0, glow: 0, hide: 0 }; }
  poseActor(a, f, p, dt) {
    // Bodies stretch when they fly, squash when they land or take a blow, then spring back
    const q = a.sq || (a.sq = { v: 0, x: 0, y: 0 }); if (f.grounded && !a.wasG) q.v -= Math.min(5, (a.fall || 0) * 0.42); a.wasG = f.grounded; a.fall = Math.max(0, -f.v.y); if (f.st !== a.wasSt && ['stun', 'air'].includes(f.st)) q.v += f.st === 'air' ? 2.6 : -1.7; if (f.st !== a.wasSt && f.st === 'dash') q.v -= 1.4; a.wasSt = f.st;
    const h = Math.min(dt, 0.033); q.v += (-q.x * 210 - q.v * 15) * h; q.x += q.v * h; const air = f.grounded ? 0 : clamp(Math.abs(f.v.y) * 0.007, 0, 0.09), y = clamp(1 + q.x + air, 0.8, 1.2), xz = 1 / Math.sqrt(y), w = a.warp, gr = 1 + 0.14 * (a.form2 || 0), s = w ? w.s : [gr, gr, gr];
    if (w) p = { x: p.x, y: p.y + w.dy, z: p.z }; const jit = a.jolt > 0 ? Math.sin(this.jt = (this.jt || 0) + 2.4) * 0.045 * a.jolt : 0; a.m = M.trs([p.x + this.cam.right[0] * jit, p.y, p.z + this.cam.right[2] * jit], Math.atan2(f.dir.x, f.dir.z), [xz * s[0], y * s[1], xz * s[2]]); solve(this.beasts[a.id].rig, animate(a.view, f, this.time, dt), a.bones); a.p = p; }

  shadowPass(actors, gifts) {
    const g = this.gl.g, focus = [0, 0, 0]; let R = 12.5; const lv = M.look(V.add(focus, V.mul(SUN, 40)), focus); this.svp = M.mul(M.ortho(R, 5, 80), lv);
    g.bindFramebuffer(g.FRAMEBUFFER, this.sh.fb); g.viewport(0, 0, this.sh.w, this.sh.h); g.clear(g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.depthMask(true); g.disable(g.CULL_FACE); g.enable(g.POLYGON_OFFSET_FILL); g.polygonOffset(1.6, 3);
    let p = this.p.dep; g.useProgram(p.p); g.uniformMatrix4fv(p.u.uVP, false, this.svp); for (const x of gifts) { g.uniformMatrix4fv(p.u.uM, false, x.m); this.gl.draw(x.mesh); }
    p = this.p.depS; g.useProgram(p.p); g.uniformMatrix4fv(p.u.uVP, false, this.svp); for (const a of actors) if (!a.hide) { g.uniformMatrix4fv(p.u.uM, false, a.m); g.uniformMatrix4fv(p.u.uB, false, a.bones); this.gl.draw(this.beasts[a.id].mesh); } g.disable(g.POLYGON_OFFSET_FILL);
  }
  // The scenery's own shadow, drawn once per field because neither it nor the sun moves
  worldShadow() {
    if (this.shadeOf === this.fieldId) return; this.shadeOf = this.fieldId; const g = this.gl.g; this.shW ||= this.gl.shadow(2048); this.svpW = M.mul(M.ortho(27, 1, 150), M.look(V.mul(SUN, 75), [0, 0, 0]));
    g.bindFramebuffer(g.FRAMEBUFFER, this.shW.fb); g.viewport(0, 0, 2048, 2048); g.depthMask(true); g.enable(g.DEPTH_TEST); g.clear(g.DEPTH_BUFFER_BIT); g.disable(g.CULL_FACE); g.enable(g.POLYGON_OFFSET_FILL); g.polygonOffset(1.8, 4); const p = this.p.dep; g.useProgram(p.p); g.uniformMatrix4fv(p.u.uVP, false, this.svpW); g.uniformMatrix4fv(p.u.uM, false, ID); this.gl.draw(this.dress[this.fieldId]); if (this.fieldId !== 'terrace') this.gl.draw(this.arena.base[this.fieldId]); g.disable(g.POLYGON_OFFSET_FILL);
  }
  common(p) {
    const g = this.gl.g, c = this.cam; g.useProgram(p.p); g.uniformMatrix4fv(p.u.uVP, false, c.vp); g.uniform3fv(p.u.uEye, c.e); if (p.u.uTime) g.uniform1f(p.u.uTime, this.time);
    if (p.u.uSh) { g.uniformMatrix4fv(p.u.uSh, false, this.svp); g.uniform3fv(p.u.uSun, SUN); g.uniform3fv(p.u.uSunC, this.look.sun); this.paint(p); g.uniform1i(p.u.uShadow, 3); g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, this.sh.tex); g.uniform1i(p.u.uShadowW, 4); g.uniformMatrix4fv(p.u.uShW, false, this.svpW); g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, this.shW.tex); g.activeTexture(g.TEXTURE0); g.uniform1i(p.u.uSoft, this.q.soft); g.uniform1f(p.u.uDim, this.dim); g.uniform3f(p.u.uTint, 1, 1, 1); g.uniform1f(p.u.uKind, 0); g.uniform1f(p.u.uFlash, 0); if (p.u.uEyeV) g.uniform3fv(p.u.uEyeV, c.e); if (p.u.uInk) { g.uniform1f(p.u.uInk, 0); g.uniform1f(p.u.uShell, 0); }
      const lp = new Float32Array(20), lc = new Float32Array(15); this.lights.slice(0, 5).forEach((l, i) => { lp.set([l.x, l.y, l.z, l.r], i * 4); lc.set(l.c.map((v) => v * v * Math.min(l.k, 5) * 0.3), i * 3); }); for (let i = this.lights.length; i < 5; i++) lp[i * 4 + 3] = 1; g.uniform4fv(p.u.uLP, lp); g.uniform3fv(p.u.uLC, lc); } return p;
  }
  render(actors, gifts = [], o = {}) {
    const g = this.gl.g, c = this.cam; this.gl.calls = 0; this.resize(); this.worldShadow(); this.shadowPass(actors, gifts); const rt = this.rt; g.bindFramebuffer(g.FRAMEBUFFER, rt.ms || rt.fb); g.viewport(0, 0, rt.w, rt.h); g.clearColor(0, 0, 0, 1); g.disable(g.BLEND); g.depthMask(true); g.clear(g.DEPTH_BUFFER_BIT | g.COLOR_BUFFER_BIT);
    let p = this.common(this.p.beast); g.uniform1i(p.u.uMode, 2);
    for (const a of actors) if (!a.hide) { g.uniformMatrix4fv(p.u.uM, false, a.m); g.uniformMatrix4fv(p.u.uB, false, a.bones); g.uniform1f(p.u.uFlash, a.flash); g.uniform1f(p.u.uKind, a.glow); g.uniform3fv(p.u.uGlow, (a.form2 || 0) > 0.3 ? LIGHT2[a.id] : a.def.color); g.uniform3fv(p.u.uTint, a.tint || [1, 1, 1]); this.skinned(p, a); }
    if (p.u.uGhost) g.uniform1f(p.u.uGhost, 0); if (!o.noCrowd) { g.uniform1f(p.u.uToon, this.toon ? 1 : 0); g.uniform1f(p.u.uFlash, 0); g.uniform1f(p.u.uKind, 0); g.uniform3f(p.u.uTint, 1, 1, 1); const n = this.q.crowd; this.crowd.list.forEach((q, i) => { if ((i * 0.618) % 1 >= n) return; const dx = q.x - c.e[0], dz = q.z - c.e[2]; if (dx * c.fwd[0] + dz * c.fwd[2] < -1) return; g.uniformMatrix4fv(p.u.uM, false, M.trs([q.x, q.y + q.hop, q.z], q.yaw)); g.uniformMatrix4fv(p.u.uB, false, q.bones); this.gl.draw(this.crowd.models[q.model].gpu); }); }
    p = this.common(this.p.lit); g.uniformMatrix4fv(p.u.uM, false, ID); g.uniform1i(p.u.uMode, 0); this.gl.draw(this.dress[this.fieldId]); if (this.fieldId !== 'terrace') { g.uniform3fv(p.u.uTint, { pit: [0.42, 0.36, 0.38], harbour: [0.5, 0.58, 0.6], chapel: [0.85, 0.95, 1.2] }[this.fieldId]); this.gl.draw(this.arena.base[this.fieldId]); g.uniform3f(p.u.uTint, 1, 1, 1); } for (const x of this.movers[this.fieldId]) { g.uniformMatrix4fv(p.u.uM, false, x.f(this.time)); this.gl.draw(x.mesh); } g.uniformMatrix4fv(p.u.uM, false, ID); g.uniform1i(p.u.uMode, 1); this.gl.draw(this.arena.ring); g.uniform1i(p.u.uMode, 3); this.gl.draw(this.fieldId === 'pit' || this.fieldId === 'harbour' ? this.arena.flat : this.arena.land); g.uniform1i(p.u.uMode, 4); for (const x of gifts) { g.uniformMatrix4fv(p.u.uM, false, x.m); this.gl.draw(x.mesh); }
    this.sky(); this.translucent(); this.gl.resolve(rt); this.post();
  }
  // Fur or flat colour, then the ink line, then the transformation if it is lit
  skinned(p, a) {
    this.gl.g.uniform1f(p.u.uCracks, this.brutal ? a.cracks || 0 : 0);
    const g = this.gl.g, b = this.beasts[a.id], draw = () => this.gl.draw(b.mesh), two = a.form2 || 0; g.uniform1f(p.u.uForm2, two); g.uniform1f(p.u.uToon, this.toon ? 1 : 0);
    if (this.toon) {
      draw(); g.uniform1f(p.u.uInk, 0.0085 * (a.def.height / 1.8)); draw(); if (a.form > 0.02 && b.form) this.gl.draw(b.form); g.uniform1f(p.u.uInk, 0);
    } else {
      const n = this.auto < 0.8 ? this.q.shells >> 1 : this.q.shells; g.uniform1f(p.u.uFur, { brackjaw: 0, skirl: 0.012, vesper: 0.017, harrow: 0.034 }[a.id] ?? 0.022);
      for (let k = 0; k <= n; k++) { g.uniform1f(p.u.uShell, k / Math.max(1, n)); draw(); if (a.id === 'brackjaw') break; } g.uniform1f(p.u.uShell, 0);
    }
    if (a.form > 0.02 && b.form) this.gl.draw(b.form); if (two > 0.02 && b.form2) this.gl.draw(b.form2); g.uniform1f(p.u.uForm2, 0); g.uniform1f(p.u.uToon, 0); g.uniform1f(p.u.uCracks, 0);
  }
  // After-images: a few faded copies of where a fast fighter just was
  snap(a) { const L = a.ghosts || (a.ghosts = []); L.push({ m: a.m, bones: a.bones.slice(), t: 0 }); if (L.length > 5) L.shift(); }
  ghosts(actors, dt) {
    const g = this.gl.g; let p = null; for (const a of actors) { if (!a.ghosts?.length || a.hide) continue; if (!p) { p = this.common(this.p.beast); g.uniform1i(p.u.uMode, 2); g.uniform1f(p.u.uToon, 0); }
      for (const q of a.ghosts) { q.t += dt; const k = 1 - q.t / 0.2; if (k <= 0) continue; g.uniform1f(p.u.uGhost, k * k * 0.42); g.uniform3fv(p.u.uGlow, a.def.color); g.uniformMatrix4fv(p.u.uM, false, q.m); g.uniformMatrix4fv(p.u.uB, false, q.bones); this.gl.draw(this.beasts[a.id].mesh); } a.ghosts = a.ghosts.filter((q) => q.t < 0.2); } if (p) g.uniform1f(p.u.uGhost, 0);
  }
  sky() { const g = this.gl.g, p = this.p.sky, c = this.cam; g.useProgram(p.p); this.paint(p); g.depthFunc(g.LEQUAL); g.uniform3fv(p.u.uR, c.right); g.uniform3fv(p.u.uU, c.up); g.uniform3fv(p.u.uF, c.fwd); g.uniform3fv(p.u.uSun, SUN); g.uniform2f(p.u.uT, 1 / c.proj[0], 1 / c.proj[5]); g.uniform1f(p.u.uTime, this.time); g.uniform1f(p.u.uDim, this.dim); this.gl.full(); }
  translucent() {
    const g = this.gl.g, c = this.cam; g.enable(g.BLEND); g.depthMask(false); let p = this.p.part; g.useProgram(p.p); g.uniformMatrix4fv(p.u.uVP, false, c.vp); g.uniform3fv(p.u.uR, c.right); g.uniform3fv(p.u.uU, c.up); g.uniform3fv(p.u.uEye, c.e); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE); this.parts.draw(p, this.sprites, false);
    g.blendFunc(g.ONE, g.ONE); this.ghosts(this.actors || [], this.dt || 0.016);
    p = this.p.glow; g.useProgram(p.p); g.uniformMatrix4fv(p.u.uVP, false, c.vp); g.uniform3fv(p.u.uEye, c.e); g.uniform1f(p.u.uTime, this.time); g.blendFunc(g.ONE, g.ONE); g.enable(g.CULL_FACE);
    for (const x of this.glows) { g.cullFace(x.kind === 4 ? g.FRONT : g.BACK); if (x.kind === 4) g.disable(g.CULL_FACE); else g.enable(g.CULL_FACE); g.uniform1i(p.u.uKindOf, x.kind); g.uniform3fv(p.u.uC, x.c); g.uniform1f(p.u.uA, x.a); g.uniform3fv(p.u.uHit, x.hit || [0, 0, 0]); g.uniformMatrix4fv(p.u.uM, false, x.m); this.gl.draw(this.shape[x.shape]); } g.disable(g.CULL_FACE);
    p = this.p.part; g.useProgram(p.p); g.blendFunc(g.ONE, g.ONE); this.parts.draw(p, this.sprites, true); g.disable(g.BLEND); g.depthMask(true);
  }
  pass(p, src, dst, px, cut) { const g = this.gl.g; g.bindFramebuffer(g.FRAMEBUFFER, dst.fb); g.viewport(0, 0, dst.w, dst.h); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, src.tex); g.uniform1i(p.u.uTex, 0); g.uniform2f(p.u.uPx, px[0], px[1]); g.uniform1f(p.u.uCut, cut); this.gl.full(); }
  post() {
    const g = this.gl.g; g.disable(g.DEPTH_TEST); const b = this.q.bloom; if (b) { const p = this.p.blur; g.useProgram(p.p); this.pass(p, this.rt, this.b1t, [1.5 / this.b1.w, 0], 1.05); this.pass(p, this.b1t, this.b1, [0, 1.2 / this.b1.h], 0); this.pass(p, this.b1, this.b2t, [1.3 / this.b2.w, 0], 0); this.pass(p, this.b2t, this.b2, [0, 1.3 / this.b2.h], 0); }
    const p = this.p.post; g.useProgram(p.p); g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, this.canvas.width, this.canvas.height); [[this.rt, 'uTex'], [this.b1 || this.rt, 'uB1'], [this.b2 || this.rt, 'uB2']].forEach(([t, n], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t.tex); g.uniform1i(p.u[n], i); }); g.uniform1f(p.u.uBloom, b * 0.55); g.uniform1f(p.u.uHurt, this.hurt); g.uniform1f(p.u.uTime, this.time % 10); g.uniform1f(p.u.uLines, this.toon ? this.lines || 0 : 0); g.uniform1f(p.u.uPunch, this.toon && !this.calm ? this.punch || 0 : 0); g.uniform1f(p.u.uBreak, this.brutal ? this.broken || 0 : 0); g.uniform2fv(p.u.uFocus, this.focus || [0.5, 0.5]); this.gl.full(); g.enable(g.DEPTH_TEST);
  }
  // Head-and-shoulders picture of every fighter for the menus and health bars
  portrait(id) {
    const a = this.actor(id), b = this.beasts[id], f = { x: 0, y: 0, z: 0 }; a.m = M.trs([0, 0, 0], Math.PI + 0.75); solve(b.rig, PORTRAIT, a.bones); a.p = f; const h = b.face[1], dir = V.norm([-0.62, 0.06, -0.8]), s = { quillow: 1, vesper: 1.02, brackjaw: 1.22, skirl: 0.72, tallowmane: 1.12, harrow: 1.72 }[id];
    const cam = this.cam, keep = { ...cam }; const at = [0, h + { harrow: 0.22, vesper: 0.06, tallowmane: 0.12, skirl: -0.02 }[id] || h, 0]; at[1] = h - 0.05 + ({ harrow: 0, vesper: 0, tallowmane: 0, quillow: 0.02 }[id] || 0); at[0] = dir[0] * b.face[2] * 1.6; at[2] = dir[2] * b.face[2] * 1.6; cam.snap = true; cam.fov = 21; this.field('terrace'); cam.shakeAmt = 0; cam.kick = 0; const cs = this.canvas.style.cssText; this.canvas.style.cssText = 'position:fixed;width:384px;height:384px'; cam.update({ e: V.add(at, V.mul(dir, 1.8 * s)), a: at }, 0.016, 0, 1, false); this.glows = []; this.sprites = []; this.lights = [];
    this.render([a], [], { noCrowd: true }); const c = document.createElement('canvas'); c.width = c.height = 384; c.getContext('2d').drawImage(this.canvas, 0, 0, 384, 384); this.canvas.style.cssText = cs; Object.assign(cam, keep); cam.snap = true; return (this.portraits[id] = c.toDataURL('image/png'));
  }
}
