// The last step for every frame: glow, speed blur, film-like colour.
import * as THREE from 'three';
const VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (frag, u) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
const DOWN = `varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(5.));if(cut>0.){float l=max(s.r,max(s.g,s.b));s*=smoothstep(cut,cut+1.6,l);}c+=s;}gl_FragColor=vec4(c*.25,1.);}`;
const UP = `varying vec2 vUv;uniform sampler2D t;uniform sampler2D b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}`;
const LAST = `varying vec2 vUv;uniform sampler2D t,glow;uniform float speed,punch,time,asp,expo,fade;uniform vec2 mid;
vec3 film(vec3 x){ x*=expo; const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777); const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(B*x,0.,1.); }
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 d=vUv-mid; float r=length(d*vec2(asp,1.)); float am=speed*smoothstep(.34,1.05,r)*.045; vec3 c=vec3(0.); float j=h(gl_FragCoord.xy)-.5;
 if(am>.0015){ for(int i=0;i<9;i++){ float f=(float(i)+j)/8.; c+=min(texture2D(t,vUv-d*am*f).rgb,vec3(12.)); } c/=9.; } else c=texture2D(t,vUv).rgb;
  c+=texture2D(glow,vUv).rgb*(.10+punch*.06); c=film(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.16); c=mix(c,c*c*(3.-2.*c),.16); c*=vec3(1.015,1.,.975); c*=1.-.24*smoothstep(.5,1.25,r); c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.006; c*=fade;
 c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,1.); }`;
export class Post {
  constructor(renderer, q) {
    this.r = renderer; this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad); this.cam = new THREE.Camera(); this.levels = q.glow;
    this.down = pass(DOWN, { t: { value: null }, px: { value: new THREE.Vector2() }, cut: { value: 0 } }); this.up = pass(UP, { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.last = pass(LAST, { t: { value: null }, glow: { value: null }, speed: { value: 0 }, punch: { value: 0 }, time: { value: 0 }, asp: { value: 1 }, expo: { value: 1.22 }, fade: { value: 1 }, mid: { value: new THREE.Vector2(0.5, 0.52) } });
    this.samples = q.msaa; this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.msaa }); this.d = []; this.u = [];
    for (let i = 0; i < 6; i++) { const o = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.d.push(o()); this.u.push(o()); }
  }
  size(w, h) { this.main.setSize(w, h); this.last.uniforms.asp.value = w / h; for (let i = 0; i < 6; i++) { const a = Math.max(2, w >> (i + 1)), b = Math.max(2, h >> (i + 1)); this.d[i].setSize(a, b); this.u[i].setSize(a, b); } }
  draw(mat, to) { this.quad.material = mat; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  render(scene, cam) {
    const { r, d, u } = this; r.setRenderTarget(this.main); r.render(scene, cam); const n = this.levels; let src = this.main;
    for (let i = 0; i < n; i++) { this.down.uniforms.t.value = src.texture; this.down.uniforms.px.value.set(0.5 / src.width * 2, 0.5 / src.height * 2); this.down.uniforms.cut.value = i ? 0 : 1.15; this.draw(this.down, d[i]); src = d[i]; }
    let top = d[n - 1]; for (let i = n - 2; i >= 0; i--) { this.up.uniforms.t.value = top.texture; this.up.uniforms.b.value = d[i].texture; this.up.uniforms.px.value.set(1 / top.width, 1 / top.height); this.draw(this.up, u[i]); top = u[i]; }
    this.last.uniforms.t.value = this.main.texture; this.last.uniforms.glow.value = top.texture; this.draw(this.last, null);
  }
}
