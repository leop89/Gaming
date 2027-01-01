"""The small birds, all on Nestaeric's feathered robin model (CC BY 4.0): each one reshaped (bill, crest, girth, head, tail, legs) and
repainted feather by feather from the real bird's markings. Perched, it is the model's own standing pose; the open wings of its rest
pose are the ones it flies on. Needs the .blend named in BW_ROBIN."""
import sys, os, bpy, numpy as np
import birds
from birds import sm, mix, NZ, BLK, WHT
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; from scipy.spatial import cKDTree
SRC = os.environ.get('BW_ROBIN', '/tmp/dl/r/eurasian robin_free_blender.blend')
A = lambda *c: np.array(c, float)
def read():
    bpy.ops.wm.open_mainfile(filepath=SRC); out = {}; dg = bpy.context.evaluated_depsgraph_get()
    for n in ('robin_body', 'robin_feather', 'robin_wings'):
        o = bpy.data.objects[n]; me = o.data; me.calc_loop_triangles(); V = np.array([v.co[:] for v in me.vertices]); M = np.array(o.matrix_world); V = V@M[:3, :3].T+M[:3, 3]; ev = o.evaluated_get(dg); PV = np.array([v.co[:] for v in ev.data.vertices])@M[:3, :3].T+M[:3, 3]; sw = lambda q: np.c_[-q[:, 1], q[:, 0], q[:, 2]]
        F = np.array([t.vertices[:] for t in me.loop_triangles]); mi = np.array([t.material_index for t in me.loop_triangles]); g = [k.name for k in o.vertex_groups]; W = {k: np.zeros(len(V)) for k in ('head', 'tail', 'body')}
        for v in me.vertices:
            for q in v.groups: k = g[q.group]; W['tail' if k.startswith('Tail') else 'head' if k.startswith('Neck') or 'Head' in k else 'body'][v.index] += q.weight
        up = sm(.0635, .0675, sw(PV)[:, 2])*sm(-.016, -.010, sw(PV)[:, 0]); W['head'] = np.maximum(W['head'], up); W['body'] *= 1-up  # some of the face hangs on the spine in the original
        E = np.array([e.vertices[:] for e in me.edges]); _, lb = connected_components(coo_matrix((np.ones(len(E)), (E[:, 0], E[:, 1])), (len(V),)*2), directed=False); out[n] = (sw(PV), F, mi, W, lb)
        if n == 'robin_wings': out['open'] = (sw(V), F, mi, W, lb)
    return out
# ---- paint. P is in the model's own metres before reshaping: x forward, y left, z up from the perch. U: 1 on the back, -1 on the belly
gr = lambda P: NZ(P, 420)*.5+NZ(P, 900)*.5
under = lambda P, U, a=.22, b=-.10: sm(a, b, U+.10*gr(P))
def H(P): d = P-A(.0083, .0005, .0774); return d[:, 0]*.955+d[:, 1]*.297, np.abs(d[:, 1]*.955-d[:, 0]*.297), d[:, 2]  # the head is turned a little: ahead of the eye, out from the middle, above the eye
line = lambda P, z0, k, w: (lambda u, v, z: np.exp(-((z-z0-k*u)/w)**4))(*H(P))  # a stripe along the side of the head
def robin(P, U, tl, hd):
    c = np.tile([.080, .077, .070], (len(P), 1)); h = hd*sm(.0585, .0625, P[:, 2]+.0006*gr(P)); br = under(P, U)*(1-tl)*(1-h); c = mix(c, A(.285, .092, .030), br); c = mix(c, WHT*.85, br*sm(.002, -.010, P[:, 0])*sm(.040, .030, P[:, 2])); c = mix(c, BLK*1.9, h)
    return mix(c, WHT*.75, .8*hd*sm(.0695, .0670, P[:, 2])*sm(.0600, .0620, P[:, 2])*sm(.006, .012, P[:, 0])*(np.sin(P[:, 1]*1500+gr(P)*2) > .2))
