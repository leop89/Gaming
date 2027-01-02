import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
const q = new URLSearchParams(location.search);
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(+q.get('w') || 900, +q.get('h') || 600); document.body.appendChild(r.domElement);
r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
const s = new THREE.Scene(); s.background = new THREE.Color(0x8899aa);
s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(3, 5, 4); s.add(sun);
const cam = new THREE.PerspectiveCamera(40, (+q.get('w') || 900) / (+q.get('h') || 600), 0.01, 2000);
window.done = false;
new GLTFLoader().load(q.get('f'), g => {
  const o = q.get('s') ? g.scenes.find(x => x.name === q.get('s')) : g.scene; s.add(o);
  let mixer = null;
  if (q.get('anim') && g.animations.length) { mixer = new THREE.AnimationMixer(o); const c = g.animations.find(a => a.name === q.get('anim')) || g.animations[0]; mixer.clipAction(c).play(); mixer.update(+q.get('t') || 0.2); }
  o.updateMatrixWorld(true);
  const b = new THREE.Box3(); o.traverse(m => { if (m.isMesh) { m.geometry.computeBoundingBox(); if (m.isSkinnedMesh) { m.computeBoundingBox && m.computeBoundingBox(); b.union(m.boundingBox.clone().applyMatrix4(m.matrixWorld)); } else b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } });
  const c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()), R = Math.max(sz.x, sz.y, sz.z);
  const az = (+q.get('az') || 30) * Math.PI / 180, el = (+q.get('el') || 15) * Math.PI / 180, dist = R * (+q.get('zoom') || 1.5);
  cam.position.set(c.x + Math.sin(az) * Math.cos(el) * dist, c.y + Math.sin(el) * dist, c.z + Math.cos(az) * Math.cos(el) * dist); cam.lookAt(c);
  const grid = new THREE.GridHelper(R * 2, 20, 0x333333, 0x555555); grid.position.set(c.x, b.min.y, c.z); s.add(grid);
  r.render(s, cam);
  window.info = { size: sz.toArray().map(v => +v.toFixed(3)), min: b.min.toArray().map(v => +v.toFixed(3)), anims: g.animations.map(a => a.name + ':' + a.duration.toFixed(2)) };
  window.done = true;
}, undefined, e => { window.info = { err: String(e) }; window.done = true; });
