"""The ranger who comes for you: a weathered face from the City Sample scans, short grey hair, brows and moustache as cards, and his flat
hat. Everything is modelled round the scanned head in its rest pose, in metres, face towards -Y; the game hangs it on his head bone."""
import sys, os, cv2; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from props import *
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
SC = os.environ.get('BW_SCAN', '/mnt/user-data/uploads/Documents/Birdwatch/Scan'); from scipy.spatial import cKDTree
def head():
    d = np.load('/tmp/face.npz'); V, F, M, L, uv = (d[k] for k in ('V', 'F', 'M', 'L', 'uv')); F, L = F[M == 0], L[M == 0]; fn = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], fn) for i in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True)+1e-12; return V, F, L, uv, N
def hairline(P):
    """1 where the hair grows: back and sides, clear of the ears and the face"""
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; ear = np.exp(-(((y-.002)/.024)**2+((z-1.685)/.042)**2)*.9)*(x > .058)
    low = 1.632+.045*sm(.03, -.03, y); front = sm(-.052, -.040, y+(z-1.72)*.45+.012*np.sin(z*90)*0); return np.clip(sm(low-.004, low+.010, z)*np.maximum(front, sm(1.765, 1.785, z)*sm(-.085, -.07, y))*(1-1.9*ear), 0, 1)
def beard(P):
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; jaw = sm(1.688, 1.655, z+.15*(.05-x).clip(0)*0)*sm(1.560, 1.585, z)*sm(.012, -.010, y); lips = np.exp(-(((x)/.027)**4+((z-1.632)/.0075)**4)); nose = sm(.020, .012, x)*sm(1.648, 1.656, z); cheek = sm(1.640, 1.668, z)*sm(.055, .035, x); return np.clip(jaw*(1-lips)*(1-nose)*(1-cheek), 0, 1)
def skin():
    a = cv2.imread(SC+'/face_atlas.png', cv2.IMREAD_UNCHANGED)[..., :3]; n = 2048; a = a[2*n:3*n, 3*n:4*n].astype('f4'); V, F, L, uv, N = head(); W = np.zeros((n, n, 2), 'f4'); hv, bv = hairline(V), beard(V); br = brow(V)
    H = np.zeros((n, n), 'f4'); B = H.copy(); E = H.copy(); U = uv[L]*[n, -n]+[0, n]
    for t in range(len(F)):
        if hv[F[t]].max()+bv[F[t]].max()+br[F[t]].max() < .02: continue
        q = np.round(U[t]*16).astype(np.int32); [cv2.fillConvexPoly(X, q, float(w[F[t]].mean()), cv2.LINE_AA, 4) for X, w in ((H, hv), (B, bv), (E, br))]
    r = np.random.default_rng(4); dots = cv2.GaussianBlur((r.random((n, n)) < .16).astype('f4'), (0, 0), .9)*2.2; lines = cv2.GaussianBlur((r.random((n, n)) < .10).astype('f4'), (0, 0), sigmaX=.8, sigmaY=5)*4; H, B, E = (cv2.GaussianBlur(X, (0, 0), s) for X, s in ((H, 7), (B, 14), (E, 3)))
    grey = np.array([62, 66, 72], 'f4'); a = a*(1-(H*(.55+.4*lines.clip(0, 1)))[..., None])+grey*.75*(H*(.55+.4*lines.clip(0, 1)))[..., None]; k = (B*(.16+.50*dots.clip(0, 1)))[..., None]; a = a*(1-k)+np.array([96, 100, 108], 'f4')*k; k = (E*.6)[..., None]; a = a*(1-k)+grey*k
    red = cv2.GaussianBlur(cv2.resize(r.normal(0, 1, (64, 64)).astype('f4'), (n, n), interpolation=cv2.INTER_CUBIC), (0, 0), 12)[..., None]; a *= 1+red*[-.03, -.03, .02]; cv2.imwrite(ROOT+'/RawAssets/tex/RangerHead_C.jpg', a.clip(0, 255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 92]); print('skin', a.mean())
