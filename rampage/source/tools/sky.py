# A clear, sunny Manhattan sky with fair-weather clouds, computed from scratch: packed3/city_sky.webp (to look at) + packed3/city_env.hdr (to light the street)
import numpy as np
from PIL import Image
rng=np.random.default_rng(7)
def noise(n):
    g=rng.random((n,n))
    def f(x,y):
        x0=np.floor(x).astype(int); y0=np.floor(y).astype(int); fx=x-x0; fy=y-y0; fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy)
        a=g[y0%n,x0%n]; b=g[y0%n,(x0+1)%n]; c=g[(y0+1)%n,x0%n]; d=g[(y0+1)%n,(x0+1)%n]
        return (a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy
    return f
N=[noise(256) for _ in range(8)]
def fbm(x,y,o=7):
    s=0;a=.5
    for i in range(o): s=s+a*N[i](x*2.03**i+i*17,y*2.03**i-i*9); a*=.52
    return s
SUN=np.array([-0.15,0.86,0.45]); SUN=SUN/np.linalg.norm(SUN)
def sky(W,H):
    v,u=np.mgrid[0:H,0:W]; th=(v+.5)/H*np.pi; ph=((u+.5)/W-.5)*2*np.pi
    d=np.stack([np.cos(ph)*np.sin(th),np.cos(th),np.sin(ph)*np.sin(th)],-1); y=d[...,1]; e=np.clip(y,0,1)
    zen=np.array([.10,.25,.60]); mid=np.array([.24,.45,.80]); hor=np.array([.66,.78,.90])
    t=e[...,None]; c=hor*(1-t)**5+mid*((1-t)**1.2-(1-t)**5)+zen*(1-(1-t)**1.2)
    ca=np.clip((d*SUN).sum(-1),-1,1); c=c+np.array([1,.93,.8])*(.22*np.clip(ca,0,1)**12+.6*np.clip(ca,0,1)**220)[...,None]
    k=1/(e+.16); px=d[...,0]*k*3.4; py=d[...,2]*k*3.4
    wx=fbm(px*.7+5,py*.7,4); wy=fbm(px*.7-9,py*.7+4,4)
    def dens(a,b): return fbm(a*1.25+wx*1.3,b*1.25+wy*1.3)
    n=dens(px,py); cov=np.clip((n-.535)/.12,0,1); cov=cov*cov*(3-2*cov)
    sh=np.clip((dens(px+SUN[0]*.22,py+SUN[2]*.22)-.47)/.22,0,1)
    cl=np.array([1.02,1.0,.97])*(1-.0*sh[...,None])-np.array([.42,.38,.31])*(sh*cov)[...,None]
    fade=np.clip(e/.10,0,1)[...,None]; cl=cl*fade+hor*(1-fade)
    a=(cov*np.clip(e/.05,0,1)*.93)[...,None]; c=c*(1-a)+cl*a
    # wisps high up
    w=np.clip(fbm(px*.5+40,py*2.6+11,6)-.52,0,1)*1.1; c=c+(w*np.clip(e*1.5,0,1)*(1-a[...,0]))[...,None]*np.array([.8,.85,.9])
    g=np.array([.30,.29,.27]); b=np.clip(-y*14,0,1)[...,None]; return np.where((y<0)[...,None],hor*(1-b)*.9+g*b,c)
c=np.clip(sky(4096,2048)[:],0,1.0); im=Image.fromarray((np.clip(c,0,1)**(1/2.2)*255).astype(np.uint8)).resize((3072,1536),Image.LANCZOS)
im.save('packed3/city_sky.webp',quality=82,method=6); im.resize((1400,700)).save('/tmp/sky.png')
h=sky(256,128).astype(np.float32); m=np.maximum(h.max(-1),1e-9); ex=np.ceil(np.log2(m)); s=256/2.0**ex
rgbe=np.concatenate([np.clip(h*s[...,None],0,255),(ex+128)[...,None]],-1).astype(np.uint8)
open('packed3/city_env.hdr','wb').write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 128 +X 256\n'+rgbe.tobytes())
