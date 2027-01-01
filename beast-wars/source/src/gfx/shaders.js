export const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;
export const LIT_VS = (skin) => `#version 300 es
precision highp float;
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;layout(location=3)in vec3 aB;
uniform mat4 uVP,uM,uSh;${skin ? 'uniform mat4 uB[18];uniform float uShell,uFur,uInk;uniform vec3 uEyeV;' : 'uniform float uTime;'}
out vec3 vP,vN,vL;out vec4 vC,vS;out float vW;
void main(){vec3 p=aP,n=aN;${skin ? 'p+=(n+vec3(0,-.75,-.2)*uShell)*uFur*uShell*step(.1,aC.a)*step(aC.a,.16);mat4 b=uB[int(aB.x+.5)]*aB.z+uB[int(aB.y+.5)]*(1.-aB.z);p=(b*vec4(p,1)).xyz;n=mat3(b)*n;vW=0.;' : 'vW=aB.x;if(aB.x>0.){float k=aB.x*.06;p+=vec3(sin(uTime*1.5+aP.x*.5+aP.y*.35),.4*sin(uTime*2.3+aP.z*.7),cos(uTime*1.2+aP.z*.5+aP.y*.3))*k;}'}
vec4 w=uM*vec4(p,1);${skin ? 'w.xyz+=normalize(mat3(uM)*n)*uInk*clamp(length(w.xyz-uEyeV)*.2,.75,2.4);' : ''}vP=w.xyz;vN=mat3(uM)*n;vL=aP;vC=aC;vS=uSh*vec4(w.xyz+normalize(vN)*.03,1);gl_Position=uVP*w;}`;
export const LIT_FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vP,vN,vL;in vec4 vC,vS;in float vW;out vec4 o;uniform mat4 uShW;uniform sampler2DShadow uShadowW;uniform float uSoft2;
uniform vec3 uEye,uSun,uSunC,uTint;uniform float uTime,uKind,uFlash,uDim;uniform float uShell,uInk,uToon,uGhost,uCracks,uForm2,uFade;uniform int uMode,uSoft;uniform vec4 uLP[5];uniform vec3 uLC[5];uniform sampler2DShadow uShadow;uniform vec3 uFg[2],uAm[2],uSt[4];uniform int uField;uniform float uHeat,uBolt;
${NOISE}
float shadow(){vec3 s=vS.xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;s.z-=.0012;
 if(uSoft==0)return texture(uShadow,s);float r=0.,t=1.3/float(textureSize(uShadow,0).x);
 for(int i=0;i<8;i++){float a=float(i)*2.4;r+=texture(uShadow,s+vec3(cos(a),sin(a),0)*t*sqrt(float(i)+.5)*.8);}return r/8.;}
// Shade thrown by the scenery itself: drawn once when a field opens, then only looked up
float shade(vec3 n){vec3 s=(uShW*vec4(vP+n*.14,1)).xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;s.z-=.0016;if(uSoft==0)return texture(uShadowW,s);float r=0.,t=1./2048.;for(int i=0;i<5;i++){float a=float(i)*2.4;r+=texture(uShadowW,s+vec3(cos(a),sin(a),0)*t*sqrt(float(i)+.3)*1.3);}return r/5.;}
// Grain, chips, block joints, and whatever the weather leaves on top. Keyed off the colour and the slope
void surface(inout vec3 c,inout vec3 n,inout float gl,float dist){
 if(uSoft==0){c*=.8+.4*vn(vP.xz*3.+vP.y*2.7);if(uField==3)c=mix(c,vec3(.74,.8,.92),smoothstep(.55,.9,n.y));return;}
 float nr=smoothstep(70.,16.,dist),leaf=step(.45,vW);vec3 an=abs(n);bool top=an.y>max(an.x,an.z);vec2 t=top?vP.xz:an.x>an.z?vP.zy:vP.xy;
 float wood=smoothstep(1.35,1.75,c.r/max(c.b,.01))*step(c.r,.46)*(1.-leaf);vec2 g=t*mix(vec2(2.6),vec2(11.,1.1),wood);
 float h=fbm(g),hx=vn(g*2.+vec2(.25,0.)),hy=vn(g*2.+vec2(0.,.25)),h1=vn(g*2.);float amp=(1.-leaf)*nr;
 c*=mix(1.,.55+.95*h,amp*.85);vec2 d=vec2(h1-hx,h1-hy)*amp*mix(1.1,.8,wood);n=normalize(n+(top?vec3(d.x,0.,d.y):an.x>an.z?vec3(0.,d.y,d.x):vec3(d.x,d.y,0.)));
 if(wood>.5)c*=1.-.35*amp*smoothstep(.12,.0,abs(fract(t.x*2.4+.1*h)-.5)-.02)*step(.35,h);
 else if(!top&&uField!=1&&leaf<.5&&gl<.3){vec2 b=vec2(t.x/1.25,t.y/.62);b.x+=.5*mod(floor(b.y),2.);vec2 q=min(fract(b),1.-fract(b))*vec2(1.25,.62);float j=smoothstep(.0,.045,min(q.x,q.y));c*=mix(1.,(.62+.38*j)*(.85+.3*h21(floor(b))),amp*.8);}
 float up=smoothstep(.55,.9,n.y+.35*(h-.5))*(1.-leaf*.3);
 if(uField==0)c=mix(c,vec3(.25,.27,.1)*(.6+.8*h),up*smoothstep(.5,.72,fbm(vP.xz*.7+3.))*.55*(1.-wood*.5)*(1.-leaf));
 else if(uField==1)c=mix(c,vec3(.13,.105,.1)*(.7+.7*h),up*.6);
 else if(uField==2){c*=mix(.95,.68,up);gl=max(gl*.7,.12+.3*up);float str=smoothstep(.55,.8,vn(vec2(t.x*7.,t.y*.35)));if(!top)c*=1.-.28*str*amp;c=mix(c,vec3(.06,.17,.12)*(.6+h),smoothstep(1.6,-.8,vP.y)*.6*(1.-leaf));}
 else c=mix(c,vec3(.74,.8,.92)*(.86+.2*h),max(up*.94,leaf*0.));
 if(length(vP.xz)<30.)c*=mix(.6,1.,smoothstep(-.34,.35,vP.y));}
