import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
const q = new URLSearchParams(location.search);
const r = new THREE.WebGLRenderer({ antialias: true }); r.setSize(640, 400); document.body.appendChild(r.domElement);
const s = new THREE.Scene(); s.background = new THREE.Color(0x8899aa);
s.add(new THREE.HemisphereLight(0xffffff, 0x445544, 2.5)); const dl = new THREE.DirectionalLight(0xffffff, 2); dl.position.set(1, 2, 1); s.add(dl);
const cam = new THREE.PerspectiveCamera(+(q.get('fov') || 60), 640 / 400, 0.01, 100);
const [px, py, pz] = (q.get('p') || '0,0,0').split(',').map(Number), [lx, ly, lz] = (q.get('l') || '0,0,-1').split(',').map(Number);
cam.position.set(px, py, pz); cam.lookAt(lx, ly, lz);
new GLTFLoader().load(q.get('f'), g => {
  const o = g.scene; s.add(o);
  const mx = new THREE.AnimationMixer(o); const clip = g.animations.find(a => a.name.includes(q.get('a') || 'Idle')) || g.animations[0];
  if (clip) { mx.clipAction(clip).play(); mx.update(+(q.get('t') || 0.3)); }
  o.updateMatrixWorld(true);
  const info = {}; const bones = []; o.traverse(n => { if (n.isBone && !/\.0\d\d|_end/.test(n.name)) { const p = n.getWorldPosition(new THREE.Vector3()); bones.push(n.name + ':' + p.toArray().map(v => v.toFixed(2)).join(',')); } }); info.bones = bones.filter(b => /Head_Cam|Root_01|_rootJoint/.test(b)); const hc = o.getObjectByName('Head_Cam_014'); if (hc) { const qq = hc.getWorldQuaternion(new THREE.Quaternion()); info.hcQ = qq.toArray().map(v => +v.toFixed(3)); info.hcFwdY = new THREE.Vector3(0, 1, 0).applyQuaternion(qq).toArray().map(v => +v.toFixed(3)); info.hcZ = new THREE.Vector3(0, 0, 1).applyQuaternion(qq).toArray().map(v => +v.toFixed(3)); } o.traverse(n => { if (/^(arms|Armature|ACRRifle|xd_frame|main|mesh|Sketchfab_model)$/.test(n.name)) { const p = new THREE.Vector3(), qq = new THREE.Quaternion(), sc = new THREE.Vector3(); n.matrixWorld.decompose(p, qq, sc); info[n.name] = [p.toArray().map(v => +v.toFixed(3)), new THREE.Euler().setFromQuaternion(qq).toArray().slice(0, 3).map(v => +v.toFixed(2)), sc.toArray().map(v => +v.toFixed(4))]; } });
  const b = new THREE.Box3(); o.traverse(n => { if (n.isSkinnedMesh) { n.computeBoundingBox(); b.union(n.boundingBox.clone().applyMatrix4(n.matrixWorld)); } else if (n.isMesh) b.expandByObject(n); });
  info.box = [b.min.toArray().map(v => +v.toFixed(3)), b.max.toArray().map(v => +v.toFixed(3))];
  r.render(s, cam); window.__info = info; window.__done = true;
});
