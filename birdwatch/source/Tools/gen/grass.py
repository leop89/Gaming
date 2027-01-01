"""Woodland grass, sedge, seed stems and low leaves. Every blade is modelled; nothing is a flat card."""
import numpy as np, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bwm import Builder
up = np.array([0, 0, 1.])
def follow(b, start, rnd):
    """parts that hang on a stem move with it: same stem number, as far along it as they are high"""
    for i in range(start, len(b.V)): b.U[i] = np.stack([np.full(len(b.V[i]), rnd), np.maximum(b.V[i][:, 2], 0)/100.], 1)
def blades(b, root, az, L, W, th0, th1, C0, C1, k=7, twist=.5, g=None):
    """many blades at once: each starts th0 from upright and arches over to th1; two points wide, tapering to a tip.
    The texture coordinates carry what the wind needs: which blade this is, and how many metres along it the point lies"""
    n = len(L); t = np.linspace(0, 1, k); th = th0[:, None]+(th1-th0)[:, None]*t**1.5; ds = L[:, None]/(k-1); h = np.stack([np.cos(az), np.sin(az), 0*az], 1)
    r = np.concatenate([np.zeros((n, 1)), np.cumsum(np.sin((th[:, 1:]+th[:, :-1])/2)*ds, 1)], 1); z = np.concatenate([np.zeros((n, 1)), np.cumsum(np.cos((th[:, 1:]+th[:, :-1])/2)*ds, 1)], 1)
    P = root[:, None]+h[:, None]*r[..., None]+up*z[..., None]; P[..., 2] = np.maximum(P[..., 2], .25+.6*t)
    tw = g.normal(0, twist, n)[:, None]*(.4+t); sd = np.stack([-np.sin(az), np.cos(az), 0*az], 1)[:, None]; T = h[:, None]*np.sin(th)[..., None]+up*np.cos(th)[..., None]; N = np.cross(np.broadcast_to(sd, T.shape), T); S = sd*np.cos(tw)[..., None]+N*np.sin(tw)[..., None]
    prof = np.interp(t, [0, .15, .45, .8, 1], [.62, .95, 1., .58, .05]); w = W[:, None]*prof; V = np.stack([P-S*w[..., None], P+S*w[..., None]], 2)
    Nn = np.stack([N*.45-S*.35, N*.45+S*.35], 2)+up*.75; Nn /= np.linalg.norm(Nn, axis=-1, keepdims=True)
    C = C0[:, None]*(1-t[None, :, None])+C1[:, None]*t[None, :, None]; C = C*(.38+.62*np.clip(z/11., 0, 1))[..., None]; C = np.concatenate([C, np.broadcast_to(np.clip(z/40, 0, 1)[..., None], C.shape[:2]+(1,))], -1)[:, :, None].repeat(2, 2)
    U = np.stack(np.broadcast_arrays(g.random(n)[:, None, None], (L[:, None]*t[None])[..., None]/100., np.zeros((n, k, 2)))[:2], -1); I = np.arange(n*k*2).reshape(n, k, 2); a, c, d, e = I[:, :-1, 0].ravel(), I[:, :-1, 1].ravel(), I[:, 1:, 1].ravel(), I[:, 1:, 0].ravel()
    b.add(V.reshape(-1, 3), Nn.reshape(-1, 3), U.reshape(-1, 2), np.concatenate([np.stack([a, c, d], 1), np.stack([a, d, e], 1)]), 0, C.reshape(-1, 4))
    return P[:, -1]
GREEN = np.array([[.060, .105, .022], [.078, .125, .026], [.095, .130, .034], [.050, .092, .026]]); TIP = np.array([[.135, .190, .048], [.160, .200, .055], [.185, .200, .070], [.115, .170, .050]]); STRAW = np.array([.215, .165, .080]); DEAD = np.array([.150, .098, .046])
def cols(g, n, dry):
    i = g.integers(0, 4, n); v = g.uniform(.74, 1.22, n)[:, None]; a, c = GREEN[i]*v, TIP[i]*v; q = g.random(n); d = (q < dry)[:, None]; e = (q < dry*.4)[:, None]; br = (g.random(n) < .35)[:, None]
    c = np.where(br, c*.45+STRAW*.55*v, c); a, c = np.where(d, STRAW*.72*v, a), np.where(d, STRAW*v, c); return np.where(e, DEAD*v, a), np.where(e, DEAD*1.25*v, c)
