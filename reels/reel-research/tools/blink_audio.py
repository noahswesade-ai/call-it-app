"""Music bed for the closest-number trivia showdown (Test 12). Free: synthesised in code (spending rule).

Writes public/music/blink_bed.wav. Frames come from B in src/reels/BlinkGuess.tsx (keep in sync).
Sunny quiz-show bounce (112 bpm, C major, marimba + upright-ish bass + claps) -> drops to a ticking clock under the
countdown and the guesses (the drumroll is an SFX) -> big major release on the answer -> warm outro under the end card.
Usage: ~/.local/reeltools/bin/python reel-research/tools/blink_audio.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, FPS = 44100, 30
rng = np.random.default_rng(12)
B = dict(count=757, pin=913, end=1166, total=1316)
def t(s): return np.arange(int(s * SR)) / SR
def env(L, a=0.003, d=0.2): x = t(L); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def hp(x, hz): b, a = butter(2, hz / (SR / 2), 'high'); return lfilter(b, a, x)
def save(p, x): x = x / (np.max(np.abs(x)) + 1e-9) * 0.89; wavfile.write(p, SR, (x * 32767).astype(np.int16)); print('wrote', p)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)
def place(out, s, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < len(out): j = min(len(out), i + len(s)); out[i:j] += s[: j - i] * g
def marimba(m, L=0.35): x = t(L); hz = nhz(m); return (np.sin(2 * np.pi * hz * x) + 0.35 * np.sin(2 * np.pi * hz * 3.9 * x) * np.exp(-x / 0.02)) * env(L, 0.002, 0.12) * 0.5
def bass(m, L): x = t(L); hz = nhz(m); return (np.sin(2 * np.pi * hz * x) + 0.25 * np.sin(4 * np.pi * hz * x)) * env(L, 0.004, L * 0.5) * 0.7
def kick(): x = t(0.25); f = 55 + 100 * np.exp(-x / 0.03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.1)
def clap():
    y = np.zeros(int(0.15 * SR))
    for k in range(3): place(y, bp(rng.standard_normal(int(0.03 * SR)), 1000, 4000) * env(0.03, 0.0005, 0.008), k * 0.01)
    place(y, bp(rng.standard_normal(int(0.12 * SR)), 1000, 4000) * env(0.12, 0.0005, 0.04), 0.03); return y
def tick(): return hp(rng.standard_normal(int(0.03 * SR)), 5000) * env(0.03, 0.0005, 0.006)
PROG = [(48, [72, 76, 79]), (45, [69, 72, 76]), (41, [65, 69, 72]), (43, [67, 71, 74])]   # C Am F G
REL = [(48, [72, 76, 79]), (53, [77, 81, 84]), (55, [79, 83, 86]), (48, [72, 76, 79])]    # C F G C
n = int(B['total'] / FPS * SR) + SR; out = np.zeros(n)
beat = 60 / 112; b = 0
while b * beat < B['total'] / FPS:
    ts = b * beat; fr = ts * FPS
    if fr < B['count']:
        root, ch = PROG[(b // 4) % 4]
        place(out, kick(), ts, 0.8 if b % 2 == 0 else 0.4)
        if b % 2: place(out, clap(), ts, 0.6)
        place(out, bass(root, beat * 0.4), ts); place(out, bass(root + 7, beat * 0.3), ts + beat / 2, 0.6)
        for k, m in enumerate([ch[0], ch[2], ch[1], ch[2] + 12 if b % 4 == 3 else ch[1]]): place(out, marimba(m), ts + k * beat / 4, 0.7)
    elif fr < B['pin']:  # clock: ticks + low pulse
        place(out, tick(), ts, 0.8); place(out, tick(), ts + beat / 2, 0.5)
        if b % 2 == 0: place(out, bass(36, beat * 0.4), ts, 0.5)
    elif fr < B['end']:
        root, ch = REL[(b // 4) % 4]
        place(out, kick(), ts, 0.9); place(out, clap(), ts + beat / 2, 0.6)
        place(out, bass(root, beat * 0.45), ts)
        for k, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]): place(out, marimba(m), ts + k * beat / 4, 0.8)
    else:
        root, ch = REL[(b // 4) % 4]
        if b % 2 == 0: place(out, kick(), ts, 0.6)
        place(out, bass(root, beat * 0.8), ts, 0.8)
        for k in range(2): place(out, marimba(ch[(b + k) % 3]), ts + k * beat / 2, 0.7)
    b += 1
place(out, hp(rng.standard_normal(int(1.4 * SR)), 2500) * env(1.4, 0.002, 0.45) * 0.3, B['pin'] / FPS)
out = out[: int(B['total'] / FPS * SR)]; fo = int(0.6 * SR); out[-fo:] *= np.linspace(1, 0, fo)
save('public/music/blink_bed.wav', out)
