"""Ferns, grass, reeds, fallen logs, stumps and ground litter. Real geometry, coloured per vertex."""
import numpy as np, sys, os
sys.path.insert(0, os.path.dirname(__file__)); from bwm import Builder
def ribbon(b, P, W, side, C0, C1, mat=0, fold=.25):
    """a leaf blade: centre line P (k,3), half widths W, sideways vector; 2 quads wide with a fold"""
    k = len(P); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True) + 1e-9; S = np.asarray(side, float) - D*(D@np.asarray(side, float))[:, None]; S /= np.linalg.norm(S, axis=1, keepdims=True) + 1e-9
    N = np.cross(S, D); V = np.stack([P - S*W[:, None] + N*(W*fold)[:, None], P, P + S*W[:, None] + N*(W*fold)[:, None]], 1); t = np.linspace(0, 1, k)[:, None]
    U = np.stack([np.tile([0, .5, 1], (k, 1)), np.repeat(t, 3, 1)], -1); C = (np.asarray(C0)*(1-t) + np.asarray(C1)*t)[:, None].repeat(3, 1); C = np.concatenate([C, np.repeat(t, 3, 1)[..., None]], -1)
    i, j = np.meshgrid(np.arange(k-1), [0, 1], indexing='ij'); a = (i*3+j).ravel(); T = np.concatenate([np.stack([a, a+1, a+4], 1), np.stack([a, a+4, a+3], 1)])
    Nn = N[:, None]*.6 + np.array([0, 0, .8]); b.add(V.reshape(-1, 3), np.broadcast_to(Nn, V.shape).reshape(-1, 3), U.reshape(-1, 2), T, mat, C.reshape(-1, 4))
def fern(name, seed, fronds, L):
    g = np.random.default_rng(seed); b = Builder()
    for f in range(fronds):
        az = f*2.399 + g.normal(0, .2); l = L*g.uniform(.7, 1.1); k = 16; t = np.linspace(0, 1, k); up = g.uniform(.95, 1.35); r = l*(.82*t); z = l*(up*t*.75 - .62*t**2.3)
        P = np.stack([np.cos(az)*r, np.sin(az)*r, z], 1); side = np.array([-np.sin(az), np.cos(az), 0]); base = np.array([.10, .19, .045])*g.uniform(.75, 1.2); base[0] *= g.uniform(.8, 1.7) if g.random() < .25 else 1
        ribbon(b, P, np.full(k, .28)*(1.1-t), side, [.14, .11, .05], base)
        for i in range(2, 34):
            w = .1 + .9*i/34; pp = np.array([np.interp(w, t, P[:, a]) for a in range(3)]); dd = np.array([np.interp(min(w+.03, 1), t, P[:, a]) for a in range(3)]) - np.array([np.interp(w-.03, t, P[:, a]) for a in range(3)]); dd /= np.linalg.norm(dd)
            pl = l*.27*np.sin(np.pi*min(1, (w*.93)**.62))*(1.08-w*.85) + .8
            for sg in (-1, 1):
                d = side*sg*.9 + dd*.42; d /= np.linalg.norm(d); q = np.linspace(0, 1, 5)[:, None]; PP = pp + d*pl*q + np.array([0, 0, -1])*(q**2)*pl*.24
                ribbon(b, PP, pl*np.array([.095, .115, .09, .055, .008]), dd, base*.85, base*1.35, 0, .3)
    print(name, b.save(name, ['PlantVC']))
