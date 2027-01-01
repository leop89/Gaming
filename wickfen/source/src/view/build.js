// Helpers that gather many small pieces into a few big meshes.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const TILE = 64 / 30; // metres covered by one texture tile
export class Build {
  constructor() { this.parts = {}; }
  add(key, geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let g = geo.index ? geo.toNonIndexed() : geo; const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(1, 1, 1)); g.applyMatrix4(m);
    const n = g.attributes.position.count, c = new Float32Array(n * 3), q = new THREE.Color(color); for (let i = 0; i < n; i++) q.toArray(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); (this.parts[key] ||= []).push(g); return this;
  }
  box(key, w, h, d, color, x, y, z, rx, ry, rz) { // y is the bottom; texture keeps its real-world scale
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, S = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let i = 0; i < 24; i++) { const s = S[i >> 2]; uv.setXY(i, uv.getX(i) * s[0] / TILE, uv.getY(i) * s[1] / TILE); } g.translate(0, h / 2, 0); return this.add(key, g, color, x, y, z, rx, ry, rz);
  }
  cyl(key, r1, r2, h, n, color, x, y, z, rx, ry, rz) { const g = new THREE.CylinderGeometry(r1, r2, h, n), uv = g.attributes.uv, U = Math.max(1, Math.round(Math.PI * 2 * Math.max(r1, r2) / TILE)); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * U, uv.getY(i) * h / TILE); g.translate(0, h / 2, 0); return this.add(key, g, color, x, y, z, rx, ry, rz); }
  quad(key, a, b, c, d, color, us, vs) { const g = new THREE.BufferGeometry(), P = [a, b, c, a, c, d], U = [[0, 0], [us, 0], [us, vs], [0, 0], [us, vs], [0, vs]]; g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U.map(u => [u[0] / TILE, u[1] / TILE]).flat(), 2)); g.computeVertexNormals(); return this.add(key, g, color); }
  tri(key, a, b, c, color) { const g = new THREE.BufferGeometry(), w = Math.hypot(b[0] - a[0], b[2] - a[2]), h = c[1] - a[1]; g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c].flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, w / TILE, 0, w / 2 / TILE, h / TILE], 2)); g.computeVertexNormals(); return this.add(key, g, color); }
  meshes(mats, scene, shadow = true) { return Object.entries(this.parts).map(([k, l]) => { const m = new THREE.Mesh(mergeGeometries(l), mats[k]); m.castShadow = shadow && k !== 'glow'; m.receiveShadow = k !== 'glow'; m.matrixAutoUpdate = false; scene.add(m); return m; }); }
}
