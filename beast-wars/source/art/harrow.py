"""Old Harrow: king of the mountain's dead. A stag's skull worn over something that was never a stag."""
from body import *
FUR, BELLY, SKIN, HIDE, RUST, BONE_, IRON, GOLD, DARK, LEATHER = range(10); ANTLER, LOCK, LOCKR, LAMP, LAMPCAP, CHAIN, CLOTH, FANG, HOOF, MOSSY, EYE, ROPE, CHARM = range(20, 33)
lin = lambda h: np.array([((int(h[i:i + 2], 16) / 255) + .055) / 1.055 for i in (1, 3, 5)]) ** 2.4
PAL = {FUR: '#54392f', BELLY: '#7d5a45', SKIN: '#2c1e1f', HIDE: '#6b4a33', RUST: '#8e2420', BONE_: '#eadbb8', IRON: '#5d5c68', GOLD: '#c98b36', DARK: '#150c10', LEATHER: '#3e2a22', LAMPCAP: '#2a1815', CHAIN: '#77757f', CLOTH: '#7f1f1e', FANG: '#f6e9c9', HOOF: '#2a2022', ROPE: '#a98a58', CHARM: '#eadbb8', LAMP: '#ff8a2c', LOCK: '#33201f', LOCKR: '#4a2b26', MOSSY: '#5d6b33', ANTLER: '#d9c49a', EYE: '#ff4a1c'}
PAL = {k: lin(v) for k, v in PAL.items()}
RIG = dict(hips=[0, 1., 0], chest=[0, 1.5, .05], neck=[0, 1.85, .2], sh=[.52, 1.72, .05], arm=[.45, .45], armDir=[1, -.95, .08], hip=[.26, .92, 0], leg=[.39, .39], ankle=.14, tail=[[0, .98, -.34], [0, .72, -.46]], ex=[.24, 2.1, .16], exOn=2, jaw=[0, 1.9, .3])
FLEX = {LOCK: .7, LOCKR: .7, MOSSY: .8, CLOTH: .9}  # how freely each material trails behind a movement
def shapes():
    r, B = RIG, BONE; u = 1.72; P, A = anatomy(r, u, 1.12, FUR, BELLY, SKIN); P += legs_bare(r, 1.3, 1.5, FUR, SKIN); rng = np.random.default_rng(9); pt = Parts(); q = A['q']; sh, el, wr, d, out = A['sh'], A['el'], A['wr'], A['d'], A['out']
    P += [ball(B['chest'], (0, 1.78, -.08), (.4, .22, .3), FUR, .08), cap(B['chest'], (0, 1.75, .05), (0, 1.95, .22), .21, .17, FUR, .06), ball(B['head'], (0, 2.05, .17), (.165, .17, .2), FUR, .04)]
    # the skull: forehead, long nose, cheekbones, hollow eyes and nostrils, loose jaw
    P += [ball(B['head'], (0, 2.1, .3), (.155, .125, .15), BONE_, .015), cap(B['head'], (0, 2.08, .36), (0, 1.93, .7), .098, .058, BONE_, .03), cap(B['head'], (0, 2.12, .36), (0, 1.97, .7), .05, .03, BONE_, .02), ball(B['head'], (0, 1.925, .71), (.052, .034, .05), BONE_, .015),
      cap(B['jaw'], (0, 1.86, .36), (0, 1.82, .64), .04, .03, DARK, .01)]
    P += both(cap(B['head'], (.075, 2.15, .4), (.185, 2.155, .27), .04, .04, BONE_, .014), cap(B['head'], (.07, 2.0, .47), (.165, 2.025, .27), .032, .036, BONE_, .012), ball(B['head'], (.118, 2.085, .385), (.062, .048, .075), BONE_, -.01, 0, -.25), ball(B['head'], (.105, 2.085, .34), (.05, .04, .05), DARK, .002), ball(B['head'], (.03, 1.965, .715), (.016, .022, .05), BONE_, -.006, .5), ball(B['head'], (.085, 1.985, .5), (.018, .012, .1), BONE_, -.012, .4),
      cap(B['jaw'], (.105, 1.95, .26), (.085, 1.855, .36), .034, .028, BONE_, .012), cap(B['jaw'], (.085, 1.855, .36), (.026, 1.835, .66), .027, .022, BONE_, .01), cap(B['head'], (.055, 1.93, .42), (.036, 1.9, .68), .026, .02, BONE_, .012), cap(B['exL'], (.17, 2.1, .15), (.3, 2.1, .08), .05, .05, FUR, .02), cap(B['exL'], (.3, 2.1, .08), (.43, 2.05, .02), .05, .015, FUR, .015))
    for z in (1, -1):
        for k in range(7): pt.spike(((.052 - k * .001) * z, 1.895 + .004 * k, .655 - k * .038), (.1 * z, -1, 0), .05 + .03 * (k == 0), .014, B['head'], FANG, bend=(0, 0, -.1), flat=.8, K=4)
        for k in range(6): pt.spike(((.034 + k * .007) * z, 1.85 + .002 * k, .64 - k * .04), (.1 * z, 1, 0), .045 + .03 * (k == 0), .013, B['jaw'], FANG, bend=(0, 0, -.1), flat=.8, K=4)
        pt.blob((.112 * z, 2.083, .388), (.026, .022, .02), B['head'], EYE, seg=14)
    P += fist(wr, d, .25, B['faL'], SKIN, pt, FANG, .42)
    for k, (w, L) in enumerate(((-.05, 1), (.05, 1))): P += both(cap(B['ftL'], (.26 + w * .7, .15, -.01), (.26 + w * 1.15, .04, .075), .075, .078, HOOF - 28 + DARK if False else DARK, .008))
    # iron at the wrists, riveted, and heavy shoulder plates of bark-dark iron edged in gold
    for t, rr, m in ((.12, .136, IRON), (.17, .146, IRON), (.22, .148, IRON), (.27, .14, IRON), (.09, .146, GOLD), (.195, .158, GOLD), (.3, .148, GOLD)): a = along(el, d, t); P += both(ball(B['faL'], a, (rr, .042 if m == IRON else .02, rr * .98), m, .003, 0, np.arctan2(d[0], -d[1])))
    for k in range(5): a = k * 1.257 + .3; o = out * np.cos(a) + np.array([0, 0, 1]) * np.sin(a); pt.both(lambda z, o=o: pt.spike(np.array(along(el, d, .2, o * .12)) * (z, 1, 1), o * (z, 1, 1), .16, .036, B['faL'] if z > 0 else B['faR'], FANG, bend=(0, 0, 0), flat=1, belly=.05))
    for k in range(3): c = along(sh, norm((1, -.4, 0)), .03 + k * .1, (0, .13 - k * .035, 0)); P += both(ball(B['uaL'], c, (.25 - k * .014, .095, .285 - k * .02), IRON, .003, 0, -.5 - k * .2), ball(B['uaL'], along(c, (1, -.75, 0), .03), (.256 - k * .014, .034, .292 - k * .02), GOLD, .002, 0, -.5 - k * .2))
    for x, y, zz, L in ((.56, 1.93, -.13, .3), (.6, 1.95, .03, .42), (.57, 1.93, .18, .32)): pt.both(lambda z: pt.spike((x * z, y, zz), (.55 * z, 1, zz), L, .05, B['uaL'] if z > 0 else B['uaR'], ANTLER, bend=(-.15 * z, .1, 0), flat=.9))
    # war belt: wide hide, gold buckle like a harvest moon, hanging plates and a torn cloth
    for i, (y, w, m) in enumerate(((1.03, .05, LEATHER), (1.095, .018, GOLD), (.965, .018, GOLD))): P += [ball(B['hips'], (0, y, .005), (.355 + .006 * (i > 0), w, .315 + .006 * (i > 0)), m, .003)]
    P += [ball(B['hips'], (0, 1.03, .315), (.1, .1, .035), GOLD, .003), ball(B['hips'], (.025, 1.045, .335), (.075, .075, .035), DARK, .003)]
    for x, L, w in ((0, .52, .13), (.2, .42, .1), (-.2, .44, .1)): t = np.linspace(0, 1, 7); pt.ribbon([(x * (1 + .25 * v), .98 - L * v, .33 - abs(x) * .35 + .07 * np.sin(v * 3)) for v in t], w * (1 + .2 * t), (1, 0, -x), B['hips'], CLOTH, th=.01, n=7)
    for a in np.linspace(.9, 5.4, 9): pt.ribbon([(np.sin(a) * .33, .97 - .3 * v, np.cos(a) * .27 * (1 + .1 * v)) for v in np.linspace(0, 1, 4)], np.array([.06, .075, .07, .045]), (np.cos(a), 0, -np.sin(a)), B['hips'], LOCKR, th=.012)
    # antlers, heavy and broken, hung with lanterns
    for z in (1, -1):
        mm = [(.1, 2.18, .22), (.22, 2.33, .12), (.44, 2.43, .04), (.66, 2.58, .05), (.78, 2.82, .1), (.72, 3.08, .18)]; f = lambda p: (p[0] * z, p[1], p[2]); pt.tube([f(p) for p in mm], [.078, .07, .06, .05, .036, .002], B['head'], ANTLER, n=10, ridge_=.08, twist=1.5, soft=4)
        for i, dd, L, w in ((1, (.05, .35, 1), .34, .042), (2, (.1, 1, .35), .46, .044), (3, (.1, 1, -.1), .5, .04), (3, (1, .15, .25), .36, .036), (4, (1, .5, 0), .32, .03), (4, (-.35, 1, .2), .24, .024)): pt.spike(f(mm[i]), (dd[0] * z, dd[1], dd[2]), L * (1 if z > 0 or i != 3 else .62), w, B['head'], ANTLER, bend=(.16 * z, .35, 0), flat=.95, K=9, n=8, belly=.15)
        for (x, y, zz), s in (((.98, 2.6, .15), 1.), ((.47, 2.33, .05), .8), ((1.04, 2.9, .1), .75)):
            x *= z; pt.tube([(x, y + .1, zz), (x, y - .02 * s, zz)], [.006, .006], B['head'], ROPE, n=5); pt.lathe((x, y - .25 * s, zz), [(.045 * s, 0), (.085 * s, .03 * s), (.108 * s, .085 * s), (.108 * s, .13 * s), (.085 * s, .185 * s), (.045 * s, .21 * s)], B['head'], LAMP, n=20, rib=.1)
            for e, rr in ((-.03, .05), (.205, .055)): pt.lathe((x, y + (e - .25) * s, zz), [(0, 0), (rr * s, 0), (rr * s, .03 * s), (.02 * s, .045 * s)], B['head'], LAMPCAP, n=10)
            pt.ribbon([(x, y - .28 * s, zz), (x, y - .36 * s, zz + .01), (x, y - .46 * s, zz)], [.012, .018, .022], (1, 0, 0), B['head'], CLOTH, th=.004, n=3)
        pt.chain([f((.42, 1.66, .3)), f((.3, 1.46, .4)), (.06 * z, 1.33, .42)], .034, B['chest'], CHAIN); w2 = np.array(along(el, d, .3)) * (z, 1, 1); pt.chain([w2 + (0, -.13, 0), w2 + (.03 * z, -.34, .03), w2 + (.02 * z, -.56, .01)], .036, B['faL'] if z > 0 else B['faR'], CHAIN)
    P += [ball(B['chest'], (0, 1.3, .41), (.07, .085, .045), GOLD, .004)]
    for k in range(5): x = (k - 2) * .1; pt.tube([(x, 1.5 - abs(x) * .0 + .02 * abs(k - 2), .41 - abs(x) * .25), (x, 1.43 + .02 * abs(k - 2), .425 - abs(x) * .25)], [.022, .017], B['chest'], CHARM, n=7)
    # the mane: four shaggy layers round neck and shoulders, moss caught in it
    def ring(n, y, rx, rz, cz, L, w, down, fan, span, bn=B['chest'], m=LOCK):
        for i in range(n):
            a = np.pi + (i / (n - 1) - .5) * 2 * span + rng.normal() * .05; o = np.array([np.sin(a), 0, np.cos(a)]); p = np.array([o[0] * rx, y, o[2] * rz + cz]); k = 1 + rng.normal() * .13; mt = m if rng.random() > .3 else LOCKR; mt = MOSSY if rng.random() > .88 else mt; pt.spike(p, (o[0] * fan, -down + rng.normal() * .08, o[2] * fan), L * k, w * (1 + rng.normal() * .1), bn, mt, bend=(0, -.5, 0), flat=.5, K=6, n=6)
    ring(19, 1.66, .46, .33, -.04, .5, .085, .9, .6, 2.1); ring(21, 1.78, .4, .3, .0, .5, .085, .6, .8, 2.3); ring(19, 1.9, .3, .24, .06, .46, .078, .35, 1., 2.4); ring(15, 2.02, .2, .17, .12, .4, .066, .05, 1., 2.0, B['head']); ring(9, 2.14, .13, .1, .16, .34, .054, -.35, 1., 1.5, B['head'])
    for k in range(7): x = (k - 3) / 3; pt.spike((x * .06, 1.83, .42 + .03 * (1 - abs(x))), (x * .4, -1, .1), .42 * (1 - .28 * abs(x)), .046, B['jaw'], LOCK if k % 2 else LOCKR, bend=(0, 0, -.15), flat=.6)
    for z in (1, -1):
        for k in range(7): a = k / 7 * 6.28; pt.spike((.26 * z + np.cos(a) * .09, .33, np.sin(a) * .09 - .01), (np.cos(a) * .5, -1, np.sin(a) * .5), .24, .05, B['shL'] if z > 0 else B['shR'], LOCK if k % 2 else LOCKR, bend=(0, -.1, 0), flat=.55)
        for k in range(4): pt.spike(np.array(along(el, d, -.1 + k * .05, (0, 0, -.1))) * (z, 1, 1), (.4 * z, .1 - k * .2, -1), .24, .045, (B['uaL'] if k < 2 else B['faL']) if z > 0 else (B['uaR'] if k < 2 else B['faR']), LOCKR, flat=.5)
    return P, pt
