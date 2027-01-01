// Still pictures of the world from chosen places on the track.
import * as THREE from 'three'; import { Track } from '../src/sim/track.js'; import { buildWorld, QUALITY } from '../src/view/world.js'; import { Post } from '../src/view/post.js';
let W; window.place = async (o) => {
  const track = new Track(), q = { ...QUALITY[o.q || 'high'] };
  if (!W) { const r = new THREE.WebGLRenderer({ preserveDrawingBuffer: true }); r.setSize(innerWidth, innerHeight); document.body.replaceChildren(r.domElement); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false; await Promise.all([700, 800, 900].map((w) => document.fonts.load(`italic ${w} 20px "Barlow Condensed"`))); const w = await buildWorld(r, track, q, () => {}); const p = new Post(r, q); p.size(innerWidth, innerHeight); W = { r, w, p }; }
  const c = new THREE.PerspectiveCamera(o.fov || 70, innerWidth / innerHeight, 0.15, 4000); if (o.s !== undefined) { const a = track.point(o.s, o.d || 0), b = track.point(o.s + (o.ahead || 16), o.d || 0); c.position.set(a.x, track.get('y', o.s) + (o.h || 2.6), a.z); c.lookAt(b.x, track.get('y', o.s + (o.ahead || 16)) + 1.2, b.z); } else { c.position.set(...o.from); c.lookAt(...o.to); }
  c.updateMatrixWorld(); W.w.update(o.t || 3, c); W.w.sun.follow(c.position); W.r.info.reset(); W.p.render(W.w.scene, c); W.r.getContext().finish(); const i = W.r.info.render; return `${i.calls} calls, ${(i.triangles / 1e6).toFixed(2)}M triangles`;
};
