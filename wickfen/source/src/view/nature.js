// Ground, water, sky and the slow change from dusk to dawn.
import * as THREE from 'three';
import { isleF, LAMPS } from '../sim/layout.js';
import { shared, tex } from './mats.js';
export const groundY = (x, z) => { const f = isleF(x, z); return f < 1 ? 0 : -Math.min(0.55, (f - 1) * 2.2); };
export function buildGround(scene, data) {
  const g = new THREE.PlaneGeometry(52, 44, 104, 88); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, isleF(p.getX(i), p.getZ(i)) > 1 ? -Math.min(1.6, (isleF(p.getX(i), p.getZ(i)) - 1) * 2.2) : 0); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(data, false, true) })); m.receiveShadow = true; scene.add(m);
}
export function buildWater(scene) {
  const u = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), time: shared.time, deep: { value: new THREE.Color(0x12303c) }, sky: { value: new THREE.Color(0x4a5a80) }, lamps: { value: LAMPS.map(l => new THREE.Vector3(l.x, l.z, 1)) } };
  const m = new THREE.ShaderMaterial({ uniforms: u, fog: true, vertexShader: `varying vec2 w; #include <fog_pars_vertex>
    void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xz; vec4 mvPosition = viewMatrix*p; gl_Position = projectionMatrix*mvPosition; #include <fog_vertex>
    }`.replace(/; #include/g, ';\n#include'), fragmentShader: `varying vec2 w; uniform float time; uniform vec3 deep, sky; uniform vec3 lamps[4];
    #include <fog_pars_fragment>
    float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec2 q = floor(w*12.)/12.; float a = n(q*vec2(.7,2.2)+vec2(time*.25,time*.1)), b = n(q*vec2(1.6,5.)-vec2(time*.35,0.)); float r = a*.6+b*.4;
      vec3 c = mix(deep, sky, smoothstep(.35,.95,r)*.55); c += sky*step(.77,r)*.35;
      float f = pow(abs(q.x/23.),3.)+pow(abs(q.y/19.),3.)+.035*sin(q.x*.9)+.035*sin(q.y*1.1+1.); float e = f-1.03-.03*sin(time*1.2+a*6.); c = mix(c, sky*1.25+.08, step(abs(e-.02),.022)*.7+step(abs(e-.13),.012)*.35*step(.4,b));
      for(int i=0;i<4;i++){ float d = length((q-lamps[i].xy)*vec2(1.4,.75)); c += vec3(1.,.6,.22)*lamps[i].z*step(.62,b)*smoothstep(17.,4.,d)*.7; }
      gl_FragColor = vec4(c,1.);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }` });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240).rotateX(-Math.PI / 2), m); mesh.position.y = -0.22; scene.add(mesh); return u;
}
export function buildSky(scene) {
  const u = { top: { value: new THREE.Color() }, low: { value: new THREE.Color() }, stars: { value: 1 }, time: shared.time, sun: { value: 0 } };
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 d; uniform vec3 top, low; uniform float stars, time, sun;
    float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec3 v = normalize(d); float a = atan(v.x,-v.z), y = asin(clamp(v.y,-1.,1.)); vec2 g = floor(vec2(a,y)*110.); vec3 c = mix(low, top, floor(smoothstep(-.02,.75,v.y)*14.)/14.);
      float s = h(g); c += step(.9965,s)*stars*(.5+.5*sin(time*2.+s*900.))*smoothstep(.08,.3,v.y);
      vec2 m = (vec2(a+.55,y-.52))*110.; float r = length(floor(m)+.5); c = mix(c, vec3(.8,.74,.6), step(r,6.2)); c += vec3(.5,.5,.6)*smoothstep(22.,6.,r)*.14;
      vec2 k = vec2(floor(a*60.)/60.,floor(y*70.)/70.); float cl = n(k*vec2(2.6,11.)+vec2(time*.01,0.))*.65+n(k*vec2(6.,24.)-vec2(time*.014,3.))*.35; c = mix(c, low*1.25+.03, step(.56,cl)*smoothstep(.62,.12,y)*.65);
      float ridge = .075+.05*n(vec2(floor(a*50.)/50.*3.,1.))+.02*n(vec2(floor(a*90.)/90.*17.,7.)); c = mix(c, low*.52, step(y,ridge)); float r2 = .035+.035*n(vec2(floor(a*70.)/70.*6.,4.)); c = mix(c, low*.36, step(y,r2));
      c += vec3(1.,.55,.25)*sun*smoothstep(.9,0.,length(vec2(a*.5,y-.05)))*.7;
      gl_FragColor = vec4(c,1.);
      #include <colorspace_fragment>
    }` });
  const s = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 20), m); s.renderOrder = -10; scene.add(s); return { mesh: s, u };
}
const HOURS = [ // sky top, sky low, fog, fill sky, fill ground, moon colour, moon power, fill power, stars, sun
  [0x4a4a86, 0xe2906e, 0x8a7488, 0xa9a0d0, 0x6a5a52, 0xffc09a, 1.7, 1.55, 0.25, 0.35], [0x26305f, 0x8a6a92, 0x56587c, 0x8f9ad4, 0x484a58, 0xb9c6ff, 1.45, 1.35, 0.8, 0], [0x131d42, 0x3f5480, 0x34476a, 0x7f93d0, 0x384656, 0x9fb8ff, 1.35, 1.2, 1, 0], [0x0d1a33, 0x2f5560, 0x284650, 0x6fa0b0, 0x2e4a48, 0x9fe0e8, 1.2, 1.1, 1, 0], [0x7fb0d8, 0xffd2a0, 0xd8bfa8, 0xd8e0f0, 0x9a8468, 0xffd9a0, 2.6, 1.9, 0, 1],
];
export class Hours {
  constructor(scene, sky, water, moon, fill) { Object.assign(this, { scene, sky, water, moon, fill, at: 0 }); this.c = [new THREE.Color(), new THREE.Color()]; this.set(0); }
  set(t) { this.at = t; const i = Math.min(3, Math.floor(t)), k = t - i, A = HOURS[i], B = HOURS[i + 1], mix = (j, out) => out.copy(this.c[0].set(A[j])).lerp(this.c[1].set(B[j]), k), num = j => A[j] + (B[j] - A[j]) * k; mix(0, this.sky.u.top.value); mix(1, this.sky.u.low.value); mix(2, this.scene.fog.color); mix(3, this.fill.color); mix(4, this.fill.groundColor); mix(5, this.moon.color); this.moon.intensity = num(6); this.fill.intensity = num(7); this.sky.u.stars.value = num(8); this.sky.u.sun.value = num(9); this.water.sky.value.copy(this.sky.u.low.value).multiplyScalar(0.62); this.water.deep.value.copy(this.scene.fog.color).multiplyScalar(0.3); }
  toward(t, dt) { if (Math.abs(t - this.at) > 0.002) this.set(this.at + (t - this.at) * (1 - Math.exp(-0.5 * dt))); }
}
