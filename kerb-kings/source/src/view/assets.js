// Unpacks the models made in Blender and loads the texture files.
import * as THREE from 'three';
const TYPES = { p: [Uint16Array, 4, true], n: [Int8Array, 4, true], c: [Uint8Array, 4, true], m: [Uint8Array, 4, true], u: [Uint16Array, 2, true] };
const NAMES = { p: 'position', n: 'normal', c: 'aCol', m: 'aMat', u: 'uv' };

async function bytes(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const raw = new Uint8Array(await r.arrayBuffer()); if (raw[0] !== 0x1f || raw[1] !== 0x8b) return raw.buffer; // the server already unzipped it
  return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
export async function loadPack(url) {
  const buf = await bytes(url), n = new DataView(buf).getUint32(0, true), { parts } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), base = 4 + n, out = {};
  for (const [name, h] of Object.entries(parts)) {
    const g = new THREE.BufferGeometry(), full = new Float32Array(h.n * 3), q = new Uint16Array(buf, base + h.a.p[0], h.a.p[1]);
    for (let i = 0; i < h.n; i++) for (let k = 0; k < 3; k++) full[i * 3 + k] = h.lo[k] + q[i * 4 + k] / 65535 * h.span[k];
    g.setAttribute('position', new THREE.BufferAttribute(full, 3));
    for (const k of ['n', 'c', 'm', 'u']) if (h.a[k]) { const [T, s, nrm] = TYPES[k]; g.setAttribute(NAMES[k], new THREE.BufferAttribute(new T(buf, base + h.a[k][0], h.a[k][1]), s, nrm)); }
    g.setIndex(new THREE.BufferAttribute(new (h.wide ? Uint32Array : Uint16Array)(buf, base + h.a.i[0], h.a.i[1]), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); g.userData = h; out[name] = g;
  }
  return out;
}
export const loadImage = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Could not load ' + url)); i.src = url; });
