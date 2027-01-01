"""Small tiling detail textures: skin pores, cloth weave, rock, cut wood, water ripples, smoke."""
import numpy as np, os
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); O = ROOT+'/RawAssets/tex/'
def spec(n, p, seed, lo=1.5): f = np.hypot(*np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n), indexing='ij')); f[0, 0] = 1; r = np.random.default_rng(seed); z = np.real(np.fft.ifft2(np.fft.fft2(r.standard_normal((n, n)))/f**p*(f > lo/n))); return z/z.std()
def cells(n, k, seed):
    from scipy.spatial import cKDTree
    r = np.random.default_rng(seed); p = r.random((k, 2)); P = np.concatenate([p+[i, j] for i in (-1, 0, 1) for j in (-1, 0, 1)]); g = (np.stack(np.meshgrid(np.arange(n), np.arange(n), indexing='ij'), -1)+.5)/n; d, i = cKDTree(P).query(g.reshape(-1, 2), k=2); return (d[:, 0].reshape(n, n), d[:, 1].reshape(n, n), (i[:, 0] % k).reshape(n, n))
def normal(h, s): gy, gx = (np.roll(h, -1, 0)-np.roll(h, 1, 0))*.5*s, (np.roll(h, -1, 1)-np.roll(h, 1, 1))*.5*s; N = np.stack([-gx, -gy, np.ones_like(h)], -1); return N/np.linalg.norm(N, axis=-1, keepdims=True)
def out(name, a): Image.fromarray((np.clip(a, 0, 1)*255+.5).astype('u1')).save(O+name+'.png')
n = 1024; d0, d1, _ = cells(n, 2600, 1); w0, w1, _ = cells(n, 160, 2); cr = np.clip((d1-d0)*70, 0, 1)**.6; wr = np.clip((w1-w0)*22, 0, 1)**.5; h = cr*1.0+wr*1.8+spec(n, 1.3, 3)*.35; out('Skin_N', normal(h, 2.2)*.5+.5)
y, x = np.mgrid[0:512, 0:512]/512*2*np.pi; a = np.sin(x*48)*.5+.5; b = np.sin(y*48)*.5+.5; c = (np.sin(x*24)*np.sin(y*24) > 0); h = np.where(c, a*.7+b*.25, b*.7+a*.25)+spec(512, 1.1, 5)*.10; out('Weave_N', normal(h, 2.2)*.5+.5)
n = 2048; r1 = spec(n, 1.75, 11); r2 = spec(n, 1.25, 12); c0, c1, ci = cells(n, 90, 13); crack = np.clip((c1-c0)*26+r2*.10, 0, 1)**.5; h = r1*1.4+r2*.55+crack*1.3-np.clip(np.abs(spec(n, 1.5, 14))*3, 0, 1)*-.4; t = .5+.13*r1+.09*r2; lich = np.clip(spec(n, 1.5, 15)*1.6-1.9, 0, 1)*(spec(n, .6, 16) > -.4); base = np.stack([.30*t+.05, .295*t+.05, .28*t+.045], -1)*(.45+.55*crack)[..., None]; base = base*(1-lich[..., None]*.8)+np.array([.36, .38, .27])*lich[..., None]*.8; out('Rock_C', np.clip(base*1.2, 0, 1)**(1/2.2)); out('Rock_N', normal(h, 3.2)*.5+.5)
n = 1024; Y, X = np.mgrid[0:n, 0:n]/n-.5; s = spec(n, 1.8, 21); R = np.hypot(X, Y)*2; ring = .5+.5*np.sin(R*95+s*1.3); A = np.arctan2(Y, X); ck = np.clip(1-np.abs(((A*3.5+s*.12) % 2)-1)*28*(.2+R), 0, 1)*(R > .1); col = np.array([.36, .235, .125])*(.62+.38*ring)[..., None]*(1+.1*spec(n, .5, 22))[..., None]*(1-.6*ck[..., None])*np.where(R > .93, .35, 1)[..., None]*(1-.3*np.clip(s, 0, 2)/2)[..., None]; out('WoodEnd_C', np.clip(col, 0, 1)**(1/2.2)); out('WoodEnd_N', normal(ring*.5-ck*2+spec(n, .6, 23)*.2, 1.6)*.5+.5)
h = spec(1024, 2.1, 31, 4); out('Water_N', normal(h, 5.5)*.5+.5)
n = 512; Y, X = np.mgrid[0:n, 0:n]/n*2-1; R = np.hypot(X, Y); s = spec(n, 1.7, 41); a = np.clip(1.05-R+s*.16, 0, 1)**1.5*np.clip((1-R)*5, 0, 1); sh = np.clip(.62+.16*s-.18*Y, 0, 1); out('Smoke_CA', np.stack([sh, sh, sh, a], -1)); g = np.exp(-(R*3.2)**2); out('Spark_CA', np.stack([np.ones_like(g)]*3+[np.clip(g-np.exp(-3.2**2), 0, 1)], -1))
m = np.stack([.5+.18*spec(1024, 1.9, 51), .5+.18*spec(1024, 1.3, 52), .5+.18*spec(1024, .8, 53)], -1); out('Noise_M', m)
