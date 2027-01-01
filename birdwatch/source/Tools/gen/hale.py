"""What Tom Hale left behind: his tent, his fire, the rowing boat, the recorder, the tapes, his pages, and the horns on the mast."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props import *
from sculpt import Noise
def sheet(p, X, mat, col, rough=.9, uv=1., wear=None, thick=.004):
    """a cloth or panel given as a grid of points, with an inside and an outside"""
    a, b = X.shape[:2]; I = np.arange(a*b).reshape(a, b); V = X.reshape(-1, 3); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); N = normals(V, F)
    d1 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(X[:, b//2], axis=0), axis=1))]; d2 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(X[a//2], axis=0), axis=1))]; U = np.stack(np.meshgrid(d1, d2, indexing='ij'), -1).reshape(-1, 2)*uv; C = np.tile(np.array(col, float), (len(V), 1))
    if wear is not None: C = C*wear.reshape(-1, 1) if np.ndim(wear) < 3 else wear.reshape(-1, 3)
    R = np.array(p.stack[-1].to_3x3()); p.raw(V, F, mat, C, rough, U, N@R.T); p.raw(V-N*thick, F[:, ::-1], mat, C*.82, rough, U, -N@R.T)
def tent():
    p = P(); n = Noise(31); L, HW, Z = 2.15, .78, 1.12; CAN = (.150, .140, .085)
    u = np.linspace(-1, 1, 90); v = np.linspace(0, 1, 110); Uu, V_ = np.meshgrid(u, v, indexing='ij'); s = np.abs(Uu)
    ridge = Z*(1-.10*np.sin(np.pi*V_))*(1-.42*np.clip((V_-.55)/.45, 0, 1)**1.6)  # it has begun to fall in at the back
    hw = HW*(1+.05*np.sin(5*V_)); sag = .11*np.sin(np.pi*s)*(1+.5*np.sin(np.pi*V_)); y = np.sign(Uu)*hw*np.maximum(s, .012); z = ridge*(1-s)-sag*(1-s*.4); x = L/2-L*V_
    q = np.stack([x, y, z], -1).reshape(-1, 3); w = ((1-np.abs(n(q*[2.2, 1.1, 1.1], 2.2)))**3*.013+(1-np.abs(n(q*[1.1, 1.6, 1.6]+4, 3.4)))**4*.007).reshape(s.shape); z = np.maximum(z-w, .004+.012*np.abs(np.sin(V_*21))); y = y-np.sign(Uu)*w*.8
    dirt = np.clip(1.05-.55*np.exp(-z/.16)+.22*n(q, 3.1).reshape(s.shape)+.10*n(q, 14).reshape(s.shape), .25, 1.4); sheet(p, np.stack([x, y, z], -1), 'Fabric', CAN, .95, 1., dirt)
    k = 40; a = np.linspace(-1, 1, k); b = np.linspace(0, 1, k); A, B = np.meshgrid(a, b, indexing='ij'); zr = Z*.58*(1-B*.97)*(1-.12*np.sin(np.pi*np.abs(A))); sheet(p, np.stack([-L/2-.02-.05*np.sin(np.pi*B)*(1-np.abs(A)), A*HW*1.0*(.02+.98*B), zr], -1)[::-1], 'Fabric', CAN, .95, 1., .8+.15*n(np.stack([A, B, A*0], -1).reshape(-1, 3), 5).reshape(A.shape))
    for sg in (-1, 1):  # the door flaps, one tied back, one hanging
        m = 34; t = np.linspace(0, 1, m); Tt, S = np.meshgrid(t, np.linspace(0, 1, m), indexing='ij'); wd = (.30 if sg > 0 else .62); top = Z*(1-Tt); half = HW*Tt; yy = sg*half*(1-wd*S)-sg*.0; xx = L/2+.01+.035*np.sin(S*9+Tt*3)*Tt+(.10*S*Tt if sg > 0 else .02*S); g_ = np.stack([xx, yy, np.maximum(top*.985, .01)], -1); sheet(p, g_ if sg > 0 else g_[:, ::-1], 'Fabric', CAN, .95, 1., .85+.2*n(g_.reshape(-1, 3), 4).reshape(Tt.shape))
    p.pipe([(L/2+.03, 0, 0), (L/2+.028, .006, .6), (L/2+.03, 0, Z+.05)], .015, 'Bark', (.24, .19, .14), .9); p.pipe([(-L/2-.03, .02, 0), (-L/2+.05, .01, Z*.60)], .014, 'Bark', (.24, .19, .14), .9)
    for sx, sy, ex, ey in ((L/2, 0, L/2+1.0, .15), (L/2, HW, L/2+.28, HW+.42), (L/2, -HW, L/2+.25, -HW-.45), (-L/2, HW, -L/2-.3, HW+.4), (-L/2, -HW, -L/2-.32, -HW-.38)): z0 = Z+.02 if sy == 0 else .06; p.pipe([(sx, sy, z0), ((sx+ex)/2, (sy+ey)/2, z0*.46), (ex, ey, .03)], .0028, 'Fabric', (.42, .38, .28), .9, 6); p.cyl((ex, ey, -.06), (ex+.02, ey, .09), .010, .012, 'Wood', WOODG, .9, 8)
    # inside: a ground sheet, a bedroll and a blanket pushed back
    p.box((0, 0, .008), (1.95, 1.30, .010), 'Fabric', (.06, .062, .058), .8, .004); X, Y = np.meshgrid(np.linspace(-.92, .80, 80), np.linspace(-.30, .30, 40), indexing='ij'); q = np.stack([X, Y, X*0], -1).reshape(-1, 3); f = (1-np.abs(n(q, 4)))**3*.03; e = np.clip((.30-np.abs(Y))/.07, 0, 1)**.5*np.clip((np.minimum(X+.92, .80-X))/.07, 0, 1)**.5; sheet(p, np.stack([X, Y+.22, .018+(.055+f.reshape(X.shape))*e], -1), 'Fabric', (.10, .055, .045), .95, 1., .8+.25*n(q, 9).reshape(X.shape)); 
    with p.at((-.72, .22, .10), (0, 0, 8)): p.ball((0, 0, 0), (.13, .22, .06), 'Fabric', (.26, .25, .21), .95, 26)
    p.save('Tent', '/tmp/p_Tent.png', 4.4, views=((.6, .3), (2.4, .25)))
def pack():
    p = P(); n = Noise(5); GR = (.115, .125, .075); LE = (.12, .065, .035)
    def soft(c, r, col, k=4.5, seed=0):
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=72, v_segments=44, radius=1); V = np.array([v.co[:] for v in bm.verts]); bmesh.ops.triangulate(bm, faces=bm.faces[:]); F = np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free(); q = np.sign(V)*np.abs(V)**.45; q /= np.maximum(1, (np.abs(q)**k).sum(1, keepdims=True)**(1/k)); W = q*np.array(r); N0 = normals(W, F); fo = (1-np.abs(n(W*[1, 1, 2.2]+seed, 6)))**3*.020+(1-np.abs(n(W+seed, 13)))**4*.007; W = W-N0*fo[:, None]+np.array(c); C = np.array(col)[None]*(1.05-9*fo[:, None])*(1+.14*n(W, 5)[:, None]); p.raw(W, F, 'Fabric', C.clip(.004), .95, W[:, 1:], normals(W, F))
    with p.at((0, 0, 0), (0, -14, 0)):
        soft((0, 0, .25), (.115, .17, .25), GR); soft((.125, 0, .17), (.05, .125, .12), GR, 4.5, 3); [soft((.02, s*.185, .16), (.075, .04, .11), GR, 4.5, 7+s) for s in (-1, 1)]; soft((.012, 0, .475), (.135, .185, .055), (.10, .108, .065), 4.5, 12)
        for y in (-.075, .075): p.box((.150, y, .37), (.006, .024, .20), 'Rubber', LE, .75, .002, rot=(0, -9, 0)); p.ring((.176, y, .275), .017, .0025, 'x', 'Metal', (.38, .33, .22), .4)
        with p.at((0, 0, .57)): p.cyl((0, -.27, 0), (0, .27, 0), .062, None, 'Fabric', (.12, .055, .040), .95, 40, .012); [p.ring((0, y, 0), .064, .005, 'y', 'Rubber', LE, .7) for y in (-.14, .14)]; [p.ring((0, s*.271, 0), r_, .006, 'y', 'Fabric', (.16, .08, .06), .95) for s in (-1, 1) for r_ in (.018, .036, .052)]
    p.save('Pack', '/tmp/p_Pack.png', 1.9)
def fire():
    p = P(); r = np.random.default_rng(4); n = Noise(8)
    a = np.linspace(0, 6.283, 60); b = np.linspace(0, 1, 22); A, B = np.meshgrid(a, b, indexing='ij'); X = np.stack([np.cos(A)*B*.37, np.sin(A)*B*.37, 0*A], -1); q = X.reshape(-1, 3); h = .012+.030*(1-B)+.016*n(q, 9).reshape(A.shape); X[..., 2] = h; ash = np.clip(.5+.8*n(q, 6).reshape(A.shape), 0, 1)[..., None]; V = X.reshape(-1, 3); I = np.arange(60*22).reshape(60, 22); F = np.concatenate([np.stack([I[:-1, :-1], I[:-1, 1:], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[1:, :-1]], -1).reshape(-1, 3)]); F = F if normals(V, F)[:, 2].mean() > 0 else F[:, ::-1]; p.raw(V, F, 'Paint', (np.array([.022, .021, .020])*(1-ash)+np.array([.085, .083, .080])*ash).reshape(-1, 3), .98, V[:, :2], normals(V, F))
    for a, l, t in ((.3, .52, 14), (1.5, .46, 20), (2.5, .50, 9), (4.2, .40, 24)): c, s = math.cos(a), math.sin(a); p.cyl((c*.28, s*.28, .05), (-c*(l-.28), -s*(l-.28), .05+math.sin(math.radians(t))*l*.45), .034, .024, 'Bark', (.030, .027, .025), .98)
    # a billy can on its side, and the log he sat on
    with p.at((.62, .34, .055), (0, 0, 34)): p.cyl((-.06, 0, 0), (.06, 0, 0), .054, None, 'Metal', (.10, .095, .09), .6, 40, 0, False); p.cyl((-.061, 0, 0), (-.058, 0, 0), .054, None, 'Metal', (.05, .048, .045), .8, 40); p.ring((.06, 0, 0), .054, .002, 'x', 'Metal', (.25, .24, .23), .4); p.ring((.05, 0, .0), .062, .0016, 'x', 'Metal', (.2, .2, .2), .4, 200, 360)
    p.cyl((-.55, -.70, .13), (.55, -.92, .13), .135, .120, 'Bark', (.30, .25, .20), .95); p.save('FireRing', '/tmp/p_Fire.png', 3.2)
def boat():
    p = P(); n = Noise(14); L = 3.3; m = 120; k = 61; t = np.linspace(0, 1, m); a = np.linspace(-1, 1, k)
    w = .60*np.interp(t, [0, .10, .30, .55, .80, .93, 1], [.70, .80, .95, 1., .74, .36, .022]); sheer = .46+.16*np.clip((t-.45)/.55, 0, 1)**2+.05*np.clip((.3-t)/.3, 0, 1)**2; keel = .10*np.clip((t-.72)/.28, 0, 1)**2.2; from_ = -L/2
    T_, A = np.meshgrid(t, a, indexing='ij'); s = np.abs(A); W = w[:, None]; z = keel[:, None]+(sheer-keel)[:, None]*(np.clip((s-.18)/.82, 0, 1)**1.35); y = np.sign(A)*W*np.minimum(1, (s/.52)**.72*(.74+.26*np.clip(s/.9, 0, 1))/1.0); lap = np.floor(s*6)/6; fr = (s*6) % 1; step = .012*(1-fr); off = np.where(s < .999, step, 0)
    X = np.stack([from_+L*T_, y+np.sign(A)*off*.7, z-off*.5], -1); q = X.reshape(-1, 3); peel = np.clip(.5+1.4*n(q*[.35, 1, 1.4], 6)+.5*n(q*[.3, 1, 1], 22), 0, 1).reshape(T_.shape)[..., None]; seam = np.exp(-((fr-.03)/.05)**2)[..., None]; paint = np.array([.060, .105, .085]); wood = np.array([.30, .265, .22]); C = (paint*(1-peel)+wood*peel)*(1-.7*seam)*(1-.45*np.exp(-z/.12)[..., None])
    def shell(X, C, flip): V = X.reshape(-1, 3); I = np.arange(m*k).reshape(m, k); F = np.concatenate([np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 3)]); F = F[:, ::-1] if flip else F; g_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(X[m//2], axis=0), axis=1))]; U = np.stack([np.tile(g_, (m, 1)), T_*L], -1).reshape(-1, 2); p.raw(V, F, 'Wood', C.reshape(-1, 3), .82, U, normals(V, F))
    shell(X, C, True); Xi = np.stack([from_+L*T_+.0, y*.965, z+.022], -1); shell(Xi, (wood*.75)*(1-.5*seam)*(1-.55*np.exp(-z/.09)[..., None])*(1+.2*n(q, 8).reshape(T_.shape)[..., None]), False)
    p.box((from_+.012, 0, .30), (.035, .80, .38), 'Wood', (.10, .13, .11), .85, .006, jitter=.1)
    for sg in (-1, 1): p.pipe([(from_+L*q_, sg*np.interp(q_, t, w)*1.0, np.interp(q_, t, sheer)) for q_ in np.linspace(0, 1, 40)], .021, 'Wood', (.26, .22, .17), .8, 10)
    for q_ in np.linspace(.10, .88, 12): yy = np.linspace(-.93, .93, 30); wi = np.interp(q_, t, w); ke = np.interp(q_, t, keel); sh = np.interp(q_, t, sheer); p.pipe([(from_+L*q_, np.sign(b)*wi*.94*min(1, (abs(b)/.52)**.72*(.74+.26*min(abs(b)/.9, 1))), ke+(sh-ke)*max(0, (abs(b)-.18)/.82)**1.35+.030) for b in yy], .012, 'Wood', (.23, .19, .15), .85, 6)
    for q_ in (.22, .50, .76): wi = np.interp(q_, t, w)*.93; p.box((from_+L*q_, 0, .30+.05*(q_ > .7)), (.24, wi*2, .026), 'Wood', (.36, .31, .25), .85, .005, jitter=.12, grain=1)
    p.box((from_+L*.36, .0, .062), (1.2, .30, .018), 'Wood', (.27, .23, .19), .9, .003, jitter=.1)
    for sg in (-1, 1): p.box((from_+L*.42, sg*np.interp(.42, t, w)*1.02, .50), (.10, .05, .035), 'Wood', (.22, .18, .14), .85, .006); p.ring((from_+L*.42, sg*np.interp(.42, t, w)*1.02, .565), .035, .006, 'y', 'Metal', (.16, .09, .06), .9, -60, 240)
    for y_, r_ in ((-.16, 3), (-.06, -2)):  # the oars, laid inside
        with p.at((from_+1.55, y_, .345), (0, -1.5, r_)): p.cyl((-1.05, 0, 0), (.62, 0, 0), .021, .019, 'Wood', (.40, .34, .26), .7, 18); p.box((.90, 0, 0), (.60, .125, .014), 'Wood', (.38, .32, .25), .75, .006)
    p.pipe([(from_+L*.98, 0, .60), (from_+L+.12, .04, .30), (from_+L+.45, .10, .03), (from_+L+.95, .16, .02)], .008, 'Fabric', (.33, .29, .20), .95, 8)
    p.save('Boat', '/tmp/p_Boat.png', 5.4)
def tapes():
    BK = (.020, .020, .022); AL = (.42, .42, .41); CR = (.46, .42, .33); LE = (.105, .055, .030)
    def reel(p, c, r, full, col=(.10, .06, .04)):
        x, y, z = c; p.cyl((x, y, z), (x, y, z+.0065), r*(.42+.5*full), None, 'Paint', col, .25, 48); p.cyl((x, y, z), (x, y, z+.009), r*.30, None, 'Paint', (.40, .40, .38), .4, 32, .001)
        for zz in (-.0008, .0068): p.ring((x, y, z+zz), r*.97, .0014, 'z', 'Paint', (.40, .40, .38), .35, 0, 360, 44); [p.box((x+math.cos(a)*r*.62, y+math.sin(a)*r*.62, z+zz), (r*.70, r*.34, .0014), 'Paint', (.40, .40, .38), .35, .0005, rot=(0, 0, math.degrees(a))) for a in (0, 2.094, 4.189)]
        p.cyl((x, y, z+.006), (x, y, z+.017), .0055, .004, 'Metal', AL, .3, 16, .001)
    p = P(); p.box((0, 0, .036), (.198, .278, .070), 'Paint', (.055, .062, .058), .55, .008, seg=4); p.box((0, 0, .0725), (.188, .268, .004), 'Metal', AL, .42, .0015); reel(p, (-.018, -.068, .0755), .060, .75); reel(p, (-.018, .068, .0755), .060, .25)
    p.box((.052, 0, .080), (.045, .115, .014), 'Paint', BK, .5, .003, seg=3); p.pipe([(-.018+.050, -.100, .080), (.060, -.066, .080), (.066, 0, .0805), (.060, .066, .080), (-.018+.030, .098, .080)], .0011, 'Paint', (.10, .055, .035), .3, 6)
    p.box((.0995, -.070, .046), (.004, .070, .032), 'Paint', BK, .4, .002); p.box((.1018, -.070, .048), (.001, .060, .022), 'Paint', (.55, .52, .40), .3, .0004); p.box((.1025, -.062, .046), (.0006, .0012, .017), 'Paint', (.45, .03, .02), .4, 0, rot=(24, 0, 0)); [p.box((.1024, -.092+i*.0072, .0565), (.0004, .0010, .003), 'Paint', BK, .5, 0) for i in range(7)]
    for i, y in enumerate((-.012, .020, .052, .084, .114)): p.cyl((.098, y, .044), (.117, y, .044), .0115, .010, 'Paint', BK, .45, 28, .0015); p.box((.1175, y, .049), (.0008, .0014, .008), 'Paint', (.55, .55, .5), .5, 0)
    [p.box((.1000, y, .018), (.003, .017, .010), 'Paint', q, .4, .0015) for y, q in ((-.100, (.40, .02, .015)), (-.076, BK), (-.052, BK), (-.028, BK), (-.004, BK))]; [p.box((.100, .055+i*.008, .018), (.0025, .004, .016), 'Paint', BK, .7, .0005) for i in range(9)]
    for s in (-1, 1): p.ring((0, s*.141, .058), .010, .0022, 'x', 'Metal', AL, .35)
    pts = [(0, -.143, .052), (-.05, -.140, .012), (-.12, -.120, .006), (-.135, -.02, .005), (-.125, .08, .006), (-.06, .138, .010), (0, .143, .052)]; [p.box(tuple((np.array(a)+np.array(b))/2), (float(np.linalg.norm(np.array(b)-np.array(a)))+.010, .026, .003), 'Rubber', LE, .8, .001, rot=(0, -math.degrees(math.asin((b[2]-a[2])/np.linalg.norm(np.array(b)-np.array(a)))), math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])))) for a, b in zip(pts, pts[1:])]
    p.box((-.060, .0, .0752), (.040, .120, .0008), 'Paint', (.56, .52, .40), .85, .0002); [p.box((-.072+i*.009, -.004*(i % 2), .0757), (.0010, .092-.02*(i % 2), .0002), 'Paint', (.03, .04, .09), .7, 0) for i in range(4)]
    p.save('Recorder', '/tmp/p_Recorder.png', 1.0)
    p = P(); p.box((0, 0, .0085), (.150, .150, .016), 'Paint', CR, .85, .0015); p.box((.0, 0, .0168), (.130, .130, .0006), 'Paint', (.58, .55, .45), .9, .0002); [p.box((-.040+i*.018, 0, .0172), (.0014, .10-.012*(i % 3), .0002), 'Paint', (.03, .04, .09), .7, 0) for i in range(5)]
    with p.at((.055, .050, .0175), (0, 0, 20)): reel(p, (0, 0, .001), .052, .8)
    p.save('Tape', '/tmp/p_Tape.png', .6)
    p = P(); r = np.random.default_rng(12); a, b = 30, 40; X, Y = np.meshgrid(np.linspace(-.105, .105, a), np.linspace(-.074, .074, b), indexing='ij'); n = Noise(3); q = np.stack([X, Y, X*0], -1).reshape(-1, 3); hz = lambda x, y: .0022+.012*np.clip((x-.055)/.05, 0, 1)**2+.006*np.clip((-y-.045)/.03, 0, 1)**2+.0012*np.sin(x*40+1)+.0018*np.exp(-(x/.004)**2)
    sheet(p, np.stack([X, Y, hz(X, Y)], -1), 'Paint', (.60, .565, .45), .92, 1., .92+.12*n(q, 30).reshape(X.shape)-.25*np.exp(-((np.hypot(X+.05, Y-.03)-.028)/.004)**2), .0004)
    V, F = [], []
    for i in range(17):
        x = .088-i*.0105; y = .062; end = -.062+(r.uniform(0, .05) if i in (4, 9, 16) else r.uniform(0, .012))
        while y > end:
            wl = r.uniform(.008, .021); s = np.linspace(0, 1, 14); yy = y-s*wl; xx = x+.0019*np.sin(s*wl*1900+r.uniform(0, 6))*(.6+.4*r.random())+.0012*(r.random(14)-.5); zz = hz(xx, yy)+.0005; w_ = .00036
            for j in range(13): k = len(V); V += [(xx[j]-w_, yy[j], zz[j]), (xx[j]+w_, yy[j], zz[j]), (xx[j+1]+w_, yy[j+1], zz[j+1]), (xx[j+1]-w_, yy[j+1], zz[j+1])]; F += [[k, k+1, k+2], [k, k+2, k+3]]
            y -= wl+.0045
    V, F = np.array(V), np.array(F); F = F if np.cross(V[F[0, 1]]-V[F[0, 0]], V[F[0, 2]]-V[F[0, 0]])[2] > 0 else F[:, ::-1]; p.raw(V, F, 'Paint', np.tile([.025, .03, .07], (len(V), 1)), .7, V[:, :2], np.tile([0., 0, 1], (len(V), 1))); p.save('Page', '/tmp/p_Page.png', .6)
def horn():
    p = P(); GY = (.36, .36, .34); s = np.linspace(0, 1, 26); r = .045+.235*s**2.3; x = .02+.40*s; a = np.linspace(0, 2*np.pi, 57); S, A = np.meshgrid(np.arange(26), a, indexing='ij'); n = Noise(2); X = np.stack([x[S], np.cos(A)*r[S], np.sin(A)*r[S]], -1); q = X.reshape(-1, 3); rust = np.clip(1.0+.35*n(q, 5)-.4*(n(q*[.4, 1, .4], 9) > .55), .3, 1.2).reshape(S.shape); sheet(p, X, 'Paint', GY, .6, 1., rust, .004); p.ring((.42, 0, 0), .280, .006, 'x', 'Paint', GY, .6, 0, 360, 56); sheet(p, (np.stack([.12+.24*S/25, np.cos(A)*(.012+.085*(S/25)**2), np.sin(A)*(.012+.085*(S/25)**2)], -1))[::-1], 'Paint', (.30, .30, .28), .6, 1., None, .003)
    p.cyl((-.20, 0, 0), (.03, 0, 0), .085, .062, 'Paint', (.30, .31, .30), .55, 40, .012); p.cyl((-.21, 0, 0), (-.19, 0, 0), .060, None, 'Paint', BLK, .6, 32, .003); p.box((-.08, 0, -.11), (.07, .05, .09), 'Metal', (.30, .29, .27), .5, .006); p.box((-.08, 0, -.155), (.10, .22, .012), 'Metal', (.30, .29, .27), .5, .003); p.pipe([(-.20, 0, -.03), (-.27, .02, -.10), (-.26, .05, -.35), (-.22, .06, -.60)], .007, 'Rubber', BLK, .7, 10); p.save('Horn', '/tmp/p_Horn.png', 1.6)
def keyset():
    """the gate key, and the ranger's handset it hangs from"""
    p = P(); p.ring((-.028, 0, .003), .012, .0028, 'z', 'Metal', (.50, .37, .12), .3); p.box((.012, 0, .003), (.056, .005, .0035), 'Metal', (.50, .37, .12), .3, .001); [p.box((.026+i*.007, -.005-.001*(i % 2), .003), (.0045, .007+.002*(i % 2), .003), 'Metal', (.50, .37, .12), .3, .0006) for i in range(3)]; p.box((-.075, 0, .003), (.060, .026, .005), 'Paint', ORG, .5, .002); p.quad([(-.047, .010, .0058), (-.103, .010, .0058), (-.103, -.010, .0058), (-.047, -.010, .0058)][::-1], 'Signs', [(1, .5), (.75, .5), (.75, .375), (1, .375)])
    with p.at((-.005, .062, .017), (0, 0, 12)):
        p.box((0, 0, 0), (.150, .060, .032), 'Paint', (.030, .031, .030), .6, .008, seg=4); p.box((-.045, 0, .0163), (.045, .046, .001), 'Paint', (.012, .012, .012), .9, .0003); [p.box((-.062+i*.0065, 0, .0168), (.0022, .040, .0008), 'Paint', (.05, .05, .05), .7, 0) for i in range(6)]
        p.box((.022, 0, .0162), (.034, .044, .0012), 'Paint', (.35, .30, .05), .6, .0004); p.box((.022, 0, .0170), (.020, .030, .0004), 'Paint', (.05, .05, .04), .6, 0); p.cyl((.073, -.018, 0), (.090, -.018, 0), .0075, .0065, 'Paint', BLK, .5, 24, .001); p.cyl((.073, .002, 0), (.086, .002, 0), .0075, .0065, 'Paint', BLK, .5, 24, .001); p.cyl((.073, .022, 0), (.100, .022, 0), .0062, .0055, 'Rubber', BLK, .8, 20); p.pipe([(.10, .022, 0), (.15, .024, .001), (.185, .030, -.004)], .0042, 'Rubber', BLK, .8, 10); p.box((-.004, .0305, .001), (.040, .004, .016), 'Rubber', (.10, .012, .01), .7, .0015); p.cyl((.052, 0, .016), (.052, 0, .0182), .0022, None, 'Glow', (.9, .10, .03), .3, 12)
    p.save('KeySet', '/tmp/p_KeySet.png', .7)