def brow(P): x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; mid = 1.7135+.0045*np.sin(np.clip((x-.012)/.045, 0, 1)*2.2); return np.exp(-((z-mid)/.0029)**2)*sm(.012, .017, x)*sm(.060, .048, x)*(y < -.07)
def cards(p, V, F, N, w, n, ln, wd, dirf, lift, col, seed, curl=.0):
    r = np.random.default_rng(seed); ar = np.linalg.norm(np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]), axis=1)*w[F].mean(1)**1.5; t = r.choice(len(F), n, p=ar/ar.sum()); b = r.dirichlet((1, 1, 1), n); q = (V[F[t]]*b[..., None]).sum(1); nn = (N[F[t]]*b[..., None]).sum(1); nn /= np.linalg.norm(nn, axis=1, keepdims=True)
    D = dirf(q)+r.normal(0, .22, (n, 3)); D -= nn*(D*nn).sum(1, keepdims=True); D /= np.linalg.norm(D, axis=1, keepdims=True); S = np.cross(nn, D); Ls = ln*r.uniform(.7, 1.15, n)*(.5+.5*(w[F[t]].mean(1))); K = 4; s = np.linspace(0, 1, K)[None, :, None]; c = q[:, None]-nn[:, None]*.0012+D[:, None]*Ls[:, None, None]*s+nn[:, None]*(lift*Ls[:, None, None]*s*(1-curl*s))
    tree = cKDTree(V); d0, i0 = tree.query(c.reshape(-1, 3)); out = ((c.reshape(-1, 3)-V[i0])*N[i0]).sum(1); c = (c.reshape(-1, 3)+N[i0]*np.maximum(0, .0008+.0016*np.tile(np.linspace(0, 1, K), n)-out)[:, None]).reshape(n, K, 3)
    X = np.stack([c-S[:, None]*wd/2, c+S[:, None]*wd/2], 2).reshape(-1, 3); cell = r.integers(0, 4, n)*.25; u = np.stack([np.tile(cell[:, None, None], (1, K, 2))+np.array([.01, .24])[None, None], np.tile((1-s).reshape(1, K, 1), (n, 1, 2))], -1).reshape(-1, 2); I = np.arange(n*K*2).reshape(n, K, 2); fs = np.concatenate([np.stack([I[:, :-1, 0], I[:, :-1, 1], I[:, 1:, 1]], -1).reshape(-1, 3), np.stack([I[:, :-1, 0], I[:, 1:, 1], I[:, 1:, 0]], -1).reshape(-1, 3)])
    C = np.repeat(np.array(col)*r.normal(1, .16, (n, 1)).clip(.6, 1.5), K*2, 0); p.raw(X, fs, 'RangerHair', C, .6, u, np.repeat(nn, K*2, 0)*.8+np.array([0, 0, .25]))
def hair():
    V, F, L, uv, N = head(); p = P(); down = lambda q: np.stack([q[:, 0]*0, .25+.9*sm(1.70, 1.78, q[:, 2]), -.9*np.ones(len(q))+.8*sm(1.72, 1.79, q[:, 2])], 1); G_ = (.20, .195, .185)
    cards(p, V, F, N, hairline(V), 4600, .020, .0070, down, .10, G_, 3); cards(p, V, F, N, brow(V), 300, .0085, .0026, lambda q: np.stack([np.sign(q[:, 0])*1., q[:, 0]*0+.1, .35*np.ones(len(q))], 1), .22, (.17, .16, .15), 5)
    x, y, z = np.abs(V[:, 0]), V[:, 1], V[:, 2]; mo = np.exp(-((z-1.6470-.0*x)/.0045)**2)*sm(.036, .026, x)*(y < -.09); cards(p, V, F, N, mo, 760, .0125, .0032, lambda q: np.stack([q[:, 0]*22, q[:, 0]*0-.25, -.9*np.ones(len(q))], 1), .22, (.24, .235, .225), 7, .6); p.save('RangerHair')
