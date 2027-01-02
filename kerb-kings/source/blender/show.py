"""The giant showpieces: things you drive through, and things that swim, fly and stomp beside the road. One pack for every track."""
import themes as T
from themes import *
def C_(h): return np.array(hexc(h), 'f')
def tunnel(W, H, L, outer, rough=.8, snout=0, n=26, m=34, inner='#2a1418', glow=0):
    """A hollow arch along y. Cars come from -y. outer(u, a) gives (thickness, colour)."""
    q = Q(); A = np.linspace(-.12, math.pi + .12, m); V = []; col = []; ic = C_(inner)
    for side in (0, 1):
        for i in range(n):
            u = i / (n - 1)
            for a in A:
                th, c = outer(u, a) if side == 0 else (0, ic); k = 1 + th; y = (u - .5) * L - snout * max(0, math.sin(a)) ** 2 * (1 - u) ** 2 + (1.2 * side if u < .5 else -1.2 * side) * (abs(u - .5) > .49); V.append((W * k * math.cos(a), y, H * k * math.sin(a) - (4 if a < 0 or a > math.pi else 0))); col.append(c)
    I = lambda s, i, j: (s * n + i) * m + j; F = []
    for i in range(n - 1):
        for j in range(m - 1): F += [(I(0, i, j), I(0, i + 1, j), I(0, i + 1, j + 1), I(0, i, j + 1)), (I(1, i, j), I(1, i, j + 1), I(1, i + 1, j + 1), I(1, i + 1, j))]
    for j in range(m - 1): F += [(I(0, 0, j), I(0, 0, j + 1), I(1, 0, j + 1), I(1, 0, j)), (I(0, n - 1, j), I(1, n - 1, j), I(1, n - 1, j + 1), I(0, n - 1, j + 1))]
    o = obj_from(V, F); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); q.add(o, M('#ffffff', rough, 0, 0, glow), 50)
    P = q.P[-1]; V = np.array(V, 'f'); col = np.array(col, 'f'); from scipy.spatial import cKDTree; q.C[-1] = (np.clip(col, 0, 1)[cKDTree(V).query(P)[1]] ** 2.2).astype('f'); return q
def cone(q, a, b, r, mat, seg=7): q.add(tube([a, tuple((np.array(a) * .45 + np.array(b) * .55)), b], [r, r * .62, .03], seg), mat, 60)
def teeth(q, W, H, y, lo, hi, n, size, mat, snout=0, k=1.02):
    for i in range(n): a = lo + (hi - lo) * i / (n - 1); s = math.sin(a); yy = y - snout * s * s + .6; z = size * (1.25 if i % 2 else .85); p = (W * k * math.cos(a), yy, H * k * s); cone(q, p, (W * k * math.cos(a) * (1 - z / W), yy - .4, H * k * s - z * max(.5, s)), size * .36, mat)
def eyes(q, x, y, z, r, iris, glow, slit=(.35, 1), white='#fff6d8', brow=None):
    for s in (1, -1):
        q.add(sphere(r, 22), M(white, .15, 0, 0, glow * .5), 180); at(q, s * x, y, z); q.add(sphere(r * .66, 18), M(iris, .1, 0, 0, glow), 180); at(q, s * x * .97, y - r * .52, z); q.add(sphere(r * .42, 14, (slit[0], .6, slit[1])), M('#08060a', .2), 180); at(q, s * x * .95, y - r * 1.02, z)
        if brow: q.add(tube([(s * (x - r * 1.1), y - r * .9, z + r * .55), (s * x, y - r * .8, z + r * 1.1), (s * (x + r * 1.2), y - r * .3, z + r * 1.35)], [r * .34, r * .42, r * .2], 9), M(brow, .8), 180)
def pumpkin():
    o1, o2 = C_('#ff7d14'), C_('#c9500a')
    def f(u, a): rib = abs(math.cos(a * 7)) ** .6; return .10 + .34 * math.sin(math.pi * min(1, max(0, u * .96 + .02))) + .07 * rib, o2 * (1 - rib) + o1 * rib
    q = tunnel(16, 13.5, 30, f, .55, inner='#d9791e'); bl = M('#ffd24a', .4, 0, 0, .7)
    for s in (1, -1): q.add(prism([(s * 3.5, 17.5), (s * 10.5, 17), (s * 7.5, 22.6)], 'y', -16.5, -12), bl)
    q.add(prism([(-1.5, 15.2), (1.5, 15.2), (0, 17.6)], 'y', -16.5, -12), bl); teeth(q, 16, 13.5, -15, .5, 2.64, 7, 2.8, M('#ff8a20', .5), 0, 1.04); q.add(tube([(0, 0, 18), (0, .5, 22), (1, 2, 26), (4, 3, 28)], [3, 1.9, 1.6, 2.1], 9), M('#5f7a2c', .8)); return q
