"""Builds the valley: height map, trail, and where everything stands. Output: Content/Data/world.json, RawAssets/height.npy"""
import numpy as np, json, os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SIZE, HALF = 520, 260            # metres, 1 m grid
RNG = np.random.default_rng(20261224)

def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def fbm(shape, scale, octaves, seed):
    from scipy.ndimage import zoom
    r = np.random.default_rng(seed); out = np.zeros(shape); amp = 1.0; tot = 0
    for o in range(octaves):
        n = max(4, int(shape[0] / scale * 2 ** o) + 3)
        g = zoom(r.standard_normal((n, n)), (shape[0] + 2) / (n - 1) , order=3)[:shape[0], :shape[1]]
        if g.shape != shape: g = np.pad(g, ((0, shape[0]-g.shape[0]), (0, shape[1]-g.shape[1])), mode='edge')
        out += g * amp; tot += amp; amp *= .5
    return out / tot

def catmull(P, step=1.0):
    P = np.array(P, float); out = []
    Q = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]])
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i-1:i+3]; n = int(np.linalg.norm(p2 - p1) / step) + 1
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    out.append(P[-1]); return np.array(out)

# Named places (metres). The trail loop passes them in story order.
GATE = np.array([-150., -118.]); POND = np.array([52., -44.]); HIDE = np.array([22., -62.])
CABIN = np.array([88., 92.]); MAST = np.array([-46., 132.]); START = np.array([-138., -112.])
TRAIL = [GATE, (-138, -112), (-112, -104), (-88, -86), (-58, -92), (-28, -80), (4, -76), (26, -68), (44, -72), (78, -62),
         (92, -28), (84, 8), (94, 44), (84, 76), (60, 98), (24, 108), (-14, 116), (-44, 122), (-78, 106), (-88, 68),
         (-70, 30), (-88, -6), (-112, -36), (-114, -76), (-126, -100), (-138, -112)]
trail = catmull(TRAIL)
loop_len = np.linalg.norm(np.diff(trail, axis=0), axis=1).sum()

def grid():
    a = np.arange(SIZE + 1) - HALF
    return np.meshgrid(a, a, indexing='ij')
X, Y = grid()
from scipy.spatial import cKDTree
tkd = cKDTree(trail); dtrail, itrail = tkd.query(np.stack([X.ravel(), Y.ravel()], 1)); dtrail = dtrail.reshape(X.shape); itrail = itrail.reshape(X.shape)
R = (np.abs(X)**4 + np.abs(Y)**4) ** .25 * .97
H = fbm(X.shape, 120, 3, 3) * 7 + fbm(X.shape, 26, 3, 4) * 1.1
H += smooth(168, 258, R + 14 * fbm(X.shape, 60, 2, 9)) * 46                       # hills close the valley in
H += 9 * np.exp(-((X - MAST[0]) ** 2 + (Y - MAST[1]) ** 2) / (2 * 34 ** 2))        # the mast stands on a rise
dp = np.sqrt(((X - POND[0]) / 24) ** 2 + ((Y - POND[1]) / 15) ** 2)
WATER = float(np.percentile(H[(dp < 1.25) & (dp > .95)], 8)) - .35
H = np.where(dp < 1.9, H * smooth(1.0, 1.9, dp) + (WATER + .55) * (1 - smooth(1.0, 1.9, dp)), H)
H = np.where(dp < 1.12, np.minimum(H, WATER + .55 - 2.1 * (1 - smooth(.35, 1.12, dp))), H)
def flatten(H, c, r0, r1, z=None):
    d = np.hypot(X - c[0], Y - c[1]); z = np.mean(H[d < r0]) if z is None else z; w = 1 - smooth(r0, r1, d); return H * (1 - w) + z * w
H = flatten(H, HIDE, 5, 11, WATER + .95); H = flatten(H, CABIN, 9, 18); H = flatten(H, MAST, 7, 15); H = flatten(H, GATE, 9, 24); H = flatten(H, START, 5, 16)
# the trail: smooth along its length and sink slightly
def sample(H, p):
    p = np.atleast_2d(p) + HALF; i = np.clip(np.floor(p).astype(int), 0, SIZE - 1); f = p - i
    a = H[i[:,0], i[:,1]]; b = H[i[:,0]+1, i[:,1]]; c = H[i[:,0], i[:,1]+1]; d = H[i[:,0]+1, i[:,1]+1]
    # same triangle split as the mesh, so feet touch what is drawn
    return np.where(f[:,0] >= f[:,1], a + (b-a)*f[:,0] + (d-b)*f[:,1], a + (d-c)*f[:,0] + (c-a)*f[:,1])