def hat():
    """felt, flat brim, four dents in the crown, a leather band; it stands on its brim at the origin when it is lying about, so the
    worn one is the same model, lifted by the game"""
    V, F, L, uv, N = head(); q = V[np.abs(V[:, 2]-1.752) < .004]; cx, cy = 0, (q[:, 1].max()+q[:, 1].min())/2; ax, ay = np.abs(q[:, 0]).max()+.006, (q[:, 1].max()-q[:, 1].min())/2+.007; print('band', ax, ay, cy)
    from sculpt import Noise; ns = Noise(5); p = P(); na, col = 160, np.array([.150, .108, .060]); T = np.linspace(0, 2*np.pi, na+1); ca, sa = np.cos(T), np.sin(T)
    prof = [(2.02, .000), (2.05, .0015), (2.03, .0035), (1.9, .0040), (1.6, .0045), (1.3, .0050), (1.10, .0062), (1.02, .010), (1.0, .018), (.995, .034), (.985, .055), (.96, .078), (.91, .098), (.82, .112), (.66, .120), (.45, .122), (.22, .121), (.0, .120)]
    pr = np.array(prof); s_ = np.linspace(0, len(pr)-1, 90); R = np.interp(s_, np.arange(len(pr)), pr[:, 0]); Z = np.interp(s_, np.arange(len(pr)), pr[:, 1]); from scipy.ndimage import gaussian_filter1d as gf; R, Z = gf(R, 1.3, mode='nearest'), gf(Z, 1.3, mode='nearest'); r1 = np.minimum(R, 1); ex = (R-1).clip(0)
    X = ca[None]*(r1[:, None]*ax+ex[:, None]*.098); Y = sa[None]*(r1[:, None]*ay+ex[:, None]*.092); Zz = np.tile(Z[:, None], (1, na+1)); top = sm(.045, .115, Z)[:, None]
    dent = sum(np.exp(-((np.angle(np.exp(1j*(T-a))))/.34)**2) for a in np.radians([45, 135, 225, 315]))[None]; k = 1-.30*dent*top*sm(0, .5, R)[:, None]; X, Y = X*k, Y*k; Zz = Zz-.006*dent*top*sm(.0, .6, R)[:, None]
    curl = ex[:, None]*(.0045*np.cos(T*2)[None]*-1+.002*np.sin(T*3+1)[None]); Zz = Zz+curl; W = np.stack([X, Y, Zz], -1); W += (ns(W.reshape(-1, 3)*14, 1.).reshape(X.shape)*.0011)[..., None]
    def grid(W, c, mat, rough):
        a, b = W.shape[:2]; I = np.arange(a*b).reshape(a, b); f = np.concatenate([np.stack([I[:-1, :-1], I[:-1, 1:], I[1:, 1:]], -1).reshape(-1, 3), np.stack([I[:-1, :-1], I[1:, 1:], I[1:, :-1]], -1).reshape(-1, 3)]); P_ = W.reshape(-1, 3); fn = np.cross(P_[f[:, 1]]-P_[f[:, 0]], P_[f[:, 2]]-P_[f[:, 0]]); nn = np.zeros_like(P_); [np.add.at(nn, f[:, i], fn) for i in range(3)]; nn = nn.reshape(a, b, 3); e = nn[:, 0]+nn[:, -1]; nn[:, 0] = nn[:, -1] = e; nn = nn.reshape(-1, 3); nn /= np.linalg.norm(nn, axis=1, keepdims=True)+1e-12
        shade = c*(1+.10*ns(P_*9, 1.)[:, None]); u = np.stack([np.tile(np.linspace(0, 6, b), (a, 1)), np.tile(np.linspace(0, 2.5, a)[:, None], (1, b))], -1).reshape(-1, 2); p.raw(P_, f, mat, shade, rough, u, nn)
    grid(W, col, 'Fabric', .9)
    under = W[8:46].copy(); i_ = under[..., 2] < .02; under[..., 2] -= .0026; under = under[::-1]; under[..., :2] *= .995; grid(under, col*.8, 'Fabric', .95)
    bz = np.linspace(.0085, .028, 8); B = np.stack([np.interp(bz, Z[34:60], np.arange(34, 60))]*1, 0).ravel(); bw = np.stack([np.stack([ca*(ax*1.012+.0012), sa*(ay*1.012+.0012), np.full(na+1, z)], -1) for z in bz]); grid(bw, np.array([.030, .017, .009]), 'Fabric', .5); p.box((0, -ay*1.012-.003, .0175), (.020, .004, .020), 'Metal', (.55, .42, .18), .35, .0015)
    p.save('RangerHat', '/tmp/p_hat.png', 1.0); print('worn', (cx, cy, 1.748))