def paint(P, N, mat, info, part=None):
    n = len(P); c = np.zeros((n, 3)); sh = np.zeros(n); ink = np.zeros(n); gl = np.zeros(n); mat = np.asarray(mat)
    for k, v in PAL.items(): c[mat == k] = v
    a = np.abs(P[:, 0])
    if part is None:
        f = mat == FUR; c[f & (P[:, 1] > 1.62) & (N[:, 1] > .1)] = lin('#3d2825'); st = ss(.7, .95, np.sin(a * 70 + P[:, 1] * 46 + noise(P * 15) * 6)) * ss(.45, .7, noise(P * 6, 4)) * (f | (mat == BELLY)); ink = st * .35; ms = f & (N[:, 1] > .35) & (noise(P * 9, 2) > .58); c[ms] = PAL[MOSSY]
        b = mat == BONE_; cr = ss(.03, .008, np.abs(fbm(P * 13, 3, 5) - .5)) * ss(.45, .6, noise(P * 8, 6)); c[b] *= (1 - .18 * ss(.35, .65, fbm(P[b] * 10, 3)))[:, None]; ink = np.maximum(ink, cr * b * .9); tip = b & (P[:, 2] > .7) & (P[:, 1] > 1.9); c[tip] *= .72; c[b & (info['ao'] < .5)] = lin('#8c6a4c'); mk = b & (np.abs(a - .0) < .014) & (P[:, 1] > 2.02) & (N[:, 1] > .1); c[mk] = PAL[RUST]; mk = b & (np.abs(P[:, 1] - 2.2 + a * .6) < .012) & (a < .13) & (N[:, 2] > 0); c[mk] = PAL[RUST]
        ink = np.maximum(ink, ss(.0055, .002, info['seam']) * .85); m = np.isin(mat, [IRON, GOLD]); sh[m] = .95; ir = mat == IRON; up = ir & (P[:, 1] > 1.6); g1 = np.abs(np.sin(np.arctan2(P[:, 2] - .05, a - .5) * 3)); eng = up & (np.abs(np.hypot(a - .6, P[:, 2] - .05) - .15 - .025 * g1) < .0075); c[eng] = PAL[GOLD]; rs = ir & (noise(P * 7, 3) > .76); c[rs] = lin('#4b4650'); gd = mat == GOLD; c[gd] *= np.where(np.sin(np.arctan2(P[gd, 2], a[gd] - .5) * 30) > .6, .7, 1)[:, None]; sh[mat == LEATHER] = .35; sh[mat == SKIN] = .25; sh[mat == DARK] = .5
        for (x0, y0), (x1, y1), w in (((-.32, 1.68), (.16, 1.25), .016), ((-.22, 1.72), (.26, 1.3), .013), ((-.3, 1.45), (-.05, 1.2), .011)):
            dx, dy = x1 - x0, y1 - y0; t = np.clip(((P[:, 0] - x0) * dx + (P[:, 1] - y0) * dy) / (dx * dx + dy * dy), 0, 1); dd = np.hypot(P[:, 0] - x0 - dx * t, P[:, 1] - y0 - dy * t); wd = w * np.sin(np.pi * (.08 + .84 * t)); on = (N[:, 2] > .2) & (f | (mat == BELLY)) & np.isin(info['bone'], [0, 1]); c[(dd < wd) & on] = lin('#d98a72'); ink = np.maximum(ink, ss(wd * 1.8, wd, dd) * on * .7 * (dd >= wd))
    else:
        u, w = part[:, 0], part[:, 1]
        for k, t in ((LOCK, '#5b3a31'), (LOCKR, '#8a5236'), (MOSSY, '#93a24a')): m = mat == k; c[m] = np.where((u[m] > .5 + .08 * np.sin(w[m] * 9))[:, None], lin(t), c[m]); ink[m] = np.maximum(ss(.1, .03, np.abs(w[m])) * (u[m] < .7) * .6, ss(.08, .02, np.abs(np.abs(w[m]) - .55)) * (u[m] < .45) * .5)
        m = mat == ANTLER; c[m] = np.where((u[m] < .18)[:, None], lin('#6e4a34'), c[m]); g = ss(.25, .05, np.abs(np.sin(w[m] * 5 + noise(P[m] * 9) * 5))) * ss(.5, .7, noise(P[m] * 14, 2)); ink[m] = g * .6; sh[m] = .35; c[m] *= np.where(u[m] > .8, 1.12, 1)[:, None]
        m = mat == LAMP; rib = np.abs(w[m]); c[m] = lin('#ff7a1f') * (.55 + .6 * (1 - np.abs(u[m] - .5) * 1.5))[:, None] + lin('#ffd070') * (ss(.45, 0, np.abs(u[m] - .45)) * .9)[:, None]; c[m] *= np.where(rib < .16, .45, 1)[:, None]; gl[m] = .6
        m = mat == CLOTH; fr = (u[m] > .86 + .1 * np.sin(w[m] * 17)); c[m] = np.where((np.abs(np.abs(w[m]) - .8) < .07)[:, None], PAL[GOLD], c[m]); c[m] *= np.where(fr, .25, 1)[:, None]; ink[m] = ss(.1, .03, np.abs(w[m] * .7 + .3 * np.sin(u[m] * 8))) * .45
        sh[np.isin(mat, [CHAIN, FANG, CHARM, LAMPCAP])] = .9; m = mat == EYE; gl[m] = 1; c[m] = np.where((np.hypot(u[m], w[m]) < .5)[:, None], lin('#ffd27a'), lin('#ff3a12'))
    return c, sh, ink, gl