def skull():
    b1, b2 = C_('#efe6cf'), C_('#8d8068')
    def f(u, a): n = .5 + .5 * math.sin(a * 5 + u * 9) * math.sin(u * 13 + a * 3); return .12 + .30 * math.sin(math.pi * min(1, u * .9 + .12)) * (.6 + .5 * math.sin(a)), b1 * (.75 + .25 * n) + (b2 - b1) * .25 * (1 - n)
    q = tunnel(16, 13.5, 30, f, .8, 2, inner='#3a2f44'); d = M('#120c18', .9); g = M('#9dff4a', .2, 0, 0, .85)
    for s in (1, -1): q.add(sphere(4.0, 24, (1, .42, .95)), d, 180); at(q, s * 6.6, -15.6, 18.6); q.add(sphere(1.5, 14), g, 180); at(q, s * 6.5, -17.0, 18.6); q.add(sphere(5, 20, (.9, .8, .6)), M('#efe6cf', .8), 180); at(q, s * 13.8, -11.5, 15)
    q.add(prism([(-1.9, 14.8), (-.3, 15.3), (0, 18), (.3, 15.3), (1.9, 14.8)], 'y', -17.9, -13), d)
    for i in range(9): x = (i - 4) * 2.35; q.add(box((2.0, 1.7, 3.1 - abs(i - 4) * .18), (x, -16.9 + abs(i - 4) * .22, math.sqrt(max(0, 1 - (x / 16.4) ** 2)) * 13.4 - .9), .5, 2), M('#fffbe8', .5), 60)
    [q.add(tube([(x0, y0, z0), (x0 * .7 + .8, y0 + 3, z0 + 2.4), (x0 * .6 - .4, y0 + 6, z0 + 3.0)], [.3, .25, .1], 5), d) for x0, y0, z0 in ((-4, -9, 20.5), (4.5, -6, 21))]; return q
def shark():
    a1, w1 = C_('#4f86b8'), C_('#f4f8fb')
    def f(u, a): k = .10 + .30 * math.sin(math.pi * (u * .62 + .28)); s = step(.32, .48, np.array([math.sin(a)]))[0]; return k, a1 * s + w1 * (1 - s)
    q = tunnel(16, 13.5, 40, f, .35, 7, inner='#d8435a'); tw = M('#ffffff', .25); teeth(q, 16, 13.5, -20, .42, 2.72, 15, 2.5, tw, 7); teeth(q, 16, 13.5, -17.5, .6, 2.54, 12, 1.7, tw, 6); g = M('#4f86b8', .35)
    q.add(prism([(-4, 17), (9, 17), (12, 31), (8, 30), (2, 24)], 'x', -.9, .9), g); eyes(q, 12.2, -12.5, 15.2, 2.3, '#14202e', 0, (1, 1), '#ffffff', '#3d6c98')
    for s in (1, -1): q.add(prism([(s * 17, -4), (s * 17, 7), (s * 32, 13), (s * 30, 8)], 'z', 4, 5.4), g); [q.add(tube([(s * 20.2, y, 5), (s * 20.4, y + 1, 9), (s * 18.4, y + 1.4, 12.5)], [.15, .42, .12], 6), M('#1f3c58', .6)) for y in (-3, -.6, 1.8)]; [q.add(sphere(.62, 10), M('#1f3c58', .6), 180) and at(q, s * 2.4, -27.2, 18.1)]
    return q
def snake():
    g1, g2, mo = C_('#a9a27a'), C_('#6f7d3e'), C_('#4c6b2a')
    def f(u, a): sc = math.sin(a * 16 + (int(u * 15) % 2) * math.pi) * math.sin(u * 15 * math.pi); m = .5 + .5 * math.sin(a * 2.3 + u * 7); return .12 + .26 * math.sin(math.pi * (u * .55 + .22)) + .028 * sc, (g1 * (.8 + .2 * sc)) * (1 - .6 * m * math.sin(max(0, min(math.pi, a)))) + mo * .6 * m * math.sin(max(0, min(math.pi, a)))
    q = tunnel(16, 13.5, 42, f, .95, 9, inner='#3c3a28'); au = M('#e7b52c', .3, .8); teeth(q, 16, 13.5, -21, .7, 2.44, 9, 1.8, M('#efe8cf', .7), 9)
    for s in (1, -1): cone(q, (s * 8.6, -26.2, 12.4), (s * 8.9, -27.6, 5.6), 1.3, M('#f6efd8', .6), 10); q.add(sphere(.8, 10, (1, .6, .6)), M('#2b2a1c', .9)); at(q, s * 2.4, -29.3, 17.4)
    eyes(q, 9.6, -17.2, 19.0, 2.8, '#ff9a12', .55, (.28, 1.1), '#ffe08a', '#8d8a5c'); [q.add(prism([(-1.2, 19.3 + k * .1), (1.2, 19.3 + k * .1), (0, 24.5 - k * .5)], 'y', -9 + k * 5.5, -7.6 + k * 5.5), au) for k in range(5)]; q.add(prism([(0, 19.4), (2.4, 21.6), (0, 24), (-2.4, 21.6)], 'y', -19.2, -18), M('#25d6a2', .08, 0, 0, .4))
    return q