def shirt():
    """the City Sample uniform shirt, repainted: ranger grey, and patch, badge and name of the valley's own park service"""
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    a = np.asarray(Image.open(SC+'/p_T_DressShirtPolice_C.png').convert('RGB').resize((2048, 2048), 1)).astype('f4'); base = np.median(a.reshape(-1, 3), 0); lum = a.mean(2)/base.mean(); k = 2.048; new = np.array([139, 136, 122], 'f4'); keep = np.zeros((2048, 2048), 'f4')
    for x, y in ((142, 21), (344, 20), (662, 257), (829, 261)): cv2.circle(keep, (int(x*k), int(y*k)), 10, 1., -1)
    L = np.ones_like(lum); L[int(212*k):int(340*k), int(600*k):int(915*k)] = lum[int(212*k):int(340*k), int(600*k):int(915*k)].clip(.55, 1.25); L[int(200*k):int(222*k), int(640*k):int(694*k)] = 1; o = new*(L**1.2)[..., None]; r = np.random.default_rng(2); o *= r.normal(1, .02, (2048, 2048, 1)); o = o*(1-keep[..., None])+a*[1.0, .92, .7]*keep[..., None]; im = Image.fromarray(o.clip(0, 255).astype('u1')); f = lambda s_: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s_)
    n = 600; P_ = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(P_); sh = lambda m: [(300+(x-300)*m, 300+(y-300)*m) for x, y in [(40, 70), (170, 60), (300, 20), (430, 60), (560, 70), (565, 250), (500, 420), (300, 590), (100, 420), (35, 250)]]; d.polygon(sh(1), fill=(176, 142, 66, 255)); d.polygon(sh(.93), fill=(34, 58, 40, 255)); d.text((300, 120), 'HOLLOW PINE', font=f(56), fill=(222, 200, 140, 255), anchor='mm'); d.text((300, 180), 'PARK RANGER', font=f(48), fill=(222, 200, 140, 255), anchor='mm')
    for i in range(4): y = 230+i*62; w = 52+i*34; d.polygon([(300, y-10), (300-w, y+82), (300+w, y+82)], fill=(196, 190, 150, 255))
    d.rectangle((284, 490, 316, 535), fill=(140, 96, 52, 255)); P_ = P_.filter(ImageFilter.GaussianBlur(1.2))
    for x, y in ((207, 241), (571, 611)): q = P_.resize((int(70*k), int(77*k)), 1); im.paste(q, (int(x*k-q.width/2), int(y*k-q.height/2)), q)
    B = Image.new('RGBA', (400, 400), (0, 0, 0, 0)); d = ImageDraw.Draw(B); d.polygon([(200+(x-200)*1, y) for x, y in [(50, 60), (200, 20), (350, 60), (345, 230), (200, 385), (55, 230)]], fill=(170, 132, 58, 255)); d.polygon([(76, 82), (200, 48), (324, 82), (320, 222), (200, 350), (80, 222)], fill=(198, 160, 82, 255)); d.text((200, 130), 'PARK', font=f(58), fill=(60, 42, 14, 255), anchor='mm'); d.text((200, 200), 'RANGER', font=f(50), fill=(60, 42, 14, 255), anchor='mm'); q = B.resize((int(42*k), int(42*k)), 1); im.paste(q, (int(830*k-q.width/2), int(196*k-q.height/2)), q)
    d = ImageDraw.Draw(im); d.rectangle((643*k, 207*k, 692*k, 221*k), fill=(186, 150, 74)); d.text((667.5*k, 214*k), 'W. COLE', font=f(19), fill=(50, 34, 12), anchor='mm'); im.save(ROOT+'/RawAssets/tex/RangerShirt_C.jpg', quality=93)
    for src, dst, m in (('T_DressShirtPolice_N', 'RangerShirt_N', 2048), ('T_m_nrw_slacks_N', 'RangerSlacks_N', 2048), ('T_m_tal_nrw_leatherBelt_N', 'RangerBelt_N', 1024), ('T_Unisex_tal_nrw_dressOxford_N_SculptDetail', 'RangerShoe_N', 2048)): Image.open(SC+f'/p_{src}.png').convert('RGB').resize((m, m), 1).save(ROOT+f'/RawAssets/tex/{dst}.png')
    n_ = cv2.imread(ROOT+'/RawAssets/tex/RangerShirt_N.png'); y0, y1, x0, x1 = [int(v*k) for v in (176, 218, 806, 856)]; n_[y0:y1, x0:x1] = [255, 128, 128]; cv2.imwrite(ROOT+'/RawAssets/tex/RangerShirt_N.png', n_)