vec4 deck(vec3 p,inout vec3 n){ // harbour: old planks, iron straps, standing water
 float w=.62,k=floor(p.z/w),id=h21(vec2(k,2.)),x=p.x/3.4+id*3.,e=min(fract(p.z/w),1.-fract(p.z/w))*w,ex=min(fract(x),1.-fract(x))*3.4;float bid=h21(vec2(k,floor(x)));
 vec2 g=vec2(p.x*1.1+bid*9.,p.z*15.);float gr=fbm(g),j=smoothstep(.008,.035,e)*smoothstep(.008,.03,ex);vec3 c=mix(vec3(.13,.12,.11),vec3(.3,.27,.23),bid*.7+.3*gr)*(.55+.8*gr);
 float knot=smoothstep(.16,.0,length((fract(vec2(p.x*.45+bid*5.,p.z/w))-.5)*vec2(2.2,1.4))-.05);c*=1.-.45*knot*step(.5,bid);float r=length(p.xz);
 float iron=smoothstep(.03,0.,abs(r-8.9)-.16)+smoothstep(.03,0.,abs(r-3.2)-.1);float nail=smoothstep(.03,.015,length(vec2(ex-.14,e-.2)));c=mix(c,vec3(.2,.15,.12)*(.7+.6*gr),clamp(iron,0.,1.)*.85);c=mix(c,vec3(.3,.2,.14),nail);c*=mix(.16,1.,j);
 c=mix(c,vec3(.09,.16,.12),smoothstep(.5,.75,fbm(p.xz*.9+20.))*.5);float pud=smoothstep(.5,.62,fbm(p.xz*.5+11.)+.08*(1.-j));n=normalize(n+vec3(0.,0.,vn(g)-vn(g+vec2(0.,.4)))*.5*(1.-pud)+vec3(vn(p.xz*9.+uTime*2.)-.5,0.,vn(p.zx*9.-uTime*2.)-.5)*.07*pud);c*=mix(1.,.5,pud);return vec4(c,mix(.55+.2*iron,1.,pud));}