def dragon():
    k1, k2, ho = C_('#3a2f33'), C_('#1d171b'), C_('#ff5a12')
    def f(u, a): n = abs(math.sin(a * 9 + math.sin(u * 11) * 1.3)) * abs(math.sin(u * 17 + a * 2)); return .13 + .27 * math.sin(math.pi * (u * .55 + .24)) + .07 * n, k2 * (1 - n) + k1 * n
    q = tunnel(16, 13.5, 40, f, .7, 8, inner='#ff5512', glow=.0); ob = M('#171216', .25, .3); teeth(q, 16, 13.5, -20, .4, 2.74, 13, 2.6, M('#f3dcc0', .45), 8); eyes(q, 9.4, -15.6, 18.6, 2.7, '#ff4a0a', .9, (.25, 1.1), '#ffc23a', '#2a2024')
    for s in (1, -1): q.add(tube([(s * 8, -9, 18), (s * 13, -5, 24), (s * 16, 3, 29), (s * 14, 12, 33)], [2.2, 1.9, 1.3, .1], 9), ob, 60); q.add(tube([(s * 15, -10, 13), (s * 21, -6, 17), (s * 25, 1, 19)], [1.7, 1.2, .1], 8), ob, 60); q.add(sphere(.95, 12), M('#ff6a1a', .3, 0, 0, .8)); at(q, s * 2.6, -27.6, 17.6)
    for k in range(7): q.add(prism([(-15 + k * 5.4, 18), (-11 + k * 5.4, 18), (-10.5 + k * 5.4, 24.5 - abs(k - 2) * .6)], 'x', -.8, .8), ob)
    return q
def icecave():
    i1, i2 = C_('#d9f4ff'), C_('#5fb6ea'); r = np.random.default_rng(4); Nn = r.random((26, 34))
    def f(u, a): n = Nn[int(round(u * 25)), int(round((a + .12) / 3.3816 * 33))]; return .14 + .24 * n, i2 * (1 - n) + i1 * n
    q = tunnel(16, 13.5, 46, f, .08, inner='#2f8fd6', glow=.012); ic = M('#a8e2ff', .05, 0, 0, .05); w = M('#f6fbff', .9)
    for i in range(46): a = r.uniform(.05, 3.09); y = r.uniform(-22, 22); s = r.uniform(4, 12); d = np.array([math.cos(a), r.uniform(-.3, .3), math.sin(a)]); p = d * [17, 0, 14.5] + [0, y, 0]; q.add(tube([p, p + d * s * .8, p + d * s], [s * .17, s * .15, .03], 5), ic, 20)
    for i in range(16): a = .45 + 2.24 * i / 15; e = -1 if i % 2 else 1; p = np.array([math.cos(a) * 16.2, e * 21.8, math.sin(a) * 13.8]); q.add(tube([p, p - [0, 0, r.uniform(1.6, 3.4)]], [.5, .03], 6), ic, 30)
    return q
def dino():
    q = Q(); b, d = M('#e9dcc0', .85), M('#2a1d16', .9)
    for k in range(8):
        y, z = -16 + k * 6.2, 19 - .09 * (k - 3) ** 2; w = 19.5 - .22 * (k - 3) ** 2; q.add(sphere(2.0, 12, (1, 1.15, 1)), b, 180); at(q, 0, y, z + .8); q.add(tube([(0, y, z + 2), (0, y + .8, z + 5.4)], [.9, .35], 6), b, 60)
        for s in (1, -1): q.add(tube([(0, y, z), (s * w * .5, y - .6, z - .6), (s * w * .9, y - 1, z * .68), (s * w, y - .4, z * .32), (s * w * .96, y + .9, -4)], [1.1, 1.05, .95, .8, .7], 9), b, 180)
    for k in range(7): q.add(sphere(1.7 - k * .2, 10, (1, 1.2, 1)), b, 180); at(q, 0, 31 + k * 3.4, 16.5 - k * 2.4)
    S = [ball((0, 0, 0), (4.3, 5.2, 3.6), C_('#e9dcc0'), k=1.2), ball((0, -6.5, -1.2), (3.1, 6.0, 2.3), C_('#e9dcc0'), k=1.5), ball((0, -11.5, -1), (2.5, 2.4, 2.1), C_('#e9dcc0'), k=1)] + [ball((s * 2.9, -1.4, 2.4), (1.7, 2.1, 1.1), C_('#e9dcc0'), k=.8) for s in (1, -1)]
    def paint(P, N, C): e = np.sqrt(((abs(P[:, 0]) - 3.6) / 1.4) ** 2 + ((P[:, 1] + 2.4) / 1.5) ** 2 + ((P[:, 2] - .9) / 1.35) ** 2); h = np.sqrt(((abs(P[:, 0]) - 1.2) / .6) ** 2 + ((P[:, 1] + 12.6) / 1) ** 2 + ((P[:, 2] - .7) / .6) ** 2); return mixc(C, (.03, .02, .02), np.maximum(1 - step(.85, 1.05, e), 1 - step(.9, 1.1, h)))
    blob(S, (-6, -16, -5), (6, 7, 5.5), .42, 3000, paint, .85, part=q); at(q, 0, -22.5, 21.5); [(cone(q, (s * 2.4 * (1 - .05 * i), -25 - i * 1.5, 18.6), (s * 2.5, -25.2 - i * 1.5, 16.2 + (i % 2) * .7), .5, M('#fff8e6', .4), 6)) for s in (1, -1) for i in range(7)]; return q
