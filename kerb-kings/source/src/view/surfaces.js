// Materials for the world: one texture set, chosen per vertex; plus leaves.
import * as THREE from 'three';
import { loadImage } from './assets.js';
import { patchSun, shared } from './sun.js';
export const LAYERS = ['plaster', 'blocks', 'rock', 'grass', 'asphalt', 'pavers', 'planks']; // numbered from 1 in the models
const SCALE = [1, 0.30, 0.42, 0.11, 0.26, 0.20, 0.34, 0.5];
const tex = { uCol: { value: null }, uNor: { value: null } };

export async function loadSurfaces(size, tick = () => {}) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d', { willReadFrequently: true });
  for (const [u, kind] of [['uCol', 'col'], ['uNor', 'nor']]) {
    const d = new Uint8Array(size * size * 4 * LAYERS.length), pics = await Promise.all(LAYERS.map((n) => loadImage(`assets/tex/${n}_${kind}.webp`).then((i) => { tick(); return i; })));
    pics.forEach((p, i) => { g.drawImage(p, 0, 0, size, size); d.set(g.getImageData(0, 0, size, size).data, i * size * size * 4); });
    const t = new THREE.DataArrayTexture(d, size, size, LAYERS.length); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; if (kind === 'col') t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; tex[u].value?.dispose(); tex[u].value = t;
  }
}
// Shared shader helpers: pick a layer, bend the normal, soft dark patches where things stand on the ground.
export const GLSL = `
uniform highp sampler2DArray uCol,uNor; uniform sampler2D uShade; uniform vec4 uShadeBox; uniform float uSnow; uniform vec3 uSunC; varying vec3 vW; varying vec3 vWN;
vec3 mean(float l){ return l<1.5?vec3(.235,.215,.160):l<2.5?vec3(.50,.42,.315):l<3.5?vec3(.29,.24,.18):l<4.5?vec3(.13,.20,.025):l<5.5?vec3(.165,.155,.16):l<6.5?vec3(.24,.16,.10):vec3(.05,.035,.028); }
vec3 detail(vec2 q,float l){ return texture(uCol,vec3(q,l-1.)).rgb; }
vec3 bend(vec3 n,vec2 q,float l,float k){ vec3 t=texture(uNor,vec3(q,l-1.)).xyz*2.-1.; t.xy*=k; vec3 a=dFdx(vViewPosition),b=dFdy(vViewPosition); vec2 u=dFdx(q),v=dFdy(q); vec3 p=cross(b,n),r=cross(n,a); vec3 T=p*u.x+r*v.x,B=p*u.y+r*v.y; float m=max(dot(T,T),dot(B,B)); if(m<1e-12) return n; float s=inversesqrt(m); return normalize(T*(t.x*s)+B*(t.y*s)+n*t.z); }
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float cloudy(vec2 p){return vn(p)*.55+vn(p*2.3+7.)*.3+vn(p*5.1+3.)*.15;}
float standing(){ vec2 q=(vW.xz-uShadeBox.xy)/uShadeBox.zw; return (q.x<0.||q.y<0.||q.x>1.||q.y>1.)?1.:mix(1.,texture2D(uShade,q).r,smoothstep(.4,.9,vWN.y)); }
`;
export const uniforms = () => ({ ...tex, uCheer: shared.uCheer, uSnow: shared.uSnow, uSunC: shared.uSunC, uShade: shared.uShade, uShadeBox: shared.uShadeBox });
export const worldVertex = (s) => s.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;\n#ifdef USE_INSTANCING\nw=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;\n#endif\nvW=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*wn); }');

