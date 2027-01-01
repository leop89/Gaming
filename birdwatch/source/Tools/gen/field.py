"""Opens a wide field inside the trail loop, with a footpath in from the trail, and gives every new bird its place. Runs after world.py
and the building scripts, before cover.py. It only clears and adds: nothing else in the valley moves. The layout as it was is kept in
RawAssets/world_before_field.json, so this can be run again."""
import numpy as np, json, os, shutil
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); J = f'{ROOT}/Content/Data/world.json'; B = f'{ROOT}/RawAssets/world_before_field.json'
if not os.path.exists(B): shutil.copy(J, B)
W = json.load(open(B)); H = np.load(f'{ROOT}/RawAssets/height.npy'); HALF = 260; g = np.random.default_rng(1230)
def z(x, y): i, j = int(np.floor(x+HALF)), int(np.floor(y+HALF)); a, b = x+HALF-i, y+HALF-j; q = H[i:i+2, j:j+2]; return float(q[0, 0]*(1-a)*(1-b)+q[1, 0]*a*(1-b)+q[0, 1]*(1-a)*b+q[1, 1]*a*b)*100
C, RX, RY = np.array([-14., -14.]), 37., 33.          # the field: an oval, its edge wandering in and out
PATH = np.array([[-10.5, -79.], [-9.4, -70.], [-12.6, -61.], [-10.2, -52.], [-12.5, -42.], [-14.5, -31.]])
def curve(Q, n=8): Q = np.vstack([2*Q[0]-Q[1], Q, 2*Q[-1]-Q[-2]]); t = np.linspace(0, 1, n, endpoint=False)[:, None]; return np.vstack([.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for a, b, c, d in zip(Q[:-3], Q[1:-2], Q[2:-1], Q[3:])]+[Q[-2]])
PATH = curve(PATH)
def edge(p): a = np.arctan2(p[1]-C[1], p[0]-C[0]); return np.hypot((p[0]-C[0])/RX, (p[1]-C[1])/RY)/(1+.07*np.sin(3*a+1)+.05*np.sin(5*a+.4)+.03*np.sin(9*a))
def dpath(p): a, b = PATH[:-1], PATH[1:]; d = b-a; t = np.clip(((p-a)*d).sum(1)/(d*d).sum(1), 0, 1); return np.linalg.norm(p-a-d*t[:, None], axis=1).min()
P = lambda q: np.array(q[:2])/100
clear = dict(pine=(1.0, 3.0), leaf=(1.0, 3.0), sapling=(.97, 2.2), shrub=(.93, 2.0), rock=(1.0, 1.8), log=(1.0, 2.6), stump=(1.0, 2.), fern=(.90, .9), plant=(.90, .8), debris=(.95, .6), cover=(.90, .7))
for k, (r, w) in clear.items(): n = len(W[k]); W[k] = [q for q in W[k] if edge(P(q)) > r and dpath(P(q)) > w]; print(k, n-len(W[k]), end='  ')
rnd = lambda x, y, s0, s1, sink=0.: [round(x*100, 1), round(y*100, 1), round(z(x, y)-sink, 1), round(g.uniform(0, 360), 1), round(g.uniform(s0, s1), 3), int(g.integers(0, 1000))]
# wildflowers in drifts, each drift mostly one kind
fl = []; drift = [(C+np.array([RX, RY])*np.sqrt(g.random())*.92*np.array([np.cos(a), np.sin(a)]), g.uniform(2.2, 6.5), g.integers(0, 4)) for a in g.uniform(0, 6.283, 46)]
for c, r, kind in drift:
    for _ in range(int(r*r*2.1)):
        p = c+g.normal(0, r*.45, 2)
        if edge(p) < .97 and dpath(p) > .8: q = rnd(p[0], p[1], .75, 1.25); q[5] = int(kind if g.random() < .82 else g.integers(0, 4)); fl.append(q)
