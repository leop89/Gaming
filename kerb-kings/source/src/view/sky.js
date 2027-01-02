// A painted-once sky: blue gradient, sun glow and big soft clouds. Also lights the world.
import * as THREE from 'three';
import { SUN } from './sun.js';
const FRAG = `
varying vec2 vUv; uniform vec3 sun,sLow,sMid,sTop,sLit,sDark,sUnder,sGlow; uniform float env,amt,stars,moon,space;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+vec3(3.1,1.7,5.3);a*=.5;}return s;}
uniform vec2 turn;
float puff(vec3 d){ d.xz=vec2(d.x*turn.x-d.z*turn.y,d.x*turn.y+d.z*turn.x); float e=d.y; if(e<.015) return 0.; vec3 q=vec3(d.x,0.,d.z)/length(d.xz); float band=smoothstep(.02,.10,e)*(1.-smoothstep(.30,.62,e)); float base=fbm(vec3(q*3.2)+vec3(0.,e*5.5,0.)); float hi=fbm(vec3(q*9.)+vec3(4.,e*15.,2.)); float f=base*.72+hi*.34; return smoothstep(.53,.66,f-.10*(1.-band))*band; }
void main(){ float ph=(vUv.x-.5)*6.2831853, th=vUv.y*3.14159265; vec3 d=vec3(cos(ph)*sin(th),-cos(th),sin(ph)*sin(th)); float e=max(d.y,0.), s=max(dot(d,sun),0.);
 vec3 c=mix(sMid,sTop,pow(e,.55)); c=mix(c,sLow,exp(-e*9.)*.62); c+=sGlow*(pow(s,9.)*.56+pow(s,90.)*1.4);
 if(stars>0.){ vec3 g=d*170.; vec3 id=floor(g); float q=h(id*1.7); vec3 f=fract(g)-.5; float tw=step(.988-.006*stars,q)*smoothstep(.34,.0,length(f)); c+=vec3(.9,.95,1.15)*tw*(.5+2.2*h(id+9.))*min(1.,stars)*smoothstep(space>.5?-1.1:.02,.25,d.y); if(space>.5){ float nb=fbm(d*2.6+3.), n2=fbm(d*5.2+8.); c+=vec3(.42,.10,.62)*smoothstep(.46,.78,nb)*.42+vec3(.05,.34,.62)*smoothstep(.50,.80,n2)*.34; } }
 if(moon>0.){ float m=dot(d,sun); float rr=.9986-.0016*moon*moon*.5; float disc=smoothstep(rr,rr+.0006,m); float cr=fbm(d*34.); c=mix(c,vec3(1.5,1.52,1.45)*(.72+.5*cr),disc); c+=vec3(.20,.24,.40)*pow(max(0.,m),60.)*.9; }
 if(space>.5){ vec3 pd=normalize(vec3(.55,.20,-.80)); float pm=dot(d,pd), R=.905; if(pm>R){ vec3 tx=normalize(cross(vec3(0.,1.,0.),pd)), ty=cross(pd,tx); vec2 uvp=vec2(dot(d,tx),dot(d,ty))/sqrt(1.-R*R); float rr2=min(1.,dot(uvp,uvp)); vec3 nn=normalize(tx*uvp.x+ty*uvp.y-pd*sqrt(1.-rr2)); float li=max(0.,dot(nn,sun)); float la=fbm(vec3(uvp*2.4,1.)), cl2=fbm(vec3(uvp*5.+la,4.)); vec3 pc=mix(vec3(.04,.20,.52),vec3(.20,.38,.14),smoothstep(.50,.56,la)); pc=mix(pc,vec3(.9),smoothstep(.52,.70,cl2)*.8); c=pc*(li*1.7+.02)+vec3(.2,.5,1.)*pow(rr2,5.)*(li*.9+.1); } else c+=vec3(.15,.40,1.)*smoothstep(R-.03,R,pm)*.5; }
 float cl=puff(d)*amt; if(cl>.001){ float up=puff(normalize(d+sun*.05)), up2=puff(normalize(d+sun*.11)); float lit=clamp(1.1-.55*up-.4*up2,0.,1.); vec3 cc=mix(sDark,sLit,lit); cc+=sGlow*pow(s,6.)*1.4*(1.-cl); c=mix(c,cc,cl*.96); }
 float w=fbm(vec3(d.xz/(e+.18)*1.4,7.)); c=mix(c,sLit*.72,smoothstep(.52,.85,w)*.30*smoothstep(.25,.6,e)*amt);
 if(d.y<0.&&space<.5){ c=mix(sLow*.5+sMid*.35,sUnder,smoothstep(0.,-.14,d.y)); }
 if(moon<.1){ if(env>.5) c+=vec3(1.,.82,.58)*smoothstep(.9965,.9992,s)*26.; else c+=vec3(1.,.86,.62)*smoothstep(.9990,.9996,s)*14.; }
 gl_FragColor=vec4(c,1.); }`;
export function makeSky(renderer, size, look) {
  const k = look.sky, v3 = (a) => ({ value: new THREE.Vector3(...a) });
  const mat = new THREE.ShaderMaterial({ fragmentShader: FRAG, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', uniforms: { sun: { value: SUN }, env: { value: 0 }, sLow: v3(k.low), sMid: v3(k.mid), sTop: v3(k.top), sLit: v3(k.lit), sDark: v3(k.dark), sUnder: v3(k.under), sGlow: v3(look.glow.map((q) => q * 1.9)), turn: { value: new THREE.Vector2(Math.cos(k.turn || 0), Math.sin(k.turn || 0)) }, amt: { value: k.amt }, stars: { value: k.stars }, moon: { value: k.moon }, space: { value: k.space } }, depthTest: false, depthWrite: false, toneMapped: false });
  const scene = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); quad.frustumCulled = false; scene.add(quad); const cam = new THREE.Camera();
  const paint = (w, env) => { const rt = new THREE.WebGLRenderTarget(w, w / 2, { type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true }); rt.texture.mapping = THREE.EquirectangularReflectionMapping; rt.texture.anisotropy = 4; mat.uniforms.env.value = env; renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); return rt; };
  const back = paint(size, 0), lit = paint(1024, 1);
  quad.geometry.dispose(); return { background: back.texture, light: lit.texture, free() { for (const t of [back, lit]) { t.texture.dispose(); t.dispose(); } mat.dispose(); } };
}
const keep = (rt) => { rt.texture.userData.rt = rt; return rt.texture; }; // so the memory can be handed back later
// Photograph the world from one spot, so paintwork reflects the town, sea and trees and not only sky.
export function makeEnv(renderer, scene, sky, at, hide = []) {
  const pm = new THREE.PMREMGenerator(renderer), old = scene.background; let env;
  if (at) { scene.background = sky.light; hide.forEach((o) => { o.visible = false; }); const rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), cc = new THREE.CubeCamera(0.5, 2500, rt); cc.position.copy(at); cc.update(renderer, scene); hide.forEach((o) => { o.visible = true; }); env = keep(pm.fromCubemap(rt.texture)); scene.background = old; rt.dispose(); } else env = keep(pm.fromEquirectangular(sky.light));
  pm.dispose(); return env;
}
