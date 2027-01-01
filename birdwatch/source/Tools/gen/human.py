"""Rebuilds a creature on real human anatomy: Epic's MetaHuman template body is bent, stretched and re-posed on to the creature's own skeleton."""
import numpy as np, math, os
from sculpt import ROOT, v3
import dna
SRC = os.environ.get('BW_SCAN', '/tmp/scan'); C = '.npz'
def rot(ax, deg): a = math.radians(deg); c, s = math.cos(a), math.sin(a); return np.array({'x': [[1, 0, 0], [0, c, -s], [0, s, c]], 'y': [[c, 0, s], [0, 1, 0], [-s, 0, c]], 'z': [[c, -s, 0], [s, c, 0], [0, 0, 1]]}[ax])
AX = np.array([[0, 0, 1], [1, 0, 0], [0, 1, 0]], float)  # DNA is x left, y up, z forward; the game is x forward, y left, z up
def tri(F): return np.array([(f[0], f[i], f[i+1]) for f in F for i in range(1, len(f)-1)])
class Human:
    def __init__(s):
        D, M = dna.load(f'{SRC}/c.dna'); q = M[0]; s.names = D['joints']; s.par = D['parent'].astype(int); n = len(s.names); G = [None]*n
        for i in range(n):
            r = D['jr'][i]; L = np.eye(4); L[:3, :3] = rot('z', r[2])@rot('y', r[1])@rot('x', r[0]); L[:3, 3] = D['jt'][i]; G[i] = L if s.par[i] == i else G[s.par[i]]@L
        s.J = {k: AX@G[i][:3, 3]/100 for i, k in enumerate(s.names)}
        P = q['P'][:, :]@AX.T/100; pl, ul, _ = q['lay']; key = pl.astype(np.int64)*1000003+ul; uq, first, inv = np.unique(key, return_index=True, return_inverse=True)
        s.pi = pl[first].astype(int); s.V = P[s.pi]; s.UV = q['UV'][ul[first]].astype(float); s.F = tri([inv[f] for f in q['F']]); W = np.zeros((len(P), n))
        for i, (w, j) in enumerate(q['W']): W[i, j] = w
        s.W0 = W; s.W = W[s.pi]; s.P = P
def parts():
    """eyes and teeth that fit the same head"""
    D, M = dna.load(f'{SRC}/f.dna'); o = {}
    for n, q in zip(D['meshes'], M):
        if n.split('_lod')[1][0] != '0': continue
        P = q['P']@AX.T/100; pl, ul, _ = q['lay']; key = pl.astype(np.int64)*1000003+ul; uq, first, inv = np.unique(key, return_index=True, return_inverse=True)
        o[n.split('_')[0]] = (P[pl[first].astype(int)], tri([inv[f] for f in q['F']]), q['UV'][ul[first]].astype(float))
    return o
def frame(a, b, pole):
    """axes along a bone: x down its length, y toward the pole"""
    x = b-a; x = x/np.linalg.norm(x); y = pole-x*(pole@x); y /= np.linalg.norm(y); return np.stack([x, y, np.cross(x, y)], 1)
def move(h0, t0, p0, h1, t1, p1, girth, stretch=None):
    """the affine move that lays one bone segment over another; returns (matrix, offset)"""
    A, B = frame(h0, t0, v3(*p0)), frame(h1, t1, v3(*p1)); g = girth if hasattr(girth, '__len__') else (girth, girth); k = stretch if stretch else np.linalg.norm(t1-h1)/np.linalg.norm(t0-h0); M = B@np.diag([k, *g])@A.T; return M, h1-M@h0

sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
KEYS = ['pelvis']+['spine_0%d' % i for i in range(1, 6)]+['neck_01', 'neck_02', 'head']+[k+'_'+s for s in 'lr' for k in ['clavicle', 'upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot', 'ball']+[f+'_0%d' % i for f in ('thumb', 'index', 'middle', 'ring', 'pinky') for i in (1, 2, 3)]]
FING = ('index', 'middle', 'ring', 'pinky', 'thumb')
def grouped(H):
    """the 342 template joints folded down to the ones that matter"""
    ix = {k: i for i, k in enumerate(KEYS)}; G = np.zeros((len(H.V), len(KEYS)))
    for i, n in enumerate(H.names):
        j = i
        while H.names[j] not in ix and H.par[j] != j: j = H.par[j]
        G[:, ix.get(H.names[j], 0)] += H.W[:, i]
    return G/G.sum(1, keepdims=True)
