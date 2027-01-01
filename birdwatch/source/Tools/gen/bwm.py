"""Tiny mesh format shared with the Unreal import script (see Tools/build_assets.py)."""
import numpy as np, json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
def write(name, V, N, UV, C, T, M, mats, extra=None):
    """V,N (n,3) cm in Unreal axes; UV (n,2); C (n,4); T (m,3) already wound for Unreal; M (m,) material index"""
    V = np.asarray(V, '<f4'); n = len(V)
    N = np.asarray(N, '<f4'); N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    UV = np.asarray(UV, '<f4'); C = np.ones((n, 4), '<f4') if C is None else np.asarray(C, '<f4'); T = np.asarray(T, '<i4'); M = np.asarray(M, '<i4')
    o = np.argsort(M, kind='stable'); T, M = T[o], M[o]
    h = json.dumps(dict(n=n, t=len(T), mats=mats, counts=[int((M == i).sum()) for i in range(len(mats))], **(extra or {}))).encode()
    os.makedirs(f'{ROOT}/RawAssets/mesh', exist_ok=True)
    with open(f'{ROOT}/RawAssets/mesh/{name}.bwm', 'wb') as f:
        f.write(len(h).to_bytes(4, 'little')); f.write(h)
        for a in (V, N.astype('<f4'), UV, C, T): f.write(a.tobytes())
    return n, len(T)
class Builder:
    """Collects parts in ordinary right-handed winding, writes them for Unreal."""
    def __init__(s): s.V, s.N, s.U, s.C, s.T, s.M, s.n = [], [], [], [], [], [], 0
    def add(s, V, N, U, T, mat=0, C=None):
        V = np.asarray(V, float); s.V.append(V); s.N.append(np.asarray(N, float)); s.U.append(np.asarray(U, float))
        s.C.append(np.ones((len(V), 4)) if C is None else np.asarray(C, float)); T = np.asarray(T)
        s.T.append(T + s.n); s.M.append(np.full(len(T), mat)); s.n += len(V)
    def tube(s, P, R, seg=10, mat=0, vscale=100., uoff=0., C=None, rough=None, urep=None):
        P = np.asarray(P, float); R = np.asarray(R, float); k = len(P); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True) + 1e-9
        ref = np.array([0, 0, 1.]) if abs(D[0, 2]) < .9 else np.array([1., 0, 0]); A = np.cross(ref, D[0]); A /= np.linalg.norm(A); As = []
        for i in range(k): A = A - D[i] * (A @ D[i]); A /= np.linalg.norm(A) + 1e-9; As.append(A.copy())
        As = np.array(As); B = np.cross(D, As); th = np.linspace(0, 2*np.pi, seg + 1); ca, sa = np.cos(th), np.sin(th)
        rad = R[:, None] * np.ones(seg + 1); 
        if rough is not None: rr = rough(k, seg); rad *= np.concatenate([rr, rr[:, :1]], 1)
        nrm = As[:, None] * ca[None, :, None] + B[:, None] * sa[None, :, None]; V = P[:, None] + nrm * rad[..., None]
        L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); ur = urep or max(1, round(2*np.pi*R.max()/vscale))
        U = np.stack([np.tile(th/(2*np.pi)*ur + uoff, (k, 1)), np.tile((-L/vscale)[:, None], (1, seg + 1))], -1)
        i, j = np.meshgrid(np.arange(k-1), np.arange(seg), indexing='ij'); a = (i*(seg+1)+j).ravel(); b = a+1; c = a+seg+1; d = c+1
        s.add(V.reshape(-1, 3), nrm.reshape(-1, 3), U.reshape(-1, 2), np.concatenate([np.stack([a, b, d], 1), np.stack([a, d, c], 1)]), mat, None if C is None else np.tile(C, (k*(seg+1), 1)))
    def save(s, name, mats, extra=None):
        T = np.concatenate(s.T)[:, [0, 2, 1]]
        return write(name, np.concatenate(s.V), np.concatenate(s.N), np.concatenate(s.U), np.concatenate(s.C), T, np.concatenate(s.M), mats, extra)