vec4 basalt(vec3 p,inout vec3 n){ // pit: six-sided stone, each column at its own tilt
 vec2 q=p.xz/.92,s=vec2(1.,1.732),a=mod(q,s)-s*.5,b=mod(q-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b,id=q-g;vec2 ag=abs(g);float e=.5-max(dot(ag,vec2(.5,.866)),ag.x),r1=h21(id+4.),h=fbm(p.xz*5.);
 float j=smoothstep(.0,.07,e);vec3 c=mix(uSt[0],uSt[1],r1)*(.6+.7*h);float hx=fbm(p.xz*5.+vec2(.15,0.)),hz=fbm(p.xz*5.+vec2(0.,.15));n=normalize(n+vec3(h-hx,0.,h-hz)*1.6+vec3(r1-.5,0.,h21(id+9.)-.5)*.3);c*=mix(.3,1.,j);c*=.8+.5*smoothstep(.6,.3,fbm(p.xz*.5));return vec4(c,.32*j);}
vec4 stones(vec3 p,inout vec3 n){ // threshing floor: rings of cut stone with a worn painted star
 float r=length(p.xz),a=atan(p.z,p.x),w=1.12,k=floor(r/w),cnt=max(6.,floor(k*6.28));float u=a/6.28318*cnt+k*.37;
 vec2 c=vec2(floor(u),k);float id=h21(c+3.),ex=min(fract(r/w),1.-fract(r/w))*w,ey=min(fract(u),1.-fract(u))*6.28318*max(r,.6)/cnt;
 float wob=.02*vn(p.xz*9.),j=smoothstep(.012,.05,min(ex,ey)-wob);
 float wash=fbm(p.xz*1.6+id*9.);vec3 s=mix(uSt[0],uSt[1],id)*(.84+.26*smoothstep(.42,.5,wash)+.14*smoothstep(.56,.6,wash));s*=1.+.42*smoothstep(.1,.055,min(ex,ey))*smoothstep(.045,.06,min(ex,ey));vec2 ck=p.xz*1.1+id*7.;float cw=abs(vn(ck+1.5*vn(ck*2.1))-.5);s*=mix(.8,1.,smoothstep(.0,.05,cw+.06*step(.35,id)));
 float star=cos(a*(uField==3?12.:8.))*.5+.5,wear=smoothstep(.36,.62,fbm(p.xz*2.6+4.));
 float ink=smoothstep(.05,.0,abs(r-8.6)-.12)+smoothstep(.05,0.,abs(r-3.3)-.07)+smoothstep(.06,0.,r-(1.4+1.5*pow(star,3.)))*step(.5,r)+smoothstep(.04,0.,r-.42)+(uField==3?smoothstep(.07,0.,abs(r-(5.6+.9*cos(a*12.)))-.06)+smoothstep(.06,0.,abs(r-(7.2+.5*abs(sin(a*12.))))-.05):smoothstep(.05,0.,abs(r-(6.+.45*sin(a*16.)))-.05));
 s=mix(s,uSt[2]*(.7+.5*id),clamp(ink,0.,1.)*(1.-wear*.85)*.62);
 s=mix(uSt[3]*(.8+.7*vn(p.xz*20.)),s,j);
 float h0=fbm(p.xz*6.),hx=fbm(p.xz*6.+vec2(.12,0.)),hz=fbm(p.xz*6.+vec2(0.,.12));s*=.95+.1*h0;s*=mix(.8,1.,smoothstep(0.,.05,min(ex,ey)));n=normalize(n+vec3(h0-hx,0.,h0-hz)*.5+vec3(id-.5,0.,fract(id*7.)-.5)*.12);
 float gl=.25*j*(1.-id*.4);
 if(uField==2){float pud=smoothstep(.46,.6,fbm(p.xz*.55+11.)+.12*(1.-j));s*=mix(.72,.42,pud);gl=mix(.75,1.,pud);n=normalize(mix(n,vec3(0.,1.,0.)+.05*vec3(vn(p.xz*9.+uTime*2.)-.5,0.,vn(p.zx*9.-uTime*2.)-.5),.55+.45*pud));}
 if(uField==3){float sn=smoothstep(.42,.62,fbm(p.xz*.8+5.)+.3*(1.-j)+.05*r/10.);s=mix(s*.9+vec3(.02,.05,.1),vec3(.72,.78,.9)*(.9+.15*vn(p.xz*30.)),sn);gl=mix(.95,.15,sn);n=normalize(mix(n,vec3(0.,1.,0.),.5));}
 return vec4(s,gl);}
float lava(vec2 p){float r=length(p);vec2 q0=p/.92+.05*vec2(vn(p*5.)-.5,vn(p*5.+7.)-.5),s=vec2(1.,1.732),a=mod(q0,s)-s*.5,b=mod(q0-s*.5,s)-s*.5,g=abs(dot(a,a)<dot(b,b)?a:b);float e=.5-max(dot(g,vec2(.5,.866)),g.x),hot=smoothstep(.5-.16*uHeat,.68-.1*uHeat,fbm(p*.42+3.)+.02*r),w=.02+.03*uHeat;return smoothstep(w+.035,w*.4,e)*hot*(.5+.5*vn(p*1.3-uTime*.5))*smoothstep(.5,4.-2.5*uHeat,r);}
float rift(vec2 p){float r=length(p),a=atan(p.y,p.x);float c=abs(sin(a*2.5+1.3*vn(p*.7)+.35*r))*r;c+=.1*vn(p*5.);float th=.2*smoothstep(10.5,3.,r),fw=fwidth(c);return smoothstep(th+fw,th*.25,c)*smoothstep(0.,.05,th)*smoothstep(.5,.15,fw)*smoothstep(.6,2.2,r)*uHeat;}
vec3 gEm=vec3(0.);
vec3 earth(vec3 p,inout vec3 n){float r=length(p.xz),g=smoothstep(22.,25.,r+2.*vn(p.xz*.6)),f=fbm(p.xz*1.7);
 vec3 dirt=mix(vec3(.33,.24,.18),vec3(.5,.38,.27),f)*(.85+.3*vn(p.xz*13.)),gr=mix(vec3(.24,.25,.09),vec3(.5,.42,.15),f)*(.7+.6*vn(p.xz*vec2(16.,11.)));if(uField==1){dirt=mix(vec3(.07,.05,.05),vec3(.17,.12,.11),f);gr=dirt*.7;float t=uTime*.12,lk=smoothstep(23.6,25.,r+.6*vn(p.xz));vec2 w=p.xz*.32;w+=vec2(vn(w+t),vn(w*1.3-t))*1.4;float cr=abs(vn(w)-.5),hot=smoothstep(.16,.015,cr)+.5*smoothstep(.2,.02,abs(vn(w*2.3+3.)-.5)*1.3);float ch=smoothstep(.05,.0,abs(vn(p.xz*.5+30.)-.5))*smoothstep(11.5,13.5,r)*(1.-lk);gEm=vec3(1.,.26,.035)*(lk*(.14+1.9*hot)+ch*1.7);if(lk>.5)return vec3(.06,.035,.03);}if(uField==0){float cob=vn(p.xz*3.1);vec2 cq=p.xz*2.1,ci=floor(cq);float dd=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o2=ci+vec2(x,y);dd=min(dd,length(cq-o2-.5-.35*(vec2(h21(o2),h21(o2+5.))-.5)));}float path=smoothstep(.5,.3,dd)*smoothstep(.45,.6,fbm(p.xz*.4+2.))*(1.-g);dirt=mix(dirt,vec3(.4,.35,.32)*(.7+.5*h21(ci)),path*.85);dirt=mix(dirt,vec3(.3,.29,.11)*(.6+.8*f),smoothstep(.55,.75,fbm(p.xz*.8+8.))*.7);}if(uField==2){dirt=mix(vec3(.08,.1,.1),vec3(.17,.19,.18),f);if(r>23.3){vec2 w=p.xz;float t=uTime;float a=vn(w*.35+t*.35)+.5*vn(w*.9-t*.5)+.25*vn(w*2.3+t*.8),ax=vn((w+vec2(.5,0.))*.35+t*.35)+.5*vn((w+vec2(.5,0.))*.9-t*.5),az=vn((w+vec2(0.,.5))*.35+t*.35)+.5*vn((w+vec2(0.,.5))*.9-t*.5),a0=vn(w*.35+t*.35)+.5*vn(w*.9-t*.5);n=normalize(vec3((a0-ax)*1.1,1.,(a0-az)*1.1));vec3 v=normalize(uEye-p);float fr=pow(1.-max(0.,dot(n,v)),4.);float foam=smoothstep(1.16,1.36,a)+smoothstep(25.2,23.9,r+.8*vn(w*1.5+t*.6))*.8;gEm=vec3(.01,.035,.045)+mix(uFg[0],uFg[1],.45)*fr*1.1;return mix(vec3(.012,.05,.06)+a*.02,vec3(.5,.62,.64),clamp(foam,0.,1.)*.75);}float wv=sin(p.x*.9+uTime*1.3+3.*vn(p.xz*.3))+sin(p.z*1.1-uTime);gr=mix(vec3(.015,.05,.065),vec3(.1,.2,.23),smoothstep(.9,1.9,wv+f));}if(uField==3){dirt=mix(vec3(.5,.55,.66),vec3(.78,.83,.94),f);float rp=sin((p.x*.8+p.z*.55+1.8*vn(p.xz*.5))*5.5);dirt*=.93+.07*rp;n=normalize(n+vec3(.8,0.,.55)*.1*cos((p.x*.8+p.z*.55+1.8*vn(p.xz*.5))*5.5));dirt=mix(dirt,vec3(.22,.24,.32),smoothstep(.66,.78,fbm(p.xz*1.1+14.))*.6);gr=dirt;}
 n=normalize(n+vec3(vn(p.xz*5.)-.5,0.,vn(p.zx*5.)-.5)*.35);return mix(dirt,gr,g);}
