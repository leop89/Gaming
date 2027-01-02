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
    Object.assign(s.uniforms, uniforms(), { uGrA: shared.uGrA, uRkA: shared.uRkA, uCrack: shared.uCrack, uTime: shared.uTime }); patchSun(s); s.vertexShader = worldVertex(s.vertexShader).replace('#include <common>', '#include <common>\nattribute vec3 aMix; varying vec3 vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=aMix;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vX;${GLSL} uniform vec4 uGrA,uRkA; uniform float uCrack,uTime; float kR; vec2 qr; float kP;`)
      .replace('#include <color_fragment>', `vec3 wn=normalize(vWN), an=abs(wn); float far=smoothstep(60.,260.,length(vViewPosition)); qr=(an.y>.75?vW.xz:an.x>an.z?vW.zy:vW.xy)*.085; vec2 qg=vW.xz*.24; float mac=cloudy(vW.xz*.045), mid=cloudy(vW.xz*.31);
 kR=smoothstep(.80,.66,wn.y+(mid-.5)*.16); float shore=(1.-smoothstep(1.,9.,vX.y+mid*4.))*smoothstep(4.5,1.5,vW.y); kR=max(kR,shore*.9); kP=smoothstep(.45,.55,vX.x+(mid-.5)*.2)*(1.-kR);
 vec3 gr=detail(qg,4.); gr=mix(gr,detail(qg*.19,4.),.45); gr*=mix(vec3(.86,.92,.80),vec3(1.5,1.22,1.1),smoothstep(.35,.7,mac)); gr=mix(gr,vec3(.10,.13,.045),far*.45); vec3 bare=detail(vW.xz*.16,3.)*vec3(1.05,.86,.62); gr=mix(gr,bare,smoothstep(.66,.78,mid*.6+mac*.45)*.7);
 vec3 rk=mix(detail(qr,3.),detail(qr*.31+.4,3.),.45)*vec3(1.32,1.16,1.)*(.8+.45*mac); rk*=mix(1.,.55,smoothstep(1.3,.2,vW.y)); vec3 pv=detail(vW.xz*.20,6.)*vec3(1.75,1.75,1.75)*(.85+.3*mid);
 float gl=dot(gr,vec3(2.9)), rl=dot(rk,vec3(1.25)); gr=mix(gr,uGrA.rgb*mix(1.,gl,.32+.3*step(uSnow,.5)),uGrA.a); rk=mix(rk,uRkA.rgb*mix(1.,rl,.75),uRkA.a); pv=mix(pv,uGrA.rgb*dot(pv,vec3(1.6))*1.6,uGrA.a*.85*step(.99,uGrA.a)); if(uSnow>.5) rk=mix(rk,uGrA.rgb,smoothstep(.55,.72,wn.y+(mid-.5)*.3)*.9);
 if(uCrack<0.){ vec2 cg=abs(fract(vW.xz/13.)-.5), cw=fwidth(vW.xz/13.)*.75+.002; vec2 cb=smoothstep(.25-cw,.25+cw,cg); float wv=.90+.10*(sin(vW.x*9.)*sin(vW.z*9.))*(1.-far); gr=mix(vec3(.90,.86,.78),vec3(.78,.055,.075),(cb.x+cb.y)*.5)*wv*(.82+.3*mac); pv=gr; float ly=vW.y*.42+sin(vW.x*.16)*.16+sin(vW.z*.13)*.16, lb=fract(ly); float sp=.72+.5*cloudy(vW.xy*1.3+vW.z*1.1); vec3 cake=mix(vec3(.86,.56,.24),vec3(.40,.17,.07),step(.5,fract(ly*.5)))*sp; cake=mix(cake,vec3(.95,.90,.82),smoothstep(.70,.73,lb)); cake=mix(cake,vec3(.72,.03,.08),smoothstep(.88,.90,lb)); rk=cake; kR=smoothstep(.74,.62,wn.y); kP=0.; }
 diffuseColor.rgb=mix(mix(gr,rk,kR),pv,kP);`)
      .replace('#include <normal_fragment_maps>', 'normal=uCrack<0.?normal:kP>.5?bend(normal,vW.xz*.20,6.,1.):kR>.5?bend(normal,qr,3.,1.5):bend(normal,qg,4.,.8);').replace('#include <emissivemap_fragment>', 'if(uCrack>0.){ vec2 cq=vW.xz*.055; float cw=vn(cq*2.3+4.)*1.4; float cr=abs(vn(cq+cw)*2.-1.); float c2=abs(vn(cq*2.7+cw*.6+7.)*2.-1.); float k=max(smoothstep(.075,.0,cr),smoothstep(.05,.0,c2)*.7)*smoothstep(.45,.62,vn(vW.xz*.017+3.)); totalEmissiveRadiance+=mix(vec3(1.6,.12,.0),vec3(5.,1.5,.15),k*k)*k*(.75+.25*sin(uTime*1.3+vW.x*.1))*uCrack; }').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=standing(); reflectedLight.indirectSpecular*=standing()*.5;');
  }; m.customProgramCacheKey = () => 'land'; const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.userData.still = true; return o;
}
// A picture of the sea floor, so shallow water looks shallow and waves break on the shore.
function depthMap(land, box) {
  const n = 512, d = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) d[j * n + i] = land.height(box.x + (i + 0.5) / n * box.z, box.y + (j + 0.5) / n * box.w);
  const t = new THREE.DataTexture(d, n, n, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export function seaMesh(land, sky, water) {
  const B = land.box, box = new THREE.Vector4(B[0] - 60, B[2] - 60, B[1] - B[0] + 120, B[3] - B[2] + 120), v3 = (a) => ({ value: new THREE.Vector3(...a) }), g = new THREE.PlaneGeometry(6000, 6000, 1, 1); g.rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({ transparent: false, uniforms: { ...shared, uSky: { value: sky }, uFloor: { value: depthMap(land, box) }, uBox: { value: box }, uSun: { value: SUN }, wDeep: v3(water.deep), wMid: v3(water.mid), wShal: v3(water.shal), uMode: { value: water.mode } },
    vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec3 vW; uniform sampler2D uSky,uFloor; uniform vec4 uBox; uniform vec3 uSun,uHaze,uGlowC,uSunC,wDeep,wMid,wShal; uniform float uTime,uFarOn,uMode,uHazeK; uniform highp sampler2DShadow uFar; uniform mat4 uFarM;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float wave(vec2 p){float t=uTime*.9; mat2 r=mat2(.8,.6,-.6,.8); float s=0.,a=.5; p*=.16; for(int i=0;i<5;i++){ s+=a*(1.-abs(vn(p+vec2(t*.35,t*.22)*(1.+float(i)*.35))*2.-1.)); p=r*p*2.1+3.7; a*=.46; } return s;}
vec3 sky(vec3 d){ vec2 u=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5); return textureLod(uSky,u,2.5).rgb; }
vec3 molten(vec2 p,float dist){ float t=uTime*.10; vec2 q=p*.045; float w=vn(q*1.7+vec2(t,-t))*1.6; float a=vn(q+w+vec2(t*.6,t*.3)), b=vn(q*2.9+w*1.4-vec2(t*.8,0.)); float crust=smoothstep(.34,.62,a*.62+b*.38); float vein=pow(1.-abs(b*2.-1.),6.); vec3 hot=mix(wShal,wMid,smoothstep(.15,.5,a)); vec3 c=mix(hot,wDeep*.16+vec3(.03,.012,.01),crust); return c+wMid*vein*.7*(.7+.3*sin(uTime*2.+p.x*.2)); }
void main(){ vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); vec2 p=vW.xz; float e=.09+dist*.0035, k=1./(1.+dist*.006); float w0=wave(p),wx=wave(p+vec2(e,0.)),wz=wave(p+vec2(0.,e)); vec3 N=normalize(vec3(-(wx-w0)/e*.62*k,1.,-(wz-w0)/e*.62*k));
 vec2 q=(p-uBox.xy)/uBox.zw; float fl=(q.x<0.||q.y<0.||q.x>1.||q.y>1.)?-16.:texture2D(uFloor,q).r; float dp=max(0.,-fl);
 float F=.02+.98*pow(1.-max(0.,dot(N,V)),5.); F=mix(F,min(F,.55),.6); vec3 R=reflect(-V,N); R.y=abs(R.y)+.02; vec3 rf=sky(normalize(R));
 vec3 deep=wDeep, mid=wMid, shal=wShal; vec3 c=mix(shal,mid,smoothstep(.3,3.6,dp)); c=mix(c,deep,smoothstep(3.,14.,dp)); c*=.72+.55*w0;
 float sh=1.; if(uFarOn>.5){ vec3 s=(uFarM*vec4(vW,1.)).xyz*.5+.5; if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){ s.z-=.0012; sh=texture(uFar,s+vec3(N.xz*.0006,0.)); } } c*=mix(.5,1.,sh); vec3 o=mix(c,rf,F);
 o+=uSunC*vec3(1.,.9,.75)*pow(max(0.,dot(normalize(uSun+V),N)),420.)*14.*sh;
 float edge=dp+ (vn(p*.55+uTime*.25)-.5)*1.1+sin(uTime*.9+vn(p*.07)*12.)*.22; float foam=smoothstep(1.35,.25,edge)*smoothstep(.34,.62,vn(p*2.6+uTime*.3)*.55+vn(p*6.1-uTime*.2)*.45+(.9-edge)*.35); foam+=smoothstep(.80,.92,w0)*.28*smoothstep(260.,20.,dist); o=mix(o,(uSunC*.75+.18)*mix(.55,1.,sh),clamp(foam,0.,1.)*.9);
 if(uMode>.5&&uMode<1.5) o=molten(p,dist); else if(uMode>1.5&&uMode<2.5){ float ck=abs(vn(p*.10+vn(p*.3)*1.2)*2.-1.), c3=abs(vn(p*.31+9.)*2.-1.); vec3 ice=mix(wMid,wShal,vn(p*.06)); ice=mix(ice,vec3(.92,.97,1.),max(smoothstep(.05,.0,ck),smoothstep(.035,.0,c3)*.6)); ice=mix(ice,vec3(.86,.92,1.),smoothstep(.55,.75,vn(p*.09+5.))); o=mix(ice*mix(.45,1.,sh),sky(normalize(vec3(R.x,abs(R.y),R.z))),F*.5+.06); } else if(uMode>2.5) o=mix(o,wShal*1.3,.25+.4*smoothstep(.42,.72,vn(p*.13+uTime*.05)*.5+vn(p*.31-uTime*.04)*.32+vn(p*.83)*.18));
 float hz=1.-exp(-max(0.,dist-30.)*uHazeK); o=mix(o,uHaze+uGlowC*pow(max(0.,dot(-V,uSun)),6.),hz); gl_FragColor=vec4(o,1.); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -1; return o;
}
