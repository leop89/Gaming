"""Grows the trees. Trunks and boughs are meshes; needles and leaves are placements of Unreal's scanned twigs."""
import numpy as np, json, sys, os
sys.path.insert(0, os.path.dirname(__file__)); from bwm import Builder, ROOT
def rnd_rough(rng, amt): 
    def f(k, seg):
        a = np.linspace(0, 2*np.pi, seg, endpoint=False); y = np.linspace(0, 1, k)[:, None]; o = np.ones((k, seg))
        for m in (2, 3, 5): o += amt/m*np.sin(m*a + rng.uniform(0, 6) + y*rng.uniform(-3, 3))
        return o
    return f
def quat_z(d, roll):
    """rotation that takes +Z to d, then rolls about d. returned as 3x3 columns"""
    d = d/np.linalg.norm(d); r = np.array([1., 0, 0]) if abs(d[0]) < .9 else np.array([0, 1., 0]); x = np.cross(r, d); x /= np.linalg.norm(x); y = np.cross(d, x)
    c, s = np.cos(roll), np.sin(roll); return np.stack([x*c + y*s, -x*s + y*c, d], 1)
def m2q(m):
    from scipy.spatial.transform import Rotation; return Rotation.from_matrix(m).as_quat()
class Tree:
    def __init__(s, seed): s.rng = np.random.default_rng(seed); s.b = Builder(); s.tw = []
    def twig(s, p, d, kind, scale, roll=None):
        q = m2q(quat_z(d, s.rng.uniform(0, 6.28) if roll is None else roll)); s.tw.append([kind]+[round(float(v), 3) for v in p]+[round(float(v), 4) for v in q]+[round(float(scale), 3)])
    def save(s, name, mats, twigs):
        json.dump(dict(twigs=twigs, inst=s.tw), open(f'{ROOT}/RawAssets/mesh/{name}.twigs.json', 'w'), separators=(',', ':')); r = s.b.save(name, mats); print(name, r, 'twigs', len(s.tw))
def bough(rng, p0, d, L, droop, lift, n=7):
    P = [np.array(p0, float)]; d = np.array(d, float)
    for i in range(n):
        t = i/n; d = d + np.array([0, 0, -droop*(1-t) + lift*t])/n*2 + rng.normal(0, .06, 3); d /= np.linalg.norm(d); P.append(P[-1] + d*L/n)
    return np.array(P)
def pine(name, seed, H, r0, start, wide, dead):
    t = Tree(seed); g = t.rng; k = 22; z = np.linspace(-25, H, k); f = np.clip(z/H, 0, 1)
    lean = g.normal(0, .012, 2); P = np.stack([lean[0]*z + 9*np.sin(z/H*3 + g.uniform(0, 6))*f, lean[1]*z + 9*np.sin(z/H*2.6 + g.uniform(0, 6))*f, z], 1)
    R = r0*(1-f)**.82 + 1.2 + r0*.55*np.exp(-np.maximum(z, 0)/38); t.b.tube(P, R, 18, 0, 110, rough=rnd_rough(g, .09))
    at = lambda q: np.array([np.interp(q, z, P[:, i]) for i in range(3)])
    q = start*H*.35; ga = g.uniform(0, 6)
    while q < H*.985:
        u = q/H; live = u > start
        prof = wide*np.clip((1-u)/(1-start), 0, 1)**.72*np.clip((u-start)/.1 + .45, 0, 1) if live else wide*.28
        cnt = g.integers(4, 6) if live else g.integers(0, 3)
        for c in range(cnt):
            ga += 2.399; L = max(16, prof*g.uniform(.72, 1.12)); el = .15 + .75*u**2 + g.normal(0, .06); d = np.array([np.cos(ga)*np.cos(el), np.sin(ga)*np.cos(el), np.sin(el)])
            B = bough(g, at(q + g.uniform(-9, 9)), d, L, .42*(1-u*.6) if live else .5, .34 if live else .05); rb = max(.55, L*.0125)
            t.b.tube(B, np.linspace(rb, .32, len(B)), 6, 0, 60)
            if not live or g.random() < dead: continue
            seglen = 27; m = max(3, int(L/seglen))
            for i in range(m):
                w = (i+.9)/m; w = .16 + .84*w; pp = np.array([np.interp(w, np.linspace(0, 1, len(B)), B[:, a]) for a in range(3)]); dd = B[min(int(w*(len(B)-1))+1, len(B)-1)] - B[int(w*(len(B)-1.001))]; dd /= np.linalg.norm(dd)
                side = np.cross(dd, [0, 0, 1]); side /= np.linalg.norm(side) + 1e-9; lat = L*.36*(1-w)**.8 + 12
                for sg in (-1, 1):
                    sd = dd*.72 + side*sg*.85 + np.array([0, 0, g.normal(-.05, .12)]); sd /= np.linalg.norm(sd); ns = max(1, int(lat/44))
                    if lat > 24: t.b.tube(np.array([pp, pp+sd*lat*.55, pp+sd*lat*.95 + [0, 0, -2]]), [rb*.42, rb*.3, .22], 4, 0, 50)
                    for j in range(ns):
                        a = (j+.35)/ns; t.twig(pp + sd*lat*a*.92, sd + g.normal(0, .22, 3) + [0, 0, .1], 0 if g.random() < .8 else 1, g.uniform(2.5, 3.3))
            t.twig(B[-1], B[-1]-B[-2], 0, g.uniform(2.2, 2.8))
        q += H*(.034 if live else .05)*g.uniform(.75, 1.2)
    t.twig(P[-1], [0, 0, 1], 0, 1.5); t.save(name, ['Bark_Pine'], ['Conifer_Twig_01', 'Conifer_Twig_02'])