def robot():
    """Stands across the road; you drive between its feet."""
    q = Q(); r, y, k, s_, g = M('#e3212f', .28, .15), M('#ffc21a', .3, .1), M('#1b1e26', .5, .4), M('#aeb8c4', .25, .9), M('#35d6ff', .2, 0, 0, .9)
    for s in (1, -1):
        q.add(subdiv(box((9, 15, 6), (s * 24, -1, 1.5), 1.6, 2), 1), r, 60); q.add(box((9.6, 4, 2.6), (s * 24, -7.4, 1.8), .5, 2), y); q.add(lathe([(4, 2.3), (15, 2.1)], 20, 'z'), s_, 60); at(q, s * 23.4, 0, 0); q.add(subdiv(box((7.4, 7.4, 11), (s * 22.6, 0, 12.6), 1.4, 2), 1), r, 60); q.add(sphere(3.3, 20), k, 180); at(q, s * 21.8, 0, 19.4); q.add(tube([(s * 21.8, 0, 19.4), (s * 15, 0, 29)], [2.6, 3.1], 16), s_, 60); [q.add(torus(3.3, .5, 20, 8), k) and at(q, s * 23.2, 0, z) for z in (5.4, 6.8)]
        q.add(sphere(4.6, 22), y, 180); at(q, s * 15.6, 0, 47); q.add(tube([(s * 15.6, 0, 47), (s * 27, -3, 45)], [2.3, 2.5], 14), s_, 60); q.add(sphere(3.2, 18), k, 180); at(q, s * 27, -3, 45); q.add(tube([(s * 27, -3, 45), (s * 30, -6, 57)], [3.0, 3.7], 16), r, 60); q.add(torus(3.4, .7, 22, 8), y); at(q, s * 30.2, -6.2, 58); q.add(tube([(s * 30.2, -6.2, 58), (s * 30.6, -6.6, 61)], [2.4, 2.9], 14), k, 60); q.add(tube([(s * 7, 5.5, 44), (s * 7, 6.6, 58)], [1.3, 1.5], 12), s_, 60)
    q.add(subdiv(box((34, 9, 6), (0, 0, 30), 2, 2), 1), k, 60); q.add(subdiv(box((27, 13, 17), (0, 0, 41), 3, 3), 1), r, 60); q.add(box((15, 2, 9), (0, -6.2, 41.5), .8, 2), k); q.add(torus(3.1, .7, 26, 10, 'y'), y); at(q, 0, -7.2, 42); q.add(sphere(2.5, 20, (1, .5, 1)), g, 180); at(q, 0, -7.1, 42)
    q.add(subdiv(box((12, 10, 9), (0, -.5, 55), 1.8, 3), 1), y, 60); q.add(box((10.6, 1.4, 2.8), (0, -5.5, 56), .4, 2), k); [q.add(box((3.2, .6, 1.2), (s * 2.7, -6.2, 56), .2, 2), g) for s in (1, -1)]; [q.add(box((.9, .7, 1.5), (x, -5.6, 52.4), .1, 1), s_) for x in (-3, -1.5, 0, 1.5, 3)]; [(q.add(tube([(s * 5, 0, 58), (s * 7.4, 0, 65)], [.5, .3], 6), k), q.add(sphere(.9, 12), M('#ff3a2a', .2, 0, 0, .9)), at(q, s * 7.4, 0, 65)) for s in (1, -1)]; words('KURB BOT', 3.2, .12, M('#ffffff', .4), q, (math.pi / 2, 0, 0), (0, -5.0, 30.2)); return q