void main(){float nr=length(vP-uEye);if(uMode==0&&nr<5.&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>smoothstep(2.6,5.,nr))discard;if(uFade>0.&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<uFade)discard;vec3 n=normalize(vN),v=normalize(uEye-vP),c=vC.rgb;float m=vC.a;
#ifdef GHOST
if(uGhost>0.){float e=.25+.75*pow(1.-abs(dot(n,v)),1.5);o=vec4(uGlow*uGlow*e*uGhost*1.5,1);return;}
#endif
if(uInk>0.){if(dot(n,v)>-.02||(m>1.2&&uForm2>-.5)||abs(m-.47)<.004)discard;o=vec4(mix(c*c*.1,vec3(.02,.012,.03),.55)*uDim,1);return;}float gl=min(m,1.),em=max(0.,m-1.);
 float dEye=length(vP-uEye);if(uMode==1){vec4 s=uField==1?basalt(vP,n):uField==2?deck(vP,n):stones(vP,n);c=s.rgb;gl=s.a;if(uField==1){float lv=lava(vP.xz);c=mix(c,vec3(1.,.27,.04)*(.7+lv),lv);em=lv*mix(.9,2.1,smoothstep(2.5,9.,length(vP.xz)));}else{float rf=rift(vP.xz);c=mix(c,uField==0?vec3(1.,.5,.16):vec3(.3,.7,1.),rf);em=rf*(uField==0?1.2:.5)*step(.5,uHeat);}}else if(uMode==3)c=earth(vP,n);
 else if(uMode==2){if(uForm2<-.5){if(dot(n,v)<0.)n=-n;}else if(!gl_FrontFacing)n=-n;float fur=smoothstep(.1,.118,m)*smoothstep(.16,.142,m);if(uShell>0.){if(fur<.5)discard;vec3 q=vL*vec3(150.,105.,150.),ci=floor(q);float id=h21(ci.xy+ci.z*17.3);if(id<uShell*.92||length(fract(q)-.5)>.62*(1.08-uShell))discard;c*=mix(.62,1.32,uShell)*(.82+.36*fract(id*13.));}else c*=1.-.3*fur;float f=vn(vec2(vL.x*46.+vL.z*31.,vL.y*13.))*.6+vn(vec2(vL.x*17.-vL.z*21.,vL.y*30.))*.4;c*=mix(.8+.4*f,1.,clamp(gl*1.6-.2,0.,1.));n=normalize(n+(f-.5)*.24*(1.-gl)*vec3(1,.6,1));c=mix(c,c*uTint,step(m,1.));}
 else{if(uMode==4){if(dot(n,v)<0.)n=-n;}else if(!gl_FrontFacing)n=-n;c*=uTint;if(em<=0.&&uMode==0)surface(c,n,gl,dEye);else if(uField==1&&em>2.2){float fl=vn(vec2(atan(vP.z,vP.x)*46.,vP.y*.8+uTime*2.4))*.6+.4*vn(vec2(atan(vP.z,vP.x)*120.,vP.y*2.2+uTime*4.));c*=mix(vec3(.5,.18,.08),vec3(1.1,1.25,1.5),smoothstep(.25,.75,fl));}}
 float nl=dot(n,uSun),sh=shadow()*(uMode==0||uMode==3?mix(1.,shade(n),.9):uMode==1?mix(1.,shade(n),.62):1.),wrap=uMode==2?.22:0.;vec3 L=uSunC*max(0.,(nl+wrap)/(1.+wrap))*mix(1.,sh,smoothstep(-.1,.15,nl));
 vec3 amb=mix(uAm[0],uAm[1],n.y*.5+.5)*.95+uBolt*vec3(.5,.6,.9)*(.4+.6*max(0.,n.y));
 vec3 h=normalize(uSun+v);float sp=pow(max(0.,dot(n,h)),mix(8.,70.,gl))*gl*1.5*sh*max(0.,nl);
 float fr=pow(1.-max(0.,dot(n,v)),3.);
 if(uToon>.5&&uMode==2&&em>0.)c=c*c*1.05;vec3 col=c*(L+amb)+uSunC*sp*.6;if(uToon>.5&&uMode==2){float q=dot(n,uSun)*.5+.5;q*=mix(.62,1.,sh);float a1=smoothstep(.47,.5,q),a2=smoothstep(.8,.83,q);vec3 lo=c*c*vec3(.3,.26,.34)+c*vec3(.36,.31,.42),mi=c*vec3(1.12,1.,.92),hi=min(c*vec3(1.45,1.34,1.16)+.03,vec3(1.7));col=mix(lo,mi,a1);col=mix(col,hi,a2);float ks=pow(max(0.,dot(n,h)),mix(14.,60.,gl));col+=smoothstep(.55,.62,ks)*gl*vec3(1.2,1.1,.95)*a1;float rim=smoothstep(.6,.66,1.-max(0.,dot(n,v)))*smoothstep(-.25,.25,dot(n,normalize(vec3(uSun.x,.5,uSun.z))));col+=rim*vec3(1.15,.8,.5)*.55;}else if(uMode==2)col+=c*uSunC*vec3(.5,.16,.08)*max(0.,.35-abs(nl))*sh*(1.-uShell);
 if((uMode==2&&uToon<.5)||uMode==4)col+=fr*(.35+.65*max(0.,dot(-v,uSun)))*vec3(1.,.62,.38)*.62*(.35+.65*sh);
 for(int i=0;i<5;i++){vec3 d=uLP[i].xyz-vP;float q=dot(d,d),at=max(0.,1.-q/(uLP[i].w*uLP[i].w));col+=c*uLC[i]*at*at*(max(0.,dot(n,normalize(d)))*.8+.2)+uLC[i]*fr*at*at*.12;}
 col+=c*em*(uMode==4?1.6:uMode==2&&uToon>.5?(uForm2<-.5?.5:.34):1.15*(.92+.08*sin(uTime*5.+vP.x*3.+vP.z*2.)));
 if(uMode==2){vec3 k=uLC[0]*0.;col+=uKind*(fr*.8+.02+.3*smoothstep(.6,.9,vn(vL.xy*9.+vec2(0.,-uTime*3.))))*vec3(1.);col=mix(col,vec3(1.9,1.5,1.1),uFlash*.24);}
 if(uMode==3)col+=gEm*(.92+.08*sin(uTime*3.+vP.x));float d=dEye,fog=1.-exp(-pow(max(0.,d-19.)*.0105,1.3));vec3 fc=mix(uFg[0],uFg[1],pow(max(0.,dot(-v,uSun)),4.))+uBolt*.18;
 o=vec4(mix(col,fc,clamp(fog,0.,.9))*uDim,min(d*.01,1.));}`;
// Fighters in Kindle state glow in their own colour
export const BEAST_FS = LIT_FS.replace('vec3 k=uLC[0]*0.;', '').replace('*vec3(1.);col=mix', '*uGlow*uGlow*(uToon>.5?.42:1.);if(uForm2>.01&&em<.05){vec2 k=vec2(vL.x*1.2+vL.z*.8,vL.y*.9)*5.;k+=vec2(vn(k*1.3+uTime*.3),vn(k*1.3+9.))*1.6;float ln=abs(vn(k)-.5),vein=smoothstep(.06,.01,ln)*(.55+.45*sin(uTime*5.-vL.y*7.));col=mix(col,col*vec3(.28,.25,.3)+uGlow*uGlow*fr*.9,uForm2*.8);col+=vein*uForm2*mix(uGlow*uGlow,vec3(1.,.95,.85),.2)*1.5;}if(uCracks>.01){vec2 k=vec2(vL.x*1.3+vL.z*.9,vL.y)*6.5;k+=vec2(vn(k*1.7),vn(k*1.7+8.))*1.3;float ln=min(abs(vn(k)-.5),abs(vn(k*1.9+3.)-.5)*1.3),zone=smoothstep(1.02-uCracks,1.1-uCracks,vn(vec2(vL.x*4.+vL.z*3.,vL.y*3.4)+5.)*.8+.2),line=smoothstep(.05,.014,ln)*zone;col=mix(col,col*.35,smoothstep(.1,.05,ln)*zone);col+=line*mix(vec3(1.,.72,.3),uGlow,.45)*(1.7+.7*sin(uTime*7.+vL.y*6.));}col=mix').replace('uniform vec3 uEye', 'uniform vec3 uGlow,uEye').replace('precision highp float;', '#define GHOST\nprecision highp float;');
export const DEPTH_VS = (skin) => `#version 300 es
layout(location=0)in vec3 aP;layout(location=3)in vec3 aB;uniform mat4 uVP,uM;${skin ? 'uniform mat4 uB[18];' : ''}
void main(){vec4 p=vec4(aP,1);${skin ? 'p=(uB[int(aB.x+.5)]*aB.z+uB[int(aB.y+.5)]*(1.-aB.z))*p;' : ''}gl_Position=uVP*uM*vec4(p.xyz,1);}`;
export const DEPTH_FS = `#version 300 es
precision lowp float;void main(){}`;
export const QUAD_VS = `#version 300 es
out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,.9999,1);}`;
export const SKY_FS = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform vec3 uR,uU,uF,uSun;uniform vec2 uT;uniform float uTime,uDim,uBolt;uniform vec3 uSk[9];uniform int uField;${NOISE}
float ridge(float a,float f,float s){return fbm(vec2(a*f+s,s))*.6+.4*abs(2.*vn(vec2(a*f*2.3+s,s*2.))-1.);}
void main(){vec2 q=uv*2.-1.;vec3 d=normalize(uF+uR*q.x*uT.x+uU*q.y*uT.y);float e=d.y,s=max(0.,dot(d,uSun)),a=atan(d.z,d.x);
 vec3 c=mix(uSk[0],uSk[1],smoothstep(-.02,.24,e));c=mix(c,uSk[2],smoothstep(.1,.62,e));
 c=mix(c,uSk[3],(1.-smoothstep(-.4,.8,dot(normalize(d.xz),normalize(uSun.xz))))*(1.-smoothstep(0.,.5,e))*.75);
 vec3 sc=uField<2?vec3(1.3,.62,.25):uSk[5];c+=sc*pow(s,14.)*.5+sc*pow(s,120.)+sc*(uField==2?1.5:6.)*smoothstep(.9991,.9995,s);
 if(e>.02){vec2 p=d.xz/(e+.16)*1.25+uTime*.006;float f=fbm(p*vec2(1.,1.9)),k=smoothstep(.36,.68,f)*smoothstep(.02,.16,e);c=mix(c,mix(uSk[4],uSk[5],pow(s,2.)*.8+.2*f)+uBolt*vec3(.6,.7,1.)*f,k*.9);
  vec2 g=d.xz/(e+.4)*46.;float st=step(.985,h21(floor(g)))*smoothstep(.45,.0,length(fract(g)-.5));c+=st*smoothstep(.3,.7,e)*(1.-k)*.7;}
 if(uField==3&&e>.05){vec2 ap=normalize(d.xz);float b=vn(ap*2.4+vec2(uTime*.05,7.))*.3+.16,cu=smoothstep(.0,.05,e-b)*exp(-max(0.,e-b)*6.5);float ray=.45+.55*vn(ap*14.+vec2(uTime*.25,e*1.5+20.));c+=cu*ray*mix(vec3(.1,.95,.6),vec3(.55,.25,.95),smoothstep(0.,.32,e-b))*.6;}
 if(uField==3){vec3 md=normalize(vec3(.38,.36,-.85));float m=dot(d,md);float disc=smoothstep(.9951,.9956,m);c=mix(c,vec3(1.05,1.08,1.2)*(.78+.3*fbm(d.xy*38.)),disc);c+=vec3(.35,.4,.6)*pow(max(0.,m),60.)*.5;}
 if(uField==1){vec3 vd=normalize(vec3(-.78,0.,-.62));float ho=atan(dot(cross(vd,vec3(0.,1.,0.)),d),dot(vd,d)),sl=.30-abs(ho)*.62+.02*vn(vec2(ho*40.,1.)),in0=step(0.,dot(vd,d));float mt=smoothstep(sl+.004,sl-.004,e)*in0*step(e,.262+.012*vn(vec2(ho*60.,3.)));float pl=smoothstep(.16+e*.35,.0,abs(ho+.05*sin(e*14.-uTime*.35)))*smoothstep(.24,.3,e)*smoothstep(.95,.3,e)*in0;c=mix(c,mix(vec3(.05,.03,.035),vec3(.5,.12,.04),fbm(vec2(ho*13.,e*11.-uTime*.12))),pl*.9);c=mix(c,vec3(.07,.03,.03),mt);float lv=smoothstep(.02,.0,abs(ho+.03*sin(e*38.)+.02)-.006*(1.+3.*(.26-e)*4.))+smoothstep(.016,0.,abs(ho-.1*(.27-e)*6.-.02*sin(e*50.))-.004);c+=mt*lv*vec3(1.5,.4,.06);c+=vec3(1.3,.35,.06)*exp(-length(vec2(ho*1.6,(e-.265)*3.))*13.)*in0*(.8+.2*sin(uTime*2.));}
 if(uField==0&&e>.0){float vl=step(.9965,h21(floor(vec2(a*95.,e*120.))))*smoothstep(.1,.02,e);c+=vl*vec3(1.,.5,.15)*.0;}
 float w=cos(a)*2.,ww=sin(a)*2.;
 for(int i=0;i<4;i++){float fi=float(i),h=.16-.052*fi+.11*(fbm(vec2(w,ww)*(1.4+fi*1.3)+fi*9.7)-.42)*(1.2-fi*.15);float k=smoothstep(h+.003,h-.003,e);
  vec3 mc=mix(uSk[6],uSk[7],fi/3.);mc=mix(mc,uSk[0]*1.1,pow(s,5.)*(.75-fi*.17));mc=mix(mc,uSk[8],smoothstep(h,h-.12,e)*.55);c=mix(c,mc,k);if(uField!=1&&i>1){vec2 hg=vec2(a*(150.+fi*40.),e*190.),hc=floor(hg);float on=step(.982,h21(hc+fi*7.))*smoothstep(.5,.1,length(fract(hg)-.5))*smoothstep(h,h-.02,e)*smoothstep(-.02,.0,e);c+=on*(uField==2?vec3(.3,.9,.8):vec3(1.3,.7,.3))*(.7+.3*sin(uTime*2.+hc.x));}}
 c=mix(c,uSk[7]*1.6,smoothstep(-.03,-.3,e));o=vec4(c*uDim,1);}`;
