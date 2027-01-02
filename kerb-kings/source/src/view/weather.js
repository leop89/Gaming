// Small things in the air around the camera: snow, rain, leaves, embers, dust, fireflies.
import * as THREE from 'three';
const KIND = { // size, fall speed, sideways drift, colour, streak, glow, box size
  snow: [0.055, 2.4, 1.6, [1.0, 1.05, 1.15], 0, 0, 34], rain: [0.012, 24, 0.5, [0.55, 0.7, 1.1], 1, 0, 30], leaf: [0.11, 1.5, 3.2, [1.1, 0.42, 0.08], 0, 0, 44], ember: [0.05, -2.6, 2.2, [6, 1.9, 0.25], 0, 1, 44], dust: [0.07, 0.15, 6, [0.95, 0.66, 0.42], 0, 0, 44], firefly: [0.05, 0, 0.9, [2.6, 3.0, 0.7], 0, 1, 46], sunmote: [0.045, 0.12, 0.8, [1.3, 1.0, 0.55], 0, 1, 50], mote: [0.035, 0, 0.4, [1.2, 2.0, 2.6], 0, 1, 60],
};
export class Weather {
  constructor(scene, spec, amount) {
    const [kind, n0] = spec, [size, fall, drift, col, streak, glow, box] = KIND[kind], n = Math.round(n0 * amount), g = new THREE.InstancedBufferGeometry(), seed = new Float32Array(n * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('s', new THREE.InstancedBufferAttribute(seed, 4)); g.instanceCount = n;
    this.u = { t: { value: 0 }, cam: { value: new THREE.Vector3() }, vel: { value: new THREE.Vector3() } }; const f = (v) => v.toFixed(4);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: glow ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: this.u,
      vertexShader: `attribute vec4 s; uniform float t; uniform vec3 cam,vel; varying vec2 u; varying float a; void main(){ u=position.xy; const float B=${f(box)}; vec3 o=s.xyz*B; o.y-=t*${f(fall)}*(.6+.8*s.w); o.x+=sin(t*.7+s.w*40.)*${f(drift)}*.6+t*${f(drift)}*.25; o.z+=cos(t*.5+s.x*30.)*${f(drift)}*.6; vec3 p=mod(o-cam,B)-B*.5+cam; float d=length(p-cam); a=smoothstep(B*.5,B*.32,d)*smoothstep(.6,2.2,d)${glow ? '*(.55+.45*sin(t*3.+s.w*50.))' : ''}; vec4 v=viewMatrix*vec4(p,1.); float k=${f(size)}*(.6+.8*s.w); ${streak ? `vec3 w=(viewMatrix*vec4(vec3(0.,-${f(fall)},0.)-vel*.8,0.)).xyz; vec2 q=normalize(w.xy+1e-4); v.xy+=q*position.y*length(w)*.016+vec2(-q.y,q.x)*position.x*k; v.z+=w.z*position.y*.016;` : `float r=t*(1.+s.w*3.)+s.x*9.; vec2 q=position.xy; ${kind === 'leaf' ? 'q.x*=cos(r*1.7);' : ''} v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*q*k;`} gl_Position=projectionMatrix*v; }`,
      fragmentShader: `varying vec2 u; varying float a; void main(){ float r=${kind === 'leaf' ? 'max(abs(u.x)*1.6+abs(u.y)*.5,abs(u.y))' : streak ? 'abs(u.x)' : 'length(u)'}; float k=a*smoothstep(1.,${kind === 'leaf' ? '.85' : '.15'},r)*${kind === 'dust' ? '.35' : streak ? '.45' : '.9'}; gl_FragColor=vec4(vec3(${col.map(f).join(',')})${glow ? '*k' : ''},k); }` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 7; scene.add(this.mesh);
  }
  update(time, cam, v) { this.u.t.value = time; this.u.cam.value.copy(cam.position); if (v) this.u.vel.value.copy(v); }
}