def whale():
    bl, wh = C_('#2f6ea6'), C_('#eef4f6'); S = [ball((0, 2, 0), (4.3, 10.5, 3.9), bl, k=1.5), ball((0, -6.5, -.3), (3.5, 6, 3.1), bl, k=1.5), bone((0, 9, .2), (0, 21, 1.6), 2.5, .75, bl, 1.5), ball((0, 23.5, 2), (5.6, 1.7, .45), bl, k=.8)] + [bone((s * 3.6, -2, -1.6), (s * 11, 3.5, -4.6), 1.5, .5, bl, .8) for s in (1, -1)] + [ball((0, 9, 3.6), (.5, 1.9, 1.3), bl, k=.6)]
    def paint(P, N, C): b = step(.1, -.55, N[:, 2]) * step(14, 9, P[:, 1]); g = (.5 + .5 * np.sign(np.sin(P[:, 0] * 4.2))) * .35; C = mixc(C, wh, b); C = C * (1 - (b * g * step(2, -4, P[:, 1]))[:, None]); return mixc(C, (.02, .03, .05), 1 - step(.9, 1.1, np.sqrt(((P[:, 1] + 7.4) / .55) ** 2 + ((P[:, 2] + .4) / .5) ** 2)))
    q = Q(); blob(S, (-13, -14, -7), (13, 27, 6), .5, 5200, paint, .22, part=q); return q
def octo():
    p, l = C_('#ff5f8f'), C_('#ffc4cf'); S = [ball((0, 0, 11), (9.5, 9, 11), p, k=3), ball((0, 0, 3), (7, 7, 5), p, k=3)] + [bone((math.cos(a) * 5, math.sin(a) * 5, 2), (math.cos(a) * 15, math.sin(a) * 15, -1.5), 3, 1.7, p, 2) for a in np.arange(.39, 6.2, .785)]
    def paint(P, N, C): sp = step(.72, .9, np.sin(P[:, 0] * .9 + 1) * np.sin(P[:, 1] * .8) * np.sin(P[:, 2] * .75)) * step(8, 13, P[:, 2]); return mixc(C, l, sp)
    q = Q(); blob(S, (-18, -18, -4), (18, 18, 23), .7, 4200, paint, .25, part=q); eyes(q, 4.2, -7.4, 8.2, 2.5, '#2a1230', 0, (1, 1), '#ffffff'); [q.add(sphere(.5, 10), M('#ffffff', .1, 0, 0, .3)) and at(q, s * 4.2 + .7, -10.6, 9.2) for s in (1, -1)]; q.add(tube([(-2, -8.6, 4.4), (-1, -9.1, 3.7), (0, -9.2, 3.5), (1, -9.1, 3.7), (2, -8.6, 4.4)], .28, 7), M('#7a1f3c', .5), 180); return q
def tentacle():
    q = Q(); N_ = 30; W, H = 17, 17; path = []; rad = []
    for i in range(N_): t = i / (N_ - 1); a = math.pi * (1.06 - t * 1.0); path.append((W * math.cos(a), math.sin(t * 6) * 1.4, H * math.sin(a) + (-4 if i == 0 else 0))); rad.append(3.3 * (1 - t) + 1.0)
    path += [(18.5, 1, 1.5), (20.5, 0, 2.2), (21.3, -.5, 4), (20.2, -.8, 5.2)]; rad += [.9, .75, .6, .3]; q.add(tube(path, rad, 14), M('#ff5f8f', .22), 180)
    for i in range(2, N_ - 2): p = np.array(path[i]); c = np.array([0, p[1], 0]); d = (c - p) / np.linalg.norm(c - p); q.add(sphere(rad[i] * .36, 9), M('#ffd6dc', .35), 180); e = p + d * rad[i] * .86; at(q, e[0], e[1] - rad[i] * .36, e[2]); q.add(sphere(rad[i] * .36, 9), M('#ffd6dc', .35), 180); at(q, e[0], e[1] + rad[i] * .36, e[2])
    return q
def serphead(c1='#ff5a1a', c2='#2a1418'):
    a, b = C_(c2), C_(c1); S = [ball((0, 0, 0), (2.3, 2.8, 1.9), a, k=.7), bone((0, -2, .1), (0, -6.2, -.3), 1.6, 1.15, a, .7), bone((0, -1.6, -1.2), (0, -5.2, -2.2), 1.1, .7, b, .25)] + [bone((s * 1.3, .5, 1.3), (s * 2.6, 5.6, 3.6), .6, .08, b, .3) for s in (1, -1)] + [bone((s * 1.9, .8, 0), (s * 4.2, 3.6, .4), .7, .1, b, .3) for s in (1, -1)]
    def paint(P, N, C): return mixc(C, C_(c1), step(.55, .9, np.sin(P[:, 1] * 2.6)) * step(.2, .8, N[:, 2]) * .7)
    q = Q(); blob(S, (-5, -8, -3.6), (5, 6.5, 4.6), .2, 3000, paint, .35, part=q); [(q.add(sphere(.55, 14), M('#ffe24a', .1, 0, 0, .9), 180), at(q, s * 1.45, -2.3, 1.15), q.add(sphere(.24, 8, (.5, 1, 1.5)), M('#050505', .2)), at(q, s * 1.72, -2.75, 1.25)) for s in (1, -1)]; [cone(q, (s * (1.0 - i * .1), -3.2 - i * .75, -.9), (s * (1.0 - i * .1), -3.3 - i * .75, -1.9), .22, M('#fff3dc', .4), 6) for s in (1, -1) for i in range(5)]; return q
