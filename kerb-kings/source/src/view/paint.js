// Car paint: every vertex carries its own material; stripes, numbers and panel gaps come from a drawn livery.
import * as THREE from 'three';
import { patchSun } from './sun.js';
export function paintMaterial({ livery = null, colors = ['#fff', '#fff', '#fff'], glass = false, head = false } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 1, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.035, envMapIntensity: 1 });
  const u = m.userData.u = { uLiv: { value: livery }, uP: { value: colors.map((c) => new THREE.Color(c)) }, uGlow: { value: 1 }, uBrake: { value: 0 }, uFlash: { value: new THREE.Color(0, 0, 0) }, uHasLiv: { value: livery ? 1 : 0 }, uBend: { value: new THREE.Vector3() } };
  if (glass) { m.transparent = true; m.depthWrite = false; m.side = THREE.DoubleSide; }
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); patchSun(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aCol; attribute vec4 aMat; varying vec4 vC; varying vec4 vM; varying vec3 vO; varying vec3 vON; uniform vec3 uBend;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vM=aMat; vO=position; vON=normal;\n' + (head ? 'float be=max(0.,position.y-.17); be*=be*(1.+.25*sin(position.x*9.)); transformed+=vec3(uBend.x*3.2,uBend.y*1.4-dot(uBend.xz,uBend.xz)*1.1,uBend.z*3.2)*be;' : '') + '\n#ifdef USE_INSTANCING_COLOR\nif(aMat.z*12.75>2.5) vC.rgb=instanceColor;\n#endif');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vC; varying vec4 vM; varying vec3 vO; varying vec3 vON; uniform sampler2D uLiv; uniform vec3 uP[3]; uniform float uGlow,uBrake,uHasLiv; uniform vec3 uFlash; float slot; float glaze;')
      .replace('#include <color_fragment>', `float vd=length(vViewPosition); if(uFarOn>.5&&vd<3.4&&fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>(vd-1.9)/1.5) discard; // fade out when right against the lens
 slot=vM.z*12.75; glaze=0.; vec3 base=vC.rgb; float rough=vM.x, metal=vM.y;
 if(slot>.5){ glaze=1.; base=slot<1.5?uP[0]:slot<2.5?uP[1]:uP[2]; if(slot<1.5&&uHasLiv>.5){ vec3 an=abs(normalize(vON)); vec2 q; float len=clamp(vO.z/4.+.5,0.,1.); if(an.x>.62) q=vec2(vO.x>0.?1.-len:len, clamp(vO.y/2.,0.,.985)*.5); else q=vec2(len,.5+clamp(vO.x/4.+.25,.008,.492)); vec4 L=texture2D(uLiv,q); base=mix(base,L.rgb,L.a); } }
 #ifdef USE_INSTANCING_COLOR
 if(slot>2.5) base=vC.rgb;
 #endif
 diffuseColor.rgb=base;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metal;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vC.rgb*vM.w*(vC.r>vC.b*6. ? (3.2+uBrake*9.) : 2.4*uGlow) + uFlash;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=glaze;')
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=vC.a; reflectedLight.indirectSpecular*=mix(vC.a,1.,.25)*mix(vC.a,1.,.25); clearcoatSpecularIndirect*=vC.a; reflectedLight.directDiffuse*=mix(1.,vC.a,.35);')
      .replace('#include <opaque_fragment>', glass ? 'float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.); diffuseColor.a=.16+.7*fr;\n#include <opaque_fragment>' : '#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'paint' + glass + head; return m;
}
export const lumpy = paintMaterial;