def tuft(name, seed, n, h, w, col, tip, spread, lean, seedheads=0):
    g = np.random.default_rng(seed); b = Builder()
    for i in range(n):
        a = g.uniform(0, 6.283); r = spread*np.sqrt(g.random()); l = h*g.uniform(.45, 1.1); az = a + g.normal(0, .7); t = np.linspace(0, 1, 6); ln = lean*g.uniform(.2, 1.3)*l
        P = np.stack([np.cos(a)*r + np.cos(az)*ln*t**2, np.sin(a)*r + np.sin(az)*ln*t**2, l*t*(1-.18*lean*t) - 1], 1); c = np.array(col)*g.uniform(.7, 1.3); tp = np.array(tip)*g.uniform(.7, 1.25)
        if g.random() < .16: c, tp = np.array([.25, .2, .09]), np.array([.36, .29, .14])
        ribbon(b, P, w*np.array([.8, 1, .95, .75, .45, .04]), [-np.sin(az), np.cos(az), 0], c*.55, tp, 0, .35)
    for i in range(seedheads):
        a = g.uniform(0, 6.283); r = spread*.6*np.sqrt(g.random()); l = h*g.uniform(1.0, 1.25); P = np.array([[np.cos(a)*r, np.sin(a)*r, 0], [np.cos(a)*r*1.1, np.sin(a)*r*1.1, l*.5], [np.cos(a)*r*1.4, np.sin(a)*r*1.4, l]])
        b.tube(P, [.35, .3, .22], 5, 0, 50, C=[.2, .2, .08, .8]); e = P[-1]; b.tube(np.array([e-[0,0,14], e-[0,0,13], e-[0,0,7], e-[0,0,1], e]), [.3, 1.1, 1.25, 1.1, .25], 8, 0, 50, C=[.11, .06, .03, .9])
    print(name, b.save(name, ['PlantVC']))
def litter(name, seed):
    g = np.random.default_rng(seed); b = Builder()
    for i in range(g.integers(5, 9)):
        p = np.r_[g.uniform(-38, 38, 2), .6]; az = g.uniform(0, 6.28); L = g.uniform(8, 38); k = 5; t = np.linspace(-.5, .5, k); P = p + np.stack([np.cos(az)*L*t, np.sin(az)*L*t, np.abs(g.normal(0, .8, k))], 1); P[:, :2] += g.normal(0, L*.02, (k, 2)); r = g.uniform(.25, .8)
        b.tube(P, np.linspace(r, r*.5, k), 6, 1, 40)
    for i in range(34):
        p = np.r_[g.normal(0, 26, 2), g.uniform(.3, 1.6)]; az = g.uniform(0, 6.28); L = g.uniform(4, 8.5); k = 6; t = np.linspace(0, 1, k); curl = g.normal(0, .35); P = p + np.stack([np.cos(az)*L*t, np.sin(az)*L*t, L*curl*t*(t-.7) + g.uniform(0, .6)*t], 1); P[:, 2] = np.maximum(P[:, 2], .25)
        c = np.array([[.23, .11, .035], [.30, .17, .05], [.16, .085, .035], [.36, .21, .05], [.20, .15, .06]][g.integers(0, 5)])*g.uniform(.6, 1.1); ribbon(b, P, L*.36*np.array([.05, .7, 1, .85, .45, .02]), [-np.sin(az), np.cos(az), g.normal(0, .25)], c, c*1.1, 0, g.uniform(-.3, .5))
    print(name, b.save(name, ['PlantVC', 'Bark_Leaf']))
