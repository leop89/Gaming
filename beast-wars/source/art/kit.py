"""Clothes, faces and paint shared by the beasts."""
from body import *
lin = lambda h: np.array([((int(h[i:i + 2], 16) / 255) + .055) / 1.055 for i in (1, 3, 5)]) ** 2.4
def side(z, p): return (p[0] * z, p[1], p[2])
def bone_of(z, b): return b if z > 0 else MIR.get(b, b)
def trousers(r, mat, rt=.118, kn=.108, hem=.55, u=1., seat=.19, flare=.118, tuck=.07):
    B = BONE; hx, hy, _ = r['hip']; k = hy - r['leg'][0]; an = k - r['leg'][1]; e = k - r['leg'][1] * hem; P = [ball(B['hips'], (0, hy + .03 * u, 0), (max(seat, hx + rt * .7) , .13 * u, rt * 1.28), mat, .03 * u)]
    P += both(cap(B['thL'], (hx, hy, 0), (hx + .012, k + .03, .005), rt, kn, mat, .012 * u), cap(B['shL'], (hx + .012, k, 0), (hx + .01, e + .05 * u, -.01), kn + .004, flare, mat, .03 * u), cap(B['shL'], (hx + .008, e + .05 * u, -.01), (hx, e - .02 * u, 0), flare * .96, tuck, mat, .012 * u)); P += [ball(B['hips'], (0, (hy + e) / 2 - .04 * u, 0), (.014 * u, (hy - e) * .55, rt * 2), mat, -.018 * u)]
    for i in range(9): a = i * .7 + .2; c, s = np.cos(a), np.sin(a); c2, s2 = np.cos(a + .5), np.sin(a + .5); P += both(cap(B['thL'], (hx + c * rt * 1.03, hy - .08 * u - (i % 3) * .05 * u, s * rt), (hx + c2 * kn, k + .03, s2 * kn), .013 * u, .024 * u, mat, .006 * u), cap(B['shL'], (hx + np.cos(a + .3) * kn, k, np.sin(a + .3) * kn), (hx + c * flare, e + .03 * u, s * flare * .94 - .005), .012 * u, .026 * u, mat, .006 * u))
    return P, e
def belt(y, rx, rz, mat, u=1., n=3, h=.021, step=.03): return [ball(0, (0, y + i * step * u, 0), (rx - i * .004, h * u, rz - i * .002), mat, .003, 0, .05 * (1 - i)) for i in range(n)]
def rings(a, d, ts, rr, mat, bone, th=.0165, sq=.96, wob=.1): rz = np.arctan2(d[0], -d[1]); return [x for i, t in enumerate(ts) for x in both(ball(bone, along(a, d, t), (rr, th, rr * sq), mat, .003, 0, rz + (wob if i % 2 else -wob)))]
def eye(pt, c, n, size, tilt, mat, lid, bone=2, lidk=1., deep=.022):
    w, h = size; f = w / .035
    for z in (1, -1):
        nn = norm((n[0] * z, n[1], n[2])); xx = norm(np.cross((0, 1, 0), nn)); ca, sa = np.cos(tilt * z), np.sin(tilt * z); yy = np.cross(nn, xx); ax = [xx * ca + yy * sa, yy * ca - xx * sa, nn]; cc = np.array(side(z, c)); pt.blob(cc, (w, h, deep), bone, mat, ax, 22)
        q = lambda x, y, d: cc + ax[0] * x * z * f + ax[1] * y * (h / .0165) + ax[2] * d * deep / .022
        pt.tube([q(-.04, -.006, .02), q(-.018, .0075, .024), q(.012, .0145, .019), q(.056, .0235, -.006)], np.array([.003, .0085, .0088, .0008]) * f * lidk, bone, lid, .7, n=6, soft=2); pt.tube([q(-.03, -.01, .018), q(0, -.018, .016), q(.034, -.008, .003)], np.array([.001, .003, .0008]) * f, bone, lid, .7, n=5)
