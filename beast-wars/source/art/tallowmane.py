"""Tallowmane: a goat priest of the candle, half melted, entirely pleased about it."""
from kit import *
WAX, COAL, ROBE, GOLD, SASH, DRIP, HOOF, MOUTH, LEATHER = range(9); HORN, CANDLE, FLAME, EYE, LID, MANE, CLOTH, TOOTH, BEARD, BELL, WICK = range(20, 31)
PAL = {WAX: '#c9a77c', COAL: '#2a1c1e', ROBE: '#7a1a24', GOLD: '#e0a23c', SASH: '#3a1420', DRIP: '#f0dcae', HOOF: '#171013', MOUTH: '#6b1420', LEATHER: '#4a2a1e', CANDLE: '#f4e3bd', LID: '#120809', CLOTH: '#7a1a24', TOOTH: '#f6e7c6', BELL: '#e0a23c', WICK: '#1a0f0c'}
RIG = dict(hips=[0, .76, 0], chest=[0, 1.08, .02], neck=[0, 1.34, .06], sh=[.27, 1.22, .03], arm=[.29, .3], armDir=[1, -.9, .1], hip=[.16, .7, 0], leg=[.3, .3], ankle=.1, tail=[[0, .8, -.27], [0, .88, -.42]], ex=[.13, 1.55, .04], exOn=2, jaw=[0, 1.47, .15])
FLEX = {MANE: .55, BEARD: .7, CLOTH: .9, FLAME: .6}  # how freely each material trails behind a movement
def shapes():
    r, B = RIG, BONE; u = 1.; P, A = anatomy(r, u, 1.05, WAX, WAX, COAL); pt = Parts(); rng = np.random.default_rng(8); sh, el, wr, d, out = A['sh'], A['el'], A['wr'], A['d'], A['out']
    P += [ball(2, (0, 1.57, .06), (.118, .118, .145), COAL, .03), cap(2, (0, 1.32, .04), (0, 1.48, .05), .1, .09, COAL, .04), cap(2, (0, 1.565, .14), (0, 1.47, .335), .078, .05, COAL, .02), ball(2, (0, 1.458, .35), (.046, .032, .04), COAL, .012), cap(17, (0, 1.455, .15), (0, 1.408, .31), .05, .03, COAL, .006), ball(2, (0, 1.428, .32), (.055, .007, .07), COAL, -.004), ball(2, (0, 1.438, .27), (.036, .012, .07), MOUTH, .002)]
    P += both(ball(2, (.074, 1.545, .12), (.045, .05, .06), COAL, .015), cap(2, (.022, 1.63, .18), (.105, 1.665, .1), .024, .02, COAL, .007), ball(2, (.068, 1.592, .178), (.036, .024, .03), COAL, -.009, 0, -.4), ball(2, (.022, 1.47, .375), (.012, .009, .014), COAL, -.004), cap(15, (.1, 1.58, .03), (.2, 1.56, -.01), .036, .038, COAL, .012), cap(15, (.2, 1.56, -.01), (.29, 1.49, -.02), .036, .01, COAL, .012))
    eye(pt, (.067, 1.592, .166), (.62, .05, 1), (.034, .0165), .4, EYE, LID)
    for z in (1, -1):
        for k in range(4): pt.spike(((.034 - k * .0) * z, 1.436, .345 - k * .022), (.05 * z, -1, 0), .024 + .016 * (k == 1), .0078, 2, TOOTH, bend=(0, 0, 0), flat=.7, K=4)
        # horns: ridged, sweeping up, then sawn flat and burning
        H = [(.06 * z, 1.665, .05), (.12 * z, 1.79, -.02), (.2 * z, 1.9, -.06), (.235 * z, 2.0, -.04)]; pt.tube(H, [.045, .05, .05, .052], 2, HORN, n=12, soft=5, ridge_=.06)
        top = np.array(H[-1]); pt.lathe(top + (0, -.01, 0), [(.046, 0), (.056, .03), (.054, .14), (.06, .15), (.05, .165), (.02, .155), (0, .15)], 2, CANDLE, n=16); pt.tube([top + (0, .14, 0), top + (.004, .19, 0)], [.006, .005], 2, WICK, n=5); pt.lathe(top + (0, .165, 0), [(0, 0), (.026, .03), (.036, .075), (.026, .14), (.011, .2), (0, .25)], 2, FLAME, n=14)
        for k in range(7): a = k * .9 + .4; L = .05 + .09 * rng.random(); pt.spike(top + (np.cos(a) * .05, .145, np.sin(a) * .05), (np.cos(a) * .1, -1, np.sin(a) * .1), L, .014, 2, CANDLE, bend=(0, 0, 0), flat=.8, K=5, belly=.75)
        q = (.06 * z, 1.7, .14); pt.tube([q, (.075 * z, 1.78, .15), (.085 * z, 1.86, .12)], [.024, .018, .002], 2, HORN, n=8, soft=3)
    P += fist(wr, d, .145, 4, COAL, pt, TOOTH, .28); P += rings(el, d, (.06, .25), .066, GOLD, 4, .014, 1, 0); P += rings(el, d, (.09, .125, .16, .195, .225), .06, ROBE, 4, .024, 1, .05)
    # vestment trousers, hooves, and a broad belt of saint-plaques
    T, e = trousers(r, ROBE, .13, .11, .5, .95, .2, .118, .07); P += T; hx = .16; P += both(cap(8, (hx, .3, -.01), (hx, .11, 0), .06, .05, COAL, .02), *[cap(9, (hx + w, .11, .0), (hx + w * 1.35, .035, .055), .05, .056, HOOF, .006) for w in (-.03, .03)])
    for z in (1, -1):
        for k in range(8): a = k / 8 * 6.28; pt.spike((hx * z + np.cos(a) * .05, .22, np.sin(a) * .05 - .005), (np.cos(a) * .55, -1, np.sin(a) * .55), .15, .03, bone_of(z, 8), BEARD, bend=(0, -.1, 0), flat=.5)
    P += belt(.79, .205, .165, SASH, 1., 3, .026, .034)
    for i in range(9): a = (i - 4) * .36; P.append(ball(0, (np.sin(a) * .205, .825, np.cos(a) * .168), (.03, .036, .02), GOLD, .003))
    for x, L, w in ((0, .5, .095), (.14, .36, .06), (-.14, .36, .06)): t = np.linspace(0, 1, 7); pt.ribbon([(x * (1 + .2 * v), .78 - L * v, .18 - abs(x) * .28 + .05 * np.sin(v * 3)) for v in t], w * (1 + .18 * t), (1, 0, -x), 0, CLOTH, n=7)
    # wax running off shoulders and chest, a yoke of office, bells
    for k in range(3): P += both(ball(3, along(sh, norm((1, -.4, 0)), .01 + k * .055, (0, .065 - k * .018, 0)), (.13 - k * .006, .042, .145 - k * .008), ROBE if k % 2 else GOLD, .002, 0, -.5 - k * .2))
    for z in (1, -1):
        for k in range(9): a = k * .7; p = np.array([.29 * z + np.cos(a) * .1, 1.33 - .02 * abs(np.cos(a)), .03 + np.sin(a) * .11]); pt.spike(p, (np.cos(a) * .35, -1, np.sin(a) * .35), .1 + .13 * rng.random(), .024, bone_of(z, 3), CANDLE, bend=(0, -.1, 0), flat=.85, K=6, belly=.8)
        for c, h in (((.27, 1.36, -.05), .13), ((.33, 1.34, .05), .09), ((.24, 1.37, .07), .07)): c = np.array(side(z, c)); pt.lathe(c, [(.036, -.02), (.03, 0), (.028, h), (.031, h + .006), (0, h)], bone_of(z, 3), CANDLE, n=12); pt.lathe(c + (0, h + .004, 0), [(0, 0), (.014, .016), (.018, .04), (.006, .09), (0, .11)], bone_of(z, 3), FLAME, n=10)
    L = [(np.sin(a) * .2, 1.3 - .17 * (.5 + .5 * np.cos(a)) , np.cos(a) * .15 + .05 + .03 * (np.cos(a) > 0)) for a in np.linspace(0, 2 * np.pi, 25)]; P += [cap(1, L[i], L[i + 1], .021, .021, GOLD if i % 2 else LEATHER, .002) for i in range(24)]
    for x, y, zz, s in ((0, 1.08, .24, 1), (.085, 1.13, .225, .7), (-.085, 1.13, .225, .7)): pt.lathe((x, y - .05 * s, zz), [(.046 * s, 0), (.042 * s, .01), (.03 * s, .045 * s), (.02 * s, .065 * s), (.008, .075 * s), (0, .078 * s)], 1, BELL, n=14); pt.blob((x, y - .055 * s, zz), (.012 * s,) * 3, 1, BELL, seg=8)
    def ring(n, y, rx, rz, cz, Lh, w, down, fan, span, bn, mt):
        for i in range(n): a = np.pi + (i / (n - 1) - .5) * 2 * span; o = np.array([np.sin(a), 0, np.cos(a)]); pt.spike((o[0] * rx, y, o[2] * rz + cz), (o[0] * fan, -down + rng.normal() * .07, o[2] * fan), Lh * (1 + rng.normal() * .12), w, bn, mt, bend=(0, -.35, 0), flat=.55)
    ring(17, 1.36, .15, .12, .03, .34, .052, .7, .9, 2.2, 1, MANE); ring(15, 1.46, .115, .1, .03, .34, .05, .25, 1, 2.2, 2, MANE); ring(13, 1.57, .1, .095, .03, .32, .048, -.2, 1, 1.9, 2, MANE); ring(9, 1.655, .07, .07, .04, .28, .042, -.6, 1, 1.5, 2, MANE)
    for k in range(5): x = (k - 2) / 2; pt.spike((x * .028, 1.395, .265 + .03 * (1 - abs(x))), (x * .35, -1, .25), .24 * (1 - .25 * abs(x)), .026, 17, BEARD, bend=(0, 0, -.2), flat=.6)
    for k in range(6): a = k * 1.05; pt.spike((np.cos(a) * .025, .9 + np.sin(a) * .02, -.26), (np.cos(a) * .4, .4 + np.sin(a) * .5, -1), .17, .03, 13, BEARD, flat=.6)
    return P, pt