def sward(name, seed, n, R, lo, hi, dry):
    g = np.random.default_rng(seed); b = Builder(); m = max(5, int(R*R/95)); a = g.uniform(0, 6.283, m); q = R*np.sqrt(g.random(m)); ctr = np.stack([np.cos(a)*q, np.sin(a)*q], 1); hs = g.uniform(.65, 1.15, m)*(1.12-.55*q/R); i = g.integers(0, m, n)
    off = g.normal(0, 1, (n, 2))*g.uniform(1.4, 4.4, n)[:, None]; r = np.concatenate([ctr[i]+off, np.full((n, 1), -.8)], 1); az = np.arctan2(off[:, 1], off[:, 0])+g.normal(0, .8, n); L = g.uniform(lo, hi, n)*hs[i]; c0, c1 = cols(g, n, dry)
    blades(b, r, az, L, g.uniform(.13, .25, n)*(.7+L/40), g.uniform(.02, .32, n), g.uniform(.35, 1.75, n), c0, c1, 6, g=g)
    j = n//5; r = np.concatenate([g.normal(0, R*.55, (j, 2)), np.full((j, 1), .3)], 1); v = g.uniform(.7, 1.2, j)[:, None]; blades(b, r, g.uniform(0, 6.283, j), g.uniform(7, 19, j), g.uniform(.12, .22, j), g.uniform(1.1, 1.5, j), g.uniform(1.45, 1.62, j), STRAW*.8*v, STRAW*v, 4, g=g)  # last year's thatch
    print(name, b.save(name, ['Grass']))
def tussock(name, seed, n, lo, hi, dry, spread=5., droop=(1.2, 2.45)):
    g = np.random.default_rng(seed); b = Builder(); a = g.uniform(0, 6.283, n); q = spread*np.sqrt(g.random(n)); r = np.stack([np.cos(a)*q, np.sin(a)*q, np.full(n, -1.)], 1); az = a+g.normal(0, .45, n); L = g.uniform(lo, hi, n)*g.choice([1., .6], n, p=[.72, .28]); c0, c1 = cols(g, n, dry)
    blades(b, r, az, L, g.uniform(.17, .30, n), .06+.55*q/spread*g.random(n), g.uniform(*droop, n), c0, c1, 9, .35, g); j = n//3; v = g.uniform(.6, 1.1, j)[:, None]; a = g.uniform(0, 6.283, j)
    blades(b, np.stack([np.cos(a)*spread, np.sin(a)*spread, np.full(j, -.5)], 1), a+g.normal(0, .3, j), g.uniform(lo*.5, hi*.75, j), g.uniform(.16, .26, j), g.uniform(.7, 1.3, j), g.uniform(1.7, 2.3, j), DEAD*v, STRAW*v, 7, .5, g); return g, b
def seeds(name, seed, n, lo, hi, base):
    """fine flowering stems over a small tuft"""
    g, b = tussock(name, seed, base, 16, 34, .30, 4.); a = g.uniform(0, 6.283, n); r = np.stack([np.cos(a)*3*g.random(n), np.sin(a)*3*g.random(n), np.zeros(n)], 1); L = g.uniform(lo, hi, n); v = g.uniform(.8, 1.15, n)[:, None]; th0, th1 = g.uniform(.03, .22, n), g.uniform(.25, .85, n); az = a+g.normal(0, .5, n)
    z0 = len(b.V); blades(b, r, az, L, np.full(n, .085), th0, th1, STRAW*.75*v, STRAW*1.05*v, 8, .2, g); own = b.U[z0].reshape(n, -1, 2)[:, 0, 0]; b.U[z0][:, 1] = np.maximum(b.V[z0][:, 2], 0)/100.
    for i in range(n):  # an airy head of tiny grains on hair-thin branches
        m = 34; t = g.uniform(.68, 1., m); th = th0[i]+(th1[i]-th0[i])*np.linspace(0, 1, 40)**1.5; cr = np.r_[0, np.cumsum(np.sin(th[1:])*L[i]/39)]; cz = np.r_[0, np.cumsum(np.cos(th[1:])*L[i]/39)]; x = np.linspace(0, 1, 40); q = r[i]+np.array([np.cos(az[i]), np.sin(az[i]), 0])*np.interp(t, x, cr)[:, None]+up*np.interp(t, x, cz)[:, None]
        w = v[i]*np.ones((m, 1)); z0 = len(b.V); e = blades(b, q, g.uniform(0, 6.283, m), g.uniform(2., 5.5, m)*(1.25-t+.25), np.full(m, .035), g.uniform(.4, .9, m), g.uniform(1.0, 1.9, m), STRAW*w, STRAW*w, 3, .1, g); blades(b, e-[0, 0, .5], g.uniform(0, 6.283, m), g.uniform(.7, 1.1, m), np.full(m, .14), g.uniform(.8, 2.0, m), g.uniform(1.4, 2.4, m), STRAW*1.1*w, STRAW*1.3*w, 3, .4, g); follow(b, z0, own[i])
    print(name, b.save(name, ['Grass']))