def feather(pt, a, d, L, w, s, bone, mat, droop=.1, n=5):
    d, s = norm(d), norm(s); t = np.linspace(0, 1, 7); pts = np.asarray(a) + np.outer(t, d) * L + np.outer(t * t, (0, -droop, 0)) * L; pt.ribbon(pts, w * np.array([.45, .85, 1, 1, .92, .66, .05]), np.tile(s, (7, 1)), bone, mat, th=.0035, n=n)
def tuft(pt, a, d, L, w, bone, mat, bend=(0, -.25, 0), flat=.5): [pt.spike(side(z, a), side(z, d), L, w, bone_of(z, bone), mat, bend=side(z, bend), flat=flat) for z in (1, -1)]
def eye_paint(u, w, iris, rim, top, slit=.13, ground='#2a0f12'):
    rr = np.hypot(u, w * .62); e = np.tile(lin(ground), (len(u), 1)); I = rr < .66; e[I] = lin(iris); e[I & (rr > .52)] = lin(rim); e[I & (w > .25)] = lin(top); e[(np.abs(u) < slit * np.sqrt(np.clip(1 - (w / .8) ** 2, 0, 1))) & (rr < .55)] = lin('#120608'); g = np.where(I, .8, 0); hi = np.hypot(u - .28, (w - .42) * .7) < .15; e[hi] = 1; g[hi] = 1; return e, g
def base(P, N, mat, info, part, PAL, grads={}, shine={}, eyes={}, scars=(), cloth=(), trim=None, skinmats=(0,), stroke=.28):
    """flat colour, ink between materials, scars, tapered pieces that change colour toward the tip"""
    n = len(P); c = np.zeros((n, 3)); sh = np.zeros(n); ink = np.zeros(n); gl = np.zeros(n); mat = np.asarray(mat)
    for k, v in PAL.items(): c[mat == k] = lin(v)
    for k, v in shine.items(): sh[mat == k] = v
    if part is None:
        f = np.isin(mat, skinmats); ink = stroke * ss(.72, .95, np.sin(np.abs(P[:, 0]) * 110 + P[:, 1] * 70 + noise(P * 24) * 6)) * ss(.5, .75, noise(P * 10, 4)) * f; ink = np.maximum(ink, ss(.004, .0014, info['seam']) * .85)
        for (x0, y0), (x1, y1), w, col in scars:
            dx, dy = x1 - x0, y1 - y0; t = np.clip(((P[:, 0] - x0) * dx + (P[:, 1] - y0) * dy) / (dx * dx + dy * dy), 0, 1); dd = np.hypot(P[:, 0] - x0 - dx * t, P[:, 1] - y0 - dy * t); wd = w * np.sin(np.pi * (.08 + .84 * t)); on = (N[:, 2] > .2) & f & np.isin(info['bone'], [0, 1]); c[(dd < wd) & on] = lin(col); ink = np.maximum(ink, ss(wd * 1.9, wd * 1.1, dd) * on * .7 * (dd >= wd))
    else:
        u, w = part[:, 0], part[:, 1]
        for k, (c0, c1, tip, at, line) in grads.items():
            m = mat == k; 
            if not m.any(): continue
            t = ss(.05, at, u[m])[:, None]; g = lin(c0) * (1 - t) + lin(c1) * t; g = np.where((u[m] > at + .09 * np.sin(w[m] * 9))[:, None], lin(tip), g); c[m] = g; ink[m] = ss(.11, .03, np.abs(w[m])) * line * (u[m] < .75)
        for k in cloth: m = mat == k; tr = np.abs(np.abs(w[m]) - .8) < .085; c[m] = np.where(tr[:, None], lin(trim), c[m]); ink[m] = ss(.1, .03, np.abs(w[m] * .65 + .33 * np.sin(u[m] * 9))) * .42
        for k, a in eyes.items():
            m = mat == k
            if m.any(): c[m], gl[m] = eye_paint(u[m], w[m], **a); sh[m] = 0
    return c, sh, ink, gl
