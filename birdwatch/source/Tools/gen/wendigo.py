"""The Wendigo. A starved giant on scanned anatomy, stilted on long hocks, with a stag's skull where the face should be."""
import sys
from scans import *
HP, KN, HK, BL, TO = v3(-.07, .118, 1.33), v3(.13, .165, .87), v3(-.22, .170, .43), v3(-.02, .185, .050), v3(.085, .195, .020)
SH, EL, WR = v3(.03, .285, 2.02), v3(-.13, .420, 1.50), v3(.05, .425, 1.00)
HEAD = v3(.300, 0, 2.235); TILT = rot('y', 19.); K = 1.16     # where the skull sits, how it hangs, how big it is
put = lambda P: (np.asarray(P, float)*K)@TILT.T+HEAD
def skeleton():
    c = Creature('Wendigo', 21); c.bone('root', None, (0, 0, 0), (0, 0, .15)); c.bone('pelvis', 'root', (-.07, 0, 1.35), (-.06, 0, 1.50)); c.bone('spine1', 'pelvis', (-.06, 0, 1.50), (-.05, 0, 1.76)); c.bone('spine2', 'spine1', (-.05, 0, 1.76), (.03, 0, 2.06)); c.bone('neck', 'spine2', (.03, 0, 2.06), (.21, 0, 2.21)); c.bone('head', 'neck', (.21, 0, 2.21), (.45, 0, 2.18)); c.bone('jaw', 'head', put((-.072, 0, -.028)), put((.12, 0, -.08)))
    c.bone2('arm1', 'spine2', SH, EL, False); c.bone2('arm2', 'arm1', EL, WR); c.bone2('arm3', 'arm2', WR, (.10, .42, .78)); c.bone2('leg1', 'pelvis', HP, KN, False); c.bone2('leg2', 'leg1', KN, HK); c.bone2('leg3', 'leg2', HK, BL); return c