def neighbours(F, n):
    from scipy.sparse import coo_matrix
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); A = coo_matrix((np.ones(len(e)*2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (n, n)).tocsr(); A.data[:] = 1; return A
class Body:
    """working copy: sculpt in the human's own pose, then lay it on the creature's bones"""
    def __init__(s): s.H = Human(); s.V = s.H.V.copy(); s.F = s.H.F; s.UV = s.H.UV; s.G = grouped(s.H); s.J = dict(s.H.J); s.T = {}; s.P = parts(); s.head = s.UV[:, 0] < 1
    def weld(s, X):
        """seam copies of a point stay together"""
        n = s.H.pi.max()+1; a = np.zeros((n, X.shape[1])); np.add.at(a, s.H.pi, X); return (a/np.bincount(s.H.pi, minlength=n)[:, None])[s.H.pi]
    def smooth(s, V, w, it=6, k=.5):
        Fp = s.H.pi[s.F]; n = s.H.pi.max()+1; A = neighbours(Fp, n); d = np.asarray(A.sum(1)).ravel().clip(1); X = np.zeros((n, 3)); X[s.H.pi] = V; q = np.zeros(n); q[s.H.pi] = w
        for _ in range(it): X = X+(A@X/d[:, None]-X)*k*q[:, None]
        return X[s.H.pi]
    def normals(s, V):
        Fp = s.H.pi[s.F]; n = s.H.pi.max()+1; X = np.zeros((n, 3)); X[s.H.pi] = V; f = np.cross(X[Fp[:, 1]]-X[Fp[:, 0]], X[Fp[:, 2]]-X[Fp[:, 0]]); N = np.zeros((n, 3)); [np.add.at(N, Fp[:, i], f) for i in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True)+1e-12; return N[s.H.pi]
    def bump(s, c, r, d):
        """push the points near c by the vector d, mirrored"""
        for m in (1, -1):
            q = (s.V-v3(c[0], c[1]*m, c[2]))/v3(*(r if hasattr(r, '__len__') else (r, r, r))); w = np.exp(-(q**2).sum(1)*1.6)[:, None]; s.V = s.V+w*v3(d[0], d[1]*m, d[2])
            if c[1] == 0: break
    def grow(s, c, r, k, parts=()):
        """scale the points near c about c"""
        for m in (1, -1):
            o = v3(c[0], c[1]*m, c[2]); f = lambda V: V+np.exp(-(((V-o)/r)**2).sum(1)*1.6)[:, None]*(V-o)*(v3(*k)-1); s.V = f(s.V)
            for p in parts: s.P[p] = (f(s.P[p][0]), *s.P[p][1:])
            if c[1] == 0: break
    def jaw(s, deg, pivot=(.012, 0, 1.452), line=1.4225, corner=.030):
        """open the mouth: everything under the lip line swings about the jaw hinge"""
        def w(V, uv=None):
            side = np.clip((np.abs(V[:, 1])-corner)/.03, 0, 1); soft = .0012+.030*side; k = np.clip(.5+(line-V[:, 2])/soft/2, 0, 1); back = sm(-.005, .035, V[:, 0]); return k*back*sm(1.330, 1.385, V[:, 2]+.25*(V[:, 0]-.05).clip(-.1, .0))
        k = w(s.V); u, v = s.UV[:, 0], s.UV[:, 1]; t = np.clip(np.abs(u-.5)/.089, 0, 1.6); open_ = np.sqrt(np.clip(1-t**2, 0, 1)); skin = s.head & (v < .90); below = np.clip((.4163-v)/.085, 0, 1); near = np.exp(-((t/1.35)**4)); low = open_+(1-open_)*sm(0, 1, below); k = np.where(skin, np.where(v < .4163, low*near+k*(1-near), (1-np.clip((v-.4163)/.05, 0, 1))*0+k*(1-near)*(v < .47)), k*np.sqrt(np.clip(1-(s.V[:, 1]/(corner*1.25))**2, .0, 1))); s.jw = np.where(s.head, k, 0); P = v3(*pivot)
        def turn(V, k): a = np.radians(deg)*k; q = V-P; return P+np.stack([np.cos(a)*q[:, 0]+np.sin(a)*q[:, 2], q[:, 1], -np.sin(a)*q[:, 0]+np.cos(a)*q[:, 2]], 1)
        s.V = turn(s.V, s.jw)
        for p in ('teeth',): V, Ft, Ut = s.P[p]; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; key = np.unique(np.round(V*1e5).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); e = key[Ft]; nk = key.max()+1; _, lb = connected_components(coo_matrix((np.ones(len(e)*2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 2]])), (nk, nk)), directed=False); lb = lb[key]; mz = np.bincount(lb, V[:, 2])/np.bincount(lb).clip(1); s.tj = (mz[lb] < line).astype(float); s.P[p] = (turn(V, s.tj), Ft, Ut)
    def lay(s, key, h1, t1, p0, p1, girth=1., tail=None, stretch=None, t0=None):
        t0 = s.J[tail] if t0 is None else v3(*t0); s.T[key] = move(s.J[key], t0, p0, v3(*h1), v3(*t1), v3(*p1), girth, stretch)
    def hand(s, S, wr, fwd, up, k=1.2, fing=1.4, girth=.9, curl=0., spread=1.):
        J = s.J; h = J['hand_'+S]; mid = J['middle_01_'+S]; back = np.cross(mid-h, J['index_01_'+S]-J['pinky_01_'+S]); back = back if (back[0]*0+back@v3(0, 1 if S == 'l' else -1, .6)) > 0 else -back
        A, B = frame(h, mid, back), frame(v3(0, 0, 0), v3(*fwd), v3(*up)); M = k*B@A.T; o = v3(*wr)-M@h; s.T['hand_'+S] = (M, o); R = B@A.T; Rb = R@(back/np.linalg.norm(back))
        for f in FING:
            js = [J[f'{f}_0{i}_{S}'] for i in (1, 2, 3)]; js.append(js[2]+(js[2]-js[1])*.95); q = M@js[0]+o; fk = fing if f != 'thumb' else 1+(fing-1)*.5
            for i in range(3):
                d = R@(js[i+1]-js[i]); ln = np.linalg.norm(d)*k*fk; d = d/np.linalg.norm(d)-Rb*curl*(i-.6); d /= np.linalg.norm(d); s.T[f'{f}_0{i+1}_{S}'] = move(js[i], js[i+1], back, q, q+d*ln, Rb, k*girth); q = q+d*ln
            s.tip = getattr(s, 'tip', {}); s.tip[f+S] = (q, d)
    def pose(s):
        V = np.zeros_like(s.V); 
        for i, k in enumerate(KEYS):
            w = s.G[:, i]
            if w.max() <= 0: continue
            M, o = s.T[k]; V += w[:, None]*(s.V@M.T+o)
        s.U = s.V; s.V = V; M, o = s.T['head']; s.P = {k: (p[0]@M.T+o, *p[1:]) for k, p in s.P.items()}; s.hm = (M, o); return s