tz = sample(H, trail); k = np.ones(13) / 13; tz = np.convolve(np.pad(tz, 6, mode='edge'), k, 'valid')
w = 1 - smooth(1.2, 5.5, dtrail); w = w * smooth(3.4, 6.0, np.hypot(X-HIDE[0], Y-HIDE[1])); keep = dp > 1.15
H = np.where(keep, H * (1 - w) + (tz[itrail] - .07 * (1 - smooth(.5, 1.6, dtrail))) * w, H)
calm = np.ones(X.shape)
for c_, r_ in ((HIDE, 4.2), (CABIN, 7.5), (GATE, 3.5)): calm *= smooth(r_, r_+4, np.hypot(X-c_[0], Y-c_[1]))
H += np.where(dtrail > 2, fbm(X.shape, 7, 2, 12) * .10, fbm(X.shape, 4, 2, 13) * .025) * calm

def poisson(n, rmin, ok, bounds=250, rng=RNG, others=None):
    cell = rmin / np.sqrt(2); G = {}; pts = []
    cand = rng.uniform(-bounds, bounds, (n * 12, 2)); good = ok(cand); cand = cand[good]
    for p in cand:
        c = (int(p[0] // cell), int(p[1] // cell)); hit = False
        for i in range(-2, 3):
            for j in range(-2, 3):
                q = G.get((c[0]+i, c[1]+j))
                if q is not None and (q[0]-p[0])**2 + (q[1]-p[1])**2 < rmin*rmin: hit = True; break
            if hit: break
        if hit: continue
        G[c] = p; pts.append(p)
        if len(pts) >= n: break
    return np.array(pts)

def trail_at(m, side=0.):
    seg = np.linalg.norm(np.diff(trail, axis=0), axis=1); s = np.concatenate([[0], np.cumsum(seg)]); i = min(np.searchsorted(s, m), len(trail)-2)
    d = trail[i+1]-trail[i]; d /= np.linalg.norm(d); n = np.array([-d[1], d[0]]); p = trail[i] + n*side; return p, np.degrees(np.arctan2(d[1], d[0]))
# perches: a snag the birds use, near the trail, with nothing tall between it and the walker
PERCH = []
for m, side, sp in [(26, 5.0, 'chickadee'), (50, -6.5, 'cardinal'), (72, 6, 'bluejay'), (94, -7, 'chickadee'), (110, 6.5, 'cardinal'), (126, -6.5, 'robin'), (141, 6, 'woodpecker'), (156, -7, 'bluejay'), (168, 6, 'robin'), (178, -6.5, 'woodpecker')]:
    p_, _ = trail_at(m, side); PERCH.append((p_, m, sp))
def open_view(p, wide=1.):
    ok = np.ones(len(p), bool)
    for q, m, _ in PERCH:
        for m2 in (m-9, m-4, m, m+4):
            t = trail_at(m2)[0]; ab = t-q; u = np.clip(((p-q)@ab)/(ab@ab), -.35, 1.); ok &= np.hypot(*(p-q-u[:, None]*ab).T) > 1.5*wide
        ok &= np.hypot(*(p-q).T) > 2.6*wide
    return ok
CLEAR = [(GATE, 9.5), (START, 6.5), (HIDE, 5.5), (CABIN, 10), (MAST, 9)]
def dist_trail(p): return tkd.query(p)[0]
def dpond(p): return np.sqrt(((p[:,0]-POND[0])/24)**2 + ((p[:,1]-POND[1])/15)**2)
def clear_of(p, extra=0.): 
    ok = dpond(p) > 1.12
    for c, r in CLEAR: ok &= np.hypot(p[:,0]-c[0], p[:,1]-c[1]) > r + extra
    return ok
MEADOWS = [((-60, -78), 20), ((40, -88), 14), ((-8, -2), 24), ((-90, 24), 13)]
dens = fbm(X.shape, 45, 3, 21)
def density(p): return dens[np.clip((p[:,0]+HALF).astype(int),0,SIZE), np.clip((p[:,1]+HALF).astype(int),0,SIZE)]
def meadow(p):
    m = np.zeros(len(p), bool)
    for c, r in MEADOWS: m |= np.hypot(p[:,0]-c[0], p[:,1]-c[1]) < r
    return m
out = {}
def add(name, p, smin, smax, sink=0., tilt=0., rng=RNG):
    z = sample(H, p) - sink
    out[name] = [[round(float(a)*100, 1), round(float(b)*100, 1), round(float(c)*100, 1), round(float(y), 1), round(float(s), 3), int(v)] for (a, b), c, y, s, v in
                 zip(p, z, rng.uniform(0, 360, len(p)), rng.uniform(smin, smax, len(p)), rng.integers(0, 1000, len(p)))]
sel = lambda pr: (lambda p: pr(p))
trees = poisson(5200, 3.6, lambda p: (dist_trail(p) > 2.7) & clear_of(p) & open_view(p) & ~meadow(p) & (RNG.random(len(p)) < np.clip(.55 + .5*density(p), .12, 1)))
kind = fbm(X.shape, 70, 2, 31)[(trees[:,0]+HALF).astype(int), (trees[:,1]+HALF).astype(int)] + RNG.normal(0, .35, len(trees))
pine, leaf = trees[kind > -.12], trees[kind <= -.12]
add('pine', pine, .78, 1.22, .12); add('leaf', leaf, .8, 1.2, .12)
tk = cKDTree(trees)
off = lambda p, d: tk.query(p)[0] > d
add('sapling', poisson(700, 3.5, lambda p: (dist_trail(p) > 2.8) & clear_of(p, 1.5) & open_view(p, 1.25) & off(p, 1.4) & (np.abs(p).max(1) < 190)), .7, 1.3, .05)
add('shrub', poisson(1500, 2.6, lambda p: (dist_trail(p) > 2.7) & clear_of(p, 1.0) & open_view(p, 1.25) & off(p, 1.0) & (np.abs(p).max(1) < 200)), .55, 1.15, .04)
near = lambda d: (lambda p: (dist_trail(p) > .95) & (dist_trail(p) < d) & clear_of(p, -3.0))
add('fern', poisson(9000, .75, lambda p: near(26)(p) & ~meadow(p) & off(p, .5) & (density(p) + RNG.normal(0,.4,len(p)) > -.25), 200), .6, 1.35, .02)
add('plant', poisson(5000, .8, lambda p: near(18)(p) & off(p, .4) & (RNG.random(len(p)) < .6), 200), .7, 1.5, .01)
add('grass', poisson(26000, .42, lambda p: near(30)(p) & off(p, .4) & (meadow(p) | (dist_trail(p) < 3.2) | (RNG.random(len(p)) < .22)), 200), .65, 1.35, .01)
ring = lambda p: (dpond(p) > .82) & (dpond(p) < 1.2) & (np.hypot(p[:,0]-HIDE[0], p[:,1]-HIDE[1]) > 7) & (dist_trail(p) > 1.5)
add('reed', poisson(1500, .32, lambda p: ring(p) & (density(p*1.7) > -.8), 90), .8, 1.3, .02)
rocks = poisson(420, 5.5, lambda p: (dist_trail(p) > 2.1) & clear_of(p) & open_view(p, .8) & off(p, 1.1) & (np.abs(p).max(1) < 215)); add('rock', rocks, .5, 2.2, .1)
logs = poisson(70, 14, lambda p: (dist_trail(p) > 3.4) & (dist_trail(p) < 40) & clear_of(p, 2) & off(p, 1.3) & ~meadow(p)); add('log', logs, .8, 1.15, .06)
add('stump', poisson(90, 9, lambda p: (dist_trail(p) > 2) & (dist_trail(p) < 40) & clear_of(p) & off(p, 1.2)), .8, 1.3, .03)
add('debris', poisson(4200, 1.0, lambda p: (dist_trail(p) > .6) & (dist_trail(p) < 26) & clear_of(p, -4), 200), .6, 1.5, 0.)
RG2 = np.random.default_rng(90210)  # low cover between the plants; its own dice, so nothing else in the valley moves
add('cover', poisson(16000, .85, lambda p: near(30)(p) & (dist_trail(p) > 1.0) & off(p, .3), 200, RG2), .38, .85, .02, rng=RG2)

def at(x, y, yaw=0., dz=0.): return [round(x*100,1), round(y*100,1), round(float(sample(H, (x, y))[0]+dz)*100,1), yaw]
blockers = np.vstack([trees, rocks, logs])
bk = cKDTree(blockers)
def free_spot(p, r=1.3, reach=5):
    p = np.array(p, float)
    if bk.query(p)[0] > r and dist_trail(p[None])[0] > 1.6: return p
    for rad in np.arange(.5, reach, .5):
        for a in np.linspace(0, 2*np.pi, 12, endpoint=False):
            q = p + rad*np.array([np.cos(a), np.sin(a)])
            if bk.query(q)[0] > r and dist_trail(q[None])[0] > 1.6 and dpond(q[None])[0] > 1.15: return q
    return p
seg = np.linalg.norm(np.diff(trail, axis=0), axis=1); S = np.concatenate([[0], np.cumsum(seg)])
def along(p): return float(S[tkd.query(np.array(p, float))[1]])
perches = [dict(pos=at(*q, yaw=float(RNG.uniform(0, 360))), species=sp, trail=m) for q, m, sp in PERCH]; out['perches'] = perches
out['trail'] = [[round(float(a)*100,1), round(float(b)*100,1), round(float(sample(H,(a,b))[0])*100,1)] for a, b in trail[::3]]
out['places'] = dict(gate=at(*GATE, yaw=float(np.degrees(np.arctan2(*(trail[4]-GATE)[::-1])))), start=at(*START, yaw=float(np.degrees(np.arctan2(*(trail[22]-START)[::-1])))), hide=at(*HIDE, yaw=float(np.degrees(np.arctan2(*(POND-HIDE)[::-1])))),
    cabin=at(*CABIN, yaw=205.), mast=at(*MAST, yaw=-100.), pond=[POND[0]*100, POND[1]*100, WATER*100, 0])
out['meta'] = dict(size=SIZE, trail_length=round(loop_len, 1), water=WATER*100, along=dict(hide=along(HIDE), cabin=along(CABIN), mast=along(MAST)))
np.save(f'{ROOT}/RawAssets/height.npy', H.astype(np.float32)); np.save(f'{ROOT}/RawAssets/dtrail.npy', dtrail.astype(np.float32))
H.astype('<f4').tofile(f'{ROOT}/Content/Data/height.bin')
json.dump(out, open(f'{ROOT}/Content/Data/world.json', 'w'), separators=(',', ':'))
if __name__ == '__main__':
    print({k: len(v) for k, v in out.items()}, out['meta'], 'H', H.min(), H.max(), 'water', WATER)
    print(out['places'])
    from PIL import Image, ImageDraw
    gx, gy = np.gradient(H); sh = np.clip(.55 + .5*(gx*.7+gy*.5), 0, 1)
    im = Image.fromarray((np.stack([sh*150, sh*170, sh*120], -1)).astype(np.uint8)).resize((1040, 1040)); d = ImageDraw.Draw(im); P = lambda p: ((p[1]+HALF)*2, (p[0]+HALF)*2)
    for n, c in (('pine', (20,60,30)), ('leaf', (70,120,30)), ('rock', (200,200,200)), ('log', (150,80,20))):
        for q in out[n]: a, b = P((q[0]/100, q[1]/100)); d.ellipse([a-1.5, b-1.5, a+1.5, b+1.5], fill=c)
    d.line([P(p) for p in trail], fill=(240, 220, 150), width=3)
    for n, q in out['places'].items(): a, b = P((q[0]/100, q[1]/100)); d.text((a, b), n, fill=(255, 0, 0)); d.ellipse([a-3,b-3,a+3,b+3], outline=(255,0,0))
    for q in perches: a, b = P((q['pos'][0]/100, q['pos'][1]/100)); d.ellipse([a-3,b-3,a+3,b+3], fill=(80,160,255))
    im.save('/tmp/map.png')