W['flower'] = fl
# the lone tree and the posts of a fence that has mostly gone
TREE = np.array([-23., -7.]); W['places']['field'] = [C[0]*100, C[1]*100, round(z(*C), 1), 90.]; W['places']['fieldtree'] = [TREE[0]*100, TREE[1]*100, round(z(*TREE), 1), 35.]; W['path'] = [[round(x*100, 1), round(y*100, 1), round(z(x, y), 1)] for x, y in PATH]
W['fence'] = []
for i in range(9): a = np.radians(200+i*9.5); p = C+np.array([RX*.80*np.cos(a), RY*.80*np.sin(a)]); W['fence'].append([round(p[0]*100, 1), round(p[1]*100, 1), round(z(*p), 1), round(float(np.degrees(a)+90), 1)])
# ---- birds. on: snag (a dead branch put there for it), ground, post, water, shallows, air
T = np.array(W['trail'])[:, :2]/100; S = np.r_[0, np.cumsum(np.hypot(*np.diff(T, axis=0).T))]
def side(m, s): i = min(np.searchsorted(S, m), len(T)-2); d = T[i+1]-T[i]; d /= np.linalg.norm(d); return T[i]+s*np.array([-d[1], d[0]])
solid = np.array([P(q) for k in ('pine', 'leaf', 'rock', 'log', 'sapling', 'shrub') for q in W[k]])
def free(p, r=1.5): return p if np.linalg.norm(solid-p, axis=1).min() > r else min((p+a*np.array([np.cos(t), np.sin(t)]) for a in np.arange(.4, 4, .4) for t in np.linspace(0, 6.28, 14)), key=lambda q: np.linalg.norm(q-p)+(np.linalg.norm(solid-q, axis=1).min() < r)*99)
have = [(np.array(q['pos'][:2])/100) for q in W['perches']]
def put(p, sp, m, on, yaw=None): W['perches'].append(dict(pos=[round(p[0]*100, 1), round(p[1]*100, 1), round(z(*p), 1), round(float(g.uniform(0, 360) if yaw is None else yaw), 1)], species=sp, trail=round(float(m), 1), on=on, ground=on == 'ground'))
for m, s, sp in ((19, 6.5, 'oriole'), (37, 6.2, 'tanager'), (56, -6.5, 'waxwing'), (58, -7.6, 'waxwing'), (78, 6.4, 'bunting'), (89, 7, 'oriole'), (105, -7, 'tanager'), (119, 6.5, 'waxwing'), (121, 7.5, 'waxwing'), (134, -6.5, 'oriole'), (149, 6.8, 'bunting'), (171, -7, 'tanager')): put(free(side(m, s)), sp, m, 'snag')
for m, s, n in ((24, -2.4, 3), (53, 2.6, 2), (75, -2.6, 3), (124, 2.4, 3), (143, -2.6, 2)):
    c = side(m, s)
    for _ in range(n): put(c+g.normal(0, .42, 2), 'sparrow', m, 'ground')
A = lambda a, r: C+np.array([RX*r*np.cos(np.radians(a)), RY*r*np.sin(np.radians(a))])
for a, r, n, sp in ((-70, .55, 2, 'meadowlark'), (150, .35, 2, 'meadowlark'), (20, .5, 1, 'meadowlark'), (-120, .35, 4, 'sparrow'), (80, .55, 3, 'robin'), (-20, .2, 5, 'crow')):
    c = A(a, r)
    for _ in range(n): put(c+g.normal(0, .8 if sp == 'crow' else .55, 2), sp, 150, 'ground')
for i, sp in ((1, 'blackbird'), (3, 'meadowlark'), (4, 'bluebird'), (6, 'blackbird'), (8, 'swallow')): q = W['fence'][i]; put(np.array(q[:2])/100, sp, 150, 'post', q[3]+90)
for a, r, sp in ((-62, .86, 'bunting'), (35, .88, 'goldfinch'), (115, .84, 'oriole')): put(free(A(a, r)), sp, 150, 'snag')
for i in range(9): put(C+g.normal(0, 7, 2), 'swallow', 150, 'air')
g2 = np.random.default_rng(77)  # and the flocks: the field is where they all are
for i in range(13): put(C+g2.normal(0, 10, 2), 'swallow', 150, 'air')
for a, r, n, sp, w_ in ((112, .62, 15, 'blackbird', 2.6), (48, .52, 9, 'goldfinch', 1.7), (-150, .62, 7, 'junco', 1.6), (-40, .62, 5, 'bluebird', 2.4), (178, .66, 5, 'robin', 2.6), (72, .25, 4, 'meadowlark', 4.), (-95, .60, 4, 'bunting', 1.6)):
    c_ = C+np.array([np.cos(np.radians(a))*37, np.sin(np.radians(a))*33])*r; [put(c_+g2.normal(0, w_, 2), sp, 150, 'ground') for _ in range(n)]