export const GLOW_VS = `#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;uniform mat4 uVP,uM;out vec3 vN,vP,vL;
void main(){vec4 w=uM*vec4(aP,1);vP=w.xyz;vL=aP;vN=mat3(uM)*aN;gl_Position=uVP*w;}`;
export const GLOW_FS = `#version 300 es
precision highp float;in vec3 vN,vP,vL;out vec4 o;uniform vec3 uEye,uC;uniform float uA,uTime;uniform int uKindOf;uniform vec3 uHit;${NOISE}
void main(){vec3 v=normalize(uEye-vP);float f=abs(dot(normalize(vN),v));vec3 c;float a;
 if(uKindOf==0){float k=pow(f,1.6);c=mix(uC*uC*1.5,vec3(1.25,1.2,1.1),smoothstep(.62,.97,f))*1.5;a=k*uA;}                    // solid core
 else if(uKindOf==1){float n=vn(vec2(atan(vL.y,vL.x)*4.,vL.z*7.-uTime*26.));c=uC*uC*1.25;a=pow(f,1.2)*(.25+.75*n)*uA;} // streaming sheath
 else if(uKindOf==2){float n=fbm(vec2(atan(vL.z,vL.x)*2.5,vL.y*3.-uTime*4.5));float y=vL.y;float k=n+.16-y*.34,rim=smoothstep(.72,.3,f);a=(smoothstep(.4,.43,k)*.3+smoothstep(.5,.53,k)*.4)*rim*smoothstep(0.,.1,f)*smoothstep(0.,.12,y)*(1.-smoothstep(.6,1.,y))*uA;c=mix(uC*uC*1.1,uC*1.2,smoothstep(.5,.53,k));} // aura flame
 else if(uKindOf==3){a=pow(1.-f,3.)*uA;c=uC*uC*1.1;}                                                            // shock dome
 else if(uKindOf==5){a=pow(f,2.2)*pow(1.-vL.z,1.4)*smoothstep(0.,.05,vL.z)*(.75+.25*vn(vP.xz*.7+vP.y*.5+uTime*.2))*uA;c=uC;}
 else{float d=length(vP-uHit);vec2 g=vec2(atan(vP.z,vP.x)*24.,vP.y*1.6);vec2 q=abs(fract(g+vec2(.5*mod(floor(g.y),2.),0.))-.5);float l=smoothstep(.42,.5,max(q.x,q.y));a=(.12+l)*smoothstep(3.4*uA+.4,0.,d)*uA;c=uC*1.6;} // ring ward
 o=vec4(c*a,a);}`;
