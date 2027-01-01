"""Shrinks what Blender made into what the page carries. python3 tools/pack.py <folder with game files>"""
import sys, os, json, gzip, glob
import numpy as np
from PIL import Image
src = sys.argv[1]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); tot = 0; W = dict(pos=(3, np.uint16), nor=(3, np.uint8), uv=(2, np.uint16), ji=(4, np.uint8), jw=(4, np.uint8), idx=(1, np.uint32))
def planes(a, comps):
    size = a.dtype.itemsize; a = a.reshape(-1, comps); o = b''
    for c in range(comps):
        v = a[:, c].astype(np.int64); d = np.diff(v, prepend=0); d = np.where(d < 0, -2 * d - 1, 2 * d) if size == 4 else d % (256 ** size); d = d.astype(np.uint64)
        for b in range(size): o += ((d >> np.uint64(8 * b)) & np.uint64(255)).astype(np.uint8).tobytes()
    return o
def shrink(j):
    h = json.load(open(j)); raw = open(j[:-5] + '.bin', 'rb').read(); A = {k: np.frombuffer(raw, W[k][1], n, o).reshape(-1, W[k][0]) for k, o, n in h['arrays']}; T = A['idx'].reshape(-1, 3); c = A['pos'][T].astype(np.float64).mean(1) / 65536; q = (c * 1024).astype(np.int64); m = sum((((q[:, a] >> b) & 1) << (3 * b + a)) for a in range(3) for b in range(10)); T = T[np.argsort(m, kind='stable')].ravel()
    _, first = np.unique(T, return_index=True); order = T[np.sort(first)]; new = np.empty(len(A['pos']), np.int64); new[order] = np.arange(len(order)); A = {k: v[order] for k, v in A.items() if k != 'idx'}; A['idx'] = new[T].astype(np.uint32)[:, None]; h['arrays'] = []; blob = b''
    for k, v in A.items(): b = planes(np.ascontiguousarray(v), W[k][0]); h['arrays'].append([k, len(blob), int(v.size), W[k][0], v.dtype.itemsize]); blob += b
    head = json.dumps(h, separators=(',', ':')).encode(); return gzip.compress(len(head).to_bytes(4, 'little') + head + blob, 9), h
for j in sorted(glob.glob(src + '/*.json')):
    n = os.path.basename(j)[:-5]; z, h = shrink(j); open(f'{out}/{n}.bin.gz', 'wb').write(z); s = len(z)
    if not n.endswith('_lite'):
        for k, size, q in (('col', 2048, 80), ('nor', 2048, 72), ('orm', 1024, 74)): f = f'{out}/{n}_{k}.webp'; Image.open(f'{src}/{n}_{k}.webp').convert('RGB').resize((size, size), Image.LANCZOS).save(f, quality=q, method=6); s += os.path.getsize(f)
    tot += s; print(n, h['n'], 'verts', h['tris'], 'tris', s // 1024, 'KB')
print('total', tot // 1024, 'KB')