def body(c):
    b = Body(); b.jw = np.zeros(len(b.V)); w = b.G[:, 0]*np.exp(-(b.V[:, 1]/.075)**2); b.V[:, 2] += w*np.clip(.86-b.V[:, 2], 0, 1)*.7
    P = [(-.07, 0, 1.36), (-.080, 0, 1.42), (-.085, 0, 1.51), (-.080, 0, 1.63), (-.075, 0, 1.79), (-.035, 0, 1.95), (.055, 0, 2.085), (.130, 0, 2.140), (.215, 0, 2.205)]
    torso(b, [v3(*q) for q in P], [(.84, .84), (.70, .76), (.66, .74), (.80, .90), (1.06, 1.12), (1.10, 1.16), (.95, 1.0), (.95, 1.0)], v3(1, 0, -.1), .3*np.eye(3))
    for S, s in (('l', 1), ('r', -1)):
        m = lambda p: v3(p[0], p[1]*s, p[2]); b.lay('clavicle_'+S, m((.045, .035, 2.03)), m(SH), (1, 0, 0), (1, 0, 0), 1.25, tail='upperarm_'+S); b.lay('upperarm_'+S, m(SH), m(EL), (-1, 0, 0), m((-1, .15, 0)), (.98, .98), tail='lowerarm_'+S); b.lay('lowerarm_'+S, m(EL), m(WR), (-1, 0, 0), m((-1, .15, 0)), .95, tail='hand_'+S)
        b.hand(S, m(WR), m((.20, -.04, -1)), m((.25, 1, 0)), 1.42, 1.72, .86, .16); b.lay('thigh_'+S, m(HP), m(KN), (1, 0, 0), m((1, .1, .4)), (1.02, .92), tail='calf_'+S); b.lay('calf_'+S, m(KN), m(HK), (1, 0, 0), m((1, .1, -.5)), (.92, .86), tail='foot_'+S)
        b.lay('foot_'+S, m(HK), m(BL), (0, 0, 1), (1, 0, .4), .92, tail='ball_'+S); b.lay('ball_'+S, m(BL), m(TO), (0, 0, 1), (0, 0, 1), 1.15, t0=b.J['ball_'+S]+v3(.06, 0, 0))
    b.pose(); n = c.noise; f = fine(b); V = b.smooth(b.V, np.clip(1-f*1.2, 0, 1), 14, .55); N = b.normals(V); x, y, z = V.T; tor = gsum(b, 'spine').clip(0, 1); arm = gsum(b, 'upperarm', 'lowerarm').clip(0, 1); lg = gsum(b, 'thigh', 'calf').clip(0, 1); foot = gsum(b, 'foot', 'ball').clip(0, 1); hand = gsum(b, 'hand', *FING).clip(0, 1)
    # hunger: a cage of ribs over nothing, hip bones like handles, every cord showing
    ang = sm(-.55, .25, N[:, 0])+.5*sm(.3, .8, np.abs(N[:, 1])); rib = tor*sm(1.66, 1.76, z)*sm(2.05, 1.97, z)*sm(.016, .06, np.abs(y))*ang.clip(0, 1); wv = np.sin((z+np.abs(y)*.62-x*.42)*106); d = .0150*wv*rib
    d -= .050*np.exp(-((z-1.60)/.095)**2)*sm(-.1, .8, N[:, 0])*tor+.022*np.exp(-((z-1.60)/.08)**2)*sm(.3, .9, np.abs(N[:, 1]))*tor; d += .030*np.exp(-(((np.abs(V)-[.02, .135, 1.47])/[.06, .035, .045])**2).sum(1))*(1-arm)
    sp = (N[:, 0] < -.25)*np.exp(-(y/.020)**2)*sm(1.40, 1.50, z)*(1-f); d += sp*(.013+.011*np.sin(z*92)); d += .016*np.exp(-(((np.abs(V)-[-.17, .17, 1.90])/[.05, .05, .12])**2).sum(1))*tor
    cord = np.sin((np.abs(y)+n(V*v3(1, 1, .25), 7)*.012)*430); d += (arm+lg).clip(0, 1)*(.0034*n(V*v3(1, 1, .22), 34)+.0016*cord+.0018*n(V, 70)); d += (1-hand)*(.0022*n(V, 38)+.0012*n(V, 95)); V = b.weld(V+N*d[:, None]); N = b.normals(V)
    a, e, g = n(V, 5), n(V, 19), n(V, 62); C = np.array([.080, .098, .082])[None]*(1+.24*a+.18*e+.10*g)[:, None]; pale = tor*sm(.0, .8, N[:, 0])*sm(1.40, 1.75, z); C = C*(1+.95*pale)[:, None]; br = np.clip(n(V*.9+7, 7)-.35, 0, 1)[:, None]; C = C*(1-br*np.array([.40, .50, .42]))
    C *= (1-.82*rib*np.clip(-wv, 0, 1))[:, None]; C *= (1-.62*np.maximum(hand, foot)*sm(1.05, .72, z))[:, None]; dirt = np.clip(sm(.75, .05, z)*.8+.3*np.clip(e-.7, 0, 1), 0, .9)[:, None]; C = C*(1-dirt)+np.array([.060, .046, .034])*(1+.3*g)[:, None]*dirt
    gore = np.clip(n(V*v3(1, 1, .5)+3, 10)+.6-6*np.abs(x-.16)-2.2*np.abs(z-1.93), 0, 1)*sm(.1, .6, N[:, 0])*tor+.95*hand*sm(.90, .74, z+.05*n(V, 14)); gore = gore.clip(0, 1)[:, None]*.82; C = C*(1-gore)+np.array([.052, .008, .006])*(1+.5*g)[:, None]*gore; vein = np.clip(1-np.abs(n(V, 11))*7, 0, 1)*.40; C *= 1-vein[:, None]*np.array([.75, .6, .4])
    hk = b.G[:, KEYS.index('head')]; b.F = b.F[~(hk[b.F] > .62).any(1)]; b.ins = np.zeros((len(V), 1)); b.ch = np.zeros(len(V))
    N = finish(c, b, V, C, {'pelvis': 'pelvis', 'spine_01': 'pelvis', 'spine_02': 'spine1', 'spine_03': 'spine1', 'spine_04': 'spine2', 'spine_05': 'spine2', 'neck_01': 'neck', 'neck_02': 'neck', 'head': 'neck'}, False); c.parts = [q for q in c.parts if len(q[2])]; return b, V, N, hand, foot, arm, lg, tor
