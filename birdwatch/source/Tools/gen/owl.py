"""Barred owl, life size (50 cm), built upright: round neckless head, dished face, every feather its own card with its own markings."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from sculpt import *
FT = ROOT+'/RawAssets/tex/Feather_CA.png'; NZ = Noise(31)
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1)); un = lambda v: v/(np.linalg.norm(v, axis=-1, keepdims=True)+1e-9)
mix = lambda a, b, w: a*(1-w[..., None])+np.asarray(b)*w[..., None]
CREAM, BUFF, BRN, DRK, GRY = np.array([.33, .29, .225]), np.array([.25, .185, .115]), np.array([.072, .044, .025]), np.array([.026, .015, .009]), np.array([.235, .21, .175])
EY = v3(.0, .0265, .3235); HC = v3(.004, 0, .318)
def owl():
    c = Creature('Bird_Owl', 3); g = np.random.default_rng(8)
    c.bone('root', None, (0, 0, 0), (0, 0, .1)); c.bone('body', 'root', (-.012, 0, .10), (0, 0, .20)); c.bone('head', 'body', (-.002, 0, .262), (.004, 0, .34)); c.bone('tail', 'body', (-.045, 0, .045), (-.07, 0, -.08))
    F_, U_ = v3(.56, 0, .83), v3(-.83, 0, .56); w0, w1, w2 = v3(-.005, .062, .215), v3(-.005, .062, .215)+v3(0, .20, 0)-F_*.02, v3(-.005, .062, .215)+v3(0, .45, 0)-F_*.075
    c.bone2('wing1', 'body', w0, w1); c.bone2('wing2', 'wing1', w1, w2); c.bone2('fold', 'body', w0, v3(-.05, .05, .02))
    c.ell('body', (-.006, 0, .150), (.070, .078, .118), .06); c.ell('body', (.018, 0, .200), (.068, .083, .078), .06); c.ell('body', (-.020, 0, .066), (.046, .050, .058), .05); c.cap('tail', (-.040, 0, .055), (-.062, 0, -.015), .034, .014, .05)
    c.ell('head', (.002, 0, .262), (.060, .071, .060), .07); c.ell('head', HC, (.064, .0745, .066), .05)
    for s in (1, -1): c.ell('body', (.012, .034*s, .034), (.026, .024, .040), .03)
    for s in (1, -1): c.cut((HC[0]+.094, .034*s, .3225), (.045, .043, .047), .020)  # the two dishes of the face
    c.ell('head', (.0565, 0, .322), (.010, .0075, .030), .016)
    D2 = lambda P: np.minimum(np.hypot((np.abs(P[..., 1])-.0265)/1.0, (P[..., 2]-EY[2])*1.0), 9); front = lambda P: sm(.012, .030, P[..., 0]); n = c.noise; c.build(.0034, lambda V, N, W: .0009*n(V, 70)-.0035, lambda V, N, W: np.where((front(V)*(D2(V) < .022))[:, None] > .5, DRK*.7, BRN*.6), .035); NM = {0: c.N.copy()}
    eyes = []; er = .0125
    for s in (1, -1):  # big dark eyes, wet, set well back under the brow
        d = un(v3(.97, .20*s, .02)); o = v3(0, .0265*s, EY[2]); t = np.linspace(0, .12, 900); pt = o+v3(1, 0, 0)*t[:, None]; f = c.field(pt); x = t[np.nonzero(f < 0)[0][-1]]-.0035; e = o+v3(x, 0, 0)-d*er*.55; eyes.append(e); m = len(c.parts); c.sphere('Eye', 'head', e, er, (1, 1, 1), 40); P_ = c.parts[-1]; k = ((P_[1]-e)/er)@d
        c.parts[-1] = (P_[0], P_[1], P_[2], mix(np.tile(np.array([.030, .014, .007]), (len(k), 1)), [.0015, .0015, .0015], sm(.70, .75, k)), *P_[4:]); NM[m] = (P_[1]-e)/er
        u = un(np.cross(d, [0, 0, 1.])); w = np.cross(u, d); A = np.linspace(0, 6.2832, 41); B = np.linspace(0, 6.2832, 11); r1, r2 = er*.95, er*.17; X = np.array([[e+d*er*.36+(u*math.cos(a)*1.02+w*math.sin(a)*(.90 if math.sin(a) > 0 else .98))*(r1+r2*math.cos(b))+d*r2*math.sin(b) for b in B] for a in A]); I = np.arange(41*11).reshape(41, 11); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); c.parts.append(('Skin', X.reshape(-1, 3), F, np.tile([.010, .006, .004], (41*11, 1)), c.w1(41*11, 'head'), None))
    # hooked bill, half buried in bristles, pointing down
    b0 = v3(.0640, 0, .3130); k, m = 26, 16; T = np.linspace(0, 1, k); V, C = [], []
    for t in T:
        ang = math.radians(28+62*t); p = b0+v3(.0125*math.sin(t*1.9), 0, -.0245*t**1.05); r = .0068*(1-t)**.62+.0004; nx = v3(math.cos(ang*.9), 0, math.sin(ang*.35))
        for a in np.linspace(0, 2*np.pi, m, endpoint=False): V.append(p+v3(math.cos(a)*r*1.05, math.sin(a)*r*.80, math.cos(a)*r*.25)); C.append(np.array([.36, .26, .085])*(.75+.35*t+.12*math.cos(a)))
    F = np.array([q for i in range(k-1) for j in range(m) for q in ((i*m+j, i*m+(j+1) % m, (i+1)*m+(j+1) % m), (i*m+j, (i+1)*m+(j+1) % m, (i+1)*m+j))]); V = np.array(V); fn = np.cross(V[F[40, 1]]-V[F[40, 0]], V[F[40, 2]]-V[F[40, 0]]); F = F if fn@(V[F[40, 0]]-b0-v3(.006, 0, -.01)) > 0 else F[:, ::-1]; c.parts.append(('Bone', V, F, np.array(C), c.w1(len(V), 'head'), None))
    # feathered shanks, yellow-grey toes gripping a branch, long dark talons
    toe = np.array([.25, .215, .13])
    for s in (1, -1):
        c.spike('Bone', 'body', (.012, .034*s, .045), (.016, .034*s, -.006), .0085, toe, (0, 0, 0), 12)
        for a, ln in ((-20, .034), (14, .036), (48, .028), (176, .026)):
            cd, sd = math.cos(math.radians(a)), math.sin(math.radians(a))*s; p = [v3(.016, .034*s, .006), v3(.016+cd*ln*.55, .034*s+sd*ln*.55, .0085), v3(.016+cd*ln, .034*s+sd*ln, .0005), v3(.016+cd*ln*1.22, .034*s+sd*ln*1.22, -.021)]
            for i in range(3): c.spike('Bone', 'body', p[i], p[i]+(p[i+1]-p[i])*(1.4 if i < 2 else 1), (.0062, .0052, .0036)[i], toe*(1-.1*i) if i < 2 else DRK*.45, (.0, 0, .004), 11)
            for i in (1, 2): c.sphere('Bone', 'body', p[i], .0050-.0004*i, toe*.95, 12)
    # ------------------------------------------------ plumage
    ey = np.array(eyes); eyo = ey.copy(); bs = c.V; tr = cKDTree(bs)
    def cards(name, V, N, d, l, w, cell, paint, lift, k=5, cols=5, W=None, curl=.8, thick=.0010):
        """one curved card per feather; paint(t, e, tip position, i) gives the colour of every point of it"""
        cnt = len(V); T = np.linspace(0, 1, k); E = np.linspace(-1, 1, cols); d = d-N*(d*N).sum(1, keepdims=True); d = un(d); sd = np.cross(N, d); lay = g.uniform(0, thick, cnt); Q = V[:, None]+d[:, None]*(l[:, None]*T)[..., None]+N[:, None]*(.0004+lay[:, None]+lift*l[:, None]*np.sin(T*1.6)-curl*(l[:, None]*T)**2/(2*.07))[..., None]
        X = Q[:, :, None]+sd[:, None, None]*(w[:, None, None]*.5*E[None, None])[..., None]-N[:, None, None]*(w[:, None, None]*.10*E[None, None]**2)[..., None]; ns = un(N[:, None, None]+sd[:, None, None]*(E[None, None, :, None]*.38)+d[:, None, None]*.10); ns = np.broadcast_to(ns, X.shape); C = paint(np.broadcast_to(T[None, :, None], X.shape[:3]), np.broadcast_to(E[None, None], X.shape[:3]), X, np.arange(cnt)[:, None, None])
        C = C*(1+g.normal(0, .07, (cnt, 1, 1, 1)))*(.62+.42*T)[None, :, None, None]; U = np.empty(X.shape[:3]+(2,)); U[..., 0] = (np.broadcast_to(cell, cnt)[:, None, None]+.5+.47*E[None, None])*.25; U[..., 1] = (1-T)[None, :, None]
        I = np.arange(cnt*k*cols).reshape(cnt, k, cols); A, B, D, F = I[:, :-1, :-1], I[:, :-1, 1:], I[:, 1:, 1:], I[:, 1:, :-1]; Fc = np.concatenate([np.stack([A, D, B], -1).reshape(-1, 3), np.stack([A, F, D], -1).reshape(-1, 3)]); NM[len(c.parts)] = ns.reshape(-1, 3); WW = W if W is not None else c.W[tr.query(V)[1]]; c.parts.append(('Feather', X.reshape(-1, 3), Fc, C.reshape(-1, 3).clip(0, 1), np.repeat(WW, k*cols, 0), U.reshape(-1, 2)))
    def pick(cnt, ok, size): p = ok/size**2; ix = g.choice(len(bs), cnt, p=p/p.sum()); return ix
    D2 = lambda P: np.minimum(np.hypot((np.abs(P[..., 1])-.0265)/1.0, (P[..., 2]-EY[2])*1.0), 9); front = lambda P: sm(.012, .030, P[..., 0])
    eyeclear = lambda V, k: (np.min([np.linalg.norm(V-e, axis=1) for e in ey], 0) > er*k); phi = np.arctan2(np.abs(bs[:, 1]), bs[:, 0]-(-.006))
    Rf = .0455  # radius of each facial disc
    # belly and breast: buff-white; bars across the bib, long brown streaks below it
    low = sm(.300, .255, bs[:, 2]); frontb = sm(1.9, 1.35, phi)
    def belly(t, e, X, i):
        z = X[..., :1, 2:3].mean((1, 2, 3))[:, None, None]; bib = sm(.196, .222, z)*np.ones(t.shape); q = np.broadcast_to(g.uniform(.75, 1.15, (len(X), 1, 1)), t.shape); base = mix(np.broadcast_to(CREAM, X.shape), BUFF, .30*np.abs(e)+.2*(1-t)); st = np.exp(-(e/(.34*q))**4)*sm(.05, .3, t)*np.broadcast_to(g.random((len(X), 1, 1)) < .66, t.shape); wz = X[..., 2]+.0022*np.sin(X[..., 1]*170)+.0016*NZ(X.reshape(-1, 3), 130).reshape(t.shape); br = sm(-.05, .45, np.sin(wz/.0125*2*np.pi)); return mix(base, BRN*.9, np.clip(st*(1-bib)+br*bib*.95, 0, 1))
    ok = low*frontb*(bs[:, 2] > .018); ix = pick(2100, ok, np.interp(bs[:, 2], [.18, .23], [.034, .022])); V = bs[ix]; l = np.interp(V[:, 2], [.02, .08, .16, .27], [.026, .046, .042, .024])*g.uniform(.85, 1.15, len(V)); dn = np.stack([-.10+0*l, V[:, 1]*1.5, -np.ones(len(V))], 1)+g.normal(0, .09, V.shape); cards('belly', V, c.N[ix], dn, l, l*.56, g.choice([1, 2, 2], len(V)), belly, .10, 8)
    # back, nape and crown: brown with white bars
    def back(t, e, X, i): q = g.uniform(-.12, .12, (len(X), 1, 1)); b = sm(.30, .55, np.sin((t*1.5+.02+q)*2*np.pi)); base = mix(np.broadcast_to(BRN, X.shape), DRK, .5*(1-np.abs(e))); return mix(base, CREAM*.86, b*sm(.98, .72, np.abs(e))*.92)
    disc = (D2(bs) < Rf)*front(bs) > .5; ish = bs[:, 2] > .268; ok = ((~disc) & ((1-frontb > .25) | ish) & (bs[:, 2] > .02)).astype(float); ix = pick(3000, ok, np.where(ish, .017, .03)); V = bs[ix]; hd = sm(.262, .295, V[:, 2])[:, None]; l = np.interp(V[:, 2], [.02, .10, .22, .275, .33, .385], [.050, .048, .040, .025, .019, .015])*g.uniform(.85, 1.15, len(V)); away = V-v3(.075, 0, .330); d = away*hd*12+np.stack([-.25+0*l, 0*l, -np.ones(len(V))], 1)*(1-hd*.75)+g.normal(0, .08, V.shape); cards('back', V, c.N[ix], d, l, l*.66, g.choice([1, 2, 2], len(V)), back, .08, 9)
    # trousers
    ix = pick(700, ((bs[:, 2] < .040) & (np.abs(bs[:, 1]) > .012)).astype(float), np.full(len(bs), .02)); V = bs[ix]; l = g.uniform(.012, .022, len(V)); cards('legs', V, c.N[ix], np.tile([0, 0, -1.], (len(V), 1))+g.normal(0, .15, V.shape), l, l*.6, np.full(len(V), 2), lambda t, e, X, i: mix(np.broadcast_to(BUFF*.95, X.shape), BRN, .35*(np.sin(t*9) > .3)), .08)
    # face: fine bristly feathers streaming away from each eye, ringed like a target
    def ring(X):
        r = np.min([np.sqrt((X[..., 1]-e[1])**2+((X[..., 2]-e[2])*1.0)**2) for e in ey], 0); w = NZ(X.reshape(-1, 3), 260).reshape(r.shape)*.0007; rr = r+w; s = sm(-.05, .45, np.cos((rr-.0205)/.0066*2*np.pi)); base = mix(np.broadcast_to(GRY, X.shape), CREAM, sm(.030, .012, np.abs(X[..., 1]))*.75); c1 = mix(base, BRN*.75, s*sm(.0155, .019, rr)*sm(.004, .012, np.abs(X[..., 1]))*.92); c1 = mix(c1, DRK*1.1, sm(.0165, .0135, r)*.85); return mix(c1, DRK*.95, sm(Rf-.0065, Rf-.002, rr))
    fd = (D2(bs) < Rf+.004) & (front(bs) > .3) & eyeclear(bs, 1.08); ix = pick(5600, fd.astype(float), np.full(len(bs), .01)); V = bs[ix]; near = ey[(np.linalg.norm(V-ey[1], axis=1) < np.linalg.norm(V-ey[0], axis=1)).astype(int)]; d = un(V-near)+g.normal(0, .10, V.shape); r = np.linalg.norm(V-near, axis=1); l = np.interp(r, [.012, .025, .05], [.0085, .0125, .0135])*g.uniform(.85, 1.2, len(V)); mid = np.abs(V[:, 1]) < .008; d[mid] += np.stack([np.full(mid.sum(), .8), np.sign(V[mid, 1])*.1, np.sign(V[mid, 2]-.318)*.9], 1); cards('face', V, c.N[ix], d, l, l*.34, np.full(len(V), 3), lambda t, e, X, i: ring(X), .10, 7, 3, curl=.3, thick=.0006)
    # the ruff that frames the face: short dense dark-tipped feathers standing up a little
    a = g.uniform(0, 2*np.pi, 1500); s = g.choice([1, -1], 1500); rr = Rf+g.normal(.0012, .0012, 1500); y, z = .0265+np.cos(a)*rr, EY[2]+np.sin(a)*rr; ok = y > .004; y, z, s = y[ok], z[ok], s[ok]; fr = bs[bs[:, 0] > .012]; ft = cKDTree(fr[:, 1:]); dd, j = ft.query(np.stack([y*s, z], 1)); V = fr[j]; Nn = c.N[bs[:, 0] > .012][j]; near = np.stack([0*y+.06, .0265*s, 0*y+EY[2]], 1); l = g.uniform(.009, .013, len(V)); cards('ruff', V, Nn, un(V-near)+Nn*.0+g.normal(0, .08, V.shape), l, l*.5, np.full(len(V), 2), lambda t, e, X, i: mix(np.broadcast_to(DRK*1.15, X.shape), CREAM*.85, sm(.45, .7, t)*sm(1., .8, t)*(np.sin(i*12.9) > .2)), .28, 4, 3)
    # pale bristles about the bill and the X between the eyes
    q = 620; a = g.uniform(-1, 1, q); zc = .3135+g.uniform(-.012, .030, q); o = np.stack([np.full(q, .058), a*.0062, zc], 1); d = np.stack([g.uniform(.3, .8, q), a*1.4+np.sign(a)*.3, np.where(zc > .322, 1.2, -1.)+g.normal(0, .25, q)], 1); j = tr.query(o)[1]; V = bs[j]; l = g.uniform(.010, .017, q); cards('bristle', V, un(c.N[j]+[.3, 0, 0]), d, l, l*.20, np.full(q, 3), lambda t, e, X, i: np.broadcast_to(CREAM*1.06, X.shape), .12, 4, 3, curl=.2)
    # closed wings: rows of barred feathers lying down the flank to the tail
    bp = np.arctan2(np.abs(bs[:, 1]), bs[:, 0]+.006); br_ = np.hypot(bs[:, 1], bs[:, 0]+.006); wt = cKDTree(np.stack([bp*.08, bs[:, 2]], 1))
    def rad(p, z): dd, j = wt.query(np.stack([p*.08, np.maximum(z, .045)], -1), k=20); w = 1/(dd+.010)**2; r = (br_[j]*w).sum(-1)/w.sum(-1); return r*np.interp(z, [-.10, .045], [.55, 1.])
    def flight(t, e, X, i, fr=6.5, s=1): b = sm(.05, .50, np.sin((t*fr+.1)*2*np.pi)); base = mix(np.broadcast_to(BRN*.88, X.shape), DRK, .45*sm(.4, -.6, e*s)); return mix(base, BUFF*1.08, b*sm(-.75, .35, e*s)*.88)
    def row(cnt, p0, p1, z0, z1, e0, e1, f0, f1, wd, off, cell, fr, k=14, jit=0.):
        for i in range(cnt):
            t = i/max(cnt-1, 1); T = np.linspace(0, 1, k); p = (p0+(p1-p0)*t)+((e0+(e1-e0)*t)-(p0+(p1-p0)*t))*T+g.normal(0, jit); z = (z0+(z1-z0)*t)*(1-T)+(f0+(f1-f0)*t)*T+g.normal(0, jit*.05); r = rad(p, z)+off*(.25+.75*sm(0, .35, t))*(1-.35*T)-.0035*(1-sm(0, .22, t))+.0009*((i*3) % 4)
            for s, S_ in ((1, 'L'), (-1, 'R')):
                P = np.stack([-.006+np.cos(p)*r, np.sin(p)*r*s, z], 1); Nn = un(np.stack([np.cos(p), np.sin(p)*s, .12+0*p], 1)); D = un(np.gradient(P, axis=0)); sd = un(np.cross(Nn, D)); E = np.linspace(-1, 1, 5); X = P[:, None]+sd[:, None]*(E[None, :, None]*wd*.5)-Nn[:, None]*(E[None, :, None]**2*wd*.07); ns = un(Nn[:, None]+sd[:, None]*(E[None, :, None]*.30)); tt, ee = np.broadcast_to(T[:, None], X.shape[:2]), np.broadcast_to(E[None], X.shape[:2]); C = flight(tt[None], ee[None], X[None], i, fr, s)[0]*(.70+.34*tt)[..., None]*g.uniform(.9, 1.1); U = np.stack([(cell+.5+.47*ee)*.25, 1-tt], -1); I = np.arange(k*5).reshape(k, 5); Fc = np.concatenate([np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3)]); NM[len(c.parts)] = ns.reshape(-1, 3); c.parts.append(('Feather', X.reshape(-1, 3), Fc, C.reshape(-1, 3), c.w1(k*5, 'fold'+S_), U.reshape(-1, 2)))
    R_ = math.radians
    row(8, R_(98), R_(128), .115, .100, R_(142), R_(166), -.055, -.030, .030, .0035, 0, 7.)          # primaries
    row(9, R_(92), R_(150), .165, .150, R_(116), R_(168), .000, .020, .038, .0065, 0, 5.5)              # secondaries
    row(11, R_(84), R_(158), .195, .200, R_(94), R_(164), .098, .110, .030, .0095, 1, 2.6, 10, .012)    # greater coverts
    row(12, R_(80), R_(156), .218, .222, R_(88), R_(162), .148, .158, .027, .0110, 1, 1.9, 8, .015); row(12, R_(80), R_(150), .238, .240, R_(84), R_(156), .184, .190, .025, .0118, 2, 1.6, 7, .02); row(11, R_(82), R_(146), .254, .254, R_(84), R_(150), .212, .216, .023, .0112, 2, 1.4, 6, .02)
    def quill(bone, P, N, wd, cell, fr, s=1, k=None):
        k = len(P); N = un(N); D = un(np.gradient(P, axis=0)); sd = un(np.cross(N, D)); E = np.linspace(-1, 1, 5); T = np.linspace(0, 1, k); X = P[:, None]+sd[:, None]*(E[None, :, None]*wd*.5)-N[:, None]*(E[None, :, None]**2*wd*.08); ns = un(N[:, None]+sd[:, None]*(E[None, :, None]*.25)); tt, ee = np.broadcast_to(T[:, None], X.shape[:2]), np.broadcast_to(E[None], X.shape[:2]); C = flight(tt[None], ee[None], X[None], 0, fr, s)[0]*(.72+.32*tt)[..., None]; U = np.stack([(cell+.5+.47*ee)*.25, 1-tt], -1); I = np.arange(k*5).reshape(k, 5); NM[len(c.parts)] = ns.reshape(-1, 3); c.parts.append(('Feather', X.reshape(-1, 3), np.concatenate([np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3)]), C.reshape(-1, 3), c.w1(k*5, bone), U.reshape(-1, 2)))
    for i in sorted(range(12), key=lambda i: -abs(i-5.5)): q = (i-5.5)/5.5; T = np.linspace(0, 1, 16); quill('tail', np.stack([-.046-.034*T-.0012*abs(i-5.5), q*(.012+.030*T), .052-(.165-.012*abs(q))*T], 1), np.tile([-1., q*.3, -.15], (16, 1)), .036, 0, 6.)
    # open wings, seen only in flight or a stretch
    for s, X_ in ((1, 'L'), (-1, 'R')):
        M = v3(1, s, 1)
        def op(bone, a, d, ln, wd, cell, fr, up=0.): T = np.linspace(0, 1, 13)[:, None]; quill(bone, (a[None]+un(d)[None]*ln*T-U_[None]*(.018*T**2-up))*M, np.tile(U_*M, (13, 1)), wd, cell, fr, s)
        for i in range(10): t = i/9; op('wing1'+X_, w0*(1-t)+w1*t, -F_+v3(0, .05+.20*t, 0), .185-.01*t, .046, 0, 5.)
        for i in range(11): t = i/10; op('wing2'+X_, w1*(1-t)+w2*t, -F_*(1-.80*t)+v3(0, .26+.72*t, 0), .185+.055*math.sin(t*2.8), .044, 0, 6.5)
        for i in range(18): t = i/17; a = (w0*(1-t*2)+w1*t*2) if t < .5 else (w1*(2-t*2)+w2*(t*2-1)); b = 'wing1'+X_ if t < .5 else 'wing2'+X_; op(b, a+F_*.006, -F_*(1-.5*t)+v3(0, .10+.55*t, 0), .095*(1-.3*t), .040, 1, 2.4, .003); op(b, a+F_*.012, -F_*(1-.4*t)+v3(0, .10+.5*t, 0), .055*(1-.3*t), .036, 2, 1.6, .006)
        for a, d, bn, r0 in ((w0, w1, 'wing1', .013), (w1, w2*.85+w1*.15, 'wing2', .008)): c.spike('Skin', bn+X_, (a+F_*.004)*M, (d+F_*.004)*M, r0, BRN)
    c.normals = NM; return c
if __name__ == '__main__':
    b = owl(); o, ao = b.export()
    for q in 'LR':
        for w in ('wing1', 'wing2'): ao.pose.bones[w+q].scale = (.001,)*3
    preview('/tmp/b_Owl.png', [(.12, .05), (.95, .05), (2.6, .2)], target=(-.01, 0, .17), dist=1.15, hair=FT, size=(1950, 900), samples=48, k=.5)
    preview('/tmp/b_Owl2.png', [(.15, .02)], target=(.03, 0, .315), dist=.42, hair=FT, size=(900, 900), samples=48, k=.5) if len(sys.argv) > 1 else None
