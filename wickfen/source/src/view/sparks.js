// One pool of square particles for sparks, smoke, dust, debris and fireflies.
import * as THREE from 'three';
const MAX = 1100;
export class Particles {
  constructor(scene) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage); this.col = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('ip', this.pos); g.setAttribute('ic', this.col);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'attribute vec4 ip, ic; varying vec4 c; void main(){ c = ic; vec4 v = viewMatrix*vec4(ip.xyz,1.); v.xy += position.xy*ip.w; gl_Position = projectionMatrix*v; }', fragmentShader: 'varying vec4 c; void main(){ gl_FragColor = c;\n#include <colorspace_fragment>\n}' });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.g = g; scene.add(this.mesh); this.list = []; this.scale = 1; this.tmp = new THREE.Color();
  }
  add(x, y, z, o) { if (this.list.length >= MAX || (this.scale < 1 && Math.random() > this.scale && !o.keep)) return; const c = this.tmp.set(o.color ?? 0xffd070); this.list.push({ x, y, z, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, life: 0.5, size: 0.1, end: 0, solid: 0, floor: false, ...o, r: c.r * (o.hot || 1), gg: c.g * (o.hot || 1), b: c.b * (o.hot || 1), t: 0 }); }
  burst(x, y, z, n, o) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, e = Math.random() * 2 - 0.6, s = (o.speed || 3) * (0.35 + Math.random() * 0.65); this.add(x, y, z, { ...o, color: Array.isArray(o.color) ? o.color[i % o.color.length] : o.color, vx: Math.cos(a) * s + (o.px || 0), vz: Math.sin(a) * s + (o.pz || 0), vy: e * s * (o.up ?? 0.8) + (o.lift || 0), life: (o.life || 0.5) * (0.6 + Math.random() * 0.6), size: (o.size || 0.1) * (0.7 + Math.random() * 0.6) }); } }
  step(dt) {
    const P = this.pos.array, C = this.col.array; let n = 0;
    this.list = this.list.filter(p => {
      p.t += dt; if (p.t >= p.life) return false; const f = Math.exp(-p.drag * dt); p.vx *= f; p.vz *= f; p.vy = p.vy * f - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.floor && p.y < 0.05) { p.y = 0.05; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; }
      const k = p.t / p.life, s = p.size + (p.end - p.size) * k, a = p.solid ? p.solid * (1 - k * k) : 1 - k * k; P[n * 4] = p.x; P[n * 4 + 1] = p.y; P[n * 4 + 2] = p.z; P[n * 4 + 3] = s; C[n * 4] = p.r * a; C[n * 4 + 1] = p.gg * a; C[n * 4 + 2] = p.b * a; C[n * 4 + 3] = p.solid ? a : 0; n++; return true;
    }); this.g.instanceCount = n; this.pos.needsUpdate = this.col.needsUpdate = true;
  }
}