def bone_colour(n):
    def col(V, N, W):
        a, e, f = n(V, 9), n(V, 34), n(V, 120); C = np.array([.300, .245, .165])[None]*(1+.16*a+.12*e+.08*f)[:, None]; crack = np.exp(-(np.abs(n(V*v3(.35, 1, 1), 26))/.045)**2)*sm(-.1, .6, n(V, 8)); C *= (1-.62*crack)[:, None]
        stain = np.clip(.75*n(V+5, 12)+.30*n(V, 40)+.24+2.6*np.clip(-.030-V[:, 2], 0, .1)*4+1.6*sm(-.10, -.17, V[:, 0]), 0, 1)[:, None]; C = C*(1-stain)+np.array([.070, .043, .024])*(1+.3*e)[:, None]*stain; return C
    return col
def shape(c, name, vols, cuts, bone, res, dis):
    q = Creature(name, 31); q.bone(bone, None, (0, 0, 0), (0, 0, .1)); [getattr(q, k)(*((bone,)+a)) for k, *a_ in vols for a in (tuple(a_),)]; [getattr(q, k)(*a_) for k, *a_ in cuts]; q.build(res, dis, bone_colour(q.noise)); _, V, F, C, _, _ = q.parts[0]
    # hollows go black: how far the surface lies inside a smoothed copy of itself
    N = q.N; d, i = cKDTree(V).query(V, 90); cav = ((V[i]-V[:, None])*N[:, None]).sum(2).mean(1)/res; C = C*np.clip(1-.42*np.clip(cav, 0, 2.2), .08, 1.15)[:, None]
    ax = np.abs(N).argmax(1); U = np.where((ax == 0)[:, None], V[:, [1, 2]], np.where((ax == 1)[:, None], V[:, [0, 2]], V[:, [0, 1]]))*5; c.parts.append(('Bone', put(V), F, C, c.w1(len(V), bone), U))
