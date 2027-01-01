# Keeps only the letters the game uses from Dela Gothic One (SIL OFL). python tools/font.py <DelaGothicOne-Regular.ttf>
import sys, glob, subprocess, os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); t = ''.join(open(f, encoding='utf8').read() for f in glob.glob(root + '/src/**/*.*', recursive=True) if f.endswith(('.js', '.css')))
chars = ''.join(sorted({c for c in t if ord(c) > 126} | {chr(i) for i in range(32, 127)})); subprocess.run([sys.executable, '-m', 'fontTools.subset', sys.argv[1], '--text=' + chars, '--flavor=woff2', '--layout-features=kern,vert,vrt2', '--output-file=' + root + '/assets/font/dela.woff2'], check=True); print(len(chars), 'letters', os.path.getsize(root + '/assets/font/dela.woff2'))
