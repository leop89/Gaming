// Puts the whole place together and keeps it alive.
import * as THREE from 'three';
import { loadPack, loadImage } from './assets.js';
import { loadSurfaces, worldMaterial, leafMaterial } from './surfaces.js';
import { makeSky, makeEnv } from './sky.js';
import { Sun, shared, blankShadow } from './sun.js';
import { Land } from './land.js';
import { landMesh, seaMesh } from './ground.js';
import { buildRoad, adSheet } from './road.js';
import { Scatter } from './scatter.js';
export const QUALITY = {
  low: { scale: 0.75, msaa: 0, glow: 4, tex: 512, far: 2048, carShadow: 1024, crowd: 0.25, step: 5, sky: 1024, small: 110, detail: -45, far3d: 9 },
  medium: { scale: 1, msaa: 2, glow: 5, tex: 512, far: 4096, carShadow: 1024, crowd: 0.7, step: 3.5, sky: 2048, small: 230, detail: 30, far3d: 18 },
  high: { scale: 1, msaa: 4, glow: 5, tex: 1024, far: 4096, carShadow: 2048, crowd: 1, step: 3, sky: 2048, small: 420, detail: 75, far3d: 28 },
};
const rest = () => new Promise((r) => setTimeout(r, 0));
export async function buildWorld(renderer, track, q, tell) {
  blankShadow(renderer); const scene = new THREE.Scene(); shared.uShade.value = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); shared.uShade.value.needsUpdate = true;
  let n = 0; const step = (w) => { n++; tell(Math.min(0.97, n / 27), w); };
  const [world, cars, folk] = await Promise.all([['world', 'Building the harbour'], ['cars', 'Warming up engines'], ['drivers', 'Waking the drivers']].map(([f, w]) => loadPack(`assets/${f}.bin.gz`).then((p) => { step(w); return p; })));
  await loadSurfaces(q.tex, () => step('Laying the track')); const li = await loadImage('assets/tex/leaves.webp'), leaves = new THREE.Texture(li); leaves.colorSpace = THREE.SRGBColorSpace; leaves.anisotropy = 4; leaves.flipY = false; leaves.needsUpdate = true; step('Planting pines'); await rest();
  const sky = makeSky(renderer, q.sky); scene.background = sky.background; scene.environment = makeEnv(renderer, scene, sky); step('Waiting for good weather'); await rest();
  const land = new Land(track, q.step), ground = landMesh(land); scene.add(ground); step('Raising the cliffs'); await rest();
  const mats = { world: worldMaterial(), fan: worldMaterial({ bob: true }), tint: worldMaterial({ tint: true }), leaf: leafMaterial(leaves) }, sea = seaMesh(land, sky.background); scene.add(sea, buildRoad(track, mats.world, adSheet(), shared.uTime)); step('Painting kerbs'); await rest();
  const scatter = new Scatter(track, land, world, mats, q.crowd), things = scatter.build(); scene.add(things); step('Letting the crowd in'); await rest();
  const sun = new Sun(scene, q); sun.bake(renderer, q.far, new THREE.Box3(new THREE.Vector3(-420, -4, -330), new THREE.Vector3(290, 60, 110))); const c = track.point(track.start, 0);
  const env = makeEnv(renderer, scene, sky, new THREE.Vector3(c.x, c.y + 2.2, c.z)); scene.environment = env; scene.environmentIntensity = 1.3; step('Lighting up');
  const small = things.children.filter((o) => o.userData.small), v = new THREE.Vector3(), homes = things.children.filter((o) => o.userData.twin), balloons = things.children.filter((o) => o.userData.still === false);
  return { yachts: scatter.yachts, scene, sun, sky, cars, folk, world, mats, land, things,
    update(t, cam) { shared.uTime.value = t; shared.uCamW.value.copy(cam.matrixWorld); balloons.forEach((b, i) => { b.position.y = Math.sin(t * 0.25 + i) * 1.6; }); for (const o of homes) { const near = v.copy(o.boundingSphere.center).distanceTo(cam.position) < q.detail + o.boundingSphere.radius; o.visible = near; o.userData.twin.visible = !near; } for (const o of small) o.visible = v.copy(o.boundingSphere.center).distanceTo(cam.position) < q.small + o.boundingSphere.radius * 0.5; } };
}
