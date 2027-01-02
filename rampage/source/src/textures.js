// Small pictures painted by code (glows, smoke, dust) and the dust in the air.
import * as THREE from 'three';
import { LensflareElement } from 'three/examples/jsm/objects/Lensflare.js';
import { live } from './state.js';
import { rand } from './core.js';
import { scene, sunFlare } from './render.js';
import { player } from './world.js';

// ---------- PROCEDURAL TEXTURES ----------
export function canvasTex(size, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
export const GLOW = canvasTex(64, (g, s) => {
  const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.3, 'rgba(255,255,255,0.7)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, s, s);
});
export const FLASH = canvasTex(128, (g, s) => {
  // a burst of hot gas: overlapping soft blots, whiter in the middle, no two sides alike
  const blot = (x, y, r, c, a) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${c},${a})`);
    gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, s, s);
  };
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      d = rand(0.08, 0.3) * s;
    blot(s / 2 + Math.cos(a) * d, s / 2 + Math.sin(a) * d, rand(0.1, 0.2) * s, '255,150,60', 0.5);
  }
  blot(s / 2, s / 2, s * 0.26, '255,205,130', 0.9);
  blot(s / 2, s / 2, s * 0.13, '255,250,235', 1);
});
const RING = canvasTex(64, (g, s) => {
  g.strokeStyle = 'rgba(255,255,255,0.5)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(s / 2, s / 2, s / 2 - 4, 0, Math.PI * 2);
  g.stroke();
});
sunFlare.addElement(new LensflareElement(GLOW, 130, 0, new THREE.Color(0x8a7c68)));
sunFlare.addElement(new LensflareElement(GLOW, 60, 0.35, new THREE.Color(0x806040)));
sunFlare.addElement(new LensflareElement(RING, 90, 0.6, new THREE.Color(0x405070)));
sunFlare.addElement(new LensflareElement(GLOW, 40, 0.8, new THREE.Color(0x406050)));
sunFlare.addElement(new LensflareElement(RING, 140, 1.0, new THREE.Color(0x705840)));
sunFlare.visible = false; // no lens flare under the canopy
// dust motes drifting in the sunlight around you
export let dust = null;
export function buildDust() {
  if (dust) return;
  const n = 420,
    pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = rand(-14, 14);
    pos[i * 3 + 1] = rand(0.2, 6);
    pos[i * 3 + 2] = rand(-14, 14);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dust = new THREE.Points(
    g,
    new THREE.PointsMaterial({
      map: GLOW,
      color: 0xfff0d8,
      size: 0.05,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  dust.material.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\ngl_PointSize = min(gl_PointSize, 5.0);');
  }; // never a blob in front of your eye
  dust.frustumCulled = false;
  scene.add(dust);
}
export function updateDust(dt) {
  if (!dust || !player) return;
  const a = dust.geometry.attributes.position,
    p = a.array,
    t = live.elapsed;
  for (let i = 0; i < p.length; i += 3) {
    p[i] += Math.sin(t * 0.3 + i) * 0.05 * dt + 0.12 * dt;
    p[i + 1] += Math.sin(t * 0.5 + i * 1.3) * 0.04 * dt;
    p[i + 2] += Math.cos(t * 0.25 + i) * 0.05 * dt;
    // keep them wrapped in a box around the player
    let x = p[i] - player.x,
      z = p[i + 2] - player.z;
    if (x > 14) p[i] -= 28;
    else if (x < -14) p[i] += 28;
    if (z > 14) p[i + 2] -= 28;
    else if (z < -14) p[i + 2] += 28;
  }
  a.needsUpdate = true;
}
export const SMOKE = canvasTex(64, (g, s) => {
  for (let i = 0; i < 6; i++) {
    const x = s / 2 + rand(-10, 10),
      y = s / 2 + rand(-10, 10),
      r = rand(10, 20);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(200,200,200,0.6)');
    gr.addColorStop(1, 'rgba(200,200,200,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, s, s);
  }
});
const PEBBLES = [];
for (let i = 0; i < 260; i++) PEBBLES.push([Math.random() * 512, Math.random() * 512, rand(1.5, 5)]);