def bluebird(P, U, tl, hd): c = np.tile([.040, .072, .145], (len(P), 1)); br = under(P, U, .22, -.08)*(1-tl)*(1-hd*sm(.060, .064, P[:, 2])); c = mix(c, A(.175, .076, .038), br); return mix(c, WHT*.9, br*sm(.010, -.004, P[:, 0])*sm(.044, .034, P[:, 2]))
def oriole(P, U, tl, hd): c = np.tile(BLK*1.25, (len(P), 1)); og = A(.46, .135, .012); c = mix(c, og, np.clip(under(P, U)+sm(-.022, -.028, P[:, 0])*sm(-.2, .1, U), 0, 1)*(1-tl*.4)); return mix(c, BLK*1.25, hd*sm(.0555, .0590, P[:, 2]+.0008*gr(P)))
def tanager(P, U, tl, hd): c = np.tile([.36, .020, .011], (len(P), 1)); return c*(1-.22*sm(0, .8, U))[:, None]
def waxwing(P, U, tl, hd):
    c = np.tile([.185, .128, .086], (len(P), 1)); c = mix(c, [.120, .122, .128], sm(-.016, -.030, P[:, 0])*sm(-.2, .3, U)); be = under(P, U)*(1-tl); c = mix(c, [.205, .150, .105], be); c = mix(c, [.36, .30, .13], be*sm(.046, .034, P[:, 2])); c = mix(c, WHT*.85, be*sm(-.012, -.020, P[:, 0])); u, v, z = H(P)
    c = mix(c, WHT*.75, hd*line(P, -.0050, .10, .0012)*sm(-.004, -.001, u)); return mix(c, BLK, hd*np.clip(np.exp(-((z+.0006-.10*u)/.0030)**4)*sm(-.0075, -.0045, u)+sm(-.0070, -.0085, z)*sm(-.0125, -.0110, z)*sm(.0015, .0040, u), 0, 1))
def bunting(P, U, tl, hd): c = np.tile([.018, .078, .235], (len(P), 1)); c = mix(c, [.022, .036, .180], hd*sm(.055, .066, P[:, 2])); c = mix(c, [.014, .040, .125], sm(.2, .9, U)*(1-hd)*.6); u, v, z = H(P); return mix(c, BLK*1.4, hd*sm(.0055, .0075, u)*sm(.0035, .0015, z)*sm(-.0085, -.0070, z))
def brows(P, c, crown, brow, w): u, v, z = H(P); c = mix(c, brow, w*sm(-.0004, .0008, z)); c = mix(c, crown, w*sm(.0030, .0040, z)); c = mix(c, brow, w*sm(.0040, .0052, z)*sm(.0016, .0008, v)); return mix(c, crown, w*np.exp(-((z+.0016+.05*u)/.0014)**4)*sm(-.001, -.0025, u))  # crown stripes, a pale brow, a dark line behind the eye
def sparrow(P, U, tl, hd):
    c = np.tile([.150, .098, .058], (len(P), 1)); c = mix(c, WHT*.86, under(P, U)*(1-tl)); h = hd*sm(.058, .064, P[:, 2]); u, v, z = H(P); c = mix(c, [.165, .140, .112], h*.95); c = brows(P, c, A(.105, .054, .030), A(.215, .195, .165), hd); c = mix(c, WHT*.85, hd*sm(-.0085, -.0100, z)*sm(-.004, .000, u))
    return mix(c, A(.080, .042, .024), hd*np.clip(np.exp(-((z+.0098-.30*u)/.0013)**4)*sm(-.004, -.001, u)*sm(.0055, .0040, u), 0, 1))
def blackbird(P, U, tl, hd): return np.tile(BLK*1.05, (len(P), 1))
def meadowlark(P, U, tl, hd):
    c = np.tile([.165, .118, .070], (len(P), 1)); Y = A(.42, .285, .026); yl = under(P, U, .10, -.18)*(1-tl); c = mix(c, Y, yl); c = mix(c, WHT*.72, yl*sm(-.004, -.014, P[:, 0])*sm(.040, .030, P[:, 2])); h = hd*sm(.0615, .066, P[:, 2]); u, v, z = H(P); c = mix(c, [.25, .205, .145], h); c = brows(P, c, A(.060, .040, .026), A(.33, .275, .19), hd)
    c = mix(c, Y, hd*np.clip(sm(-.0068, -.0085, z)*sm(-.003, .001, u)+sm(.0035, .0050, u)*sm(-.0004, .0008, z)*sm(.0036, .0026, z), 0, 1)); y = np.abs(P[:, 1]-.0010); return mix(c, BLK*1.2, yl*np.exp(-((P[:, 2]-(.0465+.95*y))/.0034)**4)*sm(.0185, .0165, y)*sm(-.001, .006, P[:, 0]))
