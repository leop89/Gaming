// How the sculpted beasts are drawn: flat light, a hard edge, a coloured shade, ink in the creases.
import { NOISE } from './shaders.js';
const SKIN = `layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aT;layout(location=3)in vec4 aJ;layout(location=4)in vec4 aW;layout(location=5)in float aF;
uniform mat4 uVP,uM,uB[18];uniform vec3 uLo,uSize,uLag;uniform float uTime;
vec3 trail(vec3 p){return aF*(uLag+.045*vec3(sin(uTime*4.7+p.y*6.+p.x*8.),.45*sin(uTime*5.9+p.x*7.),cos(uTime*4.1+p.y*5.+p.z*6.)));}
mat4 rig(){return uB[int(aJ.x+.5)]*aW.x+uB[int(aJ.y+.5)]*aW.y+uB[int(aJ.z+.5)]*aW.z+uB[int(aJ.w+.5)]*aW.w;}`;
export const CEL_VS = `#version 300 es
precision highp float;
${SKIN}
uniform float uInk;uniform vec3 uEyeV;uniform mat4 uSh;out vec3 vP,vN,vL;out vec2 vT;out vec4 vS;
void main(){vec3 p=uLo+aP*uSize;mat4 b=rig();vec4 w=uM*vec4((b*vec4(p,1)).xyz,1);vec3 n=normalize(mat3(uM)*(mat3(b)*aN)+1e-5);w.xyz+=trail(p);w.xyz+=n*uInk*clamp(length(w.xyz-uEyeV)*.17,.55,2.6);vP=w.xyz;vN=n;vL=p;vT=aT;vS=uSh*vec4(w.xyz,1);gl_Position=uVP*w;}`;
export const CEL_DEPTH = `#version 300 es
${SKIN}
void main(){vec3 p=uLo+aP*uSize;vec4 w=uM*vec4((rig()*vec4(p,1)).xyz,1);w.xyz+=trail(p);gl_Position=uVP*w;}`;
export const CEL_FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vP,vN,vL;in vec2 vT;in vec4 vS;out vec4 o;
uniform sampler2D uCol,uLin;uniform sampler2DShadow uShadowW;uniform mat4 uShW;
uniform vec3 uEye,uSun,uSunC,uTint,uGlow,uAm[2],uFg[2];uniform float uTime,uKind,uFlash,uDim,uInk,uGhost,uCracks,uForm2,uBolt,uNeck;uniform vec4 uLP[5];uniform vec3 uLC[5];
${NOISE}
float shade(vec3 n){vec3 s=(uShW*vec4(vP+n*.2,1)).xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;s.z-=.002;float r=0.;for(int i=0;i<4;i++){float a=float(i)*1.571+.6;r+=texture(uShadowW,s+vec3(cos(a),sin(a),0)*.0011);}return r*.25;}
float edge(float x,float t){float w=max(fwidth(x)*.9,.004);return smoothstep(t-w,t+w,x);}
void main(){vec3 n=normalize(vN),v=normalize(uEye-vP);
 if(uGhost>0.){float e=.3+.9*step(.62,1.-abs(dot(n,v)));o=vec4(uGlow*uGlow*e*uGhost,1);return;}
 vec3 c=texture(uCol,vT).rgb;c*=c;vec3 k=texture(uLin,vT).rgb;float glow=step(.56,k.b)*(k.b-.56)/.44,shine=min(k.b,.5)*2.*(1.-step(.56,k.b));
 float d=length(vP-uEye),fog=1.-exp(-pow(max(0.,d-19.)*.0105,1.3));vec3 fc=mix(uFg[0],uFg[1],pow(max(0.,dot(-v,uSun)),4.));
 if(uInk>0.){if(dot(n,v)>-.02||glow>.1)discard;o=vec4(mix(c*c*.22+c*.035,fc,fog*.6)*uDim,min(d*.01,1.));return;}
 c*=uTint;if(!gl_FrontFacing)n=-n;
 float warm=dot(uSunC,vec3(.333));vec3 key=mix(vec3(1.),uSunC/max(warm,.01),.34),sky=mix(vec3(.55),uAm[1]/max(dot(uAm[1],vec3(.333)),.01),.6);
 // the light the eye reads: where the sun is, pulled down in every hollow the sculpt has
 float sun=dot(n,uSun)*.5+.5,sh=mix(1.,shade(n),.55);float q=sun*mix(.7,1.,sh)+(k.g-.82)*.62;float lit=edge(q,.5),top=edge(q,.86)*(1.-step(.5,shine)),deep=1.-edge(k.g+.14*n.y,.34);
 vec3 base=c*key*1.22,dark=mix(c*c,c,.72)*mix(vec3(.72,.58,.8),sky,.35)*1.12+vec3(.012,.008,.02);vec3 col=mix(dark,base,lit);col=mix(col,min(base*1.25+.035*key,vec3(1.6)),top);col=mix(col,dark*.62,deep*(1.-lit*.55)*.85);
 vec3 h=normalize(uSun+v);float sp=pow(max(0.,dot(n,h)),mix(18.,90.,shine));col+=edge(sp,.5)*shine*key*.55*lit;col+=edge(pow(max(0.,dot(n,normalize(v+vec3(0.,.9,0.)))),34.),.55)*step(.6,shine)*.22*key; 
 // a hard rim on the side away from the eye, from the sun and from the sky
 float f=1.-max(0.,dot(n,v)),side=smoothstep(-.35,.35,dot(n,normalize(vec3(uSun.x,.25,uSun.z))));col+=edge(f*mix(.8,1.08,side),.74)*(1.-deep)*(.25+.75*side)*mix(c,vec3(1.),.45)*key*.72;
 for(int i=0;i<5;i++){vec3 l=uLP[i].xyz-vP;float r=dot(l,l),at=max(0.,1.-r/(uLP[i].w*uLP[i].w));float nl=edge(dot(n,normalize(l)),.18);col+=c*uLC[i]*at*at*(.12+nl*.8)+uLC[i]*at*at*edge(f,.7)*.2;}
 col=mix(col,c*c*.16+c*.03,(1.-k.r)*.92);col=mix(col,c*(1.5+2.2*glow),step(.01,glow));col+=uBolt*c*.5;
 col+=uKind*uGlow*uGlow*(edge(f,.66)*.34+.03+.1*smoothstep(.62,.9,vn(vL.xy*9.+vec2(0.,-uTime*3.))));
 if(uForm2>.01){vec2 w=vec2(vL.x*1.2+vL.z*.8,vL.y*.9)*5.;w+=vec2(vn(w*1.3+uTime*.3),vn(w*1.3+9.))*1.6;float ln=abs(vn(w)-.5),vein=smoothstep(uNeck+.04,uNeck-.12,vL.y)*smoothstep(.45,.62,vn(vL.xy*3.+4.))*smoothstep(.034,.01,ln)*(.55+.45*sin(uTime*5.-vL.y*7.));col=mix(col,col*vec3(.72,.68,.78)+uGlow*uGlow*edge(f,.68)*.7,uForm2*.7);col+=vein*uForm2*mix(uGlow*uGlow,vec3(1.,.95,.85),.25)*1.6;}
 if(uCracks>.01){vec2 w=vec2(vL.x*1.3+vL.z*.9,vL.y)*6.5;w+=vec2(vn(w*1.7),vn(w*1.7+8.))*1.3;float ln=min(abs(vn(w)-.5),abs(vn(w*1.9+3.)-.5)*1.3),z=smoothstep(uNeck+.02,uNeck-.15,vL.y)*smoothstep(1.06-uCracks*.5,1.12-uCracks*.5,vn(vec2(vL.x*4.+vL.z*3.,vL.y*3.4)+5.)*.8+.2),l=smoothstep(.026,.01,ln)*z;col=mix(col,col*.3,smoothstep(.09,.05,ln)*z);col+=l*mix(vec3(1.,.72,.3),uGlow,.45)*(1.7+.7*sin(uTime*7.+vL.y*6.));}
 col=mix(col,mix(uGlow,vec3(1.),.6)*1.25,step(.5,uFlash)*.3+uFlash*.06);o=vec4(mix(col,fc,clamp(fog,0.,.9))*uDim,min(d*.01,1.));}`;
