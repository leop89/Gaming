#!/bin/bash
# Builds Rambo 3D: Primate Outbreak into dist3/
set -e
cd "$(dirname "$0")"
mkdir -p dist3
./node_modules/.bin/esbuild game3/src/main.js --bundle --format=iife --minify --target=es2020 --outfile=dist3/game.js --log-level=warning
cp game3/index.html game3/style.css dist3/
python3 - <<'PY'
import base64, json, os
# compressed models (tools/compress.mjs) from packedc/; street.glb holds the few old props the street still uses
glb = {k: base64.b64encode(open(f'packedc/{k}.glb', 'rb').read()).decode() for k in ['Chimp', 'Gorilla', 'CitizenClips', 'street', 'nyc', 'fps_rifle', 'fps_pistol', 'fps_shotgun', 'cars', 'props']}
SND = '/home/claude/assets_x/Starter-Kit-FPS-main/Starter-Kit-FPS-main/sounds'
tex = {f[:-5]: base64.b64encode(open(f'packed3/tex/{f}', 'rb').read()).decode() for f in sorted(os.listdir('packed3/tex')) if f.endswith('.webp')}
# MP3 (not Ogg) so Safari / iPhone can decode them too
snd = {}
for f in sorted(os.listdir('packed3/snd_mp3')):
    snd[f.rsplit('.', 1)[0]] = base64.b64encode(open(f'packed3/snd_mp3/{f}', 'rb').read()).decode()
hdr = base64.b64encode(open('packed3/city_env.hdr', 'rb').read()).decode()          # small sky for lighting
sky = base64.b64encode(open('packed3/city_sky.webp', 'rb').read()).decode()          # sharp sky to look at
# split into three files (each well under 25 MB) that all add to window.ASSETS
HEAD = 'window.ASSETS = window.ASSETS || { glb: {}, snd: {}, tex: {} };\n'
def part(fn, note, glbs=None, texs=None, snds=None, h=None):
    with open('dist3/' + fn, 'w') as f:
        f.write('// ' + note + ' (see CREDITS.txt)\n' + HEAD)
        if glbs: f.write('Object.assign(window.ASSETS.glb, '); json.dump(glbs, f); f.write(');\n')
        if texs: f.write('Object.assign(window.ASSETS.tex, '); json.dump(texs, f); f.write(');\n')
        if snds: f.write('Object.assign(window.ASSETS.snd, '); json.dump(snds, f); f.write(');\n')
        if h: f.write('window.ASSETS.hdr = '); json.dump(h, f); f.write(';\nwindow.ASSETS.sky = '); json.dump(sky, f); f.write(';\n')
    print(fn, round(os.path.getsize('dist3/' + fn) / 1e6, 1), 'MB')
part('assets.js', 'Weapons and props', glbs={k: glb[k] for k in ['street']})
part('assets_fps.js', 'First-person arms and weapons', glbs={k: glb[k] for k in ['fps_rifle', 'fps_pistol', 'fps_shotgun']})
part('assets_world.js', 'Primates, citizens, New York street props and city sky', glbs={k: glb[k] for k in ['Chimp', 'Gorilla', 'CitizenClips', 'nyc', 'props']}, h=hdr)
part('assets_people.js', 'The people of New York (Microsoft Rocketbox, MIT licence)', glbs={'person:' + n: base64.b64encode(open(f'packedc/people/{n}.glb', 'rb').read()).decode() for n in open('packed3/people/list.txt').read().split()})
part('assets_cars.js', 'Photo-real New York vehicles and fire escapes (streamed in after the menu)', glbs={'cars': glb['cars']})
part('assets_tex.js', 'Photo textures and sounds', texs=tex, snds=snd)
PY
python3 - <<'PY'
import os, base64, json
d='packed3/texhd'; H={f[:-5]: base64.b64encode(open(f'{d}/{f}','rb').read()).decode() for f in sorted(os.listdir(d)) if f.endswith('.webp')}
with open('dist3/assets_hd.js','w') as f:
    f.write('// RAMPAGE: 2K street textures (Poly Haven, CC0), streamed in on HIGH quality\nwindow.ASSETS_HD = '); json.dump(H, f); f.write(';\n')
print('assets_hd.js', round(os.path.getsize('dist3/assets_hd.js')/1e6,1), 'MB')
PY
