// Building fronts: walls, windows with rooms behind them, and shops.
import * as THREE from 'three';
import { hash } from './core.js';
import { canvasTex } from './textures.js';
import { TPL, pbr } from './assets.js';
import { SETTINGS } from './settings.js';

// =====================================================================================
//  5TH AVENUE: an endless run down a Manhattan avenue, fighting off waves of chimps
// =====================================================================================
export const ST = { road: 7.5, walk: 13.5, chunk: 40, ahead: 6, behind: 1, cross: 18, xwalk: 4 }; // 5th Ave: 15 m roadway (5 lanes), 6 m sidewalks; cross streets 18 m wall to wall (10 m road, 4 m sidewalks)
const STREET_GOAL = [10000, 15000, 20000]; // score to win, by difficulty
let nextChunk = 0;
let bestDist = 0;
export const goalScore = () => STREET_GOAL[SETTINGS.difficulty] || STREET_GOAL[1];
export function inCrossing(z) {
  const i = Math.floor(-z / ST.chunk);
  if (i % 2 !== 1) return false;
  const z0 = -i * ST.chunk;
  return z < z0 - (ST.chunk - ST.cross) && z > z0 - ST.chunk;
}
export const srand = (i, k) => hash(i * 7.31 + k * 13.7, k * 3.1 + i, 77);
// ---------- materials ----------
export const NYC = {};
function facadeMat(tex, o) {
  (NYC.facOpt || (NYC.facOpt = [])).push(o);
  // photo-scanned wall (colour, normal and roughness in world space) with windows that have depth: a recessed reveal,
  // stone lintels and sills, sash bars, blinds, and a room behind every pane (interior mapping), lit or not
  const P = pbr(tex, 1, 1),
    B = pbr(o.base || 'granite_tile', 1, 1);
  const m = new THREE.MeshStandardMaterial({ color: o.tint || 0xffffff, roughness: 1, metalness: 0, envMapIntensity: 1.5 });
  const blank = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1);
  blank.needsUpdate = true;
  const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  white.needsUpdate = true;
  const U = {
    uTex: { value: o.texSize || 3 },
    uFloor: { value: o.floorH || 3.5 },
    uWin: { value: o.winW || 2.4 },
    uWx: { value: new THREE.Vector2(o.wx0 ?? 0.22, o.wx1 ?? 0.78) },
    uWy: { value: new THREE.Vector2(o.wy0 ?? 0.24, o.wy1 ?? 0.86) },
    uGlass: { value: new THREE.Color(o.glass || 0x2a3440) },
    uCurtain: { value: o.curtain ? 1 : 0 },
    uShop: { value: 4.3 },
    uMap: { value: P.map || white },
    uNor: { value: P.normalMap || blank },
    uRgh: { value: P.roughnessMap || white },
    uBaseMap: { value: B.map || white },
    uBaseNor: { value: B.normalMap || blank },
    uTrim: { value: new THREE.Color(o.trim ?? 0xb8b0a0).convertSRGBToLinear() },
    uLintel: { value: o.lintel ? 1 : 0 },
    uSash: { value: o.sash ?? 1 },
    uBaseTex: { value: o.baseTex || 1.6 },
    uKind: { value: o.kind || 0 },
    uBaseTint: { value: new THREE.Color(o.baseTint || 0xffffff) },
  };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);',
      );
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform float uTex, uFloor, uWin, uCurtain, uShop, uLintel, uSash, uBaseTex; uniform vec2 uWx, uWy; uniform vec3 uGlass, uTrim, uBaseTint; uniform float uKind;
      uniform sampler2D uMap, uNor, uRgh, uBaseMap, uBaseNor;
      float hh(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      // shop shelves: uneven rows of goods in one shop's own few colours
      vec3 shelves(float u, float y, float seed, vec3 wallC) {
        float row = floor(y * 2.4), fy = fract(y * 2.4), w = 5.0 + 6.0 * hh(vec2(seed, row)), ci = floor(u * w), fx = fract(u * w), r = hh(vec2(ci, row) + seed);
        vec3 a = mix(vec3(0.5, 0.42, 0.32), vec3(0.34, 0.37, 0.4), hh(vec2(seed, 51.0))), b = mix(vec3(0.46, 0.14, 0.1), vec3(0.12, 0.24, 0.3), hh(vec2(seed, 52.0)));
        vec3 goods = mix(mix(a, b, step(0.62, r)), vec3(0.72, 0.68, 0.6), step(0.86, r)) * (0.75 + 0.4 * hh(vec2(ci, seed)));
        float tall = 0.35 + 0.5 * hh(vec2(ci * 1.3, row + seed)), there = step(0.1, fx) * step(fy, tall) * step(0.12, r);
        vec3 c = mix(wallC * 0.55, goods, there); c = mix(c, vec3(0.2, 0.15, 0.1), step(0.93, fy));
        return y > 2.5 ? wallC : c;
      }
      vec3 shopWall(float u, float y, float seed, vec3 wallC, float kind) {
        if (kind < 1.5) return shelves(u, y, seed, wallC);
        if (kind < 2.5) {                                                     // clothes: rails of garments on a pale wall
          float w = 9.0, ci = floor(u * w), r = hh(vec2(ci, seed)), rail = step(0.35, hh(vec2(floor(u / 1.6), seed + 3.0)));
          vec3 g = mix(mix(vec3(0.12, 0.13, 0.17), vec3(0.62, 0.55, 0.45), step(0.45, r)), vec3(0.42, 0.12, 0.14), step(0.86, r)) * (0.75 + 0.45 * abs(fract(u * w) - 0.4));
          float len = 0.55 + 0.35 * hh(vec2(floor(u / 1.6), seed + 9.0)); vec3 c = vec3(0.66, 0.63, 0.58);
          if (rail > 0.5 && y < 1.62 && y > 1.62 - len) c = g; if (rail > 0.5 && abs(y - 1.65) < 0.02) c = vec3(0.12);
          return c;
        }
        if (kind < 3.5) {                                                     // food: tiled wall, menu boards, a counter with a lit case
          vec2 t = fract(vec2(u * 5.0, y * 10.0)); vec3 c = vec3(0.68, 0.67, 0.62) * (0.86 + 0.14 * step(0.06, t.x) * step(0.1, t.y));
          if (y > 1.8 && y < 2.55 && fract(u / 1.5) > 0.08) { float bu = fract(u / 1.5), ln = floor(y * 11.0); c = vec3(0.13, 0.12, 0.1); if (y > 2.4) c = vec3(0.5, 0.3, 0.12); else if (fract(y * 11.0) > 0.72 && bu > 0.2 && bu < 0.42 + 0.3 * hh(vec2(ln, seed + floor(u / 1.5)))) c = vec3(0.42, 0.4, 0.35); }
          if (y < 1.08) c = y > 0.62 ? mix(vec3(0.75, 0.6, 0.36), vec3(0.5, 0.28, 0.12), hh(vec2(floor(u * 7.0), floor(y * 9.0) + seed))) : vec3(0.26, 0.16, 0.09) * (0.8 + 0.3 * step(0.08, fract(u * 2.0)));
          return c;
        }
        vec3 c = vec3(0.56, 0.5, 0.43) * (0.85 + 0.25 * hh(vec2(floor(u / 1.2), seed)));                                    // hotel lobby / jeweller: stone panels, brass, a desk, art
        if (fract(u / 1.2) < 0.03) c = vec3(0.62, 0.46, 0.2); if (y < 1.05 && fract(u / 4.8) > 0.35 && fract(u / 4.8) < 0.8) c = vec3(0.15, 0.09, 0.06);
        if (abs(y - 1.8) < 0.38 && abs(fract(u / 2.4) - 0.5) < 0.2) c = mix(vec3(0.14, 0.2, 0.24), vec3(0.42, 0.3, 0.16), hh(vec2(floor(u / 2.4), seed)));
        return c;
      }
      // what stands in the window itself: dressed figures, or a table of goods. a = 1 where something is there
      vec4 display(vec2 p, float seed, float kind) {
        float cell = 1.07, ci = floor(p.x / cell), x = (fract(p.x / cell) - 0.5) * cell, r = hh(vec2(ci, seed)); float y = p.y - 0.62;
        vec3 cloth = mix(vec3(0.1, 0.12, 0.17), mix(vec3(0.3, 0.07, 0.08), vec3(0.5, 0.45, 0.36), step(0.5, hh(vec2(ci, seed + 2.0)))), step(0.4, r));
        if (y < 0.0) return vec4(vec3(0.16, 0.14, 0.12), 1.0);
        if (kind > 3.5) return (r > 0.45 && length(vec2(x, (y - 0.62) * 0.7)) < 0.2 + 0.05 * sin(atan(y - 0.62, x) * 9.0)) ? vec4(mix(vec3(0.1, 0.24, 0.09), vec3(0.5, 0.2, 0.24), step(0.8, hh(floor(p * 16.0)))), 1.0) : (r > 0.45 && abs(x) < 0.11 && y < 0.42) ? vec4(vec3(0.5, 0.46, 0.4), 1.0) : vec4(0.0);      // potted plants
        if (kind > 1.5 && kind < 2.5) {
          if (r < 0.22) return vec4(0.0);
          if (length(vec2(x, (y - 1.72) * 0.8)) < 0.1) return vec4(0.78, 0.72, 0.64, 1.0);
          float half_ = y > 0.85 ? mix(0.15, 0.23, smoothstep(0.85, 1.45, y)) : mix(0.2, 0.15, y / 0.85);
          if (y < 1.55 && abs(x) < half_ && !(y < 0.72 && r < 0.6 && abs(x) < 0.02)) return vec4(cloth * (y < 0.85 && r < 0.6 ? 0.45 : 1.0) * (1.1 - abs(x) * 3.2) * (0.86 + 0.14 * sin(x * 60.0 + y * 7.0)) * (abs(y - 0.86) < 0.025 ? 0.35 : 1.0), 1.0);
          return vec4(0.0);
        }
        float h = (kind > 2.5 ? 0.1 : 0.18) + (kind > 2.5 ? 0.14 : 0.4) * hh(vec2(floor(p.x * 3.2), seed));
        if (y < h && fract(p.x * 3.2) > 0.14) return vec4(mix(cloth, vec3(0.66, 0.6, 0.5), hh(vec2(floor(p.x * 3.2), seed + 7.0))) * (0.7 + 0.5 * y / h), 1.0);
        return vec4(0.0);
      }
      // a room behind the glass: ray from the glass point o (u along the wall, y up, z into the building) through box [0,W]x[0,H]x[0,D]
      vec3 room(vec3 o, vec3 d, float W, float H, float D, float seed, float shop, float office, out float lightK) {
        vec3 inv = 1.0 / max(abs(d), vec3(1e-4)) * sign(d + 1e-6);
        float tu = ((d.x > 0.0 ? W : 0.0) - o.x) * inv.x, ty = ((d.y > 0.0 ? H : 0.0) - o.y) * inv.y, tz = (D - o.z) * inv.z;
        float t = min(min(tu, ty), tz); vec3 p = o + d * t;
        vec3 wallC = mix(vec3(0.62, 0.58, 0.52), vec3(0.55, 0.6, 0.62), hh(vec2(seed, 3.0))) * mix(0.7, 1.1, hh(vec2(seed, 5.0)));
        if (shop > 0.5) wallC = mix(vec3(0.42, 0.4, 0.37), vec3(0.3, 0.24, 0.2), hh(vec2(seed, 9.0)));
        vec3 c;
        if (t == tz) {                                                       // back wall, with furniture / shelves along the bottom
          c = wallC;
          if (shop > 0.5) c = shopWall(p.x, p.y, seed, wallC, shop);
          else if (office > 0.5) c = mix(c, vec3(0.16, 0.17, 0.19), step(p.y, 0.8) * 0.8);
          else { float f = step(p.y, 0.9) * step(0.2 + 0.5 * hh(vec2(seed, 7.0)), p.x / W) * step(p.x / W, 0.55 + 0.4 * hh(vec2(seed, 8.0)));
                 c = mix(c, mix(vec3(0.25, 0.18, 0.12), vec3(0.32, 0.3, 0.28), hh(vec2(seed, 11.0))), f);            // a sofa / dresser
                 float art = step(abs(p.x / W - 0.5), 0.12) * step(abs(p.y - 1.75), 0.3);
                 c = mix(c, mix(vec3(0.15, 0.2, 0.3), vec3(0.5, 0.35, 0.2), hh(vec2(seed, 13.0))), art * step(0.5, hh(vec2(seed, 12.0)))); }
        } else if (t == ty) {
          if (d.y < 0.0) { c = office > 0.5 ? vec3(0.22, 0.22, 0.24) : (shop > 0.5 ? vec3(0.55, 0.52, 0.48) : vec3(0.32, 0.2, 0.12) * (0.8 + 0.3 * step(0.5, fract(p.x * 4.0)))); }
          else { c = vec3(0.5, 0.49, 0.47); float lamp = office > 0.5 ? step(0.7, fract(p.z * 0.5)) * step(0.3, fract(p.x * 0.6)) : smoothstep(0.5, 0.15, length(vec2(p.x - W * 0.5, p.z - D * 0.5)));
                 c += lamp * vec3(1.3, 1.2, 1.0) * (shop > 0.5 ? 0.6 : 1.0); }
        } else c = shop > 0.5 ? shopWall(p.z, p.y, seed + 4.0, wallC, shop) * 0.85 : wallC * 0.78;
        lightK = 1.0 - 0.45 * clamp(t * abs(d.z) / D, 0.0, 1.0);             // darker towards the back
        return c;
      }`,
      )
      .replace(
        '#include <map_fragment>',
        `
      vec3 an = abs(vWN); bool alongZ = an.x > an.z; float fu = alongZ ? vWP.z : vWP.x; float fy = vWP.y;
      vec3 Nw = alongZ ? vec3(sign(vWN.x), 0.0, 0.0) : vec3(0.0, 0.0, sign(vWN.z)), Uw = alongZ ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
      bool wall = an.y < 0.5, base = wall && fy < uShop + 0.35;
      vec2 tuv = base ? vec2(fu, fy) / uBaseTex : (wall ? vec2(fu, fy) : vWP.xz) / uTex;
      vec3 wallTex = base ? texture2D(uBaseMap, tuv).rgb : texture2D(uMap, tuv).rgb;
      float rgh = texture2D(uRgh, tuv).g;
      vec3 nT = (base ? texture2D(uBaseNor, tuv).xyz : texture2D(uNor, tuv).xyz) * 2.0 - 1.0;
      diffuseColor.rgb *= base ? wallTex * 1.05 * uBaseTint : wallTex;
      vec3 frameC = vec3(0.045, 0.045, 0.05); float isWin = 0.0, trim = 0.0, reveal = 0.0; vec3 inter = vec3(0.0); float lit = 0.0;
      vec3 vd = normalize(vWP - cameraPosition);
      vec3 rd = vec3(dot(vd, Uw), vd.y, dot(vd, -Nw));                     // view ray in (along wall, up, into building)
      if (wall && rd.z > 0.02) {
        if (fy > uShop + 0.35) {
          float fl = floor(fy / uFloor), py = fract(fy / uFloor), col = floor(fu / uWin), px = fract(fu / uWin);
          float seed = hh(vec2(fl, col) + uWin);
          vec2 wa = vec2(uWx.x * uWin, uWy.x * uFloor), wb = vec2(uWx.y * uWin, uWy.y * uFloor);
          if (uCurtain > 0.5) { wa = vec2(0.05, 0.12 * uFloor); wb = vec2(uWin - 0.05, uFloor - 0.04); }
          vec2 lp = vec2(px * uWin, py * uFloor);
          float R = uCurtain > 0.5 ? 0.04 : 0.18;                            // how deep the glass sits in the wall
          vec2 g = lp + rd.xy / rd.z * R;                                    // where the view ray meets the glass
          bool inOpen = all(greaterThan(lp, wa)) && all(lessThan(lp, wb));
          bool inGlass = all(greaterThan(g, wa)) && all(lessThan(g, wb));
          if (inOpen) {
            if (!inGlass) reveal = 1.0;
            else {
              isWin = 1.0;
              vec2 q = (g - wa) / (wb - wa);
              float blind = hh(vec2(seed, 21.0)) < 0.3 ? 0.1 + 0.45 * hh(vec2(seed, 22.0)) : 0.0;
              float sashBar = uCurtain > 0.5 ? step(abs(q.x - 0.5) * (wb.x - wa.x), 0.025) : uSash * (step(abs(q.y - 0.52) * (wb.y - wa.y), 0.035) + step(abs(q.x - 0.5) * (wb.x - wa.x), 0.025) * step(0.5, hh(vec2(seed, 30.0))));
              float edge = step(min(min(q.x, 1.0 - q.x) * (wb.x - wa.x), min(q.y, 1.0 - q.y) * (wb.y - wa.y)), 0.05);
              if (sashBar + edge > 0.0) { isWin = 0.0; trim = 2.0; }
              else if (q.y > 1.0 - blind) { inter = mix(vec3(0.7, 0.66, 0.58), vec3(0.62, 0.62, 0.6), hh(vec2(seed, 23.0))) * (0.75 + 0.25 * step(0.3, fract(q.y * (wb.y - wa.y) * 14.0))); lit = 0.3; }
              else {
                float W = uCurtain > 0.5 ? uWin * 2.0 : uWin, lk;
                vec3 o = vec3(lp.x + (uCurtain > 0.5 ? mod(col, 2.0) * uWin : 0.0) + rd.x / rd.z * R, lp.y + rd.y / rd.z * R, 0.0);
                inter = room(o, rd, W, uFloor, uCurtain > 0.5 ? 9.0 : 4.5, seed, 0.0, uCurtain, lk);
                float on = step(0.8, hh(vec2(seed, 40.0)));
                lit = lk * (on > 0.5 ? 0.95 : 0.22) * (uCurtain > 0.5 ? 1.15 : 1.0);
                inter *= on > 0.5 ? vec3(1.1, 0.95, 0.75) : vec3(1.0);
              }
            }
          } else if (uLintel > 0.5) {                                         // stone lintel above and sill below each window
            float ox = step(wa.x - 0.12, lp.x) * step(lp.x, wb.x + 0.12);
            if (ox > 0.0 && ((lp.y > wb.y && lp.y < wb.y + 0.32) || (lp.y < wa.y && lp.y > wa.y - 0.14))) trim = 1.0;
          }
        } else {                                                             // storefront: deep shop windows between granite piers
          float bay = 3.2, bx = fract(fu / bay) * bay, bi = floor(fu / bay), seed = hh(vec2(bi, 77.0) + uWin);
          float shopN = floor(bi / 3.0), kind = 1.0 + mod(shopN + uKind, 4.0), ss = hh(vec2(shopN, 78.0) + uWin); bool door = mod(bi, 3.0) == 1.0, shut = ss < 0.09;
          frameC = ss < 0.35 ? vec3(0.045, 0.045, 0.05) : ss < 0.55 ? vec3(0.03, 0.09, 0.06) : ss < 0.8 ? vec3(0.2, 0.11, 0.055) : vec3(0.42, 0.4, 0.36);
          vec2 wa = vec2(0.18, door || shut ? 0.06 : 0.55), wb = vec2(bay - 0.18, 3.3), lp = vec2(bx, fy);
          float R = 0.3; vec2 g = lp + rd.xy / rd.z * R;
          bool inOpen = all(greaterThan(lp, wa)) && all(lessThan(lp, wb)), inGlass = all(greaterThan(g, wa)) && all(lessThan(g, wb));
          if (inOpen) {
            if (!inGlass) reveal = 1.0;
            else {
              vec2 q = (g - wa) / (wb - wa);
              if (shut) { trim = 3.0; frameC = vec3(0.3, 0.31, 0.32) * (0.7 + 0.45 * abs(fract(g.y * 9.0) - 0.5) * 2.0); }
              else if ((door ? step(abs(abs(q.x - 0.5) * (wb.x - wa.x) - 0.62), 0.05) + step(abs(g.y - 1.05), 0.03) * step(abs(q.x - 0.5), 0.05) : 0.0) + step(abs(q.x - 0.5) * (wb.x - wa.x), 0.03) + step(abs(g.y - 2.6), 0.03) + step(min(min(q.x, 1.0 - q.x) * (wb.x - wa.x), min(q.y, 1.0 - q.y) * (wb.y - wa.y)), 0.04) > 0.0) trim = 2.0;
              else { isWin = 1.0; float lk, ox = g.x + mod(bi, 3.0) * bay;      // three windows look into one shop
                inter = room(vec3(ox, g.y, 0.0), rd, bay * 3.0, 3.6, 5.0, ss, kind, 0.0, lk); lit = lk * lk * (0.5 + 0.5 * hh(vec2(ss, 41.0)));
                vec4 dsp = display(vec2(ox, g.y) + rd.xy / rd.z * 0.7, ss, kind); if (door && abs(q.x - 0.5) * (wb.x - wa.x) < 0.75) dsp.a = 0.0; if (dsp.a > 0.5) { inter = dsp.rgb; lit = 0.85; } inter *= vec3(1.12, 1.0, 0.84); }
            }
          } else if (fy > 3.4 && fy < uShop + 0.35) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05), 0.6);
        }
      }
      float h2 = 0.5;
      if (trim > 1.5) diffuseColor.rgb = frameC;
      else if (trim > 0.5) diffuseColor.rgb = uTrim * (0.75 + 0.35 * dot(wallTex, vec3(0.33)));
      if (reveal > 0.5) diffuseColor.rgb *= 0.55;
      if (isWin > 0.5) diffuseColor.rgb = uCurtain > 0.5 && fy > uShop + 0.35 ? uGlass * 0.75 : uGlass * 0.08;`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\nroughnessFactor = isWin > 0.5 ? 0.04 : (trim > 1.5 ? 0.45 : clamp(0.55 + 0.45 * rgh, 0.0, 1.0));',
      )
      .replace(
        '#include <metalnessmap_fragment>',
        '#include <metalnessmap_fragment>\nmetalnessFactor = isWin > 0.5 ? (uCurtain > 0.5 && vWP.y > uShop + 0.35 ? 0.55 : 0.12) : 0.0;   // glass towers mirror the sky',
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
      if (an.y < 0.5 && isWin < 0.5 && trim < 0.5) { vec3 nb = normalize(Uw * nT.x * 0.95 + vec3(0.0, 1.0, 0.0) * nT.y * 0.95 + Nw * nT.z); normal = normalize((viewMatrix * vec4(nb, 0.0)).xyz); }`,
      )
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += isWin * inter * lit * 0.55;');
  };
  m.customProgramCacheKey = () => 'facade5';
  return m;
}
export function nycMats() {
  if (NYC.road) return;
  const A = pbr('asphalt_04', 2, 6),
    A2 = A.map ? A : pbr('asphalt_02', 2, 6),
    S = pbr('square_concrete_pavers', 1.5, 10),
    S2 = S.map ? S : pbr('concrete_floor_worn_001', 1.5, 10);
  NYC.road = new THREE.MeshStandardMaterial({ map: A2.map, normalMap: A2.normalMap, roughnessMap: A2.roughnessMap, color: 0x8c8c8a, roughness: 1 });
  NYC.walk = new THREE.MeshStandardMaterial({ map: S2.map, normalMap: S2.normalMap, roughnessMap: S2.roughnessMap, color: 0xcfcac2, roughness: 1 });
  NYC.curb = new THREE.MeshStandardMaterial({ color: 0x9a968e, roughness: 0.9 });
  // worn white paint: lane lines between three travel lanes, solid lines marking the parking lanes (texture = 15 m x 40 m)
  const wear = (g, s) => {
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = `rgba(0,0,0,${Math.random() * 0.7})`;
      g.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 3, 1 + Math.random() * 3);
    }
    g.globalCompositeOperation = 'source-over';
  };
  NYC.marks = new THREE.MeshStandardMaterial({
    transparent: true,
    roughness: 0.9,
    color: 0xa09e98,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    depthWrite: false,
    map: canvasTex(1024, (g, s) => {
      g.clearRect(0, 0, s, s);
      const W = ST.road * 2,
        X = x => ((x + ST.road) / W) * s;
      g.fillStyle = 'rgba(232,230,222,0.78)';
      for (const x of [-1.67, 1.67]) for (let z = 0; z < 40; z += 9) g.fillRect(X(x) - 5, (z / 40) * s, 10, (3 / 40) * s); // 3 m dashes, 6 m gaps
      for (const x of [-5.0, 5.0]) g.fillRect(X(x) - 4, 0, 8, s); // parking lane lines
      wear(g, s);
    }),
  });
  NYC.zebra = new THREE.MeshStandardMaterial({
    transparent: true,
    roughness: 0.9,
    color: 0x8a8882,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    depthWrite: false,
    map: canvasTex(512, (g, s) => {
      g.clearRect(0, 0, s, s);
      g.fillStyle = 'rgba(232,230,222,0.68)';
      for (let i = 0; i < 16; i++) g.fillRect((i * s) / 16 + 6, 0, s / 32, s);
      wear(g, s);
    }),
  });
  NYC.fac = [
    // NYC walls: pre-war brick walk-ups, limestone, sandstone, cast-stone offices and glass towers
    facadeMat('red_brick_03', {
      kind: 0,
      base: 'dark_brick_wall',
      baseTint: 0xc8b8ac,
      texSize: 1.73,
      floorH: 3.3,
      winW: 2.1,
      wx0: 0.27,
      wx1: 0.73,
      wy0: 0.24,
      wy1: 0.8,
      glass: 0x252c33,
      lintel: true,
      trim: 0xc9c0ae,
    }),
    facadeMat('large_sandstone_blocks', {
      kind: 1,
      base: 'large_sandstone_blocks',
      baseTint: 0xe4dccc,
      texSize: 2.56,
      floorH: 3.8,
      winW: 2.6,
      wx0: 0.24,
      wx1: 0.76,
      glass: 0x2c3742,
      tint: 0xf0ebe2,
      lintel: true,
      trim: 0xd8d0c0,
    }),
    facadeMat('precast_concrete_wall', {
      kind: 2,
      base: 'precast_concrete_wall',
      baseTint: 0xb8b4ac,
      texSize: 3.4,
      floorH: 3.6,
      winW: 1.8,
      wx0: 0.08,
      wx1: 0.92,
      wy0: 0.3,
      wy1: 0.86,
      glass: 0x233340,
      sash: 0,
    }),
    facadeMat('rectangular_facade_tiles', {
      kind: 3,
      base: 'granite_tile',
      baseTint: 0xd8d4d0,
      texSize: 4.0,
      floorH: 3.9,
      winW: 1.6,
      curtain: true,
      glass: 0x355466,
      tint: 0x8090a0,
    }),
    facadeMat('yellow_bricks', {
      kind: 0,
      base: 'white_sandstone_bricks',
      baseTint: 0xd8ccb4,
      texSize: 1.58,
      floorH: 3.2,
      winW: 2.2,
      wx0: 0.28,
      wx1: 0.72,
      wy0: 0.22,
      wy1: 0.8,
      glass: 0x262e36,
      lintel: true,
      trim: 0xe0d8c8,
    }),
    facadeMat('dark_brick_wall', {
      kind: 1,
      base: 'granite_tile',
      baseTint: 0xe8ddd0,
      texSize: 1.73,
      floorH: 3.3,
      winW: 2.3,
      wx0: 0.24,
      wx1: 0.76,
      wy0: 0.22,
      wy1: 0.82,
      glass: 0x2a2f36,
      lintel: true,
      trim: 0xbab2a2,
    }),
    facadeMat('white_sandstone_blocks_02', {
      kind: 2,
      base: 'white_sandstone_blocks_02',
      baseTint: 0xe8e2d6,
      texSize: 2.4,
      floorH: 3.7,
      winW: 2.4,
      wx0: 0.25,
      wx1: 0.75,
      glass: 0x29323c,
      lintel: true,
      trim: 0xe8e2d4,
      tint: 0xf4f0e8,
    }),
    facadeMat('concrete_tile_facade', {
      kind: 3,
      base: 'concrete_tile_facade',
      baseTint: 0xa8a49c,
      texSize: 3.6,
      floorH: 3.6,
      winW: 2.0,
      wx0: 0.1,
      wx1: 0.9,
      wy0: 0.28,
      wy1: 0.84,
      glass: 0x2a3a48,
      sash: 0,
    }),
    facadeMat('painted_brick', {
      kind: 0,
      base: 'painted_brick',
      baseTint: 0x8a7a68,
      texSize: 1.73,
      floorH: 3.2,
      winW: 2.2,
      wx0: 0.27,
      wx1: 0.73,
      wy0: 0.22,
      wy1: 0.8,
      glass: 0x262e36,
      lintel: true,
      trim: 0x2a2a2a,
      tint: 0xd8d2c8,
    }),
    facadeMat('brown_brick_02', {
      kind: 1,
      base: 'brown_brick_02',
      baseTint: 0xc0a890,
      texSize: 1.58,
      floorH: 3.3,
      winW: 2.0,
      wx0: 0.26,
      wx1: 0.74,
      wy0: 0.22,
      wy1: 0.84,
      glass: 0x252c33,
      lintel: true,
      trim: 0xc8c0b0,
    }),
  ];
  NYC.brick = new Set([0, 4, 5, 8, 9]);

  NYC.roof = new THREE.MeshStandardMaterial({ color: 0x5a5856, roughness: 0.95 });
  NYC.trim = new THREE.MeshStandardMaterial({ color: 0xa8a294, roughness: 0.85 });
  const WD = pbr('weathered_planks', 1, 2);
  NYC.wood = new THREE.MeshStandardMaterial({ map: WD.map, normalMap: WD.normalMap, roughnessMap: WD.roughnessMap, color: 0x9a8670, roughness: 1 });
  NYC.tankRoof = new THREE.MeshStandardMaterial({ color: 0x3a3a38, roughness: 0.7, metalness: 0.3 });
  for (const name of ['Sedan', 'Taxi'])
    if (TPL[name])
      TPL[name].scene.traverse(o => {
        if (o.isMesh && o.material.name === 'Windows') {
          o.material.color.setHex(0x12161a);
          o.material.opacity = 0.82;
          o.material.roughness = 0.05;
          o.material.metalness = 0.3;
        }
      });
  NYC.dark = new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.6, metalness: 0.4 });
  NYC.pole = new THREE.MeshStandardMaterial({ color: 0x2c3033, roughness: 0.5, metalness: 0.7 });
  NYC.lamp = new THREE.MeshStandardMaterial({ color: 0xe8e4da, emissive: 0xffe2b0, emissiveIntensity: 0.12, roughness: 0.3 }); // daytime: lamps are off
  NYC.shed = new THREE.MeshStandardMaterial({ color: 0x2f5a3a, roughness: 0.85 });
  NYC.awnMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
  NYC.awn = [0x8a1c1c, 0x1c3a6a, 0x1d4a2a, 0x222222, 0x6a4a1c].map(c => new THREE.Color(c).convertSRGBToLinear());
  NYC.red = new THREE.MeshStandardMaterial({ color: 0x8a1c1c, roughness: 0.7 });
  NYC.can = new THREE.MeshStandardMaterial({ color: 0x23402c, roughness: 0.7, metalness: 0.3 });
  const SHOPS = [
    'DELI',
    'PHARMACY',
    'BAGELS',
    'PIZZA',
    'COFFEE',
    'JEWELERS',
    'BOUTIQUE',
    'BOOKS',
    'SHOES',
    'GIFTS',
    'HOTEL',
    'DINER',
    'FLOWERS',
    'BAKERY',
    'ELECTRONICS',
    'WATCHES',
  ];
  const atlas = canvasTex(1024, (g, s) => {
    SHOPS.forEach((t, i) => {
      const y = s - (i + 1) * 64,
        bg = ['#111', '#7a1414', '#0f2a55', '#123d22', '#e8e0cc', '#3a2410'][i % 6],
        fg = i % 6 === 4 ? '#222' : i % 3 ? '#f2e6c8' : '#ffd36a';
      g.fillStyle = bg;
      g.fillRect(0, y, s, 64);
      g.fillStyle = fg;
      g.font = '800 44px Georgia, serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(t, s / 2, y + 34);
      g.strokeStyle = fg;
      g.lineWidth = 3;
      g.strokeRect(200, y + 8, s - 400, 48);
    });
  });
  NYC.signMat = new THREE.MeshStandardMaterial({ map: atlas, emissiveMap: atlas, emissive: 0xffffff, emissiveIntensity: 0.25, roughness: 0.6 });
  NYC.signs = SHOPS.map((t, i) => i);
  NYC.street = new THREE.MeshStandardMaterial({
    roughness: 0.6,
    map: canvasTex(256, (g, s) => {
      g.fillStyle = '#1c6b3a';
      g.fillRect(0, 0, s, s);
      g.fillStyle = '#fff';
      g.font = '700 74px Arial';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('5 AV', s / 2, s / 2 + 4);
    }),
  });
  NYC.street.map.repeat.set(1, 0.4);
  NYC.street.map.offset.set(0, 0.3);
}
