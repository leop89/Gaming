"""Lightning: a stepped leader that forks on its way down. Each branch is three crossed ribbons, hot in the middle. Foot at 0,0,0, cm."""
import numpy as np, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from bwm import Builder
def path(g, a, b, rough, n=7):
    P = np.array([a, b], float)
    for i in range(n): m = (P[1:]+P[:-1])/2; L = np.linalg.norm(P[1:]-P[:-1], axis=1)[:, None]; m += g.normal(0, 1, m.shape)*L*rough; Q = np.empty((len(P)+len(m), 3)); Q[::2], Q[1::2] = P, m; P = Q
    return P
def ribbon(b, P, w):
    w = np.broadcast_to(w, len(P)); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True)+1e-9
    for k in range(3):
        r = np.array([np.cos(k*1.047), np.sin(k*1.047), .1]); s = np.cross(D, r); s /= np.linalg.norm(s, axis=1, keepdims=True)+1e-9
        for hw, al in ((1., 1.), (4.5, .16)):  # the channel and its glow
            V = np.stack([P-s*w[:, None]*hw, P, P+s*w[:, None]*hw], 1); C = np.ones(V.shape[:2]+(4,)); C[..., 3] = np.array([0, al, 0]); I = np.arange(len(P)*3).reshape(-1, 3); o = I[:-1, :-1].ravel(); b.add(V.reshape(-1, 3), np.tile([0, 0, 1.], (len(P)*3, 1)), np.zeros((len(P)*3, 2)), np.concatenate([np.stack([o, o+1, o+4], 1), np.stack([o, o+4, o+3], 1)]), 0, C.reshape(-1, 4))
def bolt(name, seed, h, w, forks):
    g = np.random.default_rng(seed); b = Builder(); top = np.array([*g.normal(0, h*.14, 2), h]); M = path(g, top, (0, 0, 0), .115, 8); ribbon(b, M, w)
    for _ in range(forks):
        i = int(g.uniform(.05, .75)*len(M)); a = M[i]; L = a[2]*g.uniform(.25, .75); e = a+np.array([*g.normal(0, .55, 2), -1])*L; Q = path(g, a, e, .13, 6); ribbon(b, Q, w*.42*np.linspace(1, .15, len(Q)))
        for _ in range(g.integers(0, 3)): j = int(g.uniform(.2, .8)*len(Q)); R = path(g, Q[j], Q[j]+np.array([*g.normal(0, .6, 2), -1])*L*.35, .14, 5); ribbon(b, R, w*.2*np.linspace(1, .1, len(R)))
    print(name, b.save(name, ['Bolt']))
if __name__ == '__main__': bolt('Bolt_A', 1, 42000, 55, 9); bolt('Bolt_B', 5, 42000, 48, 13); bolt('Bolt_Near', 9, 30000, 2.6, 8)