def swallow(P, U, tl, hd): BL = A(.012, .026, .072); c = np.tile(BL, (len(P), 1)); c = mix(c, [.30, .175, .098], under(P, U)*(1-tl)); u, v, z = H(P); c = mix(c, BL, hd*sm(.0600, .0640, P[:, 2])); c = mix(c, A(.200, .055, .022), hd*np.clip(sm(-.0030, -.0046, z)*sm(-.0045, -.002, u)*sm(.0570, .0590, P[:, 2])+sm(.0025, .0042, u)*sm(-.0002, .0010, z), 0, 1)); return mix(c, BL, np.exp(-((P[:, 2]-.0545)/.0028)**4)*under(P, U)*sm(.0, .006, P[:, 0]))
def cardinal(P, U, tl, hd): c = np.tile([.300, .020, .013], (len(P), 1)); c = mix(c, [.180, .032, .026], sm(.1, .8, U)*(1-hd)*.8); u, v, z = H(P); return mix(c, BLK, hd*sm(.0030, .0048, u+.0004*gr(P))*sm(.0040, .0025, z)*sm(-.0150, -.0125, z))
def goldfinch(P, U, tl, hd): c = np.tile([.44, .315, .024], (len(P), 1)); c = mix(c, [.30, .215, .030], sm(.1, .8, U)*(1-hd)*.8); c = mix(c, WHT*.95, sm(-.020, -.027, P[:, 0])*(1-tl)); u, v, z = H(P); return mix(c, BLK*1.1, hd*sm(.0002, .0014, z+.0003*gr(P))*sm(-.0030, -.0010, u))
def junco(P, U, tl, hd): c = np.tile([.062, .066, .074], (len(P), 1)); c = mix(c, [.082, .070, .062], sm(.2, .8, U)*(1-hd)*.7); return mix(c, WHT*.98, under(P, U)*(1-tl)*sm(.0465, .0440, P[:, 2]+.0008*gr(P)))
def chickadee(P, U, tl, hd): c = np.tile([.120, .121, .115], (len(P), 1)); be = under(P, U)*(1-tl); c = mix(c, [.36, .30, .22], be); c = mix(c, WHT*.98, be*sm(.012, .004, np.abs(P[:, 1]))); h = hd*sm(.0590, .0615, P[:, 2]); u, v, z = H(P); c = mix(c, WHT*1.0, h); c = mix(c, BLK*1.1, h*sm(-.0020, -.0008, z+.08*u+.0004*gr(P))); return mix(c, BLK*1.1, hd*sm(-.0070, -.0085, z+.0006*gr(P))*sm(-.0025, .0005, u-.35*(z+.008)+.0008*gr(P))*sm(.0570, .0600, P[:, 2]))
def bluejay(P, U, tl, hd):
    c = np.tile([.066, .122, .275], (len(P), 1)); c = mix(c, [.33, .325, .32], under(P, U)*(1-tl)); u, v, z = H(P); c = mix(c, WHT*.95, hd*sm(.0016, .0004, z)*sm(.45, .15, U)*sm(.0585, .0610, P[:, 2]))
    col = np.exp(-((P[:, 2]-.0585)/.0023)**4)*under(P, U, .5, .2)*sm(-.004, .003, P[:, 0]); back = np.exp(-((u+.0105+.35*(z+.004))/.0018)**4)*hd*sm(.0565, .059, P[:, 2])*sm(.0055, .004, z); return mix(c, BLK, np.clip(col+back+hd*line(P, -.0004, .05, .0010)*sm(.0030, .0045, u), 0, 1))