def amp():
    """the speaker amplifier by the mast: a weather box on a post, its door let down as a shelf"""
    p = P(); GN = (.16, .175, .15); r = np.random.default_rng(3); p.box((0, 0, .60), (.09, .09, 1.35), 'Wood', DARK, .9, .008)
    for q, z_ in (((-.02, 0, 1.36), (.30, .56, .03)), ((-.02, 0, .80), (.30, .56, .03)), ((-.02, -.27, 1.08), (.30, .02, .56)), ((-.02, .27, 1.08), (.30, .02, .56)), ((-.16, 0, 1.08), (.02, .56, .56))): p.box(q, z_, 'Paint', GN, .6, .005)
    p.box((.02, 0, 1.40), (.42, .64, .018), 'Paint', GN, .55, .006, rot=(0, 5, 0)); p.box((.31, 0, .800), (.36, .54, .016), 'Paint', GN, .6, .005); [p.pipe([(.12, y, 1.10), (.30, y*1.0, .97), (.46, y, .815)], .0025, 'Metal', STEEL, .4, 6) for y in (-.262, .262)]; [p.cyl((.135, y-.03, .800), (.135, y+.03, .800), .008, None, 'Metal', STEEL, .4, 12) for y in (-.2, .2)]
    p.box((.10, 0, 1.10), (.02, .50, .46), 'Paint', (.045, .047, .05), .5, .004); p.box((.113, -.12, 1.22), (.006, .18, .11), 'Paint', BLK, .4, .002); p.box((.117, -.12, 1.225), (.002, .15, .075), 'Glow', (.50, .40, .16), .3, .0005); p.box((.119, -.10, 1.215), (.001, .002, .055), 'Paint', (.05, .01, .01), .4, 0, rot=(20, 0, 0))
    for i, y in enumerate((.06, .14, .22)): p.cyl((.110, y, 1.23), (.140, y, 1.23), .026, .023, 'Paint', BLK, .45, 32, .003); p.box((.1405, y, 1.243), (.001, .003, .016), 'Paint', (.6, .6, .55), .5, 0); [p.box((.1112, y+math.cos(a)*.034, 1.23+math.sin(a)*.034), (.001, .002, .006), 'Paint', (.6, .6, .55), .5, 0, rot=(math.degrees(a)-90, 0, 0)) for a in np.linspace(-.6, 3.7, 9)]
    for i in range(4): p.box((.113, -.18+i*.09, 1.04), (.006, .030, .044), 'Paint', (.03, .03, .03), .5, .002); p.box((.121, -.18+i*.09, 1.05), (.012, .012, .016), 'Paint', (.5, .5, .47), .4, .002); p.box((.1125, -.18+i*.09, 1.085), (.001, .04, .012), 'Paint', (.55, .53, .45), .7, 0)
    [p.cyl((.112, -.18+i*.05, .94), (.122, -.18+i*.05, .94), .012, None, 'Metal', (.4, .4, .38), .35, 20, .001) for i in range(6)]; [p.cyl((.111, y, z), (.113, y, z), .005, None, 'Metal', STEEL, .4, 10) for y in (-.235, .235) for z in (.89, 1.31)]
    for i, y in enumerate((-.2, -.07, .07, .2)): p.pipe([(-.10, y, .80), (-.10, y*.9, .60), (-.07, y*.35, .30), (-.10, y*.5+.02*i, .02), (-.32, y+.1, .012)], .008, 'Rubber', BLK, .7, 10)
    p.save('AmpBox', '/tmp/p_Amp.png', 3.0)
if __name__ == '__main__':
    for k in sys.argv[1:] or ('tent', 'pack', 'fire', 'boat', 'tapes', 'horn', 'keyset', 'amp'): globals()[k]()
