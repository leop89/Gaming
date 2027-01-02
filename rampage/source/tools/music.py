# The score: three layers of the same 20 seconds (D minor, 96 beats a minute) that the game fades in and out with the danger. All made here.
import numpy as np, subprocess, sys; sys.path.insert(0, '/home/claude/build3d/tools'); from sounds import SR, F, L, sp, cut, thump, O
B = 60 / 96; BARS = 8; N = int(BARS * 4 * B * SR); rng = np.random.default_rng(3); T = np.arange(N) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(buf, a, t, g=1): i = np.arange(int(t * SR), int(t * SR) + len(a)) % N; np.add.at(buf, i, a * g)      # wraps, so the loop has no seam
def strings(m, d, cut_hz, a=.5, r=.9, n=5, det=.12):
    k = int((d + r) * SR); t = np.arange(k) / SR; o = np.zeros(k)
    for _ in range(n):
        f = hz(m + rng.normal(0, det)); ph = 2 * np.pi * np.cumsum(f * (1 + .0025 * np.sin(2 * np.pi * rng.uniform(4.4, 5.6) * t + rng.uniform(0, 6)))) / SR + rng.uniform(0, 6)
        for h in range(1, int(min(14, 5000 / f)) + 1): o += np.sin(h * ph) / h * np.exp(-h * f / cut_hz)
    e = np.minimum(1, t / a) * np.where(t > d, np.exp(-(t - d) / r * 4), 1); return o * e / n
def room(a, d=2.2, g=.35, lp=3000, seed=5):
    r = np.random.default_rng(seed); ir = r.normal(0, 1, N) * np.exp(-T * (5 / d)); ir = F(ir, lp, 'low'); w = np.fft.irfft(np.fft.rfft(a) * np.fft.rfft(ir), N); return a + w * g * np.sqrt((a ** 2).mean() / max(1e-12, (w ** 2).mean()))
CH = [(38, 57, 62, 65), (34, 58, 62, 65), (41, 57, 60, 65), (36, 55, 60, 64)]                 # Dm  Bb  F  C, two bars each
calm = np.zeros(N)
for i, c in enumerate(CH):
    t = i * 8 * B
    for j, m in enumerate(c): put(calm, strings(m, 8 * B, 700 if j == 0 else 1100, 1.2, 1.6), t, .55 if j == 0 else .28)
def bell(m, g): t = np.arange(int(2.6 * SR)) / SR; f = hz(m); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, a, d in ((1, 1, 2), (2, .35, 3.2), (3.01, .12, 5), (4.2, .05, 8))) * np.minimum(1, t / .006) * g
for bt, m in ((2, 74), (3.5, 77), (6, 76), (10, 74), (11.5, 70), (18, 72), (19.5, 77), (22, 76), (26, 72), (27.5, 67), (30, 69)): put(calm, bell(m, .16), bt * B)
calm = room(calm, 3.0, .5)
pulse = np.zeros(N)
for s in range(BARS * 8):
    c = CH[s // 16]; acc = 1 if s % 8 == 0 else .75 if s % 8 in (3, 6) else .5; m = c[0] + (12 if s % 8 in (3, 6) else 0)
    k = strings(m, .16, 900 * (.7 + .5 * acc), .008, .16, 4, .06); put(pulse, k, s * B / 2, acc)
    sh = F(rng.normal(0, 1, int(.07 * SR)), 5200, 'high') * np.exp(-np.arange(int(.07 * SR)) / SR * 55); put(pulse, sh, s * B / 2 + .004, .05 if s % 2 else .025)
pulse = room(F(pulse, 45, 'high'), 1.2, .22)
drums = np.zeros(N)
def taiko(v, pitch=1): r = np.random.default_rng(int(v * 100)); t = np.arange(int(1.1 * SR)) / SR; sk = F(r.normal(0, 1, len(t)), 900, 'low') * np.exp(-t * 26); a = np.zeros(len(t)); b = thump(118 * pitch, 58 * pitch, 1.1, 22); a[:len(b)] += b[:len(a)]; return a * .9 + sk * .9
PAT = [(0, 1, 1), (.75, .5, 1.25), (1.5, .65, 1), (2, .85, 1), (2.75, .45, 1.25), (3, .55, 1.5), (3.5, .6, 1.25)]
for bar in range(BARS):
    for bt, v, p in PAT: put(drums, taiko(v, p), (bar * 4 + bt) * B + rng.uniform(0, .006), v)
    if bar % 4 == 3:
        for q in range(8): put(drums, taiko(.3 + q * .07, 1.5), (bar * 4 + 2 + q * .25) * B, .25 + q * .07)
for i, c in enumerate(CH): put(drums, strings(c[0] + 12, 1.1, 1500, .05, .9, 6, .1) , i * 8 * B, .5); put(drums, strings(c[0] + 19, 1.1, 1300, .05, .9, 6, .1), (i * 8 + 4) * B, .3)
drums = room(F(drums, 32, 'high'), 1.6, .3, 2200)
for n, a, db in (('mus_calm', calm, -23), ('mus_pulse', pulse, -21), ('mus_drums', drums, -19)):
    a = a * 10 ** (db / 20) / np.sqrt((a ** 2).mean()); a = np.tanh(a / .8) * .8; p = int(.25 * SR); x = np.concatenate([a[-p:], a, a[:p]]).astype(np.float32)
    subprocess.run(['ffmpeg', '-v', '0', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '80k', O + n + '.mp3'], input=x.tobytes()); print(n, round(len(x) / SR, 2), 'peak', round(float(np.abs(x).max()), 2))
# the ending: the same harmony, resolved
w = np.zeros(N)
for i, ms in enumerate(((50, 57, 62), (46, 58, 65), (48, 60, 64, 67), (50, 57, 62, 66, 69))):
    for m in ms: put(w, strings(m, .5 if i < 3 else 2.6, 2200, .03, .8 if i < 3 else 1.6, 5, .07), i * .52, .5)
    put(w, taiko(.9), i * .52, .6)
w = room(w, 2.2, .35)[:int(6 * SR)]; w[-SR:] *= np.linspace(1, 0, SR); w = w / np.abs(w).max() * .6; subprocess.run(['ffmpeg', '-v', '0', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '96k', O + 'win.mp3'], input=w.astype(np.float32).tobytes())