# dark or pale centres down each feather: how much, and what colour
def st_sparrow(P, U, tl, hd): be = under(P, U)*sm(.030, .038, P[:, 2])*(1-hd*sm(.062, .066, P[:, 2])); return np.clip(be+sm(.0, .3, U)*(1-hd*sm(.062, .066, P[:, 2])), 0, 1), A(.055, .027, .015)
def st_lark(P, U, tl, hd): y = np.abs(P[:, 1]-.001); return np.clip(sm(.05, .3, U)*(1-hd*.8)+under(P, U, .3, .0)*sm(.012, .016, y)*(1-hd*.8), 0, 1), A(.040, .025, .016)
# ---- wings and tail. t runs root to tip of a feather, e -1..1 across it, big: a flight feather, mid: a greater covert, q: where along the wing (0 body, 1 tip)
def plain(edge=2.0, amt=.24): return lambda c, wc, t, e, big, mid, q: mix(c, A(*wc)*edge, sm(.30, .95, np.abs(e))*amt)
def barred(bar, edge, amt=.8, both=False): return lambda c, wc, t, e, big, mid, q: mix(mix(c, edge, sm(.45, .95, np.abs(e))*amt*big), bar, np.clip(sm(.76, .86, t)*mid+both*sm(.80, .9, t)*(1-big)*(1-mid)*(q > .3), 0, 1))
def w_black(c, wc, t, e, big, mid, q): sh = (1-big)*(1-mid); return mix(mix(c, A(.40, .018, .008), sh*sm(.1, .3, t)), A(.46, .30, .05), mid*sm(.35, .6, t))
def w_jay(c, wc, t, e, big, mid, q): c = mix(c, BLK, np.exp(-(((t*np.where(big > .5, 13, 6)) % 1-.5)/.16)**4)*.9*sm(.15, .3, t)*np.clip(big+mid, 0, 1)); return mix(c, WHT, sm(.88, .94, t)*np.clip(big*(q < .6)+mid, 0, 1))
def w_wax(c, wc, t, e, big, mid, q): return mix(c, A(.45, .015, .010), sm(.970, .982, t)*big*(q > .18)*(q < .27))
def w_streak(c, wc, t, e, big, mid, q): c = mix(c, A(.21, .145, .085), sm(.35, .9, np.abs(e))*.8); return mix(c, A(.34, .29, .22), sm(.88, .95, t)*mid*.8)
def w_lark(c, wc, t, e, big, mid, q): b = (np.sin(t*42) > .1)*sm(.15, .45, np.abs(e)); return mix(c, A(.28, .215, .140), b*.8)
tcorner = lambda col, a=.0052, t0=.93: lambda C, y, t, e: np.where(((np.abs(y) > a) & (t > t0))[:, None], col, C)
touter = lambda col, a=.0085: lambda C, y, t, e: np.where((np.abs(y) > a)[:, None], col, C)
tband = lambda col, t0=.88: lambda C, y, t, e: np.where((t > t0)[:, None], col, C)
def tjay(C, y, t, e): C = np.where((np.abs((t*15) % 1-.5) < .16)[:, None], BLK, C); return np.where(((np.abs(y) > .003) & (t > .92))[:, None], WHT, C)
SP = dict(  # rule, life length m, bill colour, bill (length, depth), legs, wing, tail; then what else is different about it
 Robin=dict(rule=robin, L=.250, bill=(.52, .30, .035), leg=(.10, .065, .04), wc=(.060, .057, .052), tc=(.040, .038, .036), ring=WHT*.62, wing=plain(), tail=tcorner(WHT*.7), tip=1),
 Bluebird=dict(rule=bluebird, L=.180, bill=(.020, .020, .022), leg=(.025, .024, .024), wc=(.034, .064, .138), tc=(.031, .058, .128), wing=plain(2., .15), bs=(.85, .95)),
 Oriole=dict(rule=oriole, L=.200, bill=(.050, .054, .062), leg=(.050, .054, .062), wc=(.013, .013, .015), tc=(.013, .013, .015), wing=barred(WHT*.95, WHT*.8, .55), tail=touter(A(.46, .135, .012)), bs=(1.15, 1.05), tl=1.05),
 Tanager=dict(rule=tanager, L=.175, bill=(.17, .15, .11), leg=(.07, .06, .055), wc=(.012, .012, .014), tc=(.012, .012, .014), wing=plain(1.6, .3), bs=(1.0, 1.35), tl=.92),
 Waxwing=dict(rule=waxwing, L=.165, bill=(.018, .018, .018), leg=(.022, .022, .022), wc=(.082, .084, .092), tc=(.062, .064, .070), wing=w_wax, tail=tband(A(.52, .36, .03)), bs=(.72, 1.0), tl=.85, crest=.0085, fat=1.02, leg_=.80),
 Bunting=dict(rule=bunting, L=.140, bill=(.16, .165, .175), leg=(.03, .028, .028), wc=(.022, .026, .040), tc=(.020, .030, .060), wing=lambda c, wc, t, e, b, m, q: mix(c, A(.018, .078, .235), np.clip(sm(.35, .9, np.abs(e))*b*.8+(1-b)*.8, 0, 1)), bs=(.78, 1.45), hs=1.04),
 Sparrow=dict(rule=sparrow, L=.155, bill=(.085, .072, .062), leg=(.26, .165, .115), wc=(.110, .064, .036), tc=(.120, .070, .040), wing=w_streak, streak=st_sparrow, bs=(.80, 1.40), tl=1.12, hs=1.03),
 Blackbird=dict(rule=blackbird, L=.215, bill=(.016, .016, .017), leg=(.018, .018, .018), wc=(.012, .012, .014), tc=(.012, .012, .014), wing=w_black, bs=(1.30, 1.15), tl=1.02),
 Meadowlark=dict(rule=meadowlark, L=.235, bill=(.135, .130, .125), leg=(.30, .19, .13), wc=(.150, .105, .060), tc=(.150, .110, .068), wing=w_lark, streak=st_lark, tail=touter(WHT*.95, .0065), bs=(1.65, 1.15), tl=.66, fat=1.10, leg_=1.12),
 Swallow=dict(rule=swallow, L=.170, bill=(.014, .014, .015), leg=(.022, .020, .020), wc=(.014, .020, .040), tc=(.012, .018, .040), wing=plain(1.8, .25), tail=lambda C, y, t, e: np.where(((np.abs(y) > .003) & (t > .52) & (t < .60))[:, None], WHT*.8, C), bs=(.48, .75), tl=.82, fork=.42, fat=.90, leg_=.55, span=1.16),
 Cardinal=dict(rule=cardinal, L=.220, bill=(.50, .115, .025), leg=(.12, .055, .042), wc=(.175, .026, .020), tc=(.215, .022, .016), wing=lambda c, wc, t, e, b, m, q: mix(c, A(.30, .020, .013), sm(.3, .9, np.abs(e))*.8), bs=(.88, 1.90), tl=1.22, crest=.0130, hs=1.03),
 Goldfinch=dict(rule=goldfinch, L=.130, bill=(.44, .215, .085), leg=(.25, .15, .11), wc=(.013, .013, .015), tc=(.013, .013, .015), wing=barred(WHT, WHT*.9, .55), tail=lambda C, y, t, e: np.where((sm(.2, .9, np.abs(e))*(t > .55) > .6)[:, None], WHT*.7, C), bs=(.66, 1.45), tl=.80, hs=1.06, fork=.12),
 Junco=dict(rule=junco, L=.155, bill=(.50, .315, .27), leg=(.21, .13, .10), wc=(.054, .054, .058), tc=(.046, .048, .054), wing=plain(1.9, .4), tail=touter(WHT, .0085), bs=(.72, 1.30), tl=1.05, hs=1.05),
 Chickadee=dict(rule=chickadee, L=.135, bill=(.016, .016, .016), leg=(.055, .064, .078), wc=(.070, .070, .072), tc=(.070, .070, .072), wing=barred(WHT*.55, WHT*.85, .75), bs=(.55, .95), tl=1.12, hs=1.16, fat=1.05),
 BlueJay=dict(rule=bluejay, L=.280, bill=(.016, .016, .017), leg=(.020, .020, .021), wc=(.050, .125, .310), tc=(.052, .125, .300), wing=w_jay, tail=tjay, bs=(1.30, 1.35), tl=1.32, crest=.0105, fat=.96))
