// One pool of small moving pictures: smoke, sparks, flames, stars, water, confetti, rings.
import * as THREE from 'three';
export const P = { smoke: 0, spark: 1, flame: 2, star: 3, water: 4, paper: 5, ring: 6, dust: 7, streak: 8 };
const MAX = 1500;
export class Sparks {
  constructor(scene) {
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const mk = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a.array; }; this.aP = mk('aP', 4); this.aV = mk('aV', 4); this.aC = mk('aC', 4); this.aK = mk('aK', 4);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aP,aV,aC,aK; varying vec2 vU; varying vec4 vC; flat varying vec3 vK; void main(){ vU=position.xy; vC=aC; vK=aK.xyz; float ty=aK.x; vec4 c=viewMatrix*vec4(aP.xyz,1.); vec3 p;
 if(ty==6.){ p=aP.xyz+vec3(position.x,0.,position.y)*aP.w; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); return; }
 if(ty==1.||ty==8.){ vec3 v=(viewMatrix*vec4(aV.xyz,0.)).xyz; vec2 d=length(v.xy)>.01?normalize(v.xy):vec2(0.,1.); vec2 n=vec2(-d.y,d.x); c.xy+=d*position.y*(aP.w+length(v)*aV.w)+n*position.x*aP.w; c.z+=v.z*aV.w*position.y; }
 else { float s=sin(aK.y),k=cos(aK.y); vec2 q=position.xy; if(ty==5.) q.x*=cos(aK.y*2.3); c.xy+=vec2(q.x*k-q.y*s,q.x*s+q.y*k)*aP.w; } gl_Position=projectionMatrix*c; }`,
      fragmentShader: `varying vec2 vU; varying vec4 vC; flat varying vec3 vK; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){ float ty=vK.x, r=length(vU), a=0., add=0.; vec3 c=vC.rgb;
 if(ty==0.||ty==7.){ float q=n(vU*2.1+vK.z*37.)*.6+n(vU*4.7+vK.z*11.)*.4; a=smoothstep(1.,.25,r+(q-.5)*.9); a*=a; c*=.72+.5*(vU.y*.35+.5+(q-.5)); }
 else if(ty==1.||ty==8.){ a=smoothstep(1.,.0,abs(vU.x))*smoothstep(1.,.2,abs(vU.y)); add=1.; }
 else if(ty==2.){ float q=n(vU*2.6+vK.z*21.); a=smoothstep(.95,.1,r+(q-.5)*.7); c*=mix(vec3(1.),vec3(1.5,1.6,1.9),smoothstep(.5,.0,r)); add=.85; }
 else if(ty==3.){ float an=mod(atan(vU.x,vU.y)+.62832,1.256637)-.62832; vec2 q=r*vec2(cos(an),abs(sin(an))); vec2 tip=vec2(.95,0.), inn=.44*vec2(cos(.62832),sin(.62832)); vec2 ed=inn-tip; float e=(ed.x*(q.y-tip.y)-ed.y*(q.x-tip.x))/length(ed); a=smoothstep(-.03,.03,e); c=mix(c,vec3(1.6),smoothstep(.10,.28,e)*.6); }
 else if(ty==4.){ a=smoothstep(1.,.35,r+(n(vU*3.+vK.z*9.)-.5)*.6); } else if(ty==5.){ a=step(abs(vU.x),.6)*step(abs(vU.y),1.); }
 else if(ty==6.){ a=smoothstep(.72,.9,r)*smoothstep(1.,.93,r); add=.8; }
 if(ty!=6.&&ty!=5.&&ty!=1.&&ty!=8.) a*=smoothstep(1.,.78,r); a*=vC.a; gl_FragColor=vec4(c*a,a*(1.-add)); }` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; scene.add(this.mesh); this.live = [];
  }
  // kind, place, speed, then look: size, grow, life, colour, alpha, gravity, drag, stretch
  add(k, x, y, z, vx, vy, vz, o) { if (this.live.length >= MAX) this.live.shift(); const l = o.life * (0.8 + Math.random() * 0.4); this.live.push({ k, x, y, z, vx, vy, vz, s: o.size, g: o.grow || 0, l, L: l, c: o.color, a: o.alpha ?? 1, gr: o.gravity || 0, dr: o.drag || 0, st: o.stretch || 0.03, r: Math.random() * 6.28, rv: o.spin ?? (Math.random() - 0.5) * 2, q: Math.random(), floor: o.floor, fade: o.fadeIn || 0 }); }
  update(dt) {
    let n = 0; const keep = [];
    for (const p of this.live) {
      p.l -= dt; if (p.l <= 0) continue; const f = Math.exp(-p.dr * dt); p.vx *= f; p.vz *= f; p.vy = p.vy * f - p.gr * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.s += p.g * dt; p.r += p.rv * dt; if (p.floor !== undefined && p.y < p.floor) { p.y = p.floor; p.vy *= -0.35; p.vx *= 0.7; p.vz *= 0.7; } keep.push(p);
      const i = n * 4, t = p.l / p.L, a = p.a * Math.min(1, t * 1.8) * (p.fade ? Math.min(1, (1 - t) / p.fade) : 1); this.aP.set([p.x, p.y, p.z, p.s], i); this.aV.set([p.vx, p.vy, p.vz, p.st], i); this.aC.set([p.c[0], p.c[1], p.c[2], a], i); this.aK.set([p.k, p.r, p.q, 0], i); n++;
    }
    this.live = keep; this.g.instanceCount = n; for (const k of ['aP', 'aV', 'aC', 'aK']) this.g.attributes[k].needsUpdate = true;
  }
  clear() { this.live = []; }
}
// Tyre marks left on the road, oldest overwritten first.
export class Skids {
  constructor(scene, max = 1400) {
    this.max = max; this.p = new Float32Array(max * 12); this.a = new Float32Array(max * 4); const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('al', new THREE.BufferAttribute(this.a, 1)); const ix = []; for (let i = 0; i < max; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); g.setIndex(ix);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, vertexShader: 'attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float a;void main(){gl_FragColor=vec4(.012,.012,.014,a);}' });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; scene.add(this.mesh); this.n = 0; this.last = new Map();
  }
  mark(key, x, y, z, nx, nz, w, alpha) { // nx, nz points sideways
    const l = this.last.get(key), e = [x - nx * w, y, z - nz * w, x + nx * w, y, z + nz * w]; if (l && Math.hypot(l.x - x, l.z - z) < 0.5) return; if (l && Math.hypot(l.x - x, l.z - z) < 4) { const i = this.n++ % this.max; this.p.set([...l.e, ...e], i * 12); this.a.set([l.al, l.al, alpha, alpha], i * 4); this.g.attributes.position.needsUpdate = this.g.attributes.al.needsUpdate = true; } this.last.set(key, { x, z, e, al: l ? alpha : 0 });
  }
  lift(key) { this.last.delete(key); }
  clear() { this.p.fill(0); this.a.fill(0); this.last.clear(); this.g.attributes.position.needsUpdate = this.g.attributes.al.needsUpdate = true; }
}
