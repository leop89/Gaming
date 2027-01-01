"""Vesper: a moth that learned to hunt. Silk, ivory ruff, and wings that stare back."""
from kit import *
FUR, FACE, HAND, SILK, SASH, IVORY, GOLD, DARK = range(8); WING, WING2, RIB, ANT, EYE, LID, RUFF, HAIR, CLAW, CLOTH, GEM, FANG = range(20, 32)
PAL = {FUR: '#5a3f73', FACE: '#eadff0', HAND: '#2a1b3d', SILK: '#2f2452', SASH: '#c22a6b', IVORY: '#efe3ef', GOLD: '#e0a94a', DARK: '#1a0f26', WING: '#a987c9', WING2: '#7a4fa3', RIB: '#2a1b3d', ANT: '#efe3ef', LID: '#150a20', CLAW: '#f6ecff', CLOTH: '#c22a6b', GEM: '#ff5bd0', FANG: '#ffffff'}
RIG = dict(hips=[0, .78, 0], chest=[0, 1.08, 0], neck=[0, 1.3, .02], sh=[.18, 1.18, .03], arm=[.29, .29], armDir=[1, -.9, .1], hip=[.1, .74, 0], leg=[.34, .33], ankle=.07, tail=[[0, .75, -.12], [0, .6, -.26]], ex=[.07, 1.16, -.16], exOn=1, jaw=[0, 1.43, .08])
def curve(p, k=6):
    P = np.asarray(p, float); x = np.linspace(0, len(P) - 1, (len(P) - 1) * k + 1); i = np.minimum(x.astype(int), len(P) - 2); f = (x - i)[:, None]; E = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); a, b, c, d = E[i], E[i + 1], E[i + 2], E[i + 3]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)
TOP = [(.1, 1.24), (.42, 1.72), (.8, 2.06), (1.16, 2.12), (1.24, 1.9), (1.1, 1.66), (1.06, 1.46), (.86, 1.3), (.56, 1.14), (.12, 1.1)]; LOW = [(.12, 1.12), (.56, 1.14), (.84, .98), (.86, .74), (.72, .56), (.74, .36), (.56, .4), (.44, .58), (.26, .74), (.1, 1.02)]
def wing(pt, rim, mat, z0, sc):
    R = curve(rim); K = 9; n = len(R)
    for z in (1, -1):
        o = np.array([.06, 1.16]); vs, us = [], []
        for f in (1, -1):
            for k in range(K + 1):
                t = k / K; q = o + (R - o) * t; sca = 1 + (.03 * np.abs(np.sin(np.arange(n) * 1.05)) if k == K else 0); q = o + (q - o) * np.reshape(sca, (-1, 1)) if k == K else q; zz = z0 - np.hypot(*(q - o).T) * .22 + .05 * np.sin(np.linspace(0, np.pi * 5, n)) * t; vs += [(x * z, y, w + f * .004 * (1 - .8 * t)) for (x, y), w in zip(q, zz)]; us += [(t, w) for w in np.linspace(-1, 1, n)]
        fs = []; m = (K + 1) * n
        for s in (0, 1):
            for k in range(K):
                for j in range(n - 1): a = s * m + k * n + j; q = (a, a + 1, a + n + 1, a + n); fs.append(q if (s == 0) == (z < 0) else q[::-1])
        for j in range(n - 1): a = K * n + j; q = (a, a + 1, a + m + 1, a + m); fs.append(q if z < 0 else q[::-1])
        pt.add(vs, fs, BONE['exL'] if z > 0 else BONE['exR'], mat, us)
