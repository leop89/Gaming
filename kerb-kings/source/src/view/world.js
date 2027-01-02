// Puts a whole place together, keeps it alive, and clears it away when you leave for another.
import * as THREE from 'three';
import { loadPack, loadImage } from './assets.js';
import { loadSurfaces, worldMaterial, leafMaterial } from './surfaces.js';
import { makeSky, makeEnv } from './sky.js';
import { Sun, shared, blankShadow, setMood } from './sun.js';
import { LOOKS } from './looks.js';
import { Land } from './land.js';
import { landMesh, seaMesh } from './ground.js';
import { buildRoad, adSheet } from './road.js';
import { Scatter } from './scatter.js';
import { Weather } from './weather.js';
export const QUALITY = {
  low: { scale: 0.75, msaa: 0, glow: 4, tex: 512, far: 2048, carShadow: 1024, crowd: 0.25, step: 5, sky: 1024, small: 110, detail: -45, far3d: 9 },
  medium: { scale: 1, msaa: 2, glow: 5, tex: 512, far: 4096, carShadow: 1024, crowd: 0.7, step: 3.5, sky: 2048, small: 230, detail: 30, far3d: 18 },
  high: { scale: 1, msaa: 4, glow: 5, tex: 1024, far: 4096, carShadow: 2048, crowd: 1, step: 3, sky: 2048, small: 420, detail: 75, far3d: 28 },
};
const rest = () => new Promise((r) => setTimeout(r, 0)), packs = {}; let shelf = null;
const pack = (f) => (packs[f] ||= loadPack(`assets/${f}.bin.gz`).catch((e) => { delete packs[f]; throw e; }));
// Cars, drivers, textures and leaves are loaded once and shared by every track.
async function common(q, step) {
  if (shelf) return shelf; const [world, cars, folk, show] = await Promise.all([['world', 'Opening the toolbox'], ['cars', 'Warming up engines'], ['drivers', 'Waking the drivers'], ['lv_show', 'Feeding the whale']].map(([f, w]) => pack(f).then((p) => { step(w); return p; })));
  await loadSurfaces(q.tex, () => step('Laying the track')); const leaves = new THREE.Texture(await loadImage('assets/tex/leaves.webp')); leaves.colorSpace = THREE.SRGBColorSpace; leaves.anisotropy = 4; leaves.flipY = false; leaves.needsUpdate = true; step('Planting trees'); return (shelf = { world: { ...world, ...show }, cars, folk, leaves });
}
export async function buildWorld(renderer, track, q, tell) {
  const first = !shelf, total = first ? 28 : 8; let n = 0; const step = (w) => { n++; tell(Math.min(0.97, n / total), w); }, look = LOOKS[track.id];
  const [{ world, cars, folk, leaves }, own] = await Promise.all([common(q, step), track.home ? {} : pack('lv_' + track.id)]), models = { ...world, ...own }; step('Checking the map'); await rest();
  blankShadow(renderer); setMood(look); const scene = new THREE.Scene(); shared.uShade.value = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); shared.uShade.value.needsUpdate = true;
  const sky = makeSky(renderer, q.sky, look); scene.background = sky.background; const firstEnv = scene.environment = makeEnv(renderer, scene, sky); step('Waiting for the weather'); await rest();
  const land = new Land(track, q.step, look.land); if (look.land !== 'none') scene.add(landMesh(land)); step('Shaping the land'); await rest();
  const mats = { world: worldMaterial(), fan: worldMaterial({ bob: true }), tint: worldMaterial({ tint: true }), leaf: leafMaterial(leaves) }; if (look.water) scene.add(seaMesh(land, sky.background, look.water)); scene.add(buildRoad(track, mats.world, adSheet(track.level.name.toUpperCase()), shared.uTime, look)); step('Painting kerbs'); await rest();
  const plain = shared.uShade.value, scatter = new Scatter(track, land, models, mats, q.crowd, look), things = scatter.build(); plain.dispose(); scene.add(things); step('Letting the crowd in'); await rest();
  const B = land.box, hy = Math.max(...track.y), sun = new Sun(scene, q, look); sun.bake(renderer, q.far, track.home ? new THREE.Box3(new THREE.Vector3(-420, -4, -330), new THREE.Vector3(290, 60, 110)) : new THREE.Box3(new THREE.Vector3(B[0] - 20, -4, B[2] - 20), new THREE.Vector3(B[1] + 20, hy + 45, B[3] + 20))); const c = track.point(track.start, 0);
  scene.environment = makeEnv(renderer, scene, sky, new THREE.Vector3(c.x, c.y + 2.2, c.z)); scene.environmentIntensity = look.env; firstEnv.userData.rt.dispose(); const weather = look.weather ? new Weather(scene, look.weather, q.crowd < 0.5 ? 0.4 : 1) : null; step('Lighting up');
  const small = things.children.filter((o) => o.userData.small), v = new THREE.Vector3(), homes = things.children.filter((o) => o.userData.twin), balloons = things.children.filter((o) => o.userData.still === false);
  return { look, yachts: scatter.yachts, rail: scatter.rail, hole: scatter.hole, mills: scatter.mills, lift: scatter.lift, lists: scatter.list, scene, sun, sky, cars, folk, world: models, mats, land, things,
    update(t, cam, vel) { shared.uTime.value = t; shared.uCamW.value.copy(cam.matrixWorld); weather?.update(t, cam, vel); balloons.forEach((b, i) => { b.position.y = Math.sin(t * 0.25 + i) * 1.6; }); for (const o of homes) { const near = v.copy(o.boundingSphere.center).distanceTo(cam.position) < q.detail + o.boundingSphere.radius; o.visible = near; o.userData.twin.visible = !near; } for (const o of small) o.visible = v.copy(o.boundingSphere.center).distanceTo(cam.position) < q.small + o.boundingSphere.radius * 0.5; },
    free() { // models and textures on the shelf stay; everything made for this place goes
      const seen = new Set(); scene.traverse((o) => { if (o.isInstancedMesh) o.dispose(); if (o.geometry) o.geometry.dispose(); for (const m of [o.material].flat()) if (m && !seen.has(m)) { seen.add(m); if (m.map && m.map !== leaves) m.map.dispose(); for (const u of Object.values(m.uniforms || {})) if (u?.value?.isCanvasTexture || (u?.value?.isDataTexture && !u.value.isDataArrayTexture)) u.value.dispose(); m.dispose(); } });
      scene.environment.userData.rt.dispose(); sky.free(); sun.far?.dispose(); sun.light.shadow.map?.dispose(); sun.light.dispose(); shared.uShade.value.dispose(); scene.clear();
    } };
}
