"""Brackjaw: a harbour brute, half shark and half river-horse, still wearing what they chained him with."""
from kit import *
HIDE, PALE, DEEP, CLOTH_, ROPE, IRON, MOUTH, LEATHER, SHELL = range(9); TUSK, SPINE, EYE, LID, CHAIN, RAG, TOOTH, BARN, KELP, ANCH = range(20, 30)
PAL = {HIDE: '#2f5a72', PALE: '#b9cbbf', DEEP: '#1b3547', CLOTH_: '#4a3a33', ROPE: '#c39a5b', IRON: '#62656f', MOUTH: '#7d2233', LEATHER: '#4b3022', SHELL: '#d8cdb4', TUSK: '#f2e6c4', LID: '#0c1820', CHAIN: '#8a8d97', RAG: '#8f6a2f', TOOTH: '#fbf3dc', ANCH: '#4b4e58'}
RIG = dict(hips=[0, .68, 0], chest=[0, 1.08, .02], neck=[0, 1.36, .16], sh=[.44, 1.22, .05], arm=[.32, .34], armDir=[1, -.95, .08], hip=[.25, .6, 0], leg=[.24, .24], ankle=.12, tail=[[0, .62, -.42], [0, .6, -.62]], ex=[.2, 1.66, .12], exOn=2, jaw=[0, 1.44, .2])
FLEX = {RAG: .8, KELP: 1., SPINE: .1}  # how freely each material trails behind a movement
def shapes():
    r, B = RIG, BONE; u = 1.36; P, A = anatomy(r, u, 1.22, HIDE, PALE, DEEP); pt = Parts(); rng = np.random.default_rng(5); sh, el, wr, d, out = A['sh'], A['el'], A['wr'], A['d'], A['out']
    P += [ball(1, (0, 1.22, -.08), (.38, .26, .28), HIDE, .08), ball(0, (0, .84, .05), (.29, .2, .25), PALE, .05), cap(1, (0, 1.2, .02), (0, 1.42, .14), .27, .2, HIDE, .07)]
    # head: a slab. Upper jaw like an anvil, lower jaw bigger than it should be
    P += [ball(2, (0, 1.58, .16), (.2, .165, .2), HIDE, .04), cap(2, (0, 1.57, .22), (0, 1.53, .47), .165, .125, HIDE, .04), ball(2, (0, 1.52, .5), (.165, .085, .1), HIDE, .03), ball(17, (0, 1.38, .34), (.19, .072, .24), PALE, .01), ball(17, (0, 1.37, .5), (.16, .06, .1), PALE, .03), ball(2, (0, 1.455, .4), (.15, .02, .2), MOUTH, .002), ball(2, (0, 1.438, .5), (.2, .012, .13), HIDE, -.006)]
    P += both(cap(2, (.05, 1.7, .32), (.17, 1.735, .2), .042, .036, HIDE, .014), ball(2, (.125, 1.645, .315), (.05, .032, .045), HIDE, -.012, 0, -.35), ball(2, (.062, 1.6, .565), (.026, .018, .03), HIDE, -.01), ball(2, (.07, 1.585, .55), (.05, .035, .05), HIDE, .015), ball(2, (.165, 1.5, .25), (.07, .085, .11), HIDE, .03), cap(15, (.15, 1.7, .1), (.22, 1.8, .05), .045, .02, HIDE, .015), cap(2, (.13, 1.52, .56), (.16, 1.5, .4), .035, .04, HIDE, .015))
    for z in (1, -1):
        pt.spike((.135 * z, 1.4, .5), (.35 * z, .75, .6), .34, .05, 17, TUSK, bend=(-.1 * z, .55, -.25), flat=.95, K=8, n=9, belly=.1); pt.spike((.1 * z, 1.4, .565), (.2 * z, .9, .5), .2, .034, 17, TUSK, bend=(0, .4, -.2), flat=.95, K=6, n=8, belly=.1)
        for k in range(6): pt.spike(((.145 - .004 * k) * z, 1.462, .53 - k * .05), (.1 * z, -1, .1), .06 if k % 2 else .085, .019, 2, TOOTH, bend=(0, 0, 0), flat=.7, K=4)
        for k in range(5): pt.spike(((.155 - .002 * k) * z, 1.408, .44 - k * .05), (.1 * z, 1, .1), .06, .018, 17, TOOTH, bend=(0, 0, 0), flat=.7, K=4)
    for k in range(3): pt.spike(((k - 1) * .045, 1.45, .595 - abs(k - 1) * .01), (0, -1, .1), .055, .017, 2, TOOTH, bend=(0, 0, 0), flat=.7, K=4)
    eye(pt, (.128, 1.652, .298), (.72, .1, 1), (.038, .019), .38, EYE, LID, lidk=1.2)
    P += fist(wr, d, .2, 4, DEEP, pt, TUSK, .35); T, e = trousers(r, CLOTH_, .175, .15, .42, 1.3, .3, .155, .11); P += T
    hx = .25; P += both(cap(8, (hx, .34, 0), (hx, .12, 0), .1, .095, DEEP, .03), cap(9, (hx, .13, -.03), (hx, .07, .08), .1, .09, DEEP, .03), ball(9, (hx, .06, -.05), (.085, .06, .08), DEEP, .03), *[cap(9, (hx + w * .8, .07, .1), (hx + w * 1.2, .048, .21 - abs(w) * .4), .056, .046, DEEP, .01) for w in (-.075, 0, .075)])
    for w in (-.075, 0, .075): [pt.spike(((hx + w * 1.2) * z, .05, .225 - abs(w) * .4), (w * 2 * z, 0, 1), .1, .03, bone_of(z, 9), TUSK, bend=(0, -.35, 0), flat=.85, belly=.05) for z in (1, -1)]
    # mooring rope for a belt, shackles still on, harpooned shoulder plates of broken hull iron
    for k, y in enumerate((.72, .77, .82)):
        for i in range(26): a, b = i / 26 * 2 * np.pi, (i + 1) / 26 * 2 * np.pi; P.append(cap(0, (np.sin(a) * .335, y - .012, np.cos(a) * .3 + .02), (np.sin(b) * .335, y + .012, np.cos(b) * .3 + .02), .02, .02, ROPE, .002))
    for x, L, w in ((.02, .34, .1), (-.15, .26, .08), (.18, .28, .08)): t = np.linspace(0, 1, 6); pt.ribbon([(x * (1 + .2 * v), .72 - L * v, .325 - abs(x) * .3 + .05 * np.sin(v * 3)) for v in t], w * (1 + .1 * t), (1, 0, -x), 0, RAG, th=.008, n=7)
    P += rings(el, d, (.15, .19, .23), .112, IRON, 4, .03, 1, 0)
    P += [ball(3, along(sh, norm((1, -.35, 0)), .0 + k * .085, (0, .1 - k * .03, 0)), (.215 - k * .012, .075, .25 - k * .015), IRON if k != 1 else LEATHER, .003, 0, -.5 - k * .2) for k in range(3)]
    for z_, L in ((-.13, .24), (0, .34), (.13, .26)): pt.spike((.5, 1.4, .05 + z_), (.5, 1, z_ * 1.5), L, .05, 3, SPINE, bend=(.1, 0, -.1), flat=.35)
    for k in range(15): a = rng.random() * 6.28; rr = rng.random() ** .5; c = np.array([-.5 + np.cos(a) * rr * .12, 1.33 - abs(np.cos(a) * rr) * .06 + .03 * rng.random(), .03 + np.sin(a) * rr * .17]); s = .024 + rng.random() * .026; pt.lathe(c, [(s * 1.3, -.02), (s, s * .9), (s * .62, s * 1.1), (s * .5, s * .6), (0, s * .5)], 5, BARN, n=9)
    pt.chain([(-.42, 1.38, .16), (-.2, 1.12, .36), (.06, .98, .37), (.34, .88, .24)], .042, 1, CHAIN); pt.chain([(.42, 1.36, .2), (.22, 1.2, .37), (.0, 1.11, .4)], .034, 1, CHAIN)
    pt.tube([(0, 1.1, .41), (0, .92, .42)], [.018, .022], 1, ANCH, n=8); pt.tube([(-.1, .99, .415), (-.065, .935, .43), (0, .915, .43), (.065, .935, .43), (.1, .99, .415)], [.004, .022, .026, .022, .004], 1, ANCH, n=8, soft=2); pt.tube([(-.05, 1.07, .415), (.05, 1.07, .415)], [.014, .014], 1, ANCH, n=7)
    for z in (1, -1): w2 = np.array(side(z, along(el, d, .24))); pt.chain([w2 + (0, -.1, 0), w2 + (.03 * z, -.28, .03), w2 + (.01 * z, -.44, 0)], .036, bone_of(z, 4), CHAIN)
    # sail of spines from brow to tail, kelp caught in it, and a shark's tail
    for k in range(13):
        t = k / 12; p = [(0, 1.73, .18), (0, 1.66, .0), (0, 1.48, -.22), (0, 1.15, -.34), (0, .8, -.34)]; x = t * 4; i = min(3, int(x)); q = np.array(p[i]) * (1 - x + i) + np.array(p[i + 1]) * (x - i); dd = norm((0, 1 - 1.15 * t, -.45 - .6 * t)); pt.spike(q - dd * .05, dd, .2 + .24 * np.sin(np.pi * min(1, t * 1.1 + .12)), .06, 2 if t < .24 else 1 if t < .8 else 0, SPINE, bend=(0, 0, -.35), flat=.3, up=(1, 0, 0), K=7, n=8, belly=.2)
    for k in range(7): x = -.3 + k * .1; pt.ribbon([(x, 1.34 - abs(x) * .1, -.28), (x * 1.1, 1.2, -.37), (x * 1.15 + .02, 1.02, -.4), (x * 1.1, .86 - .05 * (k % 2), -.42)], [.02, .032, .03, .004], (1, .1, 0), 1, KELP, n=3)
    P += [cap(13, (0, .66, -.25), (0, .6, -.5), .12, .07, HIDE, .05), cap(14, (0, .6, -.5), (0, .66, -.72), .065, .03, HIDE, .03)]; pt.spike((0, .64, -.66), (0, 1, -.6), .32, .07, 14, SPINE, bend=(0, 0, -.3), flat=.28, up=(1, 0, 0), K=7, n=8); pt.spike((0, .64, -.66), (0, -.7, -.7), .22, .06, 14, SPINE, bend=(0, 0, -.2), flat=.28, up=(1, 0, 0), K=7, n=8)
    return P, pt