FLEX = {WING: .22, WING2: .22, HAIR: .8, CLOTH: .9, RUFF: .25, ANT: .15}  # how freely each material trails behind a movement
def shapes():
    r, B = RIG, BONE; u = .86; P, A = anatomy(r, u, .84, FUR, FUR, HAND); pt = Parts(); rng = np.random.default_rng(4); sh, el, wr, d, out = A['sh'], A['el'], A['wr'], A['d'], A['out']
    P += [ball(B['head'], (0, 1.475, .0), (.122, .128, .13), FUR, .03), cap(B['head'], (0, 1.28, .02), (0, 1.4, .01), .055, .055, FUR, .03), ball(B['head'], (0, 1.462, .045), (.1, .112, .105), FACE, .004), cap(B['head'], (0, 1.45, .1), (0, 1.405, .135), .05, .03, FACE, .02), ball(B['jaw'], (0, 1.378, .1), (.036, .022, .045), FACE, .01), ball(B['head'], (0, 1.4, .155), (.03, .004, .03), FACE, -.003), ball(B['head'], (0, 1.43, .152), (.01, .009, .01), FACE, .01)]
    P += both(ball(B['head'], (.062, 1.43, .1), (.034, .03, .035), FACE, .012), ball(B['head'], (.052, 1.492, .135), (.042, .034, .03), FACE, -.012, -.1, -.5), ball(B['chest'], (.068, 1.12, .105), (.066, .062, .06), SILK, .014))
    # bodice, high collar, sash, layered hip silk
    P += [ball(B['chest'], (0, 1.09, .012), (.158, .15, .128), SILK, .02), cap(B['hips'], (0, .84, .005), (0, .98, .01), .118, .12, SILK, .03), ball(B['chest'], (0, 1.115, .165), (.018, .05, .02), GOLD, .003)]; P += belt(.83, .15, .125, SASH, .9, 3)
    T, e = trousers(r, SILK, .09, .07, .7, .8, .15, .064, .05); P += T
    for s, L in ((.0, .46), (.13, .38), (-.13, .38)): t = np.linspace(0, 1, 7); pt.ribbon([(s * (1 + .5 * x), .82 - L * x, .14 - abs(s) * .3 + .05 * np.sin(x * 3)) for x in t], .06 + .035 * t, (1, 0, -s * 2), 0, CLOTH, n=7)
    for a in (2.2, 3.14, 4.1): t = np.linspace(0, 1, 7); pt.ribbon([(np.sin(a) * (.14 + .07 * x), .82 - .5 * x, np.cos(a) * (.12 + .14 * x)) for x in t], .07 + .05 * t, (np.cos(a), 0, -np.sin(a)), 0, CLOTH, n=7)
    P += hand(wr, d, .1, B['faL'], HAND, pt, CLAW, 1.05, .55); P += rings(el, d, (.06, .08, .22, .24), .046, GOLD, B['faL'], .008, 1, 0)
    hx = .1; P += both(cap(B['ftL'], (hx, .09, -.02), (hx, .04, .06), .036, .036, HAND, .02), cap(B['ftL'], (hx, .035, .05), (hx, .024, .15), .036, .02, HAND, .012), ball(B['ftL'], (hx, .035, -.045), (.03, .034, .032), HAND, .015), ball(B['shL'], (hx, .4, .055), (.035, .05, .02), GOLD, .003))
    wing(pt, TOP, WING, -.15, 1); wing(pt, LOW, WING2, -.11, 1)
    for z in (1, -1):
        bn = B['exL'] if z > 0 else B['exR']
        for tip, w in (((1.15, 2.1), .02), ((1.08, 1.6), .012), ((.84, .9), .013), ((.73, .4), .011)): L = np.hypot(tip[0], tip[1] - 1.16); pt.tube([(.05 * z, 1.16, -.13), (tip[0] * .5 * z, 1.16 + (tip[1] - 1.16) * .56, -.13 - L * .11), (tip[0] * z, tip[1], -.13 - L * .2)], [w * 1.3, w, .001], bn, RIB, n=7, soft=3)
        # antennae like combs, sweeping back
        A0 = [(.045 * z, 1.575, .06), (.12 * z, 1.7, .1), (.25 * z, 1.79, .06), (.38 * z, 1.8, -.03)]; C = curve(A0, 7); pt.tube(C, np.linspace(.0085, .002, len(C)), 2, RIB, n=6)
        for k in range(2, len(C) - 1):
            t = k / len(C); L = .1 * np.sin(np.pi * min(1, t * 1.02)) + .012; dr = norm(C[k + 1] - C[k - 1]); up = norm(np.cross(dr, (0, 0, 1)) * z); [pt.spike(C[k], up * q + dr * .5, L, .0068, 2, ANT, bend=(0, 0, -.2), flat=.5, K=4, n=5) for q in (1, -1)]
        for k in range(3): pt.spike((.02 * z + k * .012 * z, 1.4 - k * .002, .14 - k * .014), (.05 * z, -1, .1), .034 - k * .012, .006, 2, FANG, bend=(0, 0, 0), K=4)
    eye(pt, (.055, 1.49, .112), (.5, .06, 1), (.044, .03), .5, EYE, LID, lidk=.85)
    def ring(n, y, rx, rz, cz, L, w, down, fan, mat, bn=1, span=np.pi):
        for i in range(n): a = (i + .5 * (n % 2)) / n * 2 * np.pi; o = np.array([np.sin(a), 0, np.cos(a)]); pt.spike((o[0] * rx, y + .02 * np.cos(a) * -1, o[2] * rz + cz), (o[0] * fan, -down, o[2] * fan), L * (1 + rng.normal() * .1), w, bn, mat, bend=(0, -.3, 0), flat=.55)
    ring(20, 1.215, .15, .115, .01, .15, .034, .75, 1, RUFF); ring(18, 1.255, .125, .1, .01, .15, .034, .25, 1, RUFF); ring(15, 1.295, .1, .085, .015, .13, .03, -.25, 1, RUFF)
    for k in range(13): x = (k - 6) / 6; pt.spike((x * .1, 1.575 - abs(x) * .07, -.02 + .05 * (1 - abs(x))), (x * .7, .32 - abs(x) * .5, -1), .5 - .16 * abs(x), .04, 2, HAIR, bend=(0, -.5, 0), flat=.6, K=8)
    for k in range(5): x = (k - 2) / 2; pt.spike((x * .05, 1.58 - abs(x) * .012, .085), (x * .8, .25, -.3), .13, .022, 2, HAIR, bend=(0, -.2, -.6), flat=.6)
    pt.blob((0, 1.195, .16), (.022, .028, .014), 1, GEM, seg=12)
    return P, pt