export function worldMaterial({ bob = false, tint = bob, double = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, side: double ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms()); patchSun(s);
    s.vertexShader = worldVertex(s.vertexShader).replace('#include <common>', '#include <common>\nattribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON; uniform float uTime; uniform vec4 uCheer;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vP=position; vON=normal;
 #ifdef USE_INSTANCING
 vP+=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2])*vec3(.37,0.,.61);
 ${bob ? 'float ph=instanceMatrix[3][0]*3.1+instanceMatrix[3][2]*1.7; vec2 cd=vec2(instanceMatrix[3][0],instanceMatrix[3][2])-uCheer.xy; float near=uCheer.z*exp(-dot(cd,cd)/520.), mex=pow(max(0.,sin(instanceMatrix[3][0]*.085-uTime*2.1)),10.); float j=max(0.,sin(uTime*(7.+near*5.)+ph))*(.35+.35*sin(ph*5.)+near*1.5)+mex*1.3; transformed.y+=j*.28; transformed.x+=sin(uTime*3.5+ph)*.05*position.y;' : ''}
 #endif
 #ifdef USE_INSTANCING_COLOR
 if(aMat.z*12.75>2.5&&aMat.z*12.75<3.5&&aCol.r>.99) vC.rgb=instanceColor;
 #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vC; varying vec4 vM; varying vec3 vP; varying vec3 vON;${GLSL} float lay; vec2 tq;`)
      .replace('#include <color_fragment>', `lay=floor(vM.z*12.75+.5); if(lay>2.5&&lay<3.5&&vC.a>=0.&&${tint ? 'true' : 'false'}) lay=0.; vec3 an=abs(vON); tq=an.y>.6?vP.xz:an.x>an.z?vP.zy:vP.xy; float sc=${SCALE.map((v, i) => `lay<${i}.5?${v.toFixed(2)}:`).join('')}1.; tq*=sc; vec3 base=vC.rgb; if(lay>.5) base*=mix(vec3(1.),detail(tq,lay)/mean(lay),.85); if(lay>.5&&lay<1.5){ float g=cloudy(vP.xz*.35+vP.y*.23); base*=.86+.26*g; } \n${tint ? '' : '#ifdef USE_COLOR\nbase*=vColor*1.9;\n#endif'}\nif(uSnow>0.) base=mix(base,vec3(.78,.84,.95),uSnow*smoothstep(.50,.78,vWN.y)*(1.-step(.02,vM.w))*${bob ? '0.' : '1.'}); diffuseColor.rgb=base;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vM.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(lay>.5) normal=bend(normal,tq,lay,1.);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vC.rgb*vM.w*5.;')
      .replace('#include <aomap_fragment>', 'float ao=vC.a*standing(); reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*mix(ao,1.,.4);');
  };
  m.customProgramCacheKey = () => 'world' + bob + tint; return m;
}
export function leafMaterial(map) {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.75, metalness: 0, envMapIntensity: 0.75 }); m.alphaToCoverage = true;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms()); patchSun(s);
    s.vertexShader = worldVertex(s.vertexShader).replace('#include <common>', '#include <common>\nattribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; uniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvC=aCol; vec3 o=vec3(0.);\n#ifdef USE_INSTANCING\no=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);\n#endif\nfloat wp=uTime*1.6+o.x*.13+o.z*.09; transformed+=vec3(sin(wp+position.y*.5),.35*sin(wp*2.3+position.x*2.),cos(wp*.8+position.z*.6))*aMat.w*.11;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vC;${GLSL}`)
      .replace('#include <color_fragment>', '').replace('#include <map_fragment>', 'vec4 L=texture2D(map,vMapUv); diffuseColor.a=L.a; float tn=vC.g*vC.g*1.75; vec3 lc=L.rgb;\n#ifdef USE_COLOR\nlc=vColor*(.30+dot(L.rgb,vec3(2.3)));\n#endif\ndiffuseColor.rgb=lc*tn*(.86+.28*vn(vW.xz*.06)); if(uSnow>0.) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.81,.94),uSnow*smoothstep(.30,.75,vC.g)*smoothstep(.25,.75,vn(vW.xz*1.7+vW.y))*.92);')
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;')
      .replace('#include <aomap_fragment>', `vec3 sv=normalize((viewMatrix*vec4(uSunW,0.)).xyz); float thru=pow(max(0.,dot(normalize(-vViewPosition),sv)),3.)*.9+.16; reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*vec3(1.2,1.25,.55)*thru*farSun(-vViewPosition,normal)*min(1.,tn); reflectedLight.indirectDiffuse*=min(1.,.35+tn*.8);`);
  };
  m.customProgramCacheKey = () => 'leaf'; m.userData.leaf = new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }); return m;
}
