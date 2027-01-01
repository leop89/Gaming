// Loads the titans that were made in Blender. Each is unpacked the first time it is needed.
import * as THREE from 'three';
const bodies = {}, loading = {}, BACK = { raiko: 1.7, tetsuoni: 1.6, kitsunebi: 1.3, magaryu: 1.6, hihio: 1.6, onikama: 1.1 }, FOLD = { onikama: 0.2 };
export const detail = { small: false }; // phones get smaller pictures
const source = (name) => { const e = document.getElementById('titan-' + name); return e ? e.textContent.trim() : null; };
const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
async function unzip(u8) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); }
function picture(b64, colour) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => { let s = i; if (detail.small && i.width > 1024) { s = document.createElement('canvas'); s.width = s.height = 1024; s.getContext('2d').drawImage(i, 0, 0, 1024, 1024); } const t = new THREE.Texture(s); t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; t.needsUpdate = true; ok(t); }; i.onerror = () => no(new Error('A titan picture could not be read.')); i.src = 'data:image/webp;base64,' + b64; }); }
// numbers are stored as differences, split into byte planes, so they squeeze small (see tools/pack.py)
function plain(raw, at, count, comps, size) { const T = { 1: Uint8Array, 2: Uint16Array, 4: Uint32Array }[size], out = new T(count), n = count / comps; for (let c = 0; c < comps; c++) { let v = 0; for (let i = 0; i < n; i++) { let d = 0; for (let b = size - 1; b >= 0; b--) d = d * 256 + raw[at + (c * size + b) * n + i]; if (size === 4) d = d & 1 ? -((d + 1) / 2) : d / 2; v += d; out[i * comps + c] = v; if (size < 4) v = out[i * comps + c]; } } return out; }
async function shape(b64) {
  const raw = await unzip(bytes(b64)), n = new DataView(raw.buffer).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n))), base = 4 + n, A = Object.fromEntries(h.arrays.map(([k, o, c, w, s]) => [k, plain(raw, base + o, c, w, s)]));
  const g = new THREE.BufferGeometry(), q = A.pos, p = new Float32Array(q.length); for (let i = 0; i < q.length; i++) p[i] = h.lo[i % 3] + (q[i] / 65535) * (h.hi[i % 3] - h.lo[i % 3]);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(A.nor.buffer), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(A.uv, 2, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(A.ji, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(A.jw, 4, true)); g.setIndex(new THREE.BufferAttribute(A.idx, 1)); return { g, h };
}
async function build(name) {
  const d = JSON.parse(source(name)), [full, lite] = await Promise.all([detail.small ? null : shape(d.bin), shape(d.lite)]), { h } = lite, [col, nor, orm] = await Promise.all([picture(d.col, true), picture(d.nor), picture(d.orm)]);
  return { name, geo: (full || lite).g, lite: lite.g, bones: h.bones, glow: h.glow, mech: !!h.mech, col, nor, orm, back: BACK[name] || 1.35, fold: FOLD[name] || 0, sword: name === 'raiko', sit: 0 };
}
export const ready = (name) => !!bodies[name];
export const bodyOf = (name) => bodies[name];
export function loadBody(name) { return (loading[name] ||= build(name).then((b) => (bodies[name] = b))); }
export async function loadBodies(names, onStep) { let n = 0; for (const k of names) { await loadBody(k); onStep?.(++n / names.length); } }