def leafpatch(b, g, c, az, tilt, L, W, col, fold, k=5, notch=0.):
    """a small oval leaf (or a heart-shaped leaflet) with a crease down the middle"""
    t = np.linspace(0, 1, k); pr = np.sin(np.pi*np.clip(t*.93+.05, 0, 1))**.75 if not notch else np.interp(t, [0, .35, .75, 1.], [.10, .62, 1., .72]); d = np.array([np.cos(az)*np.sin(tilt), np.sin(az)*np.sin(tilt), np.cos(tilt)]); s = np.array([-np.sin(az), np.cos(az), 0]); n = np.cross(d, s); P = c+d*(L*t)[:, None]-up*(L*.18*t**2)[:, None]; mid = P.copy(); mid[-1] -= d*L*notch
    V = np.stack([P-s*(W*pr)[:, None]+n*(W*pr*fold)[:, None], mid, P+s*(W*pr)[:, None]+n*(W*pr*fold)[:, None]], 1); N = np.stack([n-s*.4, n, n+s*.4], 0)[None].repeat(k, 0); N = np.where((N[..., 2:] < 0), -N, N)+up*.5; N /= np.linalg.norm(N, axis=-1, keepdims=True); C = np.concatenate([np.tile(col, (k, 3, 1))*np.array([1.05, .82, 1.05])[None, :, None]*(.8+.35*t)[:, None, None], np.full((k, 3, 1), .12)], -1)
    U = np.stack(np.meshgrid([0, .5, 1], t), -1); i, j = np.meshgrid(np.arange(k-1), [0, 1], indexing='ij'); a = (i*3+j).ravel(); b.add(V.reshape(-1, 3), N.reshape(-1, 3), U.reshape(-1, 2), np.concatenate([np.stack([a, a+4, a+1], 1), np.stack([a, a+3, a+4], 1)]), 0, C.reshape(-1, 4))
def sorrel(name, seed, n, R):
    g = np.random.default_rng(seed); b = Builder()
    q = R*np.sqrt(g.random(n))*g.uniform(.6, 1, n); a = g.uniform(0, 6.283, n); r = np.stack([np.cos(a)*q, np.sin(a)*q, np.full(n, -.3)], 1); L = g.uniform(4., 8.5, n); one = np.ones((n, 1)); z0 = len(b.V); e = blades(b, r, g.uniform(0, 6.283, n), L, np.full(n, .055), g.uniform(0, .3, n), g.uniform(.2, .9, n), np.array([.13, .085, .045])*one, np.array([.12, .15, .05])*one, 4, .1, g); own = b.U[z0].reshape(n, -1, 2)[:, 0, 0]; b.U[z0][:, 1] = np.maximum(b.V[z0][:, 2], 0)/100.
    for i in range(n):
        z0 = len(b.V)
        s = g.uniform(1.25, 2.3); o = g.uniform(0, 6.283); col = np.array([.080, .165, .038])*g.uniform(.72, 1.3)*np.array([g.uniform(.85, 1.25), 1, 1]); f = g.uniform(1.25, 1.65)
        for j in range(3): leafpatch(b, g, e[i], o+j*2.094, f, s, s*.62, col, .16, 5, .22)
        follow(b, z0, own[i])
    print(name, b.save(name, ['Grass']))
