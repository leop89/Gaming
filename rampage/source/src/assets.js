// Loading and preparing models, photo textures and sounds.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { isTouch } from './touch.js';
import { initAudio } from './sound.js';
import { live } from './state.js';
import { b64ToBuffer } from './core.js';
import { loadHDRI } from './render.js';
import { player } from './world.js';
import { quality } from './screens.js';
import { ST, NYC } from './facades.js';
import { removeChunk } from './street.js';
import { updateStreet } from './waves.js';

// ---------- ASSETS ----------
export const TPL = {},
  MODELS = {},
  PEOPLE = {};
// models ship quantized + meshopt-compressed (much smaller downloads); after loading, vertex data goes back to plain floats
// so the merging / transforming code downstream works on them unchanged
function dequantize(root) {
  root.traverse(o => {
    if (!o.geometry || o.geometry.userData.deq) return;
    const g = o.geometry;
    g.userData.deq = true;
    for (const name of ['position', 'normal', 'uv', 'uv1', 'uv2', 'tangent', 'color']) {
      const a = g.attributes[name];
      if (!a || (a.array instanceof Float32Array && !a.normalized && !a.isInterleavedBufferAttribute)) continue;
      const n = a.count,
        k = a.itemSize,
        out = new Float32Array(n * k);
      for (let i = 0; i < n; i++)
        for (let j = 0; j < k; j++) out[i * k + j] = a.getComponent ? a.getComponent(i, j) : [a.getX, a.getY, a.getZ, a.getW][j].call(a, i);
      g.setAttribute(name, new THREE.BufferAttribute(out, k));
    }
  });
}
// phones: half-size pictures (a quarter of the memory), or the browser may close the tab
function shrink(t) {
  const i = t && t.image,
    most = 512;
  if (!i || !(i.width > most || i.height > most) || t.isDataTexture) return;
  const k = most / Math.max(i.width, i.height),
    c = document.createElement('canvas');
  c.width = Math.round(i.width * k);
  c.height = Math.round(i.height * k);
  c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
  if (i.close) i.close();
  t.source.data = c;
  t.needsUpdate = true;
}
function shrinkAll(g) {
  const seen = new Set();
  for (const sc of g.scenes)
    sc.traverse(o => {
      for (const m of [].concat(o.material || []))
        for (const k in m)
          if (m[k] && m[k].isTexture && !seen.has(m[k].source)) {
            seen.add(m[k].source);
            shrink(m[k]);
          }
    });
}
function parseGLB(key) {
  const L = new GLTFLoader();
  L.setMeshoptDecoder(MeshoptDecoder);
  return new Promise((res, rej) =>
    L.parse(
      b64ToBuffer(window.ASSETS.glb[key]),
      '',
      g => {
        for (const sc of g.scenes) dequantize(sc);
        if (isTouch()) shrinkAll(g);
        window.ASSETS.glb[key] = '';
        res(g);
      },
      rej,
    ),
  );
}
// ---------- PHOTO-SCANNED TEXTURES (Poly Haven, CC0) ----------
const TEXL = new THREE.TextureLoader(),
  PBR = {};
