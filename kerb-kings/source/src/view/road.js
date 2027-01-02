// The circuit surface, kerbs, verges, barriers with banners, the rock gallery and the jump.
import * as THREE from 'three';
import { patchSun, shared } from './sun.js';
import { GLSL, uniforms, worldVertex } from './surfaces.js';
const srgb = (c) => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map((v) => v); };

// Builds meshes that follow the track from rows of (sideways distance, height above road).
class Strip {
  constructor(track) { this.t = track; this.p = []; this.c = []; this.m = []; this.i = []; this.u = []; }
  // section(s, i) gives [[d, y, colour, layer, rough], ...] or null to leave a gap
  run(from, to, step, section, flip = false) {
    let prev = null; const n = Math.max(1, Math.round((to - from) / step));
    for (let k = 0; k <= n; k++) {
      const s = from + (to - from) * k / n, row = section(s, k); if (!row) { prev = null; continue; }
      const base = this.p.length / 3; for (const [d, y, col, lay = 0, rough = 0.85, metal = 0, glow = 0] of row) { const q = this.t.point(s, d); this.p.push(q.x, q.y + y, q.z); this.c.push(...srgb(col), 255); this.m.push(rough * 255, metal * 255, lay * 20, glow * 255); }
      if (prev !== null) for (let j = 0; j < row.length - 1; j++) { const a = prev + j, b = base + j; if (flip) this.i.push(a, b, a + 1, a + 1, b, b + 1); else this.i.push(a, a + 1, b, a + 1, b + 1, b); } prev = base;
    }
    return this;
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(new Uint8Array(this.c), 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(new Uint8Array(this.m), 4, true)); g.setIndex(this.i);
    const f = g.toNonIndexed(); f.computeVertexNormals(); const o = new THREE.Mesh(f, mat); o.receiveShadow = true; o.userData.still = true; return o;
  }
}
function asphaltMaterial(track, look) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms(), { uStart: { value: track.start }, uLip: { value: track.lip }, uLand: { value: track.land }, uRoad: shared.uRoad, uWet: shared.uWet, uLine: shared.uLine, uSide: { value: look.side || 0 } }); patchSun(s);
    s.vertexShader = worldVertex(s.vertexShader).replace('#include <common>', '#include <common>\nattribute vec4 aR; varying vec4 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aR;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vR; uniform float uStart,uLip,uLand,uWet; uniform vec3 uRoad; uniform vec4 uLine; uniform float uSide; float pud;${GLSL} float rub, pnt; float box(float a,float b,float x,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}`)
      .replace('#include <color_fragment>', `float d=vR.y, S=vR.x, hw=vR.w; vec2 q=vW.xz*.27; float n1=cloudy(vW.xz*.11), n2=cloudy(vW.xz*.9); vec3 a=detail(q,5.); a=mix(a,detail(q*.27+.3,5.),.4); a*=uRoad*(.82+.36*n1); pud=uWet*smoothstep(.34,.62,n1*.75+n2*.25); a*=1.-.55*pud; if(uSnow>0.) a=mix(a,vec3(.70,.77,.90),uSnow*.85*smoothstep(.42,.80,n1*.45+n2*.35+abs(d)/hw*.42-exp(-pow((d-vR.z)/2.6,2.))*.34));
 float pat=step(.62,vn(vec2(floor(S/17.)*3.7,1.3)))*step(.5,vn(vec2(floor(S/17.)*9.1,4.)))*box(-hw*.9,-.6,d,.02); a*=1.-.16*pat; rub=exp(-pow((d-vR.z)/2.3,2.))*(.62+.5*n2); float t1=exp(-pow((d-vR.z-.85)/.34,2.))+exp(-pow((d-vR.z+.85)/.34,2.)); a*=1.-.44*rub-.16*min(1.,t1)*n2;
 float fw=fwidth(d), w=max(.012,fw*.6), ed=abs(d); pnt=box(hw-.38,hw-.20,ed,w); float ds=S-uStart; float fs=max(.02,fwidth(S)*.6);
 if(abs(ds)<1.25){ vec2 c=floor(vec2(d,ds)/.62+.0001); pnt=max(pnt*0.,mod(c.x+c.y,2.)); a=mix(a,vec3(.018),.9); }
 float gr=(-ds-4.4)/5.2, gi=floor(gr); if(gr>0.&&gr<8.){ float side=mod(gi,2.)<.5?-3.3:3.3, gx=abs(d-side), gs=fract(gr)*5.2; pnt=max(pnt,box(.0,.13,gs,fs*.6)*step(gx,1.25)); pnt=max(pnt,box(1.12,1.25,gx,w)*step(gs,1.6)); }
 float jl=uLip-S; if(jl>2.&&jl<19.){ float v=fract((jl+ed*.8)/6.5); pnt=max(pnt,box(.0,.30,v,fs*.2)*step(ed,hw-1.2)*.9); }
 if(jl>-.2&&jl<1.3){ pnt=mod(floor(d/.9)+step(.65,jl),2.); a=vec3(.02); }
 float wear=smoothstep(.15,.55,n2*.65+n1*.35)*(1.-.55*rub); vec3 pc=(jl>-.2&&jl<19.)?vec3(1.,.55,.05):min(uLine.rgb,vec3(1.)); diffuseColor.rgb=mix(a,pc*.82,pnt*mix(.55,1.,wear));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.86-.26*rub,.5,pnt*.6),.07,pud*.92);').replace('#include <emissivemap_fragment>', 'if(uSide>0.){ vec3 sg=vec3(1.,.10,.45)*exp(-max(0.,hw+1.8-d)/2.4)+vec3(.08,.62,1.)*exp(-max(0.,hw+1.8+d)/2.4); totalEmissiveRadiance+=sg*uSide*(.10+pud*.75)*(.55+.45*n1); } totalEmissiveRadiance+=uLine.rgb*uLine.w*pnt*((S>uLip-19.&&S<uLip+2.)||abs(S-uStart)<1.3?0.:1.);').replace('#include <normal_fragment_maps>', 'normal=bend(normal,q,5.,.9*(1.-.5*pnt)*(1.-pud*.9));').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.75;');
  }; m.customProgramCacheKey = () => 'asphalt'; return m;
}
function asphalt(track, look) {
  const p = [], r = [], ix = [], C = 10; let prev = -1; const n = track.n * 1;
  for (let k = 0; k <= n; k++) {
    let s = k * track.step; const m = track.mod(s); const inGap = m > track.lip + 0.01 && m < track.land - 0.01; if (inGap) { prev = -1; continue; }
    const half = track.get('half', s), base = p.length / 3; for (let j = 0; j <= C; j++) { const d = half * (j / C * 2 - 1), q = track.point(s, d); p.push(q.x, q.y, q.z); r.push(s, d, track.get('line', s), half); }
    if (prev >= 0) for (let j = 0; j < C; j++) { const a = prev + j, b = base + j; ix.push(a, a + 1, b, a + 1, b + 1, b); } prev = base;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.Float32BufferAttribute(r, 4)); g.setIndex(ix); g.computeVertexNormals(); const o = new THREE.Mesh(g, asphaltMaterial(track, look)); o.receiveShadow = true; o.userData.still = true; return o;
}
const ADS = [['#0f4fb5', '#fff', 'BRISA'], ['#e3122c', '#fff', 'VELOCE'], ['#ffc21a', '#151515', null], ['#0d8a5f', '#fff', 'LIMONATA'], ['#151515', '#ffc21a', 'KERB KINGS'], ['#f6f1e4', '#d3262f', 'GELATI NOVE'], ['#6a2bb8', '#fff', 'NOTTE FM'], ['#ff6a1a', '#fff', 'TURBO TORTA']];
export function adSheet(name = 'PORTO SOLE') {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
  ADS.forEach(([a, b, w0], i) => { const w = w0 || name; const y = i * 128; g.fillStyle = a; g.fillRect(0, y, 1024, 128); g.fillStyle = b; g.globalAlpha = 0.16; for (let k = -1; k < 9; k++) { g.beginPath(); g.moveTo(k * 130, y + 128); g.lineTo(k * 130 + 50, y + 128); g.lineTo(k * 130 + 120, y); g.lineTo(k * 130 + 70, y); g.fill(); } g.globalAlpha = 1; let z = 104; do { g.font = `italic 900 ${z}px "Barlow Condensed", sans-serif`; z -= 4; } while (g.measureText(w).width > 400); g.fillText(w, 256, y + 70); g.fillText(w, 768, y + 70); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const plainLit = (o) => { const m = new THREE.MeshStandardMaterial(o); m.onBeforeCompile = patchSun; m.customProgramCacheKey = () => 'plain' + Object.keys(o).join(); return m; };
function banners(track, sheet, spans) {
  const p = [], u = [], ix = [];
  for (const [from, to, side, lift = 0.1, high = 0.82, out = 0] of spans) for (let s = from, k = 0; s < to - 4; s += 9, k++) for (let j = 0; j < 3; j++) {
    const row = (k * 5 + (side > 0 ? 3 : 0)) % ADS.length, b = p.length / 3;
    for (const f of [j, j + 1]) { const S = s + f * 3, d = side * ((side > 0 ? track.get('wallR', S) : track.get('wallL', S)) - 0.03 + out), q = track.point(S, d); for (const h of [lift, lift + high]) { p.push(q.x, q.y + h, q.z); const x = side > 0 ? 1 - f / 3 : f / 3; u.push(x, 1 - (row + (h > lift ? 0.02 : 0.98)) / ADS.length); } }
    if (side > 0) ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); else ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const o = new THREE.Mesh(g, plainLit({ map: sheet, roughness: 0.5, side: THREE.DoubleSide })); o.receiveShadow = true; o.userData.still = true; return o;
}
function kerbs(track, mat) {
  const k = new Strip(track);
  for (const side of [-1, 1]) for (let i = 0; i < track.n; i++) {
    const s = i * track.step, m = s + track.step / 2; if ((m > track.lip - 46 && m < track.land + 26) || (m > track.start - 60 && m < track.start + 40)) continue;
    const near = Math.max(...[-10, 0, 10].map((e) => Math.abs(track.get('curve', m + e)))); if (near < 0.0085) continue;
    const col = (track.level.kerb || ['#d81e2c', '#f4f1ea'])[i % 2 ? 0 : 1], e = track.get('half', s), f = track.get('half', s + track.step), sec = (q) => { const h = q ? f : e, a = [[h - 0.02, 0.012], [h + 0.34, 0.085], [h + 0.8, 0.05], [h + 1.0, -0.06]].map(([d, y]) => [d * side, y, col, 1, 0.6]); return side > 0 ? a : a.reverse(); };
    k.run(s, s + track.step, track.step, (S, q) => sec(q));
  }
  return k.mesh(mat);
}
const walled = (t, s, side) => { const m = t.mod(s); if (!t.home) { if (m > t.lip - 1 && m < t.land + 1) return null; if (t.level.void) return 'rail'; return m < 196 || m > t.len - 112 || (m > t.lip - 46 && m < t.land + 34) ? 'wall' : t.level.edge; } if (m < 196 || m > t.len - 112) return 'wall'; if (m > t.lip - 46 && m < t.lip) return 'wall'; if (m > t.land && m < t.land + 34) return 'wall'; if (m > t.gallery[0] - 10 && m < t.gallery[1] + 10) return 'gallery'; if (m > t.lip - 1 && m < t.land + 1) return null; if (m > t.town[0] && m < t.town[1]) return 'stone'; return 'armco'; };
function verges(track, mat, look) {
  const v = new Strip(track), lay = (s) => { if (!track.home) { const q = walled(track, s, 1); return q === 'wall' || q === 'rail' ? [look.paveVerge[0], look.paveVerge[1], 0.85] : [look.verge[0], look.verge[2], 0.95]; } const k = walled(track, s, 1); return k === 'armco' ? ['#8f9c4c', 4, 0.95] : k === 'stone' ? ['#a8927c', 6, 0.9] : ['#a79e92', 6, 0.9]; };
  for (let i = 0; i < track.n; i++) {
    const s = i * track.step; if (!walled(track, s + 1, 1)) continue; const [c, l, r] = lay(s + 1); const c2 = !track.home ? (c === look.verge[0] ? look.verge[1] : c) : c === '#8f9c4c' ? '#7d8f3c' : c;
    for (const side of [-1, 1]) v.run(s, s + track.step, track.step, (S) => { const h = track.get('half', S), w = side > 0 ? track.get('wallR', S) : track.get('wallL', S), a = [[h - 0.1, -0.03], [h + 0.9, -0.05], [(h + w) / 2 + 0.4, -0.02], [w + 0.9, 0], [w + 2.6, -0.5]].map(([d, y]) => [d * side, y, c2, l, r]); return side > 0 ? a : a.reverse(); });
  }
  return v.mesh(mat);
}
function walls(track, mat, look) {
  const w = new Strip(track), box = (from, to, side, hi, th, col, lay, cap = col, out = 0) => { w.run(from, to, 2, (s) => { const d = (side > 0 ? track.get('wallR', s) : track.get('wallL', s)) + out, a = [[d, -0.5, col, lay], [d, hi, col, lay], [d, hi, cap, lay], [d + th, hi, cap, lay], [d + th, hi, col, lay], [d + th, -2.5, col, lay]].map(([x, ...r]) => [x * side, ...r]); return side > 0 ? a : a.reverse(); }); };
  let from = 0, kind = [walled(track, 1, 1)];
  for (let i = 1; i <= track.n; i++) { const k = i === track.n ? 'end' : walled(track, i * track.step + 1, 1); if (k === kind[0]) continue; const a = from * track.step, b = i * track.step; if (kind[0] === 'wall') for (const q of [-1, 1]) box(a, b, q, 1.05, 0.42, '#d8d4ca', 1, '#e8e4da'); if (kind[0] === 'rail') for (const q of [-1, 1]) rail(w, track, a, b, q); if (kind[0] === 'snow') for (const q of [-1, 1]) bank(w, track, a, b, q); if (kind[0] === 'stone') for (const q of [-1, 1]) box(a, b, q, 0.95, 0.5, '#e0d0b4', 2, '#efe4cf'); from = i; kind = [k]; }
  const t = track, [g0, g1] = t.gallery; if (t.home) box(g0 - 10, g1 + 10, -1, 6.4, 1.2, '#cdbb9c', 2); // rock gallery: solid on the hill side, pillars on the sea side
  const R = (s) => t.get('wallR', s), L = (s) => t.get('wallL', s); if (t.level.void) { hull(w, t); return w.mesh(mat); } if (t.home) box(g0 - 10, g1 + 10, 1, 0.85, 0.5, '#e0d0b4', 2, '#efe4cf');
  if (t.home) { w.run(g0 - 2, g1 + 2, 2, (s) => [[R(s) - 0.1, 7.0, '#d9c8aa', 2], [R(s) + 1.7, 7.0, '#d9c8aa', 2], [R(s) + 1.7, 5.7, '#cdbb9c', 2], [R(s) - 0.1, 5.7, '#cdbb9c', 2], [R(s) - 0.1, 7.0, '#cdbb9c', 2]]);
  for (let s = g0 - 2; s < g1 - 2; s += 7.2) { const e = s + 3.7; w.run(s, e, 1.85, (S) => [[-L(S) - 0.1, 6.0, '#cfc0a6', 1], [R(S) + 0.1, 6.0, '#cfc0a6', 1]], true); w.run(s, e, 1.85, (S) => [[-L(S) - 1.2, 7.0, '#c9b998', 1], [R(S) + 0.1, 6.9, '#c9b998', 1]]); for (const [S, f] of [[s, false], [e, true]]) face(w, S, [[-L(S) - 0.1, 6], [R(S) + 0.1, 6], [R(S) + 0.1, 6.95], [-L(S) - 0.1, 6.95]], '#cfc0a6', 1, f); } // open roof beams let the sun stripe the road
  for (let s = g0 - 1; s < g1; s += 7.2) { w.run(s, s + 1.3, 1.3, (S) => [[R(S) + 0.1, -0.4, '#d9c8aa', 2], [R(S) + 0.1, 6.0, '#d9c8aa', 2]], true); w.run(s, s + 1.3, 1.3, (S) => [[R(S) + 1.5, 6.0, '#d9c8aa', 2], [R(S) + 1.5, -3, '#d9c8aa', 2]], true); for (const [S, f] of [[s, false], [s + 1.3, true]]) face(w, S, [[R(S) + 0.1, -0.4], [R(S) + 1.5, -0.4], [R(S) + 1.5, 6], [R(S) + 0.1, 6]], '#d9c8aa', 2, f); }
  for (const [S, f] of [[g0 - 2, false], [g1 + 2, true]]) { face(w, S, [[-L(S) - 2.6, -1], [-L(S), -1], [-L(S), 7.4], [-L(S) - 2.6, 7.4]], '#cdbb9c', 2, f); face(w, S, [[-L(S) - 0.1, 5.7], [R(S) + 1.7, 5.7], [R(S) + 1.7, 7.5], [-L(S) - 0.1, 7.5]], '#d9c8aa', 2, f); }
  }
  const stone = t.home ? '#d8c6a6' : '#' + new THREE.Color(...look.rock.slice(0, 3)).multiplyScalar(1.5).getHexString(), skin = t.home ? 2 : 3;
  for (const [S, f] of [[t.lip, true], [t.land, false]]) { const a = -L(S) - 0.5, b = R(S) + 0.5; face(w, S, [[a, -14], [b, -14], [b, -0.02], [a, -0.02]], stone, skin, f); } // sea walls under the jump
  for (const side of [-1, 1]) for (const [a, b] of [[t.lip - 30, t.lip], [t.land, t.land + 26]]) w.run(a, b, 2, (s) => { const d = (side > 0 ? R(s) : L(s)) + 0.44, q = [[d, 1.0, stone, skin], [d, -13, stone, skin]].map(([x, ...r]) => [x * side, ...r]); return side > 0 ? q : q.reverse(); });
  return w.mesh(mat);
}
// A low dark wall with a strip of light along the top.
function rail(w, t, a, b, side) {
  const W = (s) => (side > 0 ? t.get('wallR', s) : t.get('wallL', s)), glow = side > 0 ? '#ff3fa4' : '#2fd0ff', order = (r) => { const q = r.map(([x, ...o]) => [x * side, ...o]); return side > 0 ? q : q.reverse(); };
  w.run(a, b, 2, (s) => order([[W(s), -0.3, '#1b1f33', 0, 0.4, 0.4], [W(s), 0.62, '#1b1f33', 0, 0.4, 0.4]])); w.run(a, b, 2, (s) => order([[W(s), 0.62, glow, 0, 0.3, 0, 0.75], [W(s), 0.80, glow, 0, 0.3, 0, 0.75], [W(s) + 0.28, 0.80, glow, 0, 0.3, 0, 0.75], [W(s) + 0.28, 0.62, glow, 0, 0.3, 0, 0.75]])); w.run(a, b, 2, (s) => order([[W(s) + 0.28, 0.62, '#1b1f33', 0, 0.4, 0.4], [W(s) + 0.5, -0.6, '#1b1f33', 0, 0.4, 0.4]]));
}
function bank(w, t, a, b, side) { // ploughed snow
  w.run(a, b, 2, (s) => { const W = side > 0 ? t.get('wallR', s) : t.get('wallL', s), n = Math.sin(s * 0.7) * 0.13 + Math.sin(s * 1.9 + side) * 0.08, r = [[W - 0.35, -0.1], [W + 0.05, 0.62 + n], [W + 0.6, 1.0 + n], [W + 1.3, 0.85 + n * 0.6], [W + 2.4, -0.2]].map(([d, y]) => [d * side, y, '#eef4ff', 1, 0.9]); return side > 0 ? r : r.reverse(); });
}
function hull(w, t) { // the underside of a road with nothing beneath it
  for (const [a, b] of [[0, t.lip], [t.land, t.len]]) { w.run(a, b, 2, (s) => { const L = -t.get('wallL', s) - 0.6, R = t.get('wallR', s) + 0.6; return [[L, -0.5, '#39415c', 0, 0.5, 0.5], [L + 2.5, -2.4, '#2a3048', 0, 0.5, 0.5], [R - 2.5, -2.4, '#2a3048', 0, 0.5, 0.5], [R, -0.5, '#39415c', 0, 0.5, 0.5]]; }, true); for (let s = a + 6; s < b - 4; s += 12) w.run(s, s + 0.7, 0.7, (S) => { const L = -t.get('wallL', S) - 0.9, R = t.get('wallR', S) + 0.9; return [[L, 0.2, '#35d6ff', 0, 0.3, 0, 0.7], [L + 2.6, -2.7, '#35d6ff', 0, 0.3, 0, 0.7], [R - 2.6, -2.7, '#35d6ff', 0, 0.3, 0, 0.7], [R, 0.2, '#35d6ff', 0, 0.3, 0, 0.7]]; }, true); }
  for (const [S, f] of [[t.lip, true], [t.land, false]]) face(w, S, [[-t.get('wallL', S) - 0.6, -0.5], [-t.get('wallL', S) + 1.9, -2.4], [t.get('wallR', S) - 1.9, -2.4], [t.get('wallR', S) + 0.6, -0.5]], '#39415c', 0, f);
}
function face(w, s, pts, col, lay, flip) { const b = w.p.length / 3; for (const [d, y] of pts) { const q = w.t.point(s, d); w.p.push(q.x, w.t.get('y', s) + y, q.z); w.c.push(...srgb(col), 255); w.m.push(220, 0, lay * 20, 0); } if (flip) w.i.push(b, b + 1, b + 2, b, b + 2, b + 3); else w.i.push(b, b + 2, b + 1, b, b + 3, b + 2); }

export function padMaterial(uTime) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { uTime }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 vUv;uniform float uTime;void main(){float x=abs(vUv.x-.5)*2.;float n=max(1.,floor(1.));float v=fract(vUv.y*3.+x*.75*1.-uTime*2.4);float c=smoothstep(.0,.05,v)*(1.-smoothstep(.42,.48,v));float e=smoothstep(1.,.93,x)*smoothstep(0.,.03,vUv.y)*smoothstep(1.,.97,vUv.y);float rim=(1.-smoothstep(.90,.97,x)*1.)*e;float edge=smoothstep(.86,.90,x)*e;vec3 k=mix(vec3(.03,.06,.10),mix(vec3(.05,1.1,2.6),vec3(.5,2.6,3.2),c*(1.-x*.5)),max(c*.95,0.));k=mix(k,vec3(.3,2.2,3.),edge);gl_FragColor=vec4(k,e*.95);}' });
}
function pads(track, uTime) {
  const p = [], u = [], ix = []; for (const q of track.pads) { const n = 5, w = Math.min(q.w, track.get('half', q.s) - 0.5), lanes = q.w > 6 ? 4 : 1; for (let l = 0; l < lanes; l++) { const d0 = q.d - w + 2 * w * l / lanes + 0.1, d1 = q.d - w + 2 * w * (l + 1) / lanes - 0.1, b = p.length / 3; for (let i = 0; i <= n; i++) for (const [d, x] of [[d0, 0], [d1, 1]]) { const k = track.point(q.s + (i / n - 0.5) * q.len, d); p.push(k.x, k.y + 0.03, k.z); u.push(x, i / n); } for (let i = 0; i < n; i++) { const a = b + i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); const m = padMaterial(uTime); m.side = THREE.DoubleSide; const o = new THREE.Mesh(g, m); o.renderOrder = 2; return o;
}
export function buildRoad(track, mat, sheet, uTime, look) {
  const G = new THREE.Group(), L = track.len; G.add(asphalt(track, look), verges(track, mat, look), kerbs(track, mat), walls(track, mat, look), pads(track, uTime));
  G.add(banners(track, sheet, [[4, 192, 1], [4, 192, -1], [L - 108, L - 3, 1], [L - 108, L - 3, -1], [track.lip - 44, track.lip - 3, 1], [track.lip - 44, track.lip - 3, -1], [track.land + 2, track.land + 32, 1], [track.land + 2, track.land + 32, -1]])); return G;
}
export { walled };