def serpseg(c1='#ff5a1a', c2='#2a1418'):
    q = Q(); q.add(sphere(2, 22, (1, 1.15, .92)), M(c2, .5), 180); q.add(prism([(-1.6, 1.4), (1.2, 1.5), (1.9, 4.0)], 'x', -.22, .22), M(c1, .3, 0, 0, .25)); q.add(torus(2.0, .2, 24, 6, 'y'), M(c1, .3, 0, 0, .5)); q.P[-1][:, 2] *= .92; q.add(sphere(1.5, 14, (.8, 1.2, .5)), M(c1, .4, 0, 0, .2), 180); at(q, 0, 0, -1.15); return q
def loco(body='#1c1f26', trim='#e3122c', gold='#e7b52c'):
    q = Q(); b, t, g, k = M(body, .3, .3), M(trim, .35), M(gold, .25, .8), M('#14161b', .6, .4); q.add(lathe([(-6.2, 0), (-6.1, 1.35), (-5.9, 1.5), (2, 1.5), (2, 0)], 28, 'y'), b, 50); at(q, 0, 0, 2.9); [q.add(torus(1.52, .1, 26, 6, 'y'), g) and at(q, 0, y, 2.9) for y in (-5.8, -3.4, -1.0, 1.3)]; q.add(subdiv(box((3.3, 3.6, 3.4), (0, 3.6, 3.4), .2, 2), 0), t); q.add(box((3.9, 4.6, .3), (0, 3.6, 5.3), .1, 2), k); [q.add(box((3.4, 1.6, 1.2), (0, 3.6, 4.1), .05, 1), M('#ffe2a0', .2, 0, 0, .35))]
    q.add(lathe([(4.2, .42), (5.6, .5), (6.0, .95), (6.5, 1.0), (6.5, .6)], 18, 'z'), k, 40); at(q, 0, -5.0, 0); q.add(sphere(.62, 14), g, 180); at(q, 0, -2.3, 4.5); q.add(lathe([(-6.9, .55), (-6.1, .6)], 16, 'y'), M('#fff0b8', .2, 0, 0, .9)); at(q, 0, 0, 4.3); q.add(box((3.0, 12, .7), (0, -.6, 1.2), .1, 1), k); q.add(prism([(-7.9, .2), (-6.2, .2), (-6.2, 1.6)], 'x', -1.5, 1.5), t)
    for s in (1, -1): [q.add(lathe([(-.15, 0), (-.15, r), (.15, r), (.15, 0)], 22, 'x'), t, 30) and at(q, s * 1.5, y, r) for y, r in ((-5.2, .6), (-3.4, .95), (-1.0, .95), (1.4, .95), (4, .7))]; q.box((min(s * 1.7, s * 1.85), -3.6, .85), (max(s * 1.7, s * 1.85), 1.6, 1.1), g)
    return q
def wagon(c='#8a4a26', load='#ffb52b'):
    q = Q(); q.add(box((3.1, 7, 2.1), (0, 0, 2.2), .15, 2), M(c, .7)); q.add(box((3.4, 7.4, .3), (0, 0, 3.2), .08, 1), M('#14161b', .6)); r = np.random.default_rng(3); [q.add(rough_ball(r.uniform(.5, .9), i, .3, 1.5, 2), M(load, .25, .7), 30) and at(q, r.uniform(-1, 1), r.uniform(-2.9, 2.9), 3.5) for i in range(16)]; [q.add(lathe([(-.15, 0), (-.15, .65), (.15, .65), (.15, 0)], 18, 'x'), M('#14161b', .5), 30) and at(q, s * 1.4, y, .65) for s in (1, -1) for y in (-2.3, 2.3)]; q.box((-.3, -4.2, 1), (.3, 4.2, 1.3), M('#14161b', .6)); return q