def glass():
    """the truck's windows and lamps as they come, but with the driver's window a piece of its own, so it can go with the door"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=SC+'/x_SM_All_Trans_vehTruck_vehicle04.fbx'); o = [o for o in bpy.data.objects if o.type == 'MESH'][0]; me = o.data; me.calc_loop_triangles(); W = o.matrix_world
    V = np.array([(W @ v.co)[:] for v in me.vertices]); T = np.array([t.vertices[:] for t in me.loop_triangles]); L = np.array([t.loops[:] for t in me.loop_triangles]); M = np.array([t.material_index for t in me.loop_triangles]); R3 = np.array(W.to_3x3().normalized()); NL = np.array([c.vector[:] for c in me.corner_normals])@R3.T; U = np.array([d.uv[:] for d in me.uv_layers[0].data])
    key = np.unique(np.round(V*1e4).astype(int), axis=0, return_inverse=True)[1].ravel(); e = np.concatenate([key[T[:, [0, 1]]], key[T[:, [1, 2]]]]); _, lb = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (key.max()+1,)*2), directed=False); part = lb[key[T[:, 0]]]
    door = [k for k in range(lb.max()+1) if (lambda q: q[:, 0].min() > -.05 and q[:, 0].max() < .95 and q[:, 1].min() > .6 and q[:, 2].min() > 1.2)(V[T[part == k]].reshape(-1, 3))]; assert len(door) == 1, door; nm = ['Glass', 'CarRed', 'CarAmber', 'CarRed', 'Glass', 'Glass', 'Glass']
    for out, sel in (('TruckPanes', part != door[0]), ('TruckDoorPane', part == door[0])):
        p = P()
        for k in sorted({nm[m] for m in M[sel]}): q = sel & np.isin(M, [i for i, x in enumerate(nm) if x == k]); l = L[q].ravel(); p.raw(V[T[q].ravel()], np.arange(len(l)).reshape(-1, 3), k, np.full((len(l), 3), .06 if k == 'Glass' else 1.), .1, U[l], NL[l])
        p.save(out)
if __name__ == '__main__': [globals()[k]() for k in sys.argv[1:] or ('skin', 'shirt', 'hair', 'hat')]
