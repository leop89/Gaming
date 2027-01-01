"""Shrinks what Blender made into what the page carries. python3 tools/pack.py <folder with game files>"""
import sys, os, json, gzip, glob
from PIL import Image
src = sys.argv[1]; out = os.path.join(os.path.dirname(__file__), '..', 'assets'); tot = 0
for j in sorted(glob.glob(src + '/*.json')):
    n = os.path.basename(j)[:-5]; h = json.load(open(j)); raw = open(f'{src}/{n}.bin', 'rb').read(); import array; ix = next(a for a in h['arrays'] if a[0] == 'idx')
    if h['n'] < 65536: a = array.array('I'); a.frombytes(raw[ix[1]:ix[1] + ix[2] * 4]); b = array.array('H', a).tobytes(); raw = raw[:ix[1]] + b; h['short'] = 1
    head = json.dumps(h, separators=(',', ':')).encode(); head += b' ' * (-len(head) % 4); open(f'{out}/{n}.bin.gz', 'wb').write(gzip.compress(len(head).to_bytes(4, 'little') + head + raw, 9))
    for k, size, q in (('col', 1024, 80), ('nor', 1024, 78), ('orm', 512, 74)): Image.open(f'{src}/{n}_{k}.webp').convert('RGB').resize((size, size), Image.LANCZOS).save(f'{out}/{n}_{k}.webp', quality=q, method=6)
    s = sum(os.path.getsize(f) for f in glob.glob(f'{out}/{n}[._]*')); tot += s; print(n, h['n'], 'verts', h['tris'], 'tris', s // 1024, 'KB')
print('total', tot // 1024, 'KB')
