"""Quillow: a pine-quilled brawler out of the deep woods."""
from body import *
FUR, CREAM, SKIN, MOSS, RUST, LINEN, LEATHER, MOUTH = range(8); QUILL, CLAW, EYE, LID, IRON, CLOTH2, TUFT, TOOTH, GOLD, TUFTC, NOSE = range(20, 31)
lin = lambda h: np.array([((int(h[i:i + 2], 16) / 255) + .055) / 1.055 for i in (1, 3, 5)]) ** 2.4
PAL = {FUR: '#6b3442', CREAM: '#e2bf94', SKIN: '#3b2530', MOSS: '#39503f', RUST: '#b4291f', LINEN: '#d9c9a8', LEATHER: '#5a3626', MOUTH: '#3a0f18', CLAW: '#efe0c0', LID: '#1c0d14', IRON: '#6d6c78', CLOTH2: '#b4291f', TUFT: '#7d3f4b', TOOTH: '#fbf0da', GOLD: '#d99a35', TUFTC: '#c98f72', NOSE: '#1d1219'}
PAL = {k: lin(v) for k, v in PAL.items()}
RIG = dict(hips=[0, .88, 0], chest=[0, 1.2, 0], neck=[0, 1.45, .03], sh=[.265, 1.36, 0], arm=[.29, .28], armDir=[1, -.85, .05], hip=[.125, .82, 0], leg=[.38, .35], ankle=.09, tail=[[0, .86, -.18], [0, .76, -.34]], ex=[.1, 1.75, -.01], exOn=2, jaw=[0, 1.615, .07])
FLEX = {QUILL: .35, CLOTH2: 1., TUFT: .25, TUFTC: .25}  # how freely each material trails behind a movement
def shapes():
    r, B = RIG, BONE; P, A = anatomy(r, 1., 1.06, FUR, CREAM, SKIN); rng = np.random.default_rng(3); pt = Parts(); q = A['q']
    # head: a short blunt muzzle under a heavy brow
    P += [ball(B['head'], (0, 1.685, .01), (.128, .122, .15), FUR, .03), cap(B['head'], (0, 1.45, .02), (0, 1.6, .0), .098, .095, FUR, .04), cap(B['head'], (0, 1.665, .1), (0, 1.632, .262), .068, .046, CREAM, .014), cap(B['head'], (0, 1.712, .1), (0, 1.668, .262), .034, .027, FUR, .012), cap(B['jaw'], (0, 1.583, .05), (0, 1.566, .225), .055, .032, CREAM, .006), ball(B['jaw'], (0, 1.558, .24), (.026, .02, .024), CREAM, .012), ball(B['head'], (0, 1.79, .03), (.07, .04, .1), FUR, .03)]
    P += both(ball(B['head'], (.088, 1.628, .062), (.055, .056, .07), FUR, .016), ball(B['head'], (.033, 1.622, .235), (.03, .024, .04), CREAM, .008), cap(B['head'], (.02, 1.728, .15), (.112, 1.772, .07), .03, .022, FUR, .007), ball(B['head'], (.071, 1.702, .137), (.037, .024, .03), FUR, -.008, -.1, -.35), cap(B['head'], (.05, 1.668, .16), (.1, 1.672, .1), .014, .016, FUR, .008),
      cap(B['exL'], (.1, 1.75, -.02), (.145, 1.815, -.045), .045, .026, FUR, .012), ball(B['exL'], (.128, 1.79, -.008), (.02, .034, .022), FUR, -.01, 0, -.6), ball(B['head'], (.019, 1.655, .294), (.011, .009, .016), NOSE, .004))
    P += [ball(B['head'], (0, 1.652, .283), (.034, .024, .026), NOSE, .004), ball(B['head'], (0, 1.598, .22), (.046, .0085, .07), FUR, -.004), ball(B['head'], (0, 1.6, .19), (.034, .012, .06), MOUTH, .002)]
    # hands and feet
    P += fist(A['wr'], A['d'], .15, B['faL'], SKIN, pt, CLAW)
    P += both(cap(B['ftL'], (.125, .12, -.03), (.125, .055, .07), .05, .05, SKIN, .02), ball(B['ftL'], (.125, .045, -.055), (.042, .042, .045), SKIN, .02), *[cap(B['ftL'], (.125 + w * .8, .052, .07), (.125 + w * 1.5, .034, .165 - abs(w) * .5), .032, .025, SKIN, .006) for w in (-.045, 0, .045)])
    for w in (-.045, 0, .045): pt.both(lambda z, w=w: pt.spike(((.125 + w * 1.5) * z, .036, .172 - abs(w) * .5), (w * 2 * z, -.1, 1), .07, .016, B['ftL'] if z > 0 else B['ftR'], CLAW, bend=(0, -.35, 0), flat=.9, belly=.05))
    # trousers: full in the thigh, gathered below the knee, with real folds
    hx, hy = .125, .82; P += [ball(B['hips'], (0, .85, 0), (.19, .13, .15), MOSS, .03)]
    P += both(cap(B['thL'], (hx, hy, 0), (hx + .012, .5, .005), .118, .106, MOSS, .012), cap(B['shL'], (hx + .012, .47, 0), (hx + .01, .31, -.01), .112, .125, MOSS, .03), cap(B['shL'], (hx + .008, .31, -.01), (hx, .235, 0), .118, .07, MOSS, .012))
    P += [ball(B['hips'], (0, .4, 0), (.016, .37, .24), MOSS, -.02)]
    for i in range(9): a = i * .7 + .2; P += both(cap(B['thL'], (hx + np.cos(a) * .122, .74 - (i % 3) * .05, np.sin(a) * .118), (hx + np.cos(a + .5) * .112, .53, np.sin(a + .5) * .108), .013, .024, MOSS, .006), cap(B['shL'], (hx + np.cos(a + .3) * .116, .47, np.sin(a + .3) * .108), (hx + np.cos(a) * .116, .27, np.sin(a) * .11 - .005), .012, .026, MOSS, .006))
    for i in range(4): P += both(cap(B['shL'], (hx - .05, .25 - i * .032, .02), (hx + .05, .244 - i * .032, -.02), .047 - i * .002, .047 - i * .002, LINEN, .003))
    # sash, knot, and two hanging ends
    for i, y in enumerate((.925, .955, .985)): P += [ball(B['hips'], (0, y, .0), (.187 - i * .004, .021, .15 - i * .002), RUST, .003, 0, .05 * (1 - i))]
    P += [ball(B['hips'], (.075, .955, .145), (.036, .032, .026), RUST, .006), cap(B['hips'], (.06, .96, .155), (.095, .945, .15), .016, .018, RUST, .003)]
    pt.ribbon([(.07, .945, .165), (.055, .85, .195), (.06, .72, .2), (.045, .58, .19)], [.02, .034, .042, .05], [(1, .1, 0)] * 4, B['hips'], CLOTH2); pt.ribbon([(.09, .945, .16), (.125, .87, .195), (.14, .77, .2), (.165, .66, .185)], [.018, .03, .038, .045], [(1, .2, -.2)] * 4, B['hips'], CLOTH2)
    # wrapped forearms under a leather guard
    sh, el, wr, d, out = A['sh'], A['el'], A['wr'], A['d'], A['out']
    for i in range(6): t = .1 + i * .03; P += both(ball(B['faL'], along(el, d, t), (.052 * 1.06, .0165, .05 * 1.06), LINEN, .003, 0, -np.arctan2(d[0], -d[1]) * -1 + (.16 if i % 2 else -.1)))
    for z in (1, -1):
        bn = B['faL'] if z > 0 else B['faR']; m = np.array([z, 1, 1]); e, dd, o = el * m, d * m, out * m
        for k, (t, L) in enumerate(((.05, .15), (.1, .12), (.15, .09))): pt.spike(e + dd * t + o * .05, o * .75 - dd * .75, L * 1.5, .021, bn, QUILL, bend=-dd * .3, flat=.8)
    # scarf: a thick roll with folds, two long tails blowing back
    for i, (y, rr, w) in enumerate(((1.4, .178, .042), (1.452, .155, .042), (1.5, .126, .034))):
        L = [(np.sin(a) * rr * 1.12, y + .016 * np.cos(a * 2 + i) - .03 * np.cos(a), np.cos(a) * rr * 1.02 + .012 + (.035 if np.cos(a) > 0 else 0)) for a in np.linspace(0, 2 * np.pi, 15)]; P += [cap(B['chest'], L[j], L[j + 1], w * (1 + .12 * np.sin(j * 2.1 + i)), w * (1 + .12 * np.sin(j * 2.1 + 2.1 + i)), RUST, .002) for j in range(14)]
    for s, L, y0 in ((1, .95, 1.44), (-1, .78, 1.42)): t = np.linspace(0, 1, 12); pt.ribbon([(s * (.06 + .16 * x), y0 - .1 * x + .07 * np.sin(x * 6.5 + s), -.1 - L * x) for x in t], .045 + .045 * t ** .7, [(.25 * np.sin(x * 5) * s, 1, 0) for x in t], B['chest'], CLOTH2, n=7)
    # one shoulder guard, stacked leather over iron, and a strap across the chest
    for k in range(3): c = along(sh, norm((1, -.35, 0)), .018 + k * .05, (0, .062 - k * .018, 0)); P += [ball(B['uaL'], along(c, (1, .8, 0), .018), (.135 - k * .006, .05, .15 - k * .01), IRON if k % 2 else LEATHER, .002, 0, -.5 - k * .22), ball(B['uaL'], along(c, (1, .1, 0), .03), (.139 - k * .006, .016, .155 - k * .01), GOLD, .002, 0, -.5 - k * .22)]
    for z_, L in ((-.06, .17), (.0, .22), (.06, .18)): pt.spike((.325, 1.465, z_ * 1.2), (.5, 1, z_ * 4), L * 1.25, .03, B['uaL'], IRON, bend=(.25, 0, 0), flat=.9)
    st = [(.2, 1.42, .09), (.08, 1.33, .175), (-.06, 1.18, .172), (-.15, 1.03, .13)]; P += [cap(B['chest'], st[i], st[i + 1], .019, .019, LEATHER, .003) for i in range(3)]; P += [ball(B['chest'], (.0, 1.255, .185), (.032, .032, .016), GOLD, .002)]
    # eyes, lids, teeth
    for z in (1, -1):
        nn = norm((.5 * z, .05, 1)); xx = norm(np.cross((0, 1, 0), nn)); ca, sa = np.cos(.42 * z), np.sin(.42 * z); yy = np.cross(nn, xx); ax = [xx * ca + yy * sa, yy * ca - xx * sa, nn]; c = np.array([.0695 * z, 1.701, .126]); pt.blob(c, (.035, .0165, .022), B['head'], EYE, ax, 20)
        q0 = lambda x, y, h=.012: c + ax[0] * x * z * 1. + ax[1] * y + ax[2] * h; pt.tube([q0(-.04, -.006, .02), q0(-.018, .0075, .024), q0(.012, .0145, .019), q0(.056, .0235, -.006)], [.003, .0085, .0088, .0008], B['head'], LID, .7, n=6)
        pt.tube([q0(-.028, -.009, .018), q0(0, -.018, .016), q0(.03, -.01, .004)], [.001, .003, .001], B['head'], LID, .7, n=5)
        pt.spike((.026 * z, 1.612, .252), (.08 * z, -1, .05), .032, .0078, B['head'], TOOTH, bend=(0, 0, 0), flat=.9); pt.spike((.031 * z, 1.578, .218), (.1 * z, 1, .05), .032, .0075, B['jaw'], TOOTH, bend=(0, 0, 0), flat=.9)
        for k in range(3): pt.spike((.036 * z, 1.608, .222 - k * .022), (.05 * z, -1, 0), .016, .005, B['head'], TOOTH, bend=(0, 0, 0))
    # fur breaking the outline: cheeks, chest, elbows, calves
    F = lambda a, dd, L, w, bn, m=TUFT, bend=(0, -.25, 0), up=(0, 1, 0): pt.both(lambda z: pt.spike(np.array(a) * (z, 1, 1), np.array(dd, float) * (z, 1, 1), L, w, bn if z > 0 else MIR.get(bn, bn), m, bend=bend, flat=.5, up=up))
    for k in range(5): F((.112, 1.7 - k * .032, .045 - k * .006), (.9, -.25 - k * .2, -.65), .12 - k * .008, .026, B['head'], TUFT if k % 2 else TUFTC)
    for k in range(0): F((.012 + k * .03, 1.345 - k * .004, .165 - k * .012), (.25 + k * .1, -1, .5), .11 - k * .012, .026, B['chest'], TUFTC)
    for k in range(3): F(along(el, d, -.05 + k * .03, (0, 0, -.045)), (.5, .35 - k * .3, -1), .11, .022, B['uaL'] if k == 0 else B['faL'])
    for k in range(3): F((.145 + k * .004, 1.805 + k * .008, -.05 + k * .012), (.5, .8, -.5), .055, .014, B['exL'], TUFT)
    # the mane: pine quills in overlapping rows, longest at the crown
    def row(n, y, z, wid, L, w, up, back, bn, droop=-.12):
        for i in range(n):
            x = (i / (n - 1) * 2 - 1) if n > 1 else 0; j = rng.normal(size=4) * .06; a = np.array([x * wid, y - abs(x) ** 2 * wid * .6, z + abs(x) ** 2 * wid * .5]); dv = norm((x * .62 + j[0], up * (1 - .25 * abs(x)) + j[1], -back)); pt.spike(a - dv * .06, dv, .05 + L * (1 - .22 * abs(x)) * (1 + j[2] * 1.6), w * (1 + j[3]), bn, QUILL, bend=(0, droop, -.1), flat=.62, K=6, n=6)
    row(3, 1.772, .125, .045, .2, .022, .75, 1., B['head']); row(5, 1.79, .07, .075, .3, .03, .8, .95, B['head']); row(6, 1.8, .01, .095, .4, .036, .7, 1., B['head']); row(7, 1.775, -.05, .108, .46, .04, .42, 1., B['head']); row(7, 1.72, -.095, .112, .46, .04, .12, 1., B['head']); row(6, 1.65, -.11, .11, .4, .038, -.16, 1., B['head'])
    row(8, 1.5, -.1, .17, .46, .042, .12, 1., B['chest']); row(9, 1.41, -.13, .21, .46, .043, -.05, 1., B['chest']); row(8, 1.31, -.15, .19, .42, .041, -.22, 1., B['chest']); row(7, 1.21, -.15, .17, .37, .038, -.4, 1., B['chest']); row(6, 1.11, -.14, .14, .3, .034, -.6, 1., B['hips'])
    return P, pt