export const PART_VS = `#version 300 es
layout(location=0)in vec4 aA;layout(location=1)in vec4 aC;layout(location=2)in vec4 aD;uniform mat4 uVP;uniform vec3 uR,uU,uEye;out vec2 q;out vec4 vC;flat out float vK,vR;out float vY;
void main(){vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q=c;vC=aC;vK=aD.x;vR=aD.y;float s=aA.w;vec3 p;float kind=floor(aD.x+.5);if(kind==9.||kind==12.)s=min(s,distance(uEye,aA.xyz)*(kind==9.?.017:.13));
 if(kind==4.||kind==5.||kind==6.||kind==11.){float a=aD.y;c=mat2(cos(a),-sin(a),sin(a),cos(a))*c;p=aA.xyz+vec3(c.x,0,c.y)*s;}
 else if(kind==1.){vec3 d=vec3(aD.y,aD.z,aD.w),t=normalize(cross(d,uEye-aA.xyz)+1e-5);p=aA.xyz+d*c.y+t*c.x*s;}
 else if(kind==13.)p=aA.xyz+(uR*c.x*.8+uU*c.y)*s;
 else{float a=aD.y;c=mat2(cos(a),-sin(a),sin(a),cos(a))*c;p=aA.xyz+(uR*c.x+uU*c.y)*s;}
 vY=p.y;gl_Position=uVP*vec4(p,1);}`;
