"""Records every line in src/dialogue.js. Needs sherpa-onnx, numpy, scipy, ffmpeg and the Kokoro voice
model (Apache 2.0). Usage: python3 tools/voices.py <kokoro folder>
Each voice is performed plainly, then given a monster's throat: pitch and throat size, a second voice
an octave down, a growl that shakes it 25 to 70 times a second, grit, and a tone."""
import sys, json, subprocess, tempfile, os, re
import numpy as np, scipy.signal as sg, scipy.io.wavfile as wf, sherpa_onnx as so
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); K = sys.argv[1]; out = root + '/src/audio/voice'
js = "import('%s/src/dialogue.js').then(m=>console.log(JSON.stringify(Object.fromEntries(Object.entries(m.LINES).map(([k,v])=>[k,k==='caller'?v:{...v,...m.GRUNTS}])))))" % root
LINES = json.loads(subprocess.check_output(['node', '-e', js]))
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=K + '/model.int8.onnx', voices=K + '/voices.bin', tokens=K + '/tokens.txt', data_dir=K + '/espeak-ng-data'), num_threads=2)))
SR = 24000
# speaker, speed, semitones, throat follows pitch (bigger body), octave-down level, growl depth, growl rate, grit, low dB, high dB
CAST = {'quillow': (6, .98, -3.5, True, .30, .30, 38, 2.0, 3, 2), 'vesper': (2, .9, -1.0, False, .22, .10, 27, 1.2, 0, 5), 'brackjaw': (5, .95, -6.5, True, .45, .42, 30, 2.6, 5, 3),
        'skirl': (9, 1.08, 1.5, True, .12, .30, 62, 2.4, -3, 5), 'tallowmane': (10, 1.0, -1.0, False, .28, .50, 47, 3.0, 1, 4), 'harrow': (10, .84, -7.0, True, .55, .34, 25, 2.2, 6, 3), 'caller': (9, .88, -4.0, True, .30, .08, 30, 1.6, 4, 3)}
LOUD = ('hit1', 'form1', 'form2', 'beam', 'go', 'end')
def shift(x, semi, body):
    with tempfile.TemporaryDirectory() as d:
        wf.write(d + '/a.wav', SR, (x * 32000).astype(np.int16)); subprocess.check_call(['ffmpeg', '-v', 'error', '-i', d + '/a.wav', '-af', f"rubberband=pitch={2 ** (semi / 12)}:formant={'shifted' if body else 'preserved'}:pitchq=quality", '-ar', str(SR), d + '/b.wav'])
        return wf.read(d + '/b.wav')[1].astype(float) / 32768
def shelf(x, f, db, high):
    b, a = sg.butter(1, f / (SR / 2), 'high' if high else 'low'); return x + sg.lfilter(b, a, x) * (10 ** (db / 20) - 1)
rng = np.random.default_rng(7)
def perform(who, key, text):
    sid, sp, semi, body, sub, dep, rate, grit, lo, hi = CAST[who]; loud = key in LOUD or key.startswith('g_'); roar = key == 'g_roar'
    x = np.array(tts.generate(text, sid=sid, speed=sp * (.6 if roar else 1.06 if loud else 1)).samples); x = x / (abs(x).max() + 1e-9) * .8
    k = np.where(abs(x) > .02)[0]; x = np.r_[np.zeros(240), x[max(0, k[0] - 300):k[-1] + 1800], np.zeros(4800)]
    a = shift(x, semi, body); b = shift(x, semi - 12, True); n = min(len(a), len(b)); a, b = a[:n], b[:n]
    jit = np.cumsum(rate * (1 + .25 * sg.lfilter(*sg.butter(1, 6 / (SR / 2)), rng.normal(size=n) * 30))) / SR; dep *= .55 if not key.startswith('g_') else 1; sub *= .6 if not key.startswith('g_') else 1; growl = 1 - dep * (1.3 if loud else 1) * (.5 + .5 * np.sin(2 * np.pi * jit))
    env = sg.filtfilt(*sg.butter(2, 18 / (SR / 2)), abs(a)).clip(0); breath = sg.lfilter(*sg.butter(2, [1800 / (SR / 2), 6500 / (SR / 2)], 'band'), rng.normal(size=n)) * env * (.5 if who in ('vesper', 'tallowmane') else .22)
    y = a + sub * b; y = y / (np.sqrt(np.mean(y ** 2)) + 1e-9) * .16 * growl; g = grit * (1.25 if loud else 1); mix = .5 if key.startswith('g_') else .22; y = (1 - mix) * y + mix * np.tanh(y * g * 2.2) / (g * .9) + breath * (1 if key.startswith('g_') else .5)
    y = shelf(shelf(y, 220, lo, False), 2600, hi, True); y = sg.lfilter(*sg.butter(2, 80 / (SR / 2), 'high'), y); y = y - .45 * sg.lfilter(*sg.butter(1, [200 / (SR / 2), 420 / (SR / 2)], 'band'), y)  # less chest boom, so the consonants carry
    act = abs(y) > .1 * abs(y).max(); y = y / np.sqrt(np.mean(y[act] ** 2)) * .2; y = np.tanh(y * 1.1) * .88; y[-400:] *= np.linspace(1, 0, 400); return a, y
if __name__ == '__main__':
    only = [a for a in sys.argv[2:] if a != 'grunts']; grunts = 'grunts' in sys.argv; tot = 0; lens = []; sims = {}
    for who, L in LINES.items():
        for key, text in L.items():
            if (only and who not in only) or (grunts and not key.startswith('g_')): continue
            dry, y = perform(who, key, text)
            # How much of the plain reading survives the monster: loudness shape in speech bands, 1 is perfect
            f = lambda s: np.log(abs(sg.stft(s, SR, nperseg=600)[2])[4:110] .reshape(-1, 106 and abs(sg.stft(s, SR, nperseg=600)[2]).shape[1]) + 1e-3); A, B = f(dry), f(y); m = min(A.shape[1], B.shape[1]); sims.setdefault(who, []).append(np.corrcoef(A[:, :m].ravel(), B[:, :m].ravel())[0, 1])
            p = f'{out}/{who}_{key}.mp3'; r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-map_metadata', '-1', '-b:a', '64k', p], input=y.astype(np.float32).tobytes(), check=True); tot += os.path.getsize(p); lens.append(len(y) / SR)
    print(len(lens), 'clips', tot // 1024, 'KB, longest', round(max(lens), 2), 's, mean', round(np.mean(lens), 2), {k: round(float(np.mean(v)), 2) for k, v in sims.items()})