def paint(P, N, mat, info, part=None):
    n = len(P); c = np.zeros((n, 3)); sh = np.zeros(n); ink = np.zeros(n); gl = np.zeros(n); mat = np.asarray(mat)
    for k, v in PAL.items(): c[mat == k] = v
    if part is None:
        f = mat == FUR; a = np.abs(P[:, 0]); cream = (N[:, 2] > .15) & (a < .13 + .02 * np.sin(P[:, 1] * 90) + .012 * np.sin(P[:, 1] * 210)) & (P[:, 1] < 1.37) & (P[:, 1] > .98) & np.isin(info['bone'], [0, 1]); c[f & cream] = PAL[CREAM]
        st = np.sin(P[:, 1] * 62 + np.sin(a * 30) * 1.4 + noise(P * 14) * 3); arm = np.isin(info['bone'], [3, 5]) & f; c[arm & (st > .55) & (N[:, 0] * np.sign(P[:, 0]) > -.25)] = lin('#3f1d2a')                 # dark bars on the arms
        hd = (info['bone'] == 2) & f; mask = hd & (np.abs(P[:, 1] - 1.7 - a * .25) < .028 + .01 * np.sin(a * 160)) & (N[:, 2] > -.35) & (P[:, 2] > .0); c[mask] = lin('#b4291f')                                                          # war paint across the eyes
        c[hd & (P[:, 1] > 1.74) & ~mask] = lin('#4d2331'); strokes = ss(.72, .95, np.sin(P[:, 0] * 120 * np.sign(P[:, 0]) + P[:, 1] * 75 + noise(P * 26) * 6)) * ss(.5, .75, noise(P * 11, 4)) * (f | (mat == CREAM)); ink = strokes * .28
        cl = np.isin(mat, [MOSS, RUST, LINEN]); mo = mat == MOSS; hem = mo & (np.abs(P[:, 1] - .262) < .012); c[hem] = PAL[GOLD]; ang = np.arctan2(P[:, 2], a - .128); c[mo & (np.abs(ang) < .075) & (P[:, 1] > .285) & (P[:, 1] < .84) & (a > .15)] = PAL[GOLD]
        ink = np.maximum(ink, ss(.0035, .0012, info['seam']) * .85); ls = np.isin(mat, [LEATHER]); sc = ls & (np.sin(P[:, 0] * 260) * np.sin(P[:, 1] * 260) > .93); c[sc] = PAL[GOLD]; sh[np.isin(mat, [IRON, GOLD, NOSE])] = .95; sh[ls] = .45; sh[mat == SKIN] = .25
        for (x0, y0), (x1, y1), w in (((-.15, 1.35), (.08, 1.12), .0075), ((-.1, 1.37), (.13, 1.15), .006), ((.04, 1.06), (.11, .99), .005)):       # old claw scars
            dx, dy = x1 - x0, y1 - y0; t = np.clip(((P[:, 0] - x0) * dx + (P[:, 1] - y0) * dy) / (dx * dx + dy * dy), 0, 1); dd = np.hypot(P[:, 0] - x0 - dx * t, P[:, 1] - y0 - dy * t); wd = w * np.sin(np.pi * (.08 + .84 * t)); m = (dd < wd) & (N[:, 2] > .2) & np.isin(info['bone'], [0, 1]) & (f | (mat == CREAM)); c[m] = lin('#f0a596'); ink = np.maximum(ink, ss(wd * 1.9, wd * 1.1, dd) * (N[:, 2] > .2) * (f | (mat == CREAM)) * .7 * (dd >= wd))
    else:
        u, w = part[:, 0], part[:, 1]; q = mat == QUILL; g = lin('#16332c')[None] * (1 - ss(.1, .55, u))[:, None] + lin('#4f7a45')[None] * ss(.1, .55, u)[:, None]; g = np.where((u > .62)[:, None], lin('#f2b441'), g); g = np.where(((u > .55) & (u <= .62))[:, None], lin('#1a1f1c'), g); c[q] = g[q]; ink[q] = (ss(.1, .03, np.abs(w[q])) * .55 * (u[q] < .55)); sh[q] = .55
        for k, tip in ((TUFT, '#9a5560'), (TUFTC, '#eec9a0')): m = mat == k; c[m] = np.where((u[m] > .5 + .1 * np.sin(w[m] * 9))[:, None], lin(tip), c[m]); ink[m] = ss(.12, .04, np.abs(w[m])) * .5 * (u[m] < .6)
        m = mat == CLOTH2; c[m] *= np.where((np.abs(np.abs(w[m]) - .78) < .09)[:, None], 0, 1); c[m] += np.where((np.abs(np.abs(w[m]) - .78) < .09)[:, None], PAL[GOLD], 0); ink[m] = ss(.1, .03, np.abs(w[m] * .6 + .35 * np.sin(u[m] * 9))) * .4
        m = mat == CLAW; c[m] = np.where((u[m] < .22)[:, None], lin('#6b4a3c'), c[m]); sh[np.isin(mat, [CLAW, TOOTH, IRON])] = .9
        e = mat == EYE; x, y = u[e], w[e]; rr = np.hypot(x * 1.0, y * .62); eye = np.tile(lin('#2a0f12'), (e.sum(), 1)); iris = rr < .66; eye[iris] = lin('#ffb02e'); eye[iris & (rr > .52)] = lin('#c9501a'); eye[iris & (y > .25)] = lin('#d9701c'); eye[(np.abs(x) < .13 * np.sqrt(np.clip(1 - (y / .8) ** 2, 0, 1))) & (rr < .55)] = lin('#160808'); gl_ = np.where(iris, .8, 0); hi = np.hypot((x - .28), (y - .42) * .7) < .15; eye[hi] = 1; gl_[hi] = 1; c[e] = eye; gl[e] = gl_; sh[e] = 0
    return c, sh, ink, gl
