// Draws the land, the sea and the sky's reflection in it.
import * as THREE from 'three';
import { patchSun, shared, SUN } from './sun.js';
import { GLSL, uniforms, worldVertex } from './surfaces.js';
export function landMesh(land) {
  const { xs, zs, h, mix } = land, nx = xs.length, nz = zs.length, p = new Float32Array(nx * nz * 3), ix = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i; p[k * 3] = xs[i]; p[k * 3 + 1] = h[k]; p[k * 3 + 2] = zs[j]; if (i && j && Math.max(h[k], h[k - 1], h[k - nx], h[k - nx - 1]) > -9) { const a = k - nx - 1, b = k - nx, c = k - 1; ix.push(a, c, b, b, c, k); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aMix', new THREE.BufferAttribute(mix, 3)); g.setIndex(ix); g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms()); patchSun(s); s.vertexShader = worldVertex(s.vertexShader).replace('#include <common>', '#include <common>\nattribute vec3 aMix; varying vec3 vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=aMix;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vX;${GLSL} float kR; vec2 qr; float kP;`)
      .replace('#include <color_fragment>', `vec3 wn=normalize(vWN), an=abs(wn); float far=smoothstep(60.,260.,length(vViewPosition)); qr=(an.y>.75?vW.xz:an.x>an.z?vW.zy:vW.xy)*.085; vec2 qg=vW.xz*.24; float mac=cloudy(vW.xz*.045), mid=cloudy(vW.xz*.31);
 kR=smoothstep(.80,.66,wn.y+(mid-.5)*.16); float shore=(1.-smoothstep(1.,9.,vX.y+mid*4.))*smoothstep(4.5,1.5,vW.y); kR=max(kR,shore*.9); kP=smoothstep(.45,.55,vX.x+(mid-.5)*.2)*(1.-kR);
 vec3 gr=detail(qg,4.); gr=mix(gr,detail(qg*.19,4.),.45); gr*=mix(vec3(.86,.92,.80),vec3(1.5,1.22,1.1),smoothstep(.35,.7,mac)); gr=mix(gr,vec3(.10,.13,.045),far*.45); vec3 bare=detail(vW.xz*.16,3.)*vec3(1.05,.86,.62); gr=mix(gr,bare,smoothstep(.66,.78,mid*.6+mac*.45)*.7);
 vec3 rk=mix(detail(qr,3.),detail(qr*.31+.4,3.),.45)*vec3(1.32,1.16,1.)*(.8+.45*mac); rk*=mix(1.,.55,smoothstep(1.3,.2,vW.y)); vec3 pv=detail(vW.xz*.20,6.)*vec3(1.75,1.75,1.75)*(.85+.3*mid);
 diffuseColor.rgb=mix(mix(gr,rk,kR),pv,kP);`)
      .replace('#include <normal_fragment_maps>', 'normal=kP>.5?bend(normal,vW.xz*.20,6.,1.):kR>.5?bend(normal,qr,3.,1.5):bend(normal,qg,4.,.8);').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.5;');
  }; m.customProgramCacheKey = () => 'land'; const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.userData.still = true; return o;
}
// A picture of the sea floor, so shallow water looks shallow and waves break on the shore.
function depthMap(land, box) {
  const n = 512, d = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = land.height(box.x + (i + 0.5) / n * box.z, box.y + (j + 0.5) / n * box.w);
  const t = new THREE.DataTexture(d, n, n, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export function seaMesh(land, sky) {
  const box = new THREE.Vector4(-470, -360, 800, 800), g = new THREE.PlaneGeometry(6000, 6000, 1, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({ transparent: false, uniforms: { ...shared, uSky: { value: sky }, uFloor: { value: depthMap(land, box) }, uBox: { value: box }, uSun: { value: SUN } },
    vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 vW; uniform sampler2D uSky,uFloor; uniform vec4 uBox; uniform vec3 uSun,uHaze; uniform float uTime,uFarOn; uniform highp sampler2DShadow uFar; uniform mat4 uFarM;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float wave(vec2 p){float t=uTime*.9; mat2 r=mat2(.8,.6,-.6,.8); float s=0.,a=.5; p*=.16; for(int i=0;i<5;i++){ s+=a*(1.-abs(vn(p+vec2(t*.35,t*.22)*(1.+float(i)*.35))*2.-1.)); p=r*p*2.1+3.7; a*=.46; } return s;}
vec3 sky(vec3 d){ vec2 u=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5); return textureLod(uSky,u,2.5).rgb; }
void main(){ vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); vec2 p=vW.xz; float e=.09+dist*.0035, k=1./(1.+dist*.006); float w0=wave(p),wx=wave(p+vec2(e,0.)),wz=wave(p+vec2(0.,e)); vec3 N=normalize(vec3(-(wx-w0)/e*.62*k,1.,-(wz-w0)/e*.62*k));
 vec2 q=(p-uBox.xy)/uBox.zw; float fl=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?-16.:texture2D(uFloor,q).r; float dp=max(0.,-fl);
 float F=.02+.98*pow(1.-max(0.,dot(N,V)),5.); F=mix(F,min(F,.55),.6); vec3 R=reflect(-V,N); R.y=abs(R.y)+.02; vec3 rf=sky(normalize(R));
 vec3 deep=vec3(.008,.075,.155), mid=vec3(.015,.27,.36), shal=vec3(.17,.62,.60); vec3 c=mix(shal,mid,smoothstep(.3,3.6,dp)); c=mix(c,deep,smoothstep(3.,14.,dp)); c*=.72+.55*w0;
 float sh=1.; if(uFarOn>.5){ vec3 s=(uFarM*vec4(vW,1.)).xyz*.5+.5; if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){ s.z-=.0012; sh=texture(uFar,s+vec3(N.xz*.0006,0.)); } } c*=mix(.5,1.,sh); vec3 o=mix(c,rf,F);
 o+=vec3(1.,.82,.55)*pow(max(0.,dot(normalize(uSun+V),N)),420.)*14.*sh;
 float edge=dp+ (vn(p*.55+uTime*.25)-.5)*1.1+sin(uTime*.9+vn(p*.07)*12.)*.22; float foam=smoothstep(1.35,.25,edge)*smoothstep(.34,.62,vn(p*2.6+uTime*.3)*.55+vn(p*6.1-uTime*.2)*.45+(.9-edge)*.35); foam+=smoothstep(.80,.92,w0)*.28*smoothstep(260.,20.,dist); o=mix(o,vec3(1.05,1.03,.98)*mix(.55,1.,sh),clamp(foam,0.,1.)*.9);
 float hz=1.-exp(-max(0.,dist-30.)*.00085); o=mix(o,uHaze+vec3(.5,.34,.16)*pow(max(0.,dot(-V,uSun)),6.),hz); gl_FragColor=vec4(o,1.); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -1; return o;
}