def tube(c, P, R, col0, col1, bone='head', seg=16, seed=0, burr=0.):
    """a grown antler: round, grooved, beaded near the root, polished at the point"""
    n = c.noise; P = np.array(P, float); u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; from scipy.interpolate import PchipInterpolator as pc; m = max(14, int(u[-1]/.008)); t = np.linspace(0, u[-1], m); X = np.stack([pc(u, P[:, i])(t) for i in range(3)], 1); r = pc(u, np.array(R, float))(t); X += np.stack([n(X+9*i+seed, 14) for i in range(3)], 1)*.0035*np.minimum(1, t/.05)[:, None]
    D = np.gradient(X, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); A = np.cross(D, [.3, .1, .9]); A /= np.linalg.norm(A, axis=1, keepdims=True); B = np.cross(D, A); th = np.linspace(0, 2*np.pi, seg, endpoint=False); q = t/u[-1]; o = A[:, None]*np.cos(th)[None, :, None]+B[:, None]*np.sin(th)[None, :, None]
    g = np.cos(th*5+n(X, 6)[:, None]*3)[..., None]*.0011*(1-q)[:, None, None]; Q = X[:, None]+o*(r[:, None, None]+g+burr*np.exp(-(t/.010)**2)[:, None, None]*(1+.5*np.cos(th*7))[None, :, None]); Q = Q+o*(n(Q.reshape(-1, 3), 110).reshape(m, seg)*.0011*(1-q)[:, None])[..., None]; V = np.concatenate([Q.reshape(-1, 3), X[-1:]+D[-1:]*r[-1]])
    I = np.arange(m*seg).reshape(m, seg); J = np.roll(I, -1, 1); F = np.concatenate([np.stack([I[:-1], J[:-1], J[1:]], -1).reshape(-1, 3), np.stack([I[:-1], J[1:], I[1:]], -1).reshape(-1, 3), np.stack([I[-1], J[-1], np.full(seg, m*seg)], -1)]); fn = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); mid = V[F].mean(1); F = F if (fn*(mid-X[np.clip(F[:, 0]//seg, 0, m-1)])).sum() > 0 else F[:, ::-1]
    k = np.r_[np.repeat(q, seg), 1][:, None]**1.5; C = (np.array(col0)*(1-k)+np.array(col1)*k)*(1+.25*n(V, 40)[:, None]+.25*n(V*v3(1, 1, .4), 120)[:, None]).clip(.35, 1.6); c.parts.append(('Bone', V, F, C, c.w1(len(V), bone), np.c_[np.r_[np.tile(th/6.283, m), 0], np.r_[np.repeat(t*6, seg), t[-1]*6]])); return X
def skull(c):
    n = Noise(5); dis = lambda V, N, W: .0011*n(V*v3(.4, 1, 1), 60)+.0008*n(V, 130)-.0020*np.exp(-(np.abs(n(V*v3(.35, 1, 1), 26))/.05)**2)*sm(-.1, .6, n(V, 8))
    up = [('ell', (-.095, 0, .018), (.088, .062, .058), .03), ('ell', (-.010, 0, .030), (.078, .058, .036), .03), ('cap', (.010, 0, .004), (.205, 0, -.026), .046, .024, .03), ('cap', (.02, 0, .036), (.175, 0, .006), .022, .012, .02), ('ellm', (.255, .0135, -.044), (.052, .0085, .0125), .012), ('ellm', (.017, .058, .020), (.039, .019, .038), .012), ('ellm', (-.004, .054, .049), (.040, .020, .012), .014),
          ('ellm', (.060, .038, -.030), (.075, .018, .026), .018), ('ellm', (-.030, .068, -.014), (.052, .0085, .0105), .010), ('ellm', (-.085, .062, -.012), (.030, .012, .012), .012), ('ellm', (-.050, .038, .066), (.021, .019, .026), .016), ('ell', (-.168, 0, .022), (.018, .048, .040), .02), ('ell', (-.09, 0, .070), (.055, .010, .012), .02), ('ellm', (.085, .028, -.052), (.070, .010, .014), .012)]
    cut = [('cutm', (.018, .072, .018), (.0265, .034, .0265), .006), ('cutm', (-.060, .068, .016), (.028, .015, .025), .010), ('cut', (.212, 0, -.004), (.052, .0135, .017), .008), ('cutm', (.064, .048, .010), (.020, .010, .010), .008), ('cutm', (.120, .034, -.012), (.030, .006, .009), .008), ('cut', (.10, 0, -.066), (.12, .017, .018), .01), ('cut', (.262, 0, -.040), (.05, .005, .03), .004), ('cutm', (-.045, .048, -.022), (.030, .012, .012), .008)]
    shape(c, 'Up', up, cut, 'head', .0026, dis)
    low = [('ellm', (-.074, .058, -.050), (.021, .009, .036), .014), ('ellm', (-.050, .056, -.090), (.034, .010, .022), .016)]+[('ellm', (x, y, z), (.036, .0095, h), .016) for x, y, z, h in ((-.010, .050, -.094, .018), (.035, .042, -.092, .015), (.080, .033, -.089, .0135), (.125, .024, -.086, .012), (.165, .0155, -.083, .011))]+[('ell', (.205, 0, -.079), (.034, .017, .009), .014)]
    shape(c, 'Low', low, [], 'jaw', .0026, dis); g = np.random.default_rng(2); ivory = lambda: np.array([.50, .42, .27])*g.uniform(.7, 1.05)
    def fang(bone, x, y, z, l, r, lean=0., out=0.): [c.spike('Bone', bone, put((x, y*s, z)), put((x+lean, (y+out)*s, z+l)), r*K, ivory()*(1 if g.random() > .2 else .6), (.004, 0, 0), 9) for s in (1, -1)]
    # a deer does not have these
    for i in range(8): t = i/7; fang('head', .010+.140*t, .037-.017*t, -.056, -.020*g.uniform(.75, 1.2), .0058, -.002); fang('jaw', .002+.150*t, .0445-.023*t, -.079, .018*g.uniform(.75, 1.2), .0054, -.002)
    fang('head', .182, .0205, -.040, -.050, .0076, -.012, .004); fang('jaw', .170, .0190, -.075, .034, .0066, .006, .004)
    for i in range(3): fang('head', .285-.022*i, .013+.002*i, -.050, -.018*g.uniform(.8, 1.15), .0042, .002); fang('jaw', .228-.014*i, .006+.0045*i, -.074, .016*g.uniform(.8, 1.1), .0038, .003)
    # antlers: the left whole, the right snapped off by something
    root, tip = (.105, .068, .043), (.40, .34, .24)
    for s in (1, -1):
        m = lambda p: v3(p[0], p[1]*s, p[2]); beam = [(-.050, .038, .070), (-.105, .085, .130), (-.150, .175, .200), (-.135, .285, .290), (-.050, .365, .385), (.060, .375, .480), (.135, .330, .560)]; R = [.0215, .0195, .0185, .0170, .0145, .0105, .0035]; cutt = len(beam) if s > 0 else 5
        X = tube(c, [put(m(p)) for p in beam[:cutt]], [r*K for r in (R[:cutt] if s > 0 else R[:4]+[.0120])], root, tip if s > 0 else (.33, .27, .18), seed=s, burr=.006); at = lambda t: X[int(t*(len(X)-1))]
        for t, d, l, r in ([(.07, (.75, .22, .55), .185, .0125), (.36, (.22, .10, .98), .215, .0125), (.54, (.10, -.08, .99), .245, .0120), (.72, (-.10, -.18, .97), .190, .0100), (.86, (-.32, .10, .90), .120, .0075)] if s > 0 else [(.10, (.80, .15, .52), .160, .0125), (.52, (.20, .02, .98), .225, .0125), (.80, (.05, -.2, .97), .095, .0110)]):
            o = at(t); d = m(d)/np.linalg.norm(d); b_ = np.cross(d, [0, 1, 0])*.022*s; tube(c, [o-d*.004, o+d*l*.4*K+b_*.7, o+d*l*.75*K+b_, o+d*l*K+b_*.6], [r*K, r*.86*K, r*.55*K, .0022], root, tip, seed=t*9+s, seg=12)
        # rags of velvet and moss hanging from it
        g2 = np.random.default_rng(7+s); SV, SF, SC, SU = [], [], [], []
        for _ in range(26):
            o = at(g2.uniform(.03, .80)); l = g2.uniform(.05, .20); w = g2.uniform(.006, .015); a = g2.uniform(0, 3.14); sd = v3(math.cos(a), math.sin(a), 0); b0 = len(SV); cell = g2.integers(0, 6); tn = g2.uniform(.6, 1.3); sw = g2.normal(0, .02, 2)
            for i in range(6): t = i/5; p = o+v3(sw[0]*t*t, sw[1]*t*t, -l*t-.006); [(SV.append(p+sd*e*w*(1-.4*t)), SC.append(np.array([.030, .024, .016])*tn), SU.append(((cell+.5+.48*e)/8, 1-.95*t))) for e in (-1, 1)]
            for i in range(5): q = b0+2*i; SF += [(q, q+1, q+3), (q, q+3, q+2)]
        c.sheet('FurApe', SV, SF, SC, c.w1(len(SV), 'head'), np.array(SU))
    for s in (1, -1): c.sphere('Eye', 'head', put((.012, .049*s, .018)), .0105, (.75, .62, .34), 20)
def claws(c, b):
    for s, S in ((1, 'l'), (-1, 'r')):
        for f in ('index', 'middle', 'ring', 'pinky', 'thumb'): q, dr = b.tip[f+S]; L = .062 if f != 'thumb' else .045; c.spike('Bone', 'arm3'+S.upper(), q-dr*.020, q+dr*L+v3(.014, 0, 0), .0094, (.075, .058, .045), (.02, 0, 0), 9)
        for y, l in ((-.030, .10), (.006, .115), (.040, .09)): o = v3(TO[0]-.030, (TO[1]+y)*s, .034); c.spike('Bone', 'leg3'+S.upper(), o, o+v3(l, y*.35*s, -.030), .0165, (.055, .044, .036), (0, 0, .05), 9)
def build(fur=True):
    c = skeleton(); b, V, N, hand, foot, arm, lg, tor = body(c)
    if fur:
        import coat; X, Y, Z = V.T; n = c.noise; m = np.sign(Y); back = sm(.25, -.35, N[:, 0]); fore = gsum(b, 'lowerarm').clip(0, 1); calf = gsum(b, 'calf').clip(0, 1); thigh = gsum(b, 'thigh').clip(0, 1)
        def coat_(D, N, near):
            rag = (.55+.9*n(V, 3.2)+.55*n(V, 9)).clip(0, 1); front = np.maximum(sm(.05, .55, N[:, 0]), tor*sm(-.62, -.25, N[:, 0])*sm(2.03, 1.97, Z)*(1-.0*arm)); neck = sm(2.02, 2.10, Z+.35*(X-.05).clip(0, .3)); up = sm(1.80, 2.02, Z+.10*back+.05*n(V, 6))*(1-front*(1-neck*sm(.12, .05, np.abs(Y))*.0-neck*sm(2.10, 2.16, Z)))*(1-.75*arm*sm(.34, .44, np.abs(Y)))
            spine_ = back*np.exp(-(Y/.060)**2)*sm(1.36, 1.55, Z)*(1-lg); hips = sm(1.20, 1.34, Z)*sm(1.52, 1.40, Z)*(1-arm)*(1-hand)*np.maximum(back*.9, .95)*(rag*1.3).clip(0, 1); cuff = fore*sm(.0, -.7, N[:, 0])*sm(1.05, 1.25, Z)*sm(1.52, 1.40, Z)*rag; shag = np.maximum(thigh*back*.6, calf*sm(.1, .8, -N[:, 0])*.7)*rag+foot*back*sm(.18, .34, Z)*.35*rag; mane = np.maximum(up, neck*(Z > 1.9))
            o = np.maximum.reduce([mane*(.45+.55*rag), spine_*.9, hips*.8, cuff*.8, shag*.8])*(1-hand)*(Z > .16); ln = np.maximum.reduce([mane*(.115+.105*neck*(1-front)+.10*back*(1-sm(.20, .36, np.abs(Y)))), spine_*.20, hips*.13, cuff*.17, shag*.085]).clip(.02); ln = ln*(1+.55*n(V, 5)+.3*n(V, 14)).clip(.30, 1.5)
            D = np.c_[-.30-.30*back, m*.22, -1+0*X]; D = np.where((Z > 2.0)[:, None], np.c_[-.55+0*X, m*.55, -.80+0*X], D); D = D+.30*np.stack([n(V+7*i, 5) for i in range(3)], 1); k = (.4+.5*n(V, 3)+.35*n(V, 12)).clip(0, 1)[:, None]; T = np.array([.020, .016, .013])*(1-k)+np.array([.058, .046, .034])*k; T = T*(1-.35*sm(.9, .2, Z))[:, None]; U1 = (1.9, 1.75, 1.5)
            return D, ln, T, o, near*0, [(9000, 1+0*X, .60, .034, .22, (6,), (.05,), (.25,), .10, .24, 3, (1., 1., 1.), .003, .7), (24000, (1+1.2*mane), 1., .0285, .20, (0, 0, 1, 1, 2, 5), (.070, .026), (.55, .72), .62, .20, 7, U1), (9000, (1+1.6*mane), 1.30, .024, .34, (3, 4, 5, 3), (.05,), (.18,), .55, .36, 8, (2.1, 1.9, 1.6), .003, 1.1)]
        coat.grow(c, b, V, N, np.maximum(hand, 0), coat_)
    skull(c); claws(c, b); return c
VIEWS = [((0, 0, 1.47), 6.6, .45, .0), ((0, 0, 1.47), 6.6, 1.5, .0), ((.1, 0, 2.35), 3.1, .35, .02), ((.0, 0, 1.8), 2.9, .75, .0)]
if __name__ == '__main__':
    c = build('bare' not in sys.argv)
    c.export() if 'save' in sys.argv else c.objects()
    from scanpv import pv; pv('/tmp/wendigo.png', VIEWS)