// 0 soft glow, 1 streak, 2 smoke, 3 ring, 4 ground scorch, 5 ground ring, 6 contact shadow, 7 star burst, 8 leaf, 9 chunk, 10 sky lantern
export const PART_FS = `#version 300 es
precision highp float;in vec2 q;in vec4 vC;flat in float vK,vR;in float vY;out vec4 o;uniform float uAdd;${NOISE}
void main(){int k=int(vK+.5);float r=length(q),a=0.;vec3 c=vC.rgb;
 if(k==0){a=pow(max(0.,1.-r),2.2);c=mix(c*c,vec3(1.2),smoothstep(.3,0.,r)*.4)*.8;}
 else if(k==1){a=pow(max(0.,1.-abs(q.x)),1.5)*pow(max(0.,1.-abs(q.y)),.8);c=mix(c,vec3(1.6),a*.6);}
 else if(k==2){float n=fbm(q*2.+vC.rg*31.);float pf=smoothstep(1.,.86,r+n*.5-.05);a=pf*(.42+.3*smoothstep(.9,.3,r+n*.5))*smoothstep(0.,.5,vY)*smoothstep(1.,.8,r);c*=mix(.72,1.12,step(.5,n+.28*q.y));}
 else if(k==3||k==5){a=smoothstep(.2,0.,abs(r-.82))*(k==5?.7+.5*vn(q*9.):1.);}
 else if(k==4){float n=fbm(q*4.+vC.b*50.),t=atan(q.y,q.x);a=smoothstep(1.,.15,r+.5*n-.1)*.85;a=max(a,smoothstep(.05,0.,abs(sin(t*3.5+n*3.))-.02)*smoothstep(.95,.3,r)*.8);c=vec3(.05,.035,.03);}
 else if(k==6){a=pow(max(0.,1.-r),1.3);c=vec3(.05,.03,.06);}
 else if(k==7){float t=atan(q.y,q.x),s=.35+.65*pow(abs(cos(t*3.+vC.r*9.)),7.);a=smoothstep(s,s*.25,r);c=mix(c,vec3(2.),smoothstep(.45,.0,r));}
 else if(k==8){a=smoothstep(1.,.9,abs(q.x)*2.2/(1.02-q.y*q.y)+.05);}
 else if(k==9){float id=floor(vC.r*997.+vC.g*313.),t=atan(q.y,q.x),n=3.+mod(id,3.),e=.62+.3*sin(t*2.+id),pr=cos(3.14159/n)/cos(mod(t+id,6.28318/n)-3.14159/n)*.82*e+.1;float w=fwidth(r)+.01;a=smoothstep(pr+w,pr-w,r);c*=.62+.62*step(.0,sin(t+id)*.6+.25);c=mix(c*.16,c,smoothstep(pr-.13,pr-.17,r));}
 else if(k==13){ // a ring of pointed tongues, each on its own beat, streaming up
  float y=q.y*.5+.5,best=-1.;for(int i=0;i<7;i++){float fi=float(i),h=h21(vec2(fi,3.)),u=(fi-3.)/3.,sp=.9+h*.7,ph=fract(vR*sp+h*7.),ht=(.98-.52*u*u)*(.66+.34*sin(ph*3.14159)),yy=y/ht,cx=u*(.3+.42*sin(min(yy,1.)*2.5))*(1.-.35*yy)+.15*sin(y*6.5-vR*8.+fi*2.1)*yy*(1.1-.5*yy),w=.36*sqrt(yy+.06)*pow(max(0.,1.-yy),.85)*(1.-.25*abs(u));best=max(best,1.-abs(q.x-cx)/max(w,.0001));}
  float fw=fwidth(best)*.8+.01,out_=smoothstep(-fw,fw,best),in_=smoothstep(.52-fw,.52+fw,best);a=(out_*.42+in_*.34)*smoothstep(0.,.26,y);c=mix(c*c*1.1,c*1.1+.1,in_);}
 else if(k==12){float t=atan(q.y,q.x),id=vC.a*17.,n=9.;float u=t/6.28318*n+id,cell=floor(u),f=abs(fract(u)-.5)*2.,len=.55+.45*h21(vec2(mod(cell,n),floor(id*3.)));float e=mix(.3,len,pow(f,1.6));float w=fwidth(r)*1.2+.004;float out_=smoothstep(e+w,e-w,r),in_=smoothstep(e*.72+w,e*.72-w,r),core=smoothstep(e*.34+w,e*.34-w,r);c=mix(vec3(.05,.02,.06),mix(c*c*1.15+.04,vec3(1.1,1.04,.92),core),in_);a=out_/max(vC.a,.01);}
 else if(k==11){float t=atan(q.y,q.x),n=fbm(vec2(cos(t),sin(t))*2.6+vC.a*40.+vC.g*9.),e=.34+.62*n;a=smoothstep(e,e-.16,r)*.8+smoothstep(.13,.05,length(q-vec2(cos(n*19.),sin(n*19.))*.78));c=c*(.55+.6*smoothstep(e-.3,e-.05,r));}
 else{vec2 p=q;float w=.42+.1*p.y;a=smoothstep(.04,0.,abs(p.x)-w)*smoothstep(.04,0.,abs(p.y)-.62);c*=1.2+.9*smoothstep(.6,-.6,p.y);a=max(a,pow(max(0.,1.-r),2.)*.35);}
 a*=vC.a;if(a<.003)discard;o=uAdd>.5?vec4(c*a,a):vec4(c,a);}`;