def galleon():
    q = Q(); w, d, s_, g = M('#7a5a8a', .7), M('#3c2c50', .8), M('#d9d2f2', .7), M('#8dffb0', .2, 0, 0, .8); V, F = [], []; n, m = 22, 12
    for i in range(n):
        u = i / (n - 1); y = -17 + 34 * u; w_ = 5.4 * math.sin(math.pi * min(1, u * .82 + .1)) ** .6; top = 5 + 5 * (abs(u - .45) * 1.8) ** 2
        for j in range(m + 1): a = math.pi * j / m; V.append((w_ * math.cos(a) * (1 if 0 < j < m else 1.05), y, top if j in (0, m) else top - (top + 1.2) * math.sin(a) ** .7))
    F = [(i * (m + 1) + j, (i + 1) * (m + 1) + j, (i + 1) * (m + 1) + j + 1, i * (m + 1) + j + 1) for i in range(n - 1) for j in range(m)]; q.add(obj_from(V, F), w, 50); q.add(obj_from([(x * .96, y, z + .05) for x, y, z in V], [f[::-1] for f in F]), d, 50); q.box((-4.4, -12, 3.4), (4.4, 15, 3.8), w); q.box((-4.6, 11, 4), (4.6, 17, 10), w); [q.box((x - .8, 17, 6), (x + .8, 17.2, 8.4), g) for x in (-2.8, 0, 2.8)]
    for y, h in ((-9, 20), (1, 25), (10, 19)):
        q.add(tube([(0, y, 3), (0, y, h + 4)], [.5, .25], 8), d)
        for z0, z1, wd in ((7, h * .62, 7.5), (h * .66, h, 5.6)):
            Vv = [(x * wd * (1 - .12 * v), y - 2.6 * math.sin(math.pi * v) * (1 - .6 * x * x) - .4, z0 + (z1 - z0) * v + (.5 if (k_ % 2 and v == 0) else 0)) for v in np.linspace(0, 1, 7) for k_, x in enumerate(np.linspace(-1, 1, 13))]; Ff = [(i * 13 + j, i * 13 + j + 1, i * 13 + j + 14, i * 13 + j + 13) for i in range(6) for j in range(12)]; q.add(obj_from(Vv, Ff), s_, 180); q.add(obj_from([(x, y_ + .08, z) for x, y_, z in Vv], [f[::-1] for f in Ff]), s_, 180); q.add(tube([(-wd, y - .3, z1), (wd, y - .3, z1)], .22, 6), d)
    q.add(tube([(0, -16, 8), (0, -25, 12)], [.5, .2], 7), d); [q.add(sphere(.7, 12), g) and at(q, *p) for p in ((0, 17.6, 11.4), (-4.6, -2, 6.4), (4.6, -2, 6.4), (0, -25, 12.6))]; return q
def jet(c='#e3122c'): q = Q(); a, w, k = M(c, .18), M('#fff6e6', .2), M('#12182a', .1); q.add(lathe([(-5, .05), (-3.6, .45), (-1, .75), (2.5, .7), (4.4, .42)], 18, 'y'), a, 180); q.add(prism([(0, -1.5), (.8, -1.5), (4.8, 2.4), (4.8, 3.4), (0, 2.8)], 'z', -.08, .08), w); q.add(prism([(0, 2.8), (-4.8, 3.4), (-4.8, 2.4), (-.8, -1.5), (0, -1.5)], 'z', -.08, .08), w); q.add(prism([(1.8, .4), (4.4, .4), (4.9, 2.7), (4.0, 2.7)], 'x', -.07, .07), a); [q.add(prism([(s * .2, 3), (s * 2, 4.2), (s * 2, 4.8), (s * .2, 4.4)][::s], 'z', .1, .2), a) for s in (1, -1)]; q.add(sphere(.55, 14, (.8, 2, .8)), k, 180); at(q, 0, -1.4, .55); q.add(lathe([(4.4, .38), (4.7, .0)], 14, 'y'), M('#ffb43c', .3, 0, 0, .9)); return q
def biplane(): q = Q(); a, w, k = M('#ffc21a', .3), M('#e3122c', .35), M('#1b1e26', .5); q.add(lathe([(-3.2, .5), (-3, .8), (0, .85), (4, .3), (4.3, 0)], 18, 'y'), a, 180); [q.add(subdiv(box((11 - z * .6, 1.7, .16), (0, -1.2 - z * .25, z), .07, 2), 0), w) for z in (-.5, 1.7)]; [q.add(tube([(s * x, -1.2, -.5), (s * x, -1.5, 1.7)], .06, 5), k) for s in (1, -1) for x in (1, 4)]; q.add(box((4, 1, .1), (0, 3.8, .1), .04, 1), w); q.add(prism([(3.2, .1), (4.5, .1), (4.6, 1.5), (3.9, 1.5)], 'x', -.06, .06), w); q.add(sphere(.4, 10), M('#8a4a26', .6)); at(q, 0, .2, 1.15); [q.add(lathe([(-.1, 0), (-.1, .42), (.1, .42), (.1, 0)], 14, 'x'), k) and at(q, s * 1, -1.6, -1.5) for s in (1, -1)]; q.add(lathe([(-3.45, 1.9), (-3.4, 1.9), (-3.4, 0)], 26, 'y'), M('#d8dde6', .3, 0, 0, .05)); return q
def yeti():
    w, f = C_('#f3f8ff'), C_('#7fb4dc'); S = [ball((0, 0, 3.0), (3.2, 2.4, 3.3), w, k=.6), ball((0, -.5, 6.9), (2.1, 1.8, 2.0), w, k=.5), ball((0, -1.9, 6.8), (1.25, .7, 1.25), f, k=.2)] + [bone((s * 1.5, 0, 1.4), (s * 1.8, -.8, -.4), 1.3, 1.15, w, .4) for s in (1, -1)] + [ball((s * 1.9, -1.9, -.8), (1.1, 1.6, .7), f, k=.2) for s in (1, -1)] + [bone((-2.5, 0, 5), (-4.6, -1.2, 2.2), 1.0, .9, w, .4), ball((-4.7, -1.5, 1.5), (.8, .8, .9), f, k=.2)]
    def paint(P, N, C): return C * (.88 + .12 * np.sin(P[:, 2] * 7 + np.sin(P[:, 0] * 5) * 1.5))[:, None]
    q = Q(); blob(S, (-6.5, -4.6, -2), (4, 3.2, 9.4), .2, 4600, paint, .9, part=q); eyes(q, .62, -2.35, 7.25, .36, '#1f6fd6', 0, (1, 1), '#ffffff', '#ffffff'); q.add(tube([(-.8, -2.45, 6.1), (0, -2.66, 5.75), (.8, -2.45, 6.1)], .13, 7), M('#1c3a5a', .6)); [cone(q, (s * .5, -2.6, 5.9), (s * .5, -2.7, 6.55), .16, M('#ffffff', .3), 6) for s in (1, -1)]; [q.add(tube([(s * 1.3, -.6, 8.3), (s * 2.1, -.7, 9.2), (s * 2.0, -.9, 10.1)], [.45, .32, .04], 8), M('#5a6a80', .5), 180) for s in (1, -1)]; return q