def log(name, seed, L, r):
    g = np.random.default_rng(seed); b = Builder(); k = 26; t = np.linspace(0, 1, k); P = np.stack([(t-.5)*L, 12*np.sin(t*2.4 + g.uniform(0, 6)), r*.72 + 3*np.sin(t*4)], 1); R = r*(1.08-.35*t); ph = g.uniform(0, 6, 9)
    def rough(k, s): 
        a = np.linspace(0, 2*np.pi, s, endpoint=False); return 1 + sum(.055/(m**.5)*np.sin(m*a + ph[i] + np.linspace(0, 7, k)[:, None]*(1 if i%2 else -1)) for i, m in enumerate((2, 3, 5, 9)))
    b.tube(P, R, 28, 0, 90, rough=rough)
    for e, s in ((0, -1), (-1, 1)):
        th = np.linspace(0, 2*np.pi, 29); rr = np.linspace(0, 1, 6); V = np.array([[P[e, 0] + s*(g.normal(0, 1.6) if q else -4), P[e, 1] + np.cos(a)*R[e]*q, P[e, 2] + np.sin(a)*R[e]*q] for q in rr for a in th]); U = np.array([[.5+.5*q*np.cos(a), .5+.5*q*np.sin(a)] for q in rr for a in th]); i, j = np.meshgrid(np.arange(5), np.arange(28), indexing='ij'); a = (i*29+j).ravel(); T = np.concatenate([np.stack([a, a+29, a+30], 1), np.stack([a, a+30, a+1], 1)]); T = T if s > 0 else T[:, ::-1]
        b.add(V, np.tile([s, 0, 0.], (len(V), 1)), U, T, 1)
    for i in range(5):
        q = g.integers(4, 22); az = g.uniform(.2, 2.9); d = np.array([g.normal(0, .4), np.cos(az), np.sin(az)]); l = g.uniform(12, 60); b.tube(np.array([P[q], P[q]+d*(R[q]+l*.5), P[q]+d*(R[q]+l)+[0, 0, 4]]), [4.5, 3, 1.4], 8, 0, 50)
    print(name, b.save(name, ['Bark_Moss', 'WoodEnd']))
def stump(name, seed):
    g = np.random.default_rng(seed); b = Builder(); z = np.array([-20, -5, 0, 6, 16, 30, 44, 48]); R = np.array([62, 50, 40, 32, 27, 25, 24.5, 24]); a = np.linspace(0, 2*np.pi, 32, endpoint=False); ph = g.uniform(0, 6, 4); w = np.array([1.6, 1.4, 1.1, .7, .35, .2, .15, .15])[:, None]
    b.tube(np.stack([z*0, z*0, z], 1), R, 32, 0, 80, rough=lambda k, s: 1 + w*(.2*np.sin(5*a+ph[0]) + .1*np.sin(3*a+ph[1])) + .03*np.sin(9*a+ph[2]))
    th = np.linspace(0, 2*np.pi, 33); rr = np.linspace(0, 1, 7); edge = 24*(1 + .15*(.2*np.sin(5*th+ph[0]) + .1*np.sin(3*th+ph[1])) + .03*np.sin(9*th+ph[2])); V = np.array([[np.cos(t)*edge[j]*q, np.sin(t)*edge[j]*q, 48 + (g.normal(0, .5) if 0 < q < 1 else 0)] for q in rr for j, t in enumerate(th)]); U = np.array([[.5+.5*q*np.cos(t), .5+.5*q*np.sin(t)] for q in rr for t in th]); i, j = np.meshgrid(np.arange(6), np.arange(32), indexing='ij'); q = (i*33+j).ravel(); b.add(V, np.tile([0, 0, 1.], (len(V), 1)), U, np.concatenate([np.stack([q, q+33, q+34], 1), np.stack([q, q+34, q+1], 1)]), 1)
    print(name, b.save(name, ['Bark_Moss', 'WoodEnd']))
if __name__ == '__main__':
    for i, (n, L) in enumerate([(9, 62), (12, 78), (7, 48)]): fern(f'Fern_{"ABC"[i]}', 40+i, n, L)
    for i in range(3): tuft(f'Grass_{"ABC"[i]}', 50+i, [60, 80, 46][i], [30, 38, 22][i], .42, [.07, .12, .03], [.17, .24, .065], [15, 17, 13][i], .55)
    tuft('Reed_A', 60, 44, 135, 1.0, [.07, .11, .035], [.2, .24, .08], 17, .22, 5); tuft('Reed_B', 61, 30, 110, .9, [.07, .11, .035], [.24, .23, .09], 14, .3, 3)
    for i in range(3): litter(f'Debris_{"ABC"[i]}', 70+i)
    log('Log_A', 80, 420, 26); log('Log_B', 81, 300, 19); stump('Stump_A', 85); stump('Stump_B', 86)