def broad(name, seed, n):
    """low woodland herbs: rosettes of soft oval leaves"""
    g = np.random.default_rng(seed); b = Builder()
    for i in range(n):
        z0 = len(b.V); c = np.r_[g.normal(0, 15, 2), 0]; m = g.integers(6, 11); o = g.uniform(0, 6.283); z = g.uniform(.6, 1.2); col = np.array([.070, .125, .034])*g.uniform(.75, 1.3)
        for j in range(m): L = z*g.uniform(6, 13); leafpatch(b, g, c+np.r_[0, 0, .5+j*.35], o+j*2.399, g.uniform(.65, 1.35), L, L*.24, col*g.uniform(.85, 1.2)*(np.array([1.9, 1.2, .8]) if g.random() < .08 else 1), .22, 8)
        follow(b, z0, g.random())
    print(name, b.save(name, ['Grass']))
def reed(name, seed, n, h, heads):
    """cat-tails: tall stiff leaves standing in a loose stand, brown heads on round stems"""
    g = np.random.default_rng(seed); b = Builder(); a = g.uniform(0, 6.283, n); q = 24*np.sqrt(g.random(n)); m = 9; ctr = g.normal(0, 13, (m, 2)); i = g.integers(0, m, n); r = np.concatenate([ctr[i]+g.normal(0, 1.8, (n, 2)), np.full((n, 1), -4.)], 1); v = g.uniform(.75, 1.2, n)[:, None]; dry = (g.random(n) < .24)[:, None]; G0, G1 = np.array([.050, .080, .026]), np.array([.120, .150, .050]); c0, c1 = np.where(dry, STRAW*.6, G0)*v, np.where(dry, STRAW*.95, G1)*v
    blades(b, r, g.uniform(0, 6.283, n), h*g.uniform(.55, 1.08, n), g.uniform(.38, .62, n), g.uniform(.0, .10, n), g.choice([.22, .5, 1.5], n, p=[.5, .33, .17])*g.uniform(.7, 1.3, n), c0, c1, 11, .55, g)
    for j in range(heads):
        z0 = len(b.V); o = ctr[g.integers(0, m)]+g.normal(0, 2, 2); l = h*g.uniform(.92, 1.16); d = np.r_[g.normal(0, .05, 2)*l, l]; p = np.r_[o, 0]; b.tube(np.array([p, p+d*.5, p+d]), [.40, .34, .26], 6, 0, 50, C=[.10, .115, .045, .8]); e = p+d; u = d/np.linalg.norm(d); s = g.uniform(.85, 1.2); b.tube(np.array([e-u*17*s, e-u*16.4*s, e-u*13*s, e-u*5*s, e-u*1.2*s, e]), [.28, .98, 1.12, 1.10, .92, .20], 10, 0, 50, C=[.060, .030, .014, .9]); b.tube(np.array([e, e+u*7*s]), [.17, .05], 5, 0, 50, C=[.16, .12, .06, .9]); follow(b, z0, g.random())
    print(name, b.save(name, ['Grass']))