export const PBR_BASE = {};
export function pbr(name, rx = 1, ry = rx) {
  const key = name + '|' + rx + '|' + ry;
  if (PBR[key]) return PBR[key];
  const T = window.ASSETS.tex || {};
  // each image is decoded once; other tilings are clones that share it on the GPU
  const load = (suffix, srgb) => {
    const k = name + '_' + suffix;
    if (!T[k]) return null;
    if (!PBR_BASE[k]) {
      const t = TEXL.load('data:image/webp;base64,' + T[k], isTouch() ? shrink : undefined);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 8;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      PBR_BASE[k] = t;
    }
    const t = PBR_BASE[k].clone();
    t.repeat.set(rx, ry);
    return t;
  };
  return (PBR[key] = { map: load('diff', true), normalMap: load('nor_gl'), roughnessMap: load('rough') });
}
function registerTemplates(g) {
  g.scenes.forEach(s => {
    s.updateMatrixWorld(true);
    const parts = [];
    s.traverse(o => {
      if (o.isMesh) {
        parts.push({ geo: o.geometry, mat: o.material, matrix: o.matrixWorld.clone() });
      }
    });
    TPL[s.name] = { scene: s, parts, box: new THREE.Box3().setFromObject(s) };
  });
}
// the heavy, optional detail (photo-real cars, fire escapes) downloads after the menu is up, so you can start playing at once;
// until it arrives the street uses the simple cars, and blocks built after it arrives get the detailed ones
export function streamExtras() {
  if (window.ASSETS.glb.cars || streamExtras.started) return;
  streamExtras.started = true;
  const sc = document.createElement('script');
  sc.src = 'assets_cars.js?v=' + (window.ASSET_V || 1);
  sc.async = true;
  sc.onload = async () => {
    try {
      const g = await parseGLB('cars');
      tameCars(g);
      registerTemplates(g);

      if (live.chunks.size) {
        const pc = Math.floor(-player.z / ST.chunk);
        for (const C of [...live.chunks.values()]) if (live.gameState !== 'playing' || (C.i > pc && C.i * ST.chunk + player.z > 15)) removeChunk(C);
        updateStreet();
      } // rebuild what is not right under the player's feet
    } catch (e) {
      console.warn('detail pack failed', e);
    }
    streamHD();
  };
  document.head.appendChild(sc);
}
// 2K photo textures for the street, swapped in place once they arrive (HIGH quality only; LOW/MEDIUM keep the 1K set)
export function streamHD() {
  if (streamHD.started || quality < 2 || window.__noHD) return;
  streamHD.started = true;
  const sc = document.createElement('script');
  sc.src = 'assets_hd.js?v=' + (window.ASSET_V || 1);
  sc.async = true;
  sc.onload = async () => {
    const H = window.ASSETS_HD || {};
    let n = 0;
    for (const k of Object.keys(H)) {
      try {
        const img = new Image();
        img.src = 'data:image/webp;base64,' + H[k];
        await img.decode();
        window.ASSETS.tex[k] = H[k]; // anything built later loads the sharp one directly
        const t = PBR_BASE[k];
        if (t) {
          t.source.data = img;
          t.source.needsUpdate = true;
        } // every tiling of it shares this source, so all update at once
        n++;
        await new Promise(r => setTimeout(r, 30)); // one texture per frame or so: no hitch while playing
      } catch (e) {}
    }
    window.ASSETS_HD = null;
    streamHD.count = n;
  };
  document.head.appendChild(sc);
}
// real white paint reflects about 70% of the light; pure white glares in the sun
function tameCars(g) {
  const seen = new Set();
  g.scenes.forEach(sc =>
    sc.traverse(o => {
      if (o.isMesh)
        for (const m of [].concat(o.material))
          if (m.color && !seen.has(m)) {
            seen.add(m);
            m.color.multiplyScalar(0.62);
            if (m.roughness !== undefined) m.roughness = Math.max(m.roughness, 0.3);
          }
    }),
  );
}
export async function loadAll(progress) {
  const keys = Object.keys(window.ASSETS.glb);
  let n = 0;
  for (const k of keys) {
    const g = await parseGLB(k);
    if (k === 'cars') tameCars(g);
    if (k === 'props')
      // scanned metals read black in a street canyon (they mirror the dark buildings opposite), so keep them mostly painted
      g.scenes.forEach(sc =>
        sc.traverse(o => {
          if (o.isMesh)
            for (const m of [].concat(o.material))
              if (m.metalnessMap || m.metalness > 0.5) {
                m.metalness = Math.min(m.metalness, 0.35);
                m.roughness = Math.max(m.roughness, 0.7);
              }
        }),
      );
    if (['nyc', 'cars', 'street', 'props'].includes(k)) registerTemplates(g);
    else if (k.startsWith('person:')) PEOPLE[k.slice(7)] = g;
    else MODELS[k] = g;
    progress(++n / (keys.length + 2));
  }
  loadHDRI();
  progress((keys.length + 1) / (keys.length + 2));
  await initAudio(window.ASSETS.snd, b64ToBuffer);
  window.ASSETS.snd = {};
  progress(1);
}
