// Puts every person, creature, item and shot on screen and keeps them in step with the rules.
import * as THREE from 'three';
import { personSheet } from '../art/people.js';
import { creatureSheet } from '../art/creatures.js';
import { itemSheet, ITEM_ORDER, handsSheet } from '../art/props.js';
import { PEOPLE } from '../sim/villagers.js';
import { TUNE } from '../tune.js';
import { sheetTex, spriteMat } from './mats.js';
import { crateGeo } from './village.js';
import { groundY } from './nature.js';
import { isleF } from '../sim/layout.js';
const PPM = 32, V3 = new THREE.Vector3(), M4 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), GOLD = [1, 0.86, 0.45], WHITE = [1, 1, 1], RED = [1, 0.25, 0.2];
export class Actors {
  constructor(scene, mats, fx) {
    this.scene = scene; this.fx = fx; this.sheets = {}; this.live = new Map(); this.pool = {}; this.geo = {};
    const names = ['wren', ...PEOPLE.map(p => p.name.toLowerCase())]; names.forEach(n => { this.sheets[n] = sheetTex(personSheet(n)); });
    ['blot', 'skitter', 'moth', 'hulk', 'snuffer'].forEach(k => { this.sheets[k] = sheetTex(creatureSheet(k, 0)); this.sheets[k + '+'] = sheetTex(creatureSheet(k, 1)); }); this.sheets.pip = sheetTex(creatureSheet('pip')); this.sheets.items = sheetTex(itemSheet());
    const sg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position = projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; void main(){ float d = length(u-.5)*2.; gl_FragColor = vec4(.03,.03,.09, smoothstep(1.,.45,d)*.52); }' });
    this.blobs = new THREE.InstancedMesh(sg, sm, 80); this.blobs.frustumCulled = false; this.blobs.renderOrder = 1; scene.add(this.blobs);
    const rm = c => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 0 }, c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 u; uniform float k; uniform vec3 c; void main(){ vec2 q = floor((u-.5)*96.)/48.; float d = length(q); if(d>1.) discard; float ring = step(.95,d); float fill = step(d,k); gl_FragColor = vec4(c, ring*.95 + fill*.42 + .14); }' });
    this.slam = new THREE.Mesh(sg.clone(), rm(0xff4a3a)); this.slam.position.y = 0.05; this.slam.renderOrder = 2; this.slam.visible = false; scene.add(this.slam);
    this.crates = []; this.crateParts = crateGeo(); this.mats = mats; this.items = {};
    this.shotGeo = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.13, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.1, 0.7) }), 60); this.orbGeo = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.2, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.35, 1.5) }), 60); for (const m of [this.shotGeo, this.orbGeo]) { m.frustumCulled = false; m.count = 0; scene.add(m); }
    this.hands = this.makeHands();
  }
  makeHands() { const s = sheetTex(handsSheet()), m = new THREE.MeshBasicMaterial({ map: s.map, alphaTest: 0.5, depthTest: false, depthWrite: false, transparent: true, fog: false }), g = new THREE.PlaneGeometry(1, 110 / 150); s.map.repeat.set(0.5, 1); const h = new THREE.Mesh(g, m); h.renderOrder = 50; h.visible = false; h.userData.map = s.map; return h; }
  reset(g) {
    for (const s of this.live.values()) this.retire(s); this.live.clear(); this.crates.forEach(c => this.scene.remove(c.group)); this.crates = [];
    this.crateMesh ||= (() => { const t = new THREE.Group(); return this.crateParts.meshes(this.mats, t).map(m => m.geometry); })();
    g.crates.forEach((c, i) => { const group = new THREE.Group(); this.crateMesh.forEach(geo => { const m = new THREE.Mesh(geo, this.mats.wood); group.add(m); }); group.position.set(c.x, 0, c.z); group.rotation.y = 0; this.scene.add(group); this.crates.push({ group, c }); });
  }
  sprite(key, name) {
    let s = this.live.get(key); if (s && s.name === name) { s.seen = true; return s; } if (s) this.retire(s);
    s = (this.pool[name] ||= []).pop(); if (!s) { const sh = this.sheets[name], geo = this.geo[name] ||= new THREE.PlaneGeometry(sh.w / PPM, sh.h / PPM).translate(0, sh.h / PPM / 2 - 3 / PPM, 0), mat = spriteMat(sh); s = { name, sh, mat, mesh: new THREE.Mesh(geo, mat), dir: 0, flip: 1 }; s.mesh.rotation.order = 'YXZ'; }
    s.seen = true; s.sq = 0; s.dir = 0; s.flip = 1; this.scene.add(s.mesh); this.live.set(key, s); return s;
  }
  retire(s) { this.scene.remove(s.mesh); (this.pool[s.name] ||= []).push(s); }
  pose(s, x, y, z, face, frame, o = {}) { // choose front, side or back from where the camera is
    const v = this.view, rel = face - (Math.PI / 2 - v.yaw), a = Math.atan2(Math.sin(rel), Math.cos(rel)); // 0 = facing the camera
    const A = Math.abs(a), stay = 0.14; let dir = s.dir; if (A < 0.8 - (dir === 0 ? -stay : stay)) dir = 0; else if (A > 2.35 + (dir === 2 ? -stay : stay)) dir = 2; else if (A > 0.8 && A < 2.35) dir = 1; if (A > 0.3 && A < 2.84) s.flip = a > 0 ? -1 : 1; s.dir = dir;
    const sh = s.sh, u = s.mat.userData.u, f = dir === 1 && s.flip < 0, cw = 1 / sh.cols, ch = 1 / sh.rows; u.uFrame.value.set((frame + (f ? 1 : 0)) * cw, 1 - (dir + 1) * ch, f ? -cw : cw, ch);
    const F = o.flash || 0, c = o.tint || WHITE; u.uFlash.value.set(c[0], c[1], c[2], F); u.uFade.value = o.fade ?? 1; const q = o.squash || 0; s.mesh.position.set(x, y, z); s.mesh.rotation.set(-v.lean, v.yaw, o.roll || 0); s.mesh.scale.set((1 + q) * (o.size || 1), (1 - q) * (o.size || 1), 1); s.mesh.visible = !o.hide;
  }
  blob(x, z, r, y = 0) { if (this.nb >= 80) return; const g = groundY(x, z); if (g < -0.18) return; const k = 1 / (1 + y * 0.35); this.blobs.setMatrixAt(this.nb++, M4.compose(V3.set(x, g + 0.03, z), Q0, new THREE.Vector3(r * 2.3 * k, 1, r * 1.8 * k))); }
  sync(g, view, dt) {
    this.view = view; this.nb = 0; for (const s of this.live.values()) s.seen = false; const t = g.t, wf = w => Math.floor(w * 2) & 3;
    const p = g.player, sp = this.sprite('player', 'wren'), shooting = t - p.shotT < 0.22, hurt = t - p.hurtT; const pf = p.moving && !shooting ? Math.atan2(p.vz, p.vx) : p.face;
    this.pose(sp, p.x, 0, p.z, shooting ? p.face : pf, g.over === 'hurt' ? 5 : shooting ? 4 : p.moving ? wf(p.walk) : 0, { flash: hurt < 0.12 ? 0.8 : 0, tint: hurt < 0.12 ? RED : WHITE, hide: view.fp > 0.55, fade: p.grace > 0 && hurt > 0.12 && !g.over && Math.floor(t * 14) % 2 === 0 ? 0.55 : 1, squash: p.dashT > 0 ? -0.1 : 0 }); if (view.fp < 0.55) this.blob(p.x, p.z, 0.42);
    const f = g.friend, fs = this.sprite('friend', f.kind === 'pip' ? 'pip' : f.kind + '+'), small = { hulk: 0.52, moth: 0.8, skitter: 0.85 }[f.kind] || 0.95; this.pose(fs, f.x, f.y, f.z, f.face, f.kind === 'moth' ? Math.floor(t * 11) & 3 : t - (f.puff ?? -9) < 0.2 ? 4 : f.moving ? wf(f.walk) : 0, { size: small, squash: f.moving ? 0 : Math.sin(t * 3) * 0.02 }); this.blob(f.x, f.z, 0.36, f.y);
    for (const v of g.villagers) { if (v.inside) continue; const s = this.sprite('v' + v.i, v.name.toLowerCase()); this.pose(s, v.x, 0, v.z, v.face, v.snared || v.cower ? 5 : v.wave > 0 ? 4 : v.moving ? wf(v.walk) : 0, { flash: v.snared ? 0.45 + 0.1 * Math.sin(t * 6) : 0, tint: v.snared ? [0.22, 0.2, 0.5] : WHITE }); this.blob(v.x, v.z, 0.4 * v.r / 0.32); if (v.snared && Math.random() < dt * 18) this.fx.add(v.x + (Math.random() - 0.5) * 0.7, Math.random() * 1.4, v.z + 0.1, { color: 0x5a50b0, solid: 0.9, size: 0.12, vy: 0.5, life: 0.7 }); }
    for (const e of g.gloams) this.gloam(g, e, t, dt);
    for (const it of g.items) this.item(it, t);
    for (const c of this.crates) { const on = c.c.s.on; c.group.visible = on; if (on) { const k = t - c.c.hitT; c.group.rotation.z = k < 0.2 ? Math.sin(k * 60) * 0.06 : 0; } }
    for (const [k, s] of this.live) if (!s.seen) { this.retire(s); this.live.delete(k); } this.blobs.count = this.nb; this.blobs.instanceMatrix.needsUpdate = true; this.shots(g, dt);
    const S = g.slams[0]; this.slam.visible = !!S; if (S) { this.slam.position.set(S.x, 0.06, S.z); this.slam.scale.set(S.r * 2, 1, S.r * 2); this.slam.material.uniforms.k.value = 1 - S.t / S.T; }
  }
  gloam(g, e, t, dt) {
    const warm = e.calm > 0.12, s = this.sprite('g' + e.id, e.kind + (warm ? '+' : '')), hit = t - e.hitT, wind = ['wind', 'slam', 'fan', 'call', 'charge', 'leap'].includes(e.state), y = groundY(e.x, e.z) + e.y + (e.hop || 0) - Math.max(0, e.rise) * e.h * 0.9 * (isleF(e.x, e.z) > 0.95 ? 1 : 0.4);
    let fr = e.kind === 'moth' ? Math.floor(e.t * 10) & 3 : (Math.floor(e.walk * 2) & 3); if (wind && !e.calm || (e.kind === 'moth' && e.state === 'wind')) fr = 4; if (e.calm) fr = Math.floor(e.calm * 8) & 3;
    const shake = e.state === 'wind' || e.state === 'slam' || e.state === 'fan' ? Math.sin(t * 50) * 0.035 : 0, breathe = Math.sin(e.t * 4) * 0.02;
    this.pose(s, e.x + shake, y, e.z, e.calm ? Math.PI / 2 - this.view.yaw : e.face, fr, { flash: e.calm && e.calm < 0.12 ? 1 : hit < 0.09 ? 0.85 : e.stun > 0.3 ? 0.18 : 0, tint: e.stun > 0.3 && hit > 0.09 ? GOLD : WHITE, squash: hit < 0.16 ? Math.sin(hit / 0.16 * Math.PI) * 0.22 : e.state === 'wind' ? 0.13 : breathe, fade: e.calm > 0.8 ? 1 - (e.calm - 0.8) / 0.7 : 1 });
    if (e.rise < 0.5) this.blob(e.x, e.z, e.r * 1.25, e.y); if (e.feeding && Math.random() < dt * 14) { const l = e.lamp; this.fx.add(l.x, 3.4 + Math.random() * 0.4, l.z, { color: 0xffa040, size: 0.13, vx: (e.x - l.x) * 1.6, vz: (e.z - l.z) * 1.6, vy: -3, life: 0.7 }); }
    if (e.slowed && Math.random() < dt * 5) this.fx.add(e.x, e.h, e.z, { color: 0xfff0cc, size: 0.08, vy: -0.6, life: 0.6 }); if (!e.calm && e.kind !== 'moth' && Math.random() < dt * 4) this.fx.add(e.x + (Math.random() - 0.5) * e.r * 2, 0.1 + Math.random() * e.h * 0.6, e.z, { color: 0x2a2650, solid: 0.6, size: 0.13, end: 0.02, vy: 0.6, life: 0.8 });
  }
  item(it, t) {
    const s = this.sprite('i' + it.id, 'items'), i = ITEM_ORDER.indexOf(it.kind), k = it.fly > 0 ? 1 - it.fly / 0.6 : 1, x = it.fx + (it.x - it.fx) * k, z = it.fz + (it.z - it.fz) * k, y = 4 * k * (1 - k) * 1.3 + (k >= 1 ? 0.1 + Math.abs(Math.sin(it.t * 2.6)) * 0.12 : 0); this.pose(s, x, y, z, Math.PI / 2 - this.view.yaw, i, { hide: it.life < 5 && Math.floor(it.life * 6) % 2 === 0, size: 0.95, flash: 0.1 + 0.1 * Math.sin(it.t * 5), tint: GOLD }); this.blob(x, z, 0.34, y);
    if (Math.random() < 0.07) this.fx.add(x + (Math.random() - 0.5) * 0.6, 0.15, z + (Math.random() - 0.5) * 0.4, { color: 0xffd27a, size: 0.07, vy: 0.9, life: 0.8 });
  }
  shots(g, dt) {
    let n = 0; for (const s of [...g.sparks, ...g.flares]) { if (n >= 60) break; const b = s.T ? 2 : s.by ? 0.7 : 1; this.shotGeo.setMatrixAt(n++, M4.compose(V3.set(s.x, s.y, s.z), Q0, new THREE.Vector3(b, b, b))); this.fx.add(s.x, s.y, s.z, { color: s.T ? 0xffe9a0 : 0xffb040, size: 0.17 * b, life: s.T ? 0.4 : 0.16, vy: s.T ? 0.2 : 0 }); } this.shotGeo.count = n; this.shotGeo.instanceMatrix.needsUpdate = true;
    n = 0; for (const o of g.orbs) { if (n >= 60) break; const k = 1 + Math.sin(g.t * 14 + o.id) * 0.15; this.orbGeo.setMatrixAt(n++, M4.compose(V3.set(o.x, o.y, o.z), Q0, new THREE.Vector3(k, k, k))); if (Math.random() < dt * 26) this.fx.add(o.x, o.y, o.z, { color: 0x8a7ad8, solid: 0.8, size: 0.16, life: 0.45 }); } this.orbGeo.count = n; this.orbGeo.instanceMatrix.needsUpdate = true;
  }
}
