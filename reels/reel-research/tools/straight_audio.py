"""Music bed for the pregame straight-face duel (Test 14). Free: synthesised in code (spending rule).

Writes public/music/straight_bed.wav. Frames come from S in src/reels/StraightFace.tsx (keep in sync).
Upbeat pregame pop (118 bpm, D minor -> F major, four-on-the-floor-ish kick, snaps, e-piano stabs)
-> thins to a ticking clock from the joke through the "who cracks first" reveal (the drumroll is an SFX)
-> bright major release on the verdict -> warm outro under the end card.
Built from snack_audio.py (Test 13) with a new tempo, key, groove and seed.
Usage: ~/.local/reeltools/bin/python reel-research/tools/straight_audio.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, FPS = 44100, 30
rng = np.random.default_rng(14)
S = dict(guess=876, verdict=1040, end=1236, total=1376)
def t(s): return np.arange(int(s * SR)) / SR
def env(L, a=0.003, d=0.2): x = t(L); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def hp(x, hz): b, a = butter(2, hz / (SR / 2), 'high'); return lfilter(b, a, x)
def save(p, x): x = x / (np.max(np.abs(x)) + 1e-9) * 0.89; wavfile.write(p, SR, (x * 32767).astype(np.int16)); print('wrote', p)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)
def place(out, s, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < len(out): j = min(len(out), i + len(s)); out[i:j] += s[: j - i] * g
def epiano(m, L=0.6):
    x = t(L); hz = nhz(m)
    return (np.sin(2 * np.pi * hz * x) + 0.3 * np.sin(2 * np.pi * hz * 2 * x) * np.exp(-x / 0.15) + 0.12 * np.sin(2 * np.pi * hz * 7 * x) * np.exp(-x / 0.01)) * env(L, 0.004, 0.35) * 0.35
def bass(m, L): x = t(L); hz = nhz(m); return (np.sin(2 * np.pi * hz * x) + 0.2 * np.sin(4 * np.pi * hz * x)) * env(L, 0.006, L * 0.6) * 0.75
def kick(): x = t(0.25); f = 50 + 90 * np.exp(-x / 0.03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.12)
def snap():
    y = bp(rng.standard_normal(int(0.06 * SR)), 1800, 5000) * env(0.06, 0.0005, 0.012)
    return y * 0.9
def hat(): return hp(rng.standard_normal(int(0.04 * SR)), 7000) * env(0.04, 0.0005, 0.01) * 0.5
def tick(): return hp(rng.standard_normal(int(0.03 * SR)), 5000) * env(0.03, 0.0005, 0.006)
PROG = [(38, [65, 69, 72, 74]), (46, [65, 70, 74, 77]), (41, [65, 69, 72, 77]), (36, [64, 67, 72, 76])]   # Dm7 Bbmaj7 F C (party pop)
REL = [(41, [69, 72, 76, 77]), (46, [70, 74, 77, 81]), (36, [67, 72, 76, 79]), (41, [69, 72, 77, 81])]   # Fmaj7 Bb C F (release)
n = int(S['total'] / FPS * SR) + SR; out = np.zeros(n)
beat = 60 / 118; b = 0
while b * beat < S['total'] / FPS:
    ts = b * beat; fr = ts * FPS
    if fr < S['guess']:
        root, ch = PROG[(b // 4) % 4]
        place(out, kick(), ts, 0.8 if b % 4 in (0, 2) else 0.0)
        place(out, snap(), ts, 0.7) if b % 2 else None; place(out, kick(), ts, 0.5) if b % 4 in (1, 3) else None
        place(out, hat(), ts + beat / 2, 0.6)
        place(out, bass(root, beat * 0.5), ts); place(out, bass(root + 12, beat * 0.25), ts + beat * 0.75, 0.4)
        if b % 2 == 0:
            for k, m in enumerate(ch): place(out, epiano(m, 1.0), ts + k * 0.012, 0.6)
        else: place(out, epiano(ch[3] + 12, 0.4), ts + beat / 2, 0.5)
    elif fr < S['verdict']:  # clock: ticks + low pulse
        place(out, tick(), ts, 0.8); place(out, tick(), ts + beat / 2, 0.5)
        if b % 2 == 0: place(out, bass(33, beat * 0.5), ts, 0.5)
        if b % 4 == 0: place(out, epiano(69, 1.2), ts, 0.35)
    elif fr < S['end']:
        root, ch = REL[(b // 4) % 4]
        place(out, kick(), ts, 0.9); place(out, snap(), ts + beat / 2, 0.7); place(out, hat(), ts + beat * 0.75, 0.6)
        place(out, bass(root, beat * 0.5), ts)
        for k, m in enumerate(ch): place(out, epiano(m + 12, 0.5), ts + k * beat / 4, 0.6)
    else:
        root, ch = REL[(b // 4) % 4]
        if b % 2 == 0: place(out, kick(), ts, 0.6)
        place(out, bass(root, beat * 0.8), ts, 0.8)
        for k in range(2): place(out, epiano(ch[(b + k) % 4] + 12, 0.7), ts + k * beat / 2, 0.6)
    b += 1
place(out, hp(rng.standard_normal(int(1.4 * SR)), 2500) * env(1.4, 0.002, 0.45) * 0.3, S['verdict'] / FPS)
out = out[: int(S['total'] / FPS * SR)]; fo = int(0.6 * SR); out[-fo:] *= np.linspace(1, 0, fo)
save('public/music/straight_bed.wav', out)