PO = np.array(W['places']['pond'][:2])/100
for a, r in ((200, .50), (207, .56), (150, .62), (175, .35), (260, .5)): put(PO+np.array([24*r*np.cos(np.radians(a)), 15*r*np.sin(np.radians(a))]), 'mallard', 200, 'water')
water = W['meta']['water']
for a in (232, 168): put(min((PO+np.array([24*r*np.cos(np.radians(a)), 15*r*np.sin(np.radians(a))]) for r in np.arange(.6, 1.1, .01)), key=lambda p: abs(water-z(*p)-14)), 'heron', 205, 'shallows', a+90)
for a, r in ((215, 1.10), (190, 1.12), (247, 1.10)): put(PO+np.array([24*r*np.cos(np.radians(a)), 15*r*np.sin(np.radians(a))]), 'blackbird', 200, 'snag')
D0 = f'{ROOT}/RawAssets/dtrail_before_field.npy'
if not os.path.exists(D0): shutil.copy(f'{ROOT}/RawAssets/dtrail.npy', D0)
D = np.load(D0); from scipy.spatial import cKDTree; X, Y = np.meshgrid(np.arange(521)-HALF, np.arange(521)-HALF, indexing='ij'); fine = np.vstack([a+(b-a)*t for a, b in zip(PATH[:-1], PATH[1:]) for t in np.linspace(0, 1, 6)]); dp = cKDTree(fine).query(np.c_[X.ravel(), Y.ravel()])[0].reshape(D.shape); fade = np.clip((Y+42)/10, 0, 1)*1.6  # the footpath thins out in the grass
np.save(f'{ROOT}/RawAssets/dtrail.npy', np.minimum(D, dp*1.25+.35+fade).astype(np.float32))
json.dump(W, open(J, 'w'), separators=(',', ':')); sp = {}
for q in W['perches']: sp[q['species']] = sp.get(q['species'], 0)+1
print('\nflowers', len(fl), 'birds', len(W['perches']), sp); w = W['meta']['water']/100
for q in W['perches']:
    if q.get('on') in ('shallows', 'water'): print(q['species'], q['on'], 'depth cm', round(w*100-z(*(np.array(q['pos'][:2])/100))))
if __name__ == '__main__':
    from PIL import Image, ImageDraw
    s, x0, y0 = 11, -65, -105; im = Image.new('RGB', (1500, 1150), (60, 70, 40)); d = ImageDraw.Draw(im); Q = lambda p: ((p[1]-y0)*s, (p[0]-x0)*s)
    for k, c, r in (('pine', (0, 110, 40), 9), ('leaf', (120, 160, 40), 9), ('rock', (220, 220, 220), 4), ('sapling', (0, 200, 120), 4), ('shrub', (90, 120, 60), 4)):
        for q in W[k]: a, b = Q(P(q)); d.ellipse([a-r, b-r, a+r, b+r], fill=c)
    for q in fl: a, b = Q(P(q)); d.point((a, b), fill=[(250, 250, 250), (250, 210, 40), (170, 90, 220), (240, 120, 160)][q[5]])
    d.line([Q(p) for p in T], fill=(255, 220, 120), width=5); d.line([Q(p) for p in PATH], fill=(255, 180, 90), width=3); d.text(Q(TREE), 'TREE', fill=(255, 255, 255))
    for q in W['perches']: a, b = Q(np.array(q['pos'][:2])/100); d.ellipse([a-3, b-3, a+3, b+3], fill=(255, 0, 255)); d.text((a+4, b-4), q['species'][:4], fill=(255, 200, 255))
    im.save('/tmp/field.png')