export const BLOOM_FS = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D uTex;uniform vec2 uPx;uniform float uCut;
void main(){vec3 c=vec3(0);float w=0.;for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.16);c+=texture(uTex,uv+uPx*float(i)).rgb*g;w+=g;}c/=w;float l=max(c.r,max(c.g,c.b));o=vec4(uCut>0.?min(c*smoothstep(uCut,uCut*2.2,l),vec3(6.)):c,1);}`;
export const POST_FS = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D uTex,uB1,uB2;uniform float uBloom,uHurt,uTime,uLines,uPunch,uBreak;uniform vec2 uFocus;uniform vec3 uLens;${NOISE}
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 w=uv;float edge=0.;if(uBreak>0.){vec2 d=(uv-uFocus)*vec2(1.78,1.);float r=length(d),an=atan(d.y,d.x),wob=.35*sin(an*3.+uFocus.x*40.)+.2*sin(an*7.+uFocus.y*31.),reach=(.34+.3*h21(vec2(floor((an+3.1416)/6.2832*13.),uFocus.x*9.)))*min(1.,uBreak*1.3);float s0=(an+3.1416)/6.2832*13.+wob*.5+.5*sin(r*21.+floor(an*2.))*.14,f=min(fract(s0),1.-fract(s0))*r*.48;float live=smoothstep(reach,reach*.45,r);edge=smoothstep(.0042*(1.-r/reach)+.0006,0.,f)*step(r,reach)*live*min(1.,uBreak);float id=h21(vec2(floor(s0),3.));w+=(normalize(d+1e-4)*(id-.5)*.02+vec2(id-.5,fract(id*7.)-.5)*.008)*live*min(1.,uBreak)*vec2(.56,1.);}vec4 raw=texture(uTex,w);vec3 c=raw.rgb;if(uLens.x>0.){float z=raw.a*100.,b=uLens.x*smoothstep(uLens.y+5.,uLens.y+24.,z);if(b>.08){vec3 s=c;float t=1.;vec2 px=b*vec2(1.)/vec2(textureSize(uTex,0));for(int i=1;i<22;i++){float a=float(i)*2.39996,r=sqrt(float(i)/21.);vec4 k=texture(uTex,w+vec2(cos(a),sin(a))*r*px);float ok=smoothstep(uLens.y+1.,uLens.y+6.,k.a*100.);vec3 q=min(k.rgb,vec3(5.));float l=ok*(1.+.35*dot(q,vec3(.33)));s+=q*l;t+=l;}c=s/t;}}c+=edge*vec3(1.1,1.05,.95);if(uBloom>0.)c+=(texture(uB1,w).rgb*.5+texture(uB2,w).rgb*.6)*uBloom;
 vec2 q=uv-.5;c*=1.-dot(q,q)*.62;c=film(c*.88);c=pow(c,vec3(1./1.95));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.12);c=mix(c,c*c*(3.-2.*c),.3);
 if(uLines>0.){vec2 d=(uv-uFocus)*vec2(1.78,1.);float r=length(d),an=atan(d.y,d.x)*64.,sd=floor(uTime*24.),l=vn(vec2(an,sd*7.))*vn(vec2(an*.37+4.,sd*3.));c=mix(c,vec3(1.,.98,.93),smoothstep(.4,.46,l)*smoothstep(.55,1.05,r+l*.3)*.8*uLines);}if(uPunch>0.){float g=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(.06,.03,.1),vec3(1.,.96,.88),smoothstep(.4,.46,1.-g)),step(.5,uPunch));}c=mix(c,vec3(.75,.1,.06),uHurt*smoothstep(.2,.75,length(q))*.7);c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.008;o=vec4(c,1);}`;