def paint(P, N, mat, info, part=None):
    c, sh, ink, gl = base(P, N, mat, info, part, PAL, {MANE: ('#b5713a', '#f0c878', '#fff0c8', .62, .55), BEARD: ('#1d1214', '#3a2426', '#d9742a', .72, .5), HORN: ('#5a4038', '#8c6a55', '#c9a77c', .9, .3)}, {GOLD: .95, WAX: .55, CANDLE: .5, BELL: .95, HOOF: .8, MOUTH: .8, TOOTH: .9}, {EYE: dict(iris='#ff8a1c', rim='#c23a10', top='#e0601a', ground='#200906')}, (((-.15, 1.2), (.1, .98), .0075, '#8a4a34'), ((.0, 1.22), (.16, 1.02), .006, '#8a4a34')), (CLOTH,), '#f0c05a', (WAX,), .18); a = np.abs(P[:, 0])
    if part is None:
        w = mat == WAX; dr = .5 + .5 * np.sin(np.arctan2(P[:, 0], P[:, 2]) * 13 + noise(P * 4) * 3); lim = 1.02 + .16 * dr + .05 * np.sin(a * 60); m = w & (P[:, 1] > lim); c[m] = lin(PAL[DRIP]); ink = np.maximum(ink, (w & (np.abs(P[:, 1] - lim) < .004)) * .8); h = (mat == COAL) & (info['bone'] == 2); m = h & (a < .014 + .018 * ss(1.52, 1.66, P[:, 1])) & (P[:, 1] > 1.48) & (N[:, 1] + N[:, 2] > .3); c[m] = lin('#f0dcae'); m = h & (np.abs(a - .085) < .008) & (P[:, 1] < 1.56) & (P[:, 1] > 1.45); c[m] = lin('#d9742a'); r = mat == ROBE; m = r & (np.abs(np.sin(P[:, 1] * 30)) > .992); c[m] = lin(PAL[GOLD]); m = r & (np.hypot(((a * 9) % 1) - .5, ((P[:, 1] * 9) % 1) - .5) < .11); c[m] = lin('#c2582a')
    else:
        u, w = part[:, 0], part[:, 1]; m = mat == FLAME; c[m] = np.where((u[m] < .35)[:, None], lin('#fff3b8'), np.where((u[m] < .7)[:, None], lin('#ffb62e'), lin('#ff6a14'))); gl[m] = 1; m = mat == HORN; ink[m] = (np.abs(np.sin(u[m] * 40)) < .25) * .65; m = mat == CANDLE; c[m] = np.where((u[m] > .8)[:, None], lin('#fff3cf'), c[m])
    return c, sh, ink, gl