def leaf(name, seed, H, r0, start, spread, twigs, tscale=1.35, leafy=1.):
    t = Tree(seed); g = t.rng
    def grow(p, d, L, r, lvl):
        n = 7 if lvl == 0 else 5; P = [p]; dd = d/np.linalg.norm(d)
        for i in range(n): dd = dd + g.normal(0, .05 if lvl == 0 else .13, 3) + np.array([0, 0, .05*lvl]); dd /= np.linalg.norm(dd); P.append(P[-1] + dd*L/n)
        P = np.array(P); r1 = r*(.42 if lvl == 0 else .34); R = np.linspace(r, r1, len(P))
        if lvl == 0: R = R + r*.6*np.exp(-np.linspace(0, L, len(P))/30)
        t.b.tube(P, np.maximum(R, .28), [16, 9, 6, 5][min(lvl, 3)], 0, [110, 90, 60, 50][min(lvl, 3)], rough=rnd_rough(g, .08) if lvl == 0 else None)
        if lvl >= 3 or L < 45:
            for w in np.linspace(.25, 1, max(2, int(L/16*leafy))):
                pp = np.array([np.interp(w, np.linspace(0, 1, len(P)), P[:, a]) for a in range(3)]); o = g.normal(0, .55, 3) + dd*.8 + [0, 0, .15]; t.twig(pp, o, int(g.integers(0, twigs)), tscale*g.uniform(.8, 1.2))
            return
        m = [int(g.integers(9, 12)), int(g.integers(5, 7)), int(g.integers(3, 5))][lvl]; az = g.uniform(0, 6)
        for i in range(m):
            w = (start if lvl == 0 else .28) + (1-(start if lvl == 0 else .28))*(i+.5)/m; az += 2.399 + g.normal(0, .25); pp = np.array([np.interp(w, np.linspace(0, 1, len(P)), P[:, a]) for a in range(3)]); ax = P[min(int(w*n)+1, n)] - P[int(w*n*.999)]; ax /= np.linalg.norm(ax)
            u = np.cross(ax, [.3, .9, .1]); u /= np.linalg.norm(u); v = np.cross(ax, u); out = u*np.cos(az) + v*np.sin(az); an = [1.05-.45*w, .85, .8][lvl]*spread
            grow(pp, ax*np.cos(an) + out*np.sin(an), L*[.46*(1.15-.55*w), .56, .6][lvl]*g.uniform(.8, 1.15), np.interp(w, [0, 1], [r, r1])*[.46, .55, .6][lvl], lvl+1)
        if lvl: t.twig(P[-1], dd, 0, tscale)
    grow(np.array([0., 0, -20]), np.array([g.normal(0, .04), g.normal(0, .04), 1]), H*.86, r0, 0)
    t.save(name, ['Bark_Leaf'], [f'Leaf_Twig_0{i+1}' for i in range(5)])
if __name__ == '__main__':
    pine('Pine_A', 11, 2150, 25, .26, 330, .05); pine('Pine_B', 12, 1800, 21, .36, 280, .1); pine('Pine_C', 13, 2450, 30, .42, 340, .12); pine('Pine_D', 14, 1350, 15, .12, 270, .03)
    leaf('Leaf_A', 21, 1500, 21, .3, 1.0, 5, 1.55); leaf('Leaf_B', 22, 1250, 16, .34, .9, 5, 1.5); leaf('Leaf_C', 25, 1720, 26, .4, 1.05, 5, 1.6)
    leaf('Sapling_A', 31, 330, 2.6, .25, .9, 5, 1.0, .8); leaf('Sapling_B', 32, 240, 2.0, .2, 1., 5, .95, .8); pine('Sapling_P', 33, 260, 3.2, .06, 78, 0)
