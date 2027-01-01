// Loads the titans that were sculpted in Blender. Each is unpacked the first time it is needed.
import * as THREE from 'three';
const bodies = {}, loading = {}, BACK = { caldera: 2.1, mossback: 1.9, longshore: 1.3, squall: 0.8, undertow: 2.6 }, FOLD = { kestrel: 0.5, squall: 0.15 };
const source = (name) => { const e = document.getElementById('titan-' + name); return e ? e.textContent.trim() : null; };
const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
async function unzip(u8) { return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); }
function picture(b64, colour) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = new THREE.Texture(i); t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; t.needsUpdate = true; ok(t); }; i.onerror = () => no(new Error('A titan picture could not be read.')); i.src = 'data:image/webp;base64,' + b64; }); }
async function build(name) {
  const d = JSON.parse(source(name)), raw = await unzip(bytes(d.bin)), n = new DataView(raw.buffer).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n))), base = 4 + n, A = Object.fromEntries(h.arrays.map(([k, o, c]) => [k, [base + o, c]])), take = (k, T) => new T(raw.buffer.slice(A[k][0], A[k][0] + A[k][1] * T.BYTES_PER_ELEMENT));
  const g = new THREE.BufferGeometry(), q = take('pos', Uint16Array), p = new Float32Array(q.length); for (let i = 0; i < q.length; i++) p[i] = h.lo[i % 3] + (q[i] / 65535) * (h.hi[i % 3] - h.lo[i % 3]);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(take('nor', Int8Array), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(take('uv', Uint16Array), 2, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(take('ji', Uint8Array), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(take('jw', Uint8Array), 4, true)); g.setIndex(new THREE.BufferAttribute(take('idx', h.short ? Uint16Array : Uint32Array), 1));
  const [col, nor, orm] = await Promise.all([picture(d.col, true), picture(d.nor), picture(d.orm)]); return { name, geo: g, bones: h.bones, glow: h.glow, mech: !!h.mech, col, nor, orm, back: BACK[name] || 1.35, fold: FOLD[name] || 0, sit: 0 };
}
export const ready = (name) => !!bodies[name];
export const bodyOf = (name) => bodies[name];
export function loadBody(name) { return (loading[name] ||= build(name).then((b) => (bodies[name] = b))); }
export async function loadBodies(names, onStep) { let n = 0; for (const k of names) { await loadBody(k); onStep?.(++n / names.length); } }