def yetiarm():
    w, f = C_('#f3f8ff'), C_('#7fb4dc'); q = Q(); blob([bone((0, 0, 0), (1.3, -.3, 2.6), 1.05, .9, w, .4), ball((1.6, -.4, 3.7), (1, .7, 1), f, k=.2)] + [bone((1.6 + x, -.4, 4.1), (1.6 + x * 1.7, -.5, 5.2), .33, .28, f, .1) for x in (-.6, 0, .6)], (-1.6, -1.6, -1.6), (3.8, 1.4, 6), .16, 1400, None, .9, part=q); return q
def crown():
    q = Q(); g = M('#ffb31e', .22, .55); N_ = 8; R = 7; V, F = [], []; n = N_ * 12
    for i in range(n + 1): a = i / n * 6.28318; k = abs((i / 12) % 1 * 2 - 1); z = 3.2 + 5.2 * k ** 1.3; V += [(R * math.cos(a), R * math.sin(a), 0), (R * 1.16 * math.cos(a), R * 1.16 * math.sin(a), z), (R * 1.10 * math.cos(a), R * 1.10 * math.sin(a), z), (R * .95 * math.cos(a), R * .95 * math.sin(a), 0)]
    for i in range(n): b = i * 4; F += [(b + k, b + 4 + k, b + 4 + (k + 1) % 4, b + (k + 1) % 4) for k in range(4)]
    q.add(obj_from(V, F), g, 40); [q.add(torus(R * k, .42, 64, 10), g) and at(q, 0, 0, z) for z, k in ((.1, 1.0), (1.9, 1.06))]; c = ['#e3122c', '#1f6fff', '#21c36a']
    for i in range(N_): a = i / N_ * 6.28318; q.add(sphere(.85, 16), g, 180); at(q, 8.15 * math.cos(a), 8.15 * math.sin(a), 8.9); b = a + math.pi / 8; q.add(sphere(.78, 14, (1, 1, 1.2)), M(c[i % 3], .05, 0, 0, .25), 180); at(q, 7.45 * math.cos(a), 7.45 * math.sin(a), 1.0); q.add(sphere(.45, 12), M('#ffffff', .05, 0, 0, .1), 180); at(q, 7.4 * math.cos(b), 7.4 * math.sin(b), 1.0)
    return q
SHOW = dict(tun_pumpkin=(pumpkin, 10), tun_skull=(skull, 10), tun_shark=(shark, 10), tun_snake=(snake, 10), tun_dragon=(dragon, 10), tun_ice=(icecave, 8), dino=(dino, 8), robot=(robot, 8), whale=(whale, 0), octo=(octo, 8), tentacle=(tentacle, 0), serphead=(serphead, 8), serpseg=(serpseg, 0), loco=(loco, 8), wagon=(wagon, 8), toyloco=(lambda: loco('#1f9bd6', '#e3122c', '#ffd21f'), 8), toywagon=(lambda: wagon('#36c46a', '#ff6fae'), 8), galleon=(galleon, 0), jet=(jet, 0), biplane=(biplane, 0), yeti=(yeti, 10), yetiarm=(yetiarm, 0), crown=(crown, 0))
if __name__ == '__main__':
    clean(); pk = Pack()
    for n, (f, b) in SHOW.items(): P, N, C, Mm, TT = f().weld(); pk.put(n, P, N, C, Mm, TT, shade(P, N, TT, rays=b, dist=6, ground=0, floor=.4) if b else None); print(n, len(P))
    pk.save('../assets/lv_show.bin.gz')