EY = A(.0083, .0005, .0774)
def warp(V, W, s, op):
    """one smooth change of shape for everything that belongs to the bird, feathers included"""
    V = V.copy(); hd, tl = W['head'], W['tail']; bl, bd = s.get('bs', (1, 1)); fat, hs, tk, ck = s.get('fat', 1), s.get('hs', 1), s.get('tl', 1), s.get('crest', 0); lk = s.get('leg_', 1)
    b = hd*sm(.0155, .0185, V[:, 0])*sm(.0680, .0705, V[:, 2])*(np.abs(V[:, 1]-.003) < .009)*(0 if op else 1); d = V[:, 0]-.0165; ax = np.c_[d, .0028+.32*d.clip(0), .0748+.10*d.clip(0)]  # along the bill, which is turned a little
    q = V-np.c_[V[:, 0], ax[:, 1], ax[:, 2]]; T = np.c_[.0165+d*bl, .0028+.32*d.clip(0)*bl, .0748+.10*d.clip(0)*bl]+q*[0, bd**.8, bd]; V = mix(V, V*0, b)+T*b[:, None]
    if ck: k = np.exp(-((V[:, 0]+.0055)/.0085)**2-((V[:, 1]-.0010)/.0042)**2)*sm(.0765, .0845, V[:, 2])*hd; V += k[:, None]*ck*A(-.75, 0, 1.0)
    if not op:
        V = V+((V-EY-[-.006, 0, 0])*(hs-1))*(hd*sm(.056, .066, V[:, 2]))[:, None]; g = (1-hd*sm(.058, .066, V[:, 2]))*(1-tl)*sm(.022, .034, V[:, 2]); V[:, 1] += (V[:, 1]-.0005)*(fat-1)*g
        leg = sm(.0275, .0235, V[:, 2])*(np.abs(V[:, 0]) < .05)*(1-tl); V[:, 2] = V[:, 2]*lk+(1-leg)*0 if lk == 1 else np.where(leg > .5, V[:, 2]*lk, V[:, 2]-.0245*(1-lk))
    r = A(-.030, .0095 if not op else 0, .0290 if not op else .0290); fk = 1+s.get('fork', 0)*sm(.0015, .016 if not op else .030, np.abs(V[:, 1]-r[1]))*1.; V = V+((V-r)*[1, .8, 1]*(tk*fk-1)[:, None])*(tl*sm(-.026, -.040, V[:, 0]))[:, None]
    if op: V[:, 1] *= 1+(s.get('span', 1)-1)*(1-tl)
    return V
