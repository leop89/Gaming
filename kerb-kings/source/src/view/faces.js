// Takes a small portrait of every driver for the menus and results.
import * as THREE from 'three';
import { paintMaterial } from './paint.js';
import { ROSTER } from '../sim/roster.js';
import { Post } from './post.js';
import { shared } from './sun.js';
export function portraits(r, models, env) {
  const n = 160, out = {}, cam = new THREE.PerspectiveCamera(27, 1, 0.1, 20), rt = new THREE.WebGLRenderTarget(n, n), px = new Uint8Array(n * n * 4), c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), post = new Post(r, { glow: 3, msaa: 4 }); post.size(n, n); const was = shared.uFarOn.value, draw = post.draw.bind(post); post.draw = (m, to) => draw(m, to || rt); shared.uFarOn.value = 0;
  for (const w of ROSTER) {
    const s = new THREE.Scene(); s.background = new THREE.Color(w.paint[0]).lerp(new THREE.Color('#ffffff'), 0.22); s.environment = env; const l = new THREE.DirectionalLight(0xffe2ba, 4); l.position.set(-1.5, 2, 2.4); s.add(l, new THREE.HemisphereLight(0xffffff, 0xd8b48c, 1.1)); const m = paintMaterial({ colors: w.paint }), h = new THREE.Mesh(models.folk['head_' + w.id], m), b = new THREE.Mesh(models.folk['body_' + w.id], m); h.position.y = 0.42; h.rotation.y = -0.34; s.add(h, b); const tall = w.id === 'zizi' || w.id === 'nami' ? 0.09 : 0; cam.position.set(0, 0.55 + tall, 2.25 + tall * 3); cam.lookAt(0, 0.48 + tall, 0); cam.updateMatrixWorld(); shared.uCamW.value.copy(cam.matrixWorld); post.render(s, cam);
    r.readRenderTargetPixels(rt, 0, 0, n, n, px); const d = g.createImageData(n, n); for (let y = 0; y < n; y++) d.data.set(px.subarray((n - 1 - y) * n * 4, (n - y) * n * 4), y * n * 4); g.putImageData(d, 0, 0); out[w.id] = c.toDataURL('image/webp', 0.9); m.dispose();
  }
  shared.uFarOn.value = was; rt.dispose(); return out;
}