def paint(P, N, mat, info, part=None):
    c, sh, ink, gl = base(P, N, mat, info, part, PAL, {RUFF: ('#b89ac9', '#efe3ef', '#ffffff', .5, .5), HAIR: ('#33204f', '#5b3a86', '#d977d0', .72, .55), ANT: ('#cdb6d8', '#f4eaf6', '#ffffff', .6, .2)}, {GOLD: .95, HAND: .5, SILK: .55, CLAW: .9, FANG: .9, GEM: .6}, {EYE: dict(iris='#ff3fc0', rim='#8a1bb0', top='#b01fa8', slit=.16, ground='#240a38')}, (), (CLOTH,), '#f2c35a'); a = np.abs(P[:, 0])
    if part is None:
        f = mat == FACE; m = f & (np.hypot((a - .056) * .9, P[:, 1] - 1.487) < .05) & (P[:, 2] > .04); c[m] = lin('#8c5fb5'); m = f & (a < .006 + .01 * np.clip((P[:, 1] - 1.52) * 14, 0, 1)) & (P[:, 1] > 1.5); c[m] = lin('#c22a6b'); m = f & (np.abs(P[:, 1] - 1.4) < .0035) & (a < .034) & (P[:, 2] > .1); ink[m] = 1
        m = (mat == SILK) & (np.abs(np.sin(P[:, 1] * 46 + np.cos(a * 46))) > .965); c[m] = lin('#6a4fa0'); m = (mat == FUR) & (np.sin(P[:, 1] * 80 + noise(P * 12) * 3) > .7); c[m] = lin('#3f2a57')
    else:
        u, w = part[:, 0], part[:, 1]
        for k, hub, cols, sz in ((WING, (.86, 1.74), ('#4b2c77', '#b28fd6', '#efe0f7'), .17), (WING2, (.63, .8), ('#3a1f63', '#8d5bbb', '#e3b6e6'), .125)):
            m = mat == k
            if not m.any(): continue
            p = P[m]; x, y = np.abs(p[:, 0]), p[:, 1]; t = u[m]; ang = np.arctan2(y - 1.16, x - .06); band = t + .035 * np.sin(ang * 26) + .02 * np.sin(ang * 61); g = np.where((band < .42)[:, None], lin(cols[0]), np.where((band < .8)[:, None], lin(cols[1]), lin(cols[2]))); g = np.where(((band > .78) & (band < .83))[:, None], lin('#2a1b3d'), g); g = np.where((band > .955)[:, None], lin('#2a1b3d'), g); dots = (np.abs(t - .89) < .022) & (np.sin(ang * 34) > .55); g[dots] = lin('#c22a6b'); v = np.abs(np.sin(ang * 11 + np.sin(t * 5) * .5)); ln = (v < .05 / (t + .25)) & (t > .1) & (t < .78); g[ln] *= .55
            d = np.hypot(x - hub[0], (y - hub[1]) * 1.02) / sz; 
            for rr, cc in ((1., '#1a0f26'), (.82, '#f2c35a'), (.66, '#1a0f26'), (.5, '#ff4fb8'), (.27, '#1a0f26')): g[d < rr] = lin(cc)
            hi = np.hypot(x - hub[0] - sz * .2, y - hub[1] - sz * .24) < sz * .11; g[hi] = 1; c[m] = g; q = np.zeros(m.sum()); q[(d < .5) & (d > .27)] = .35; q[hi] = .8; gl[m] = q; ink[m] = 0
        m = mat == GEM; gl[m] = .6
    return c, sh, ink, gl