def paint(P, N, mat, info, part=None):
    c, sh, ink, gl = base(P, N, mat, info, part, PAL, {SPINE: ('#16303f', '#2b6f86', '#56d3d6', .7, .6), KELP: ('#2c4a2b', '#4f7a3a', '#86a84a', .7, .6)}, {IRON: .95, TUSK: .8, TOOTH: .9, CHAIN: .95, ANCH: .95, HIDE: .55, DEEP: .55, PALE: .3, MOUTH: .8, LEATHER: .4}, {EYE: dict(iris='#3ff0e6', rim='#0f8f9c', top='#1aa9b5', ground='#06212a')}, (((-.3, 1.2), (.1, .92), .012, '#e0a090'), ((.02, 1.26), (.3, .98), .01, '#e0a090')), (RAG,), '#d9b25a', (HIDE, PALE), .2); a = np.abs(P[:, 0])
    if part is None:
        f = mat == HIDE; top = f & (N[:, 1] + .35 * np.sin(a * 16 + P[:, 2] * 13 + noise(P * 5) * 4) > .62); c[top] = lin('#1f4257'); sp = f & (noise(P * 17, 3) > .73) & (N[:, 2] < .5); c[sp] = lin('#63a2a8'); b = f & (N[:, 2] > .3) & (P[:, 1] < 1.25 + .04 * np.sin(a * 40)) & (P[:, 1] > .7) & (a < .27 + .03 * np.sin(P[:, 1] * 50)) & np.isin(info['bone'], [0, 1]); c[b] = lin(PAL[PALE]); g = f & (info['bone'] == 2) & (P[:, 1] < 1.5); c[g] = lin('#86a8a4')
        r = mat == IRON; rs = r & (noise(P * 9, 3) > .66); c[rs] = lin('#8a4b2f'); rp = mat == ROPE; c[rp & (np.sin(np.arctan2(P[:, 0], P[:, 2]) * 60 + P[:, 1] * 120) > .5)] *= .62; cl = mat == CLOTH_; c[cl & (np.sin(P[:, 1] * 70) > .8)] = lin('#6b5342')
    else: m = mat == BARN; c[m] = np.where((part[m, 0] > .55)[:, None], lin('#3b2a33'), lin('#e6dcc2')); ink[m] = ss(.5, .2, np.abs(part[m, 1])) * .6
    return c, sh, ink, gl