def flower(name, seed, n, R, h, petal, eye, count, size, dome=.25, leafc=(.070, .120, .034), many=1):
    """a small clump of one wildflower: leafy stems, each with an open head of real petals"""
    g = np.random.default_rng(seed); b = Builder(); petal, eye = np.array(petal), np.array(eye)
    for i in range(n):
        z0 = len(b.V); a, q = g.uniform(0, 6.283), R*np.sqrt(g.random()); r0 = np.array([np.cos(a)*q, np.sin(a)*q, -.5]); L = h*g.uniform(.62, 1.1); lean = g.normal(0, .13, 2); T = np.linspace(0, 1, 9)[:, None]; st = r0+np.concatenate([lean*L*T**1.6+g.normal(0, .010, 2)*L*np.sin(T*5), L*T], 1); v = g.uniform(.8, 1.2)
        b.tube(st, np.linspace(.20, .11, 9), 5, 0, 50, C=[leafc[0]*v, leafc[1]*v, leafc[2]*v, .75])
        for j in range(g.integers(5, 10)): t = g.uniform(.03, .72); leafpatch(b, g, r0+np.r_[lean*L*t**1.6, L*t], g.uniform(0, 6.283), g.uniform(.7, 1.35), (1.15-t)*g.uniform(4.5, 8.5), .75*(1.2-t), np.array(leafc)*g.uniform(.8, 1.25), .2, 6)
        tops = [(st[-1], 1.)]+[(st[6]+np.r_[g.normal(0, .16, 2)*L, g.uniform(.06, .24)*L], .8) for _ in range(many-1)]
        for top, k in tops:
            if k < 1: b.tube(np.array([st[5], (st[5]+top)/2+[0, 0, -.02*L], top]), [.12, .10, .08], 5, 0, 50, C=[leafc[0]*v, leafc[1]*v, leafc[2]*v, .75])
            up_ = np.r_[lean*.5+g.normal(0, .22, 2), 1.]; up_ /= np.linalg.norm(up_); x = np.cross(up_, [0, 1, 0]); x /= np.linalg.norm(x); y = np.cross(up_, x); s = size*k*g.uniform(.82, 1.15); ph = g.uniform(0, 6.283)
            for ring in range(2 if count > 16 else 1):
                m = count//(ring+1)
                for j in range(m):
                    an = ph+ring*.2+j*6.2832/m+g.normal(0, .05); d = np.cos(an)*x+np.sin(an)*y; w = np.cross(up_, d); rr = np.array([.22, .55, .85, 1.])*s*(1-.18*ring); hw = np.array([.42, 1., .85, .30])*s*3.0/max(m, 9)*.62; z_ = dome*s*np.array([.10, .16, .02, -.18])*g.uniform(.6, 1.4)+ring*.10*s; c = top+d*rr[:, None]+up_*z_[:, None]; V = np.stack([c-w*hw[:, None], c+up_*(.05*s), c+w*hw[:, None]], 1); N = np.broadcast_to(up_*.8+d*.35, V.shape).copy(); N[:, 0] -= w*.3; N[:, 2] += w*.3; N /= np.linalg.norm(N, axis=-1, keepdims=True); C = np.concatenate([np.broadcast_to((petal*g.uniform(.82, 1.12)*np.array([.72, .95, 1.05, 1.])[:, None])[:, None], (4, 3, 3)), np.full((4, 3, 1), .8)], -1); I = np.arange(12).reshape(4, 3); o = I[:-1, :-1].ravel()
                    U = np.stack(np.meshgrid([0, .5, 1], np.linspace(0, 1, 4)), -1); b.add(V.reshape(-1, 3), N.reshape(-1, 3), U.reshape(-1, 2), np.concatenate([np.stack([o, o+4, o+1], 1), np.stack([o, o+3, o+4], 1)]), 0, C.reshape(-1, 4))
            b.tube(np.array([top-up_*.10*s, top+up_*.10*s, top+up_*.20*s, top+up_*.25*s]), [.27*s, .29*s, .20*s, .03*s], 10, 0, 50, C=[*eye, .8])
        follow(b, z0, g.random())
    print(name, b.save(name, ['Grass']))
def flowers():
    flower('Flower_A', 401, 11, 17, 46, (.72, .71, .66), (.50, .30, .030), 18, 2.5)                       # oxeye daisy
    flower('Flower_B', 402, 9, 15, 54, (.62, .36, .022), (.030, .016, .010), 13, 3.1, .8)                   # black-eyed Susan
    flower('Flower_C', 403, 8, 14, 50, (.235, .095, .40), (.42, .27, .035), 26, 1.7, .3, many=4)            # New England aster
    flower('Flower_D', 404, 9, 14, 40, (.50, .115, .235), (.34, .10, .16), 11, 1.9, .5, many=2)             # deep pink
if __name__ == '__main__':
    flowers()
    for i, (n, R, lo, hi, d) in enumerate([(620, 48, 9, 27, .14), (520, 44, 7, 20, .20), (560, 46, 12, 34, .16), (360, 40, 6, 16, .30)]): sward(f'Sward_{"ABCD"[i]}', 300+i, n, R, lo, hi, d)
    for i, (n, lo, hi, d) in enumerate([(230, 34, 62, .12), (170, 26, 46, .18), (280, 40, 72, .22)]): g, b = tussock('', 320+i, n, lo, hi, d); print(f'Tussock_{"ABC"[i]}', b.save(f'Tussock_{"ABC"[i]}', ['Grass']))
    seeds('SeedGrass_A', 340, 13, 50, 82, 90); seeds('SeedGrass_B', 341, 8, 40, 66, 60)
    sorrel('Sorrel_A', 350, 95, 42); sorrel('Sorrel_B', 351, 60, 30); broad('Herb_A', 360, 7); broad('Herb_B', 361, 4)
    reed('Reed_A', 370, 95, 165, 5); reed('Reed_B', 371, 62, 135, 3)
