// The bright arc a blade, a scythe or a set of claws leaves behind it.
import * as THREE from 'three';
const N = 9, MAX = 8, EDGE = { raiko: { handR: [[0.06, -0.53, 1.1], [0.06, -0.2, 4.75]] }, onikama: { handL: [[0.05, -0.5, 0.1], [0.16, -1.75, 1.35]], handR: [[-0.05, -0.5, 0.1], [-0.16, -1.75, 1.35]] }, kitsunebi: { handL: [[0, -0.35, 0], [0.05, -1.05, 0.1]], handR: [[0, -0.35, 0], [-0.05, -1.05, 0.1]] } };
export class Trails {
  constructor() {
    const g = this.geo = new THREE.BufferGeometry(), v = MAX * N * 2; this.pos = new THREE.BufferAttribute(new Float32Array(v * 3), 3).setUsage(THREE.DynamicDrawUsage); this.col = new THREE.BufferAttribute(new Float32Array(v * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pos); g.setAttribute('color', this.col); const ix = []; for (let m = 0; m < MAX; m++) for (let i = 0; i < N - 1; i++) { const a = (m * N + i) * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false, fog: false })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; this.live = new Map(); this.a = new THREE.Vector3(); this.c = new THREE.Color();
  }
  tick(dt, fighters, rigs) {
    this.col.array.fill(0); let m = 0; for (const f of fighters) { const E = EDGE[f.def.body || f.kind], r = rigs.get(f); if (!E || !r || f.out) continue; const on = f.st === 'strike' || (f.st === 'signature' && f.sigN); this.c.set(f.def.hex); for (const k in E) { if (m >= MAX) break; const key = f.id + k; let t = this.live.get(key); if (!t) this.live.set(key, (t = { p: [], k: 0 })); t.k += ((on ? 1 : 0) - t.k) * Math.min(1, dt * 16); if (t.k < 0.02) { t.p.length = 0; continue; }
      const p = E[k].map((q) => r.tip(k, this.a.fromArray(q), new THREE.Vector3())); t.p.unshift(p); if (t.p.length > N) t.p.length = N; const b = m++ * N * 2; for (let i = 0; i < N; i++) { const q = t.p[Math.min(i, t.p.length - 1)], w = Math.max(0, 1 - i / (t.p.length - 1 || 1)) ** 2.4 * t.k; for (let s = 0; s < 2; s++) { this.pos.setXYZ(b + i * 2 + s, q[s].x, q[s].y, q[s].z); const l = w * (s ? 0.7 : 0.0) * (i % 2 ? 1 : 0.72); this.col.setXYZ(b + i * 2 + s, this.c.r * l, this.c.g * l, this.c.b * l); } } } }
    this.pos.needsUpdate = this.col.needsUpdate = true; this.geo.setDrawRange(0, m * (N - 1) * 6);
  }
}
