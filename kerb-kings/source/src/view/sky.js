// A painted-once sky: blue gradient, sun glow and big soft clouds. Also lights the world.
import * as THREE from 'three';
import { SUN } from './sun.js';
const FRAG = `
varying vec2 vUv; uniform vec3 sun; uniform float env;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n(p);p=p*2.03+vec3(3.1,1.7,5.3);a*=.5;}return s;}
float puff(vec3 d){ float e=d.y; if(e<.015) return 0.; vec3 q=vec3(d.x,0.,d.z)/length(d.xz); float band=smoothstep(.02,.10,e)*(1.-smoothstep(.30,.62,e)); float base=fbm(vec3(q*3.2)+vec3(0.,e*5.5,0.)); float hi=fbm(vec3(q*9.)+vec3(4.,e*15.,2.)); float f=base*.72+hi*.34; return smoothstep(.53,.66,f-.10*(1.-band))*band; }
void main(){ float ph=(vUv.x-.5)*6.2831853, th=vUv.y*3.14159265; vec3 d=vec3(cos(ph)*sin(th),-cos(th),sin(ph)*sin(th)); float e=max(d.y,0.), s=max(dot(d,sun),0.);
 vec3 c=mix(vec3(.46,.66,.90),vec3(.05,.19,.56),pow(e,.55)); c=mix(c,vec3(.86,.84,.78),exp(-e*9.)*.55); c+=vec3(1.,.72,.4)*(pow(s,9.)*.28+pow(s,90.)*.7);
 float cl=puff(d); if(cl>.001){ float up=puff(normalize(d+sun*.05)), up2=puff(normalize(d+sun*.11)); float lit=clamp(1.1-.55*up-.4*up2,0.,1.); vec3 cc=mix(vec3(.50,.58,.72),vec3(1.55,1.42,1.22),lit); cc+=vec3(1.,.7,.4)*pow(s,6.)*.7*(1.-cl); c=mix(c,cc,cl*.96); }
 float w=fbm(vec3(d.xz/(e+.18)*1.4,7.)); c=mix(c,vec3(1.1,1.08,1.05),smoothstep(.52,.85,w)*.30*smoothstep(.25,.6,e));
 if(d.y<0.){ vec3 g=mix(vec3(.16,.25,.30),vec3(.24,.22,.17),step(0.,-d.z)); c=mix(vec3(.55,.66,.76),g,smoothstep(0.,-.14,d.y)); }
 if(env>.5){ c+=vec3(1.,.82,.58)*smoothstep(.9965,.9992,s)*26.; } else c+=vec3(1.,.86,.62)*smoothstep(.9990,.9996,s)*14.;
 gl_FragColor=vec4(c,1.); }`;
export function makeSky(renderer, size = 2048) {
  const mat = new THREE.ShaderMaterial({ fragmentShader: FRAG, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', uniforms: { sun: { value: SUN }, env: { value: 0 } }, depthTest: false, depthWrite: false, toneMapped: false });
  const scene = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); quad.frustumCulled = false; scene.add(quad); const cam = new THREE.Camera();
  const paint = (w, env) => { const rt = new THREE.WebGLRenderTarget(w, w / 2, { type: THREE.HalfFloatType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true }); rt.texture.mapping = THREE.EquirectangularReflectionMapping; rt.texture.anisotropy = 4; mat.uniforms.env.value = env; renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); return rt; };
  const back = paint(size, 0), lit = paint(1024, 1);
  return { background: back.texture, light: lit.texture };
}
// Photograph the world from one spot, so paintwork reflects the town, sea and trees and not only sky.
export function makeEnv(renderer, scene, sky, at, hide = []) {
  const pm = new THREE.PMREMGenerator(renderer), old = scene.background; let env;
  if (at) { scene.background = sky.light; hide.forEach((o) => { o.visible = false; }); const rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }), cc = new THREE.CubeCamera(0.5, 2500, rt); cc.position.copy(at); cc.update(renderer, scene); hide.forEach((o) => { o.visible = true; }); env = pm.fromCubemap(rt.texture).texture; scene.background = old; rt.dispose(); } else env = pm.fromEquirectangular(sky.light).texture;
  pm.dispose(); return env;
}