def make(name, src):
    s = SP[name]; rule, K = s['rule'], s['L']/.121*.98; grab = {}; none = lambda C, y, t, e: C; base = name if name in birds.SP else 'Robin'
    exp = birds.Creature.export; birds.Creature.export = lambda s_: grab.setdefault('c', s_)
    try: r = birds.bird(base)
    finally: birds.Creature.export = exp
    c = grab.get('c', r); c.name = 'Bird_'+name; ix = {k: i for i, k in enumerate(c.order)}; NM = {}; c.parts = []; g = np.random.default_rng(2); BK = A(-.62, 0, .78)
    # the wings hinge where this bird's do
    OV = src['open'][0]*[1, s.get('span', 1), 1]; far = np.abs(OV[:, 1]).max(); sh, wr, tp = [A(np.percentile(OV[np.abs(np.abs(OV[:, 1])-y) < .004][:, 0], 82), y, np.percentile(OV[np.abs(np.abs(OV[:, 1])-y) < .004][:, 2], 78)) for y in (.016, far*.52, far*.94)]
    drop = A(0, 0, -.0245*(1-s.get('leg_', 1)))
    for X, m in (('L', 1), ('R', -1)): q = A(1, m, 1); p = lambda v: (v*q+drop)*K; c.bones['wing1'+X] = ('body', p(sh), p(wr)); c.bones['wing2'+X] = ('wing1'+X, p(wr), p(tp)); c.bones['fold'+X] = ('body', p(sh), p(sh+[-.04, 0, -.02]))
    HB = A(-.004, .001, .058)+drop; c.bones['head'] = ('body', HB*K, (HB+[.012, 0, .018])*K); c.bones['body'] = ('root', (A(-.012, 0, .036)+drop)*K, (A(.004, 0, .058)+drop)*K); c.bones['tail'] = ('body', (A(-.028, .009, .030)+drop)*K, (A(-.055, .012, .020)+drop)*K)
    c.bones['legs'] = ('body', (A(-.004, 0, .030)+drop)*K, (A(-.004, 0, .012)+drop)*K); c.order = list(c.order)+['legs'] if 'legs' not in c.order else c.order; ix = {k: i for i, k in enumerate(c.order)}
    def add(mat, V, F, C, W, UV, N): NM[len(c.parts)] = N; c.parts.append((mat, V*K, F, C.clip(.002), W, UV))
    def wts(W, fold=None, n=0):
        o = np.zeros((n, len(c.order)))
        if fold is not None: o[np.arange(n), np.where(fold > 0, ix['foldL'], ix['foldR'])] = 1; return o
        for k in W: o[:, ix[k]] += W[k]
        return c.norm4(o+1e-9*(np.arange(len(c.order)) == ix['body']))
    def flight(V): o = np.zeros((len(V), len(c.order))); y = np.abs(V[:, 1]); q = sm(wr[1]*.80, wr[1]*1.20, y); L_ = V[:, 1] > 0; o[L_, ix['wing1L']] = 1-q[L_]; o[L_, ix['wing2L']] = q[L_]; o[~L_, ix['wing1R']] = 1-q[~L_]; o[~L_, ix['wing2R']] = q[~L_]; return o
    norm = lambda V, F: (lambda N: N/(np.linalg.norm(N, axis=1, keepdims=True)+1e-12))(birds.smooth(V, F))
    # the bird under the feathers: bill, legs, lids and eyes
    V, F, mi, W, lb = src['robin_body']; N0 = norm(V, F); col = rule(V, N0@BK, W['tail'], W['head'])*.7; leg = sm(.0245, .0225, V[:, 2])*(np.abs(V[:, 0]) < .05); col = mix(col, s['leg'], leg); col = mix(col, BLK*2, leg*sm(.0030, .0016, V[:, 2])*.7)
    bill = W['head']*sm(.0158, .0172, V[:, 0])*sm(.0685, .0700, V[:, 2]); col = mix(col, s['bill'], bill); col = mix(col, A(*s['bill'])*.45, bill*sm(.0280, .0296, V[:, 0])*s.get('tip', .3)); eye = np.zeros(len(V), bool); eye[np.unique(F[mi == 1])] = True; ec = [V[eye & (V[:, 1]*k > 0)].mean(0) for k in (1, -1)]; rr = np.median([np.linalg.norm(V[eye & (V[:, 1]*k > 0)]-e, axis=1).max() for k, e in zip((1, -1), ec)])
    d = np.min([np.linalg.norm(V-e, axis=1) for e in ec], 0); ring = np.exp(-((d-rr*1.12)/(rr*.16))**2)*W['head']; col = mix(col, s.get('ring', BLK*1.5), ring*(np.abs(V[:, 2]-ec[0][2]) > rr*.35)); wb = wts(W, None, len(V)); lg = (sm(.0285, .0225, V[:, 2])*(np.abs(V[:, 0]) < .05)*(1-W['tail'].clip(0, 1)))[:, None]; wb = wb*(1-lg)+lg*(np.arange(len(c.order)) == ix['legs']); V0 = V; V = warp(V, W, s, False); N = norm(V, F); f = F[mi != 1]; u, iv = np.unique(f, return_inverse=True); add('Skin', V[u], iv.reshape(-1, 3), col[u], wb[u], None, N[u])
    ec = [V[eye & (V0[:, 1]*k > 0)].mean(0) for k in (1, -1)]; f = F[mi == 1]; u, iv = np.unique(f, return_inverse=True); q = V[u]; e = np.where((V0[u, 1] > 0)[:, None], ec[0], ec[1]); k = (q-e)/np.linalg.norm(q-e, axis=1, keepdims=True); add('Eye', q, iv.reshape(-1, 3), np.tile([.012, .007, .004], (len(q), 1)), wb[u], None, k)
    body = cKDTree(V0); BN0, BN = N0, N
    for part in ('robin_feather', 'robin_wings', 'open'):
        P0, F, mi, W, lb = src[part]; op = part == 'open'; wing = part != 'robin_feather'; n = lb.max()+1; cnt = np.bincount(lb).astype(float); mean = lambda A_: np.stack([np.bincount(lb, A_[:, i])/cnt for i in range(A_.shape[1])], 1); c0 = mean(P0); V = warp(P0, W, s, op)
        N = norm(V, F); ce = mean(V); no = mean(N); no /= np.linalg.norm(no, axis=1, keepdims=True)+1e-12; q = V-ce[lb]; cov = np.zeros((n, 3, 3)); np.add.at(cov, lb, q[:, :, None]*q[:, None]); ax = np.linalg.eigh(cov)[1][:, :, 2]
        out = ce-A(.004, 0, .055); no = np.where(((no*out).sum(1) < 0)[:, None], -no, no); no = no*np.sign(no@BK+1e-9)[:, None] if op else no; hd = np.bincount(lb, W['head'])/cnt; tl = np.bincount(lb, W['tail'])/cnt
        rd = np.tile(A(1., 0, .1), (n, 1))-np.c_[0*tl, np.sign(ce[:, 1])*.45*(tl < .5), 0*tl] if op else np.where((tl > .5)[:, None], [1., 0, .5], np.where((hd > .5)[:, None], [1., 0, .1], [1., 0, .35])); ax = np.where(((ax*rd).sum(1) > 0)[:, None], -ax, ax)  # from root to tip
        sd = np.cross(no, ax); sd /= np.linalg.norm(sd, axis=1, keepdims=True)+1e-12; a, b = (q*ax[lb]).sum(1), (q*sd[lb]).sum(1); lo, hi = np.full(n, 9.), np.full(n, -9.); np.minimum.at(lo, lb, a); np.maximum.at(hi, lb, a); bm = np.zeros(n); np.maximum.at(bm, lb, np.abs(b)); t = (a-lo[lb])/(hi-lo)[lb].clip(1e-9); e = b/bm[lb].clip(1e-9); ln = hi-lo; long_ = ln > (.018 if wing else .024)
        cell = np.where(long_, 0, 1 if wing else 2); cell = np.where((hd > .5) & ~wing, np.where(g.uniform(size=n) < .5, 2, 3), cell); UV = np.stack([(cell[lb]+.5+.47*e)*.25, 1-t], 1); R = c0-ax*(ln*.35)[:, None]; near = body.query(c0)[1]; root = rule(R, BN0[near]@BK, tl, hd)
        if wing:
            isT = tl > .5; mid = ~long_ & (ln > .0105); q_ = np.clip((np.abs(ce[:, 1])/far) if op else sm(-.004, -.034, c0[:, 0]), 0, 1); C = np.tile(s['wc'], (len(V), 1))*(.48+.50*t)[:, None]; C = mix(C, BLK*1.5, (sm(.55, .0, np.abs(e))*long_[lb])*.20); C = mix(C, A(*s['wc'])*1.35, .5*(~long_[lb])); C = s['wing'](C, s['wc'], t, e, long_[lb]*1., mid[lb]*1., q_[lb])
            T = np.tile(s['tc'], (len(V), 1))*(.70+.40*t)[:, None]*(1-.20*np.exp(-(e/.12)**2))[:, None]; y0 = (c0[:, 1]-(0 if op else .0105))*(.5 if op else 1); C = np.where(isT[lb][:, None], s.get('tail', none)(T, y0[lb], t, e), C)
        else:
            C = root[lb]*((.50+.62*t)*(1-.16*np.exp(-(e/.10)**2)))[:, None]; C = np.where((tl > .5)[lb][:, None], A(*s['tc'])*(.8+.3*t)[:, None], C)
            if 'streak' in s: w, sc = s['streak'](R, BN0[near]@BK, tl, hd); C = mix(C, sc, w[lb]*sm(.85, .35, np.abs(e))*(g.random(n) < .85)[lb])
        C = C*g.normal(1, .11, n)[lb][:, None]; nb = BN[near]; nb = np.where(((nb*out).sum(1) < 0)[:, None], -nb, nb); nn = (no if op else no*.55+nb*.45)[lb]+sd[lb]*(e*.38)[:, None]; fn = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); F = np.where(((fn*nn[F].sum(1)).sum(1) < 0)[:, None], F[:, ::-1], F)
        wt = flight(V) if op else wts(None, np.sign(ce[lb, 1]), len(V)) if wing else wts(W, None, len(V)); add('Feather', V+drop*op, F, C, wt, UV, nn)
    c.normals = NM; return c
if __name__ == '__main__':
    src = read(); fly = 'fly' in os.environ
    for n in sys.argv[1:] or SP:
        c = make(n, src); o, ao = c.export(); L = SP[n]['L']; [setattr(ao.pose.bones[w+q], 'scale', (.001,)*3) for q in 'LR' for w in (('fold',) if fly else ('wing1', 'wing2'))]
        if fly: ao.pose.bones['legs'].rotation_mode = 'XYZ'; ao.pose.bones['legs'].rotation_euler = (0, 0, 1.1)  # tucked back
        birds.preview(f'/tmp/b_{n}{"F" if fly else ""}.png', [(.9, .1), (1.57, .05), (.15, .1)], size=(1200, 420), target=(-L*.10, 0, L*.36), dist=L*float(os.environ.get('near', 2.1)), hair=birds.FT, lens=60, samples=20, k=L*1.4)
