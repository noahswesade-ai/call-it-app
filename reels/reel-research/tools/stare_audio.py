"""Sound for the no-laugh stare-down (Test 10). Free: synthesised in code (spending rule).

Writes public/reelsfx/{rimshot,crack,boing}.wav and public/music/stare_bed_{S,M,L}.wav, one score per
length so the sections land on each cut's beats (frames from STARE_VARIANTS in src/reels/StareDown.tsx).
Bouncy game-show groove (118 bpm, F major) -> sparse ticking tension during the stare-down -> release on the
x3 -> warm outro under the end card.
Usage: ~/.local/reeltools/bin/python reel-research/tools/stare_audio.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, FPS = 44100, 30
rng = np.random.default_rng(31)
def t(s): return np.arange(int(s * SR)) / SR
def env(L, a=0.003, d=0.2): x = t(L); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def hp(x, hz): b, a = butter(2, hz / (SR / 2), 'high'); return lfilter(b, a, x)
def save(p, x): x = x / (np.max(np.abs(x)) + 1e-9) * 0.89; wavfile.write(p, SR, (x * 32767).astype(np.int16)); print('wrote', p)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)

def tom(hz, d=0.18):
    x = t(0.5); f = hz * (1 + 0.6 * np.exp(-x / 0.03)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(0.5, 0.002, d)
def rimshot():  # ba-dum-tss
    y = np.zeros(int(1.6 * SR))
    for at, s in [(0, tom(190) * 0.9), (0.16, tom(140) * 0.9), (0.34, hp(rng.standard_normal(int(1.2 * SR)), 3000) * env(1.2, 0.002, 0.35) * 0.6)]:
        i = int(at * SR); y[i:i + len(s)] += s[: len(y) - i]
    return y
def crack():  # glassy crack + thud
    n = rng.standard_normal(int(0.6 * SR)); y = hp(n, 2500) * env(0.6, 0.0005, 0.05)
    for k in range(6):
        i = int(rng.uniform(0, 0.12) * SR); c = hp(rng.standard_normal(int(0.05 * SR)), 4000) * env(0.05, 0.0002, 0.006); y[i:i + len(c)] += c * 0.8
    th = tom(80, 0.12) * 0.7; y[: len(th)] += th; return y
def boing():
    x = t(0.6); f = 180 + 120 * np.sin(2 * np.pi * 9 * x) * np.exp(-x / 0.25) + 200 * x
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(0.6, 0.002, 0.25)
for n, fn in [('rimshot', rimshot), ('crack', crack), ('boing', boing)]:
    save(f'public/reelsfx/{n}.wav', fn())

def kick(): x = t(0.3); f = 52 + 110 * np.exp(-x / 0.04); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.12)
def snap(): return bp(rng.standard_normal(int(0.1 * SR)), 1500, 5000) * env(0.1, 0.0005, 0.02)
def hat(): return np.diff(np.concatenate([[0], rng.standard_normal(int(0.1 * SR))])) * env(0.1, 0.001, 0.015) * 0.25
def keys(ch, L): x = t(L); return sum(np.sin(2 * np.pi * nhz(m) * x) + 0.3 * np.sin(4 * np.pi * nhz(m) * x) for m in ch) / len(ch) * env(L, 0.004, 0.18) * 0.5
def bass(m, L): x = t(L); hz = nhz(m); return (np.sin(2 * np.pi * hz * x) + 0.3 * np.sin(4 * np.pi * hz * x)) * env(L, 0.004, L * 0.5) * 0.6
def bell(m): x = t(0.6); return np.sin(2 * np.pi * nhz(m) * x) * env(0.6, 0.002, 0.2) + 0.4 * np.sin(2 * np.pi * nhz(m) * 2.76 * x) * env(0.6, 0.002, 0.06)
PROG = [(41, [65, 69, 72]), (46, [65, 70, 74]), (48, [64, 67, 72]), (41, [65, 69, 72])]  # F Bb C F

# (stare start, payoff, end, total) per length, frames
CUTS = {'S': (247, 392, 521, 671), 'M': (410, 558, 708, 858), 'L': (555, 818, 978, 1128)}
for key, (STARE, PAY, END, TOTAL) in CUTS.items():
    n = int(TOTAL / FPS * SR) + SR; out = np.zeros(n)
    def add(s, at, g=1.0):
        i = int(at * SR)
        if 0 <= i < n: j = min(n, i + len(s)); out[i:j] += s[: j - i] * g
    beat = 60 / 118; b = 0
    while b * beat < TOTAL / FPS:
        ts = b * beat; fr = ts * FPS; root, ch = PROG[(b // 4) % 4]
        if fr < STARE or PAY <= fr < END:
            rel = fr >= PAY
            add(kick(), ts, 0.9 if b % 2 == 0 else 0.6)
            if b % 2: add(snap(), ts, 0.9)
            add(hat(), ts + beat / 2, 0.7)
            add(keys(ch, beat * 0.45), ts + beat / 2, 0.8)
            add(bass(root, beat * 0.45), ts, 0.9)
            if rel:
                for k, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]): add(bell(m), ts + k * beat / 4, 0.18)
        elif fr < PAY:  # tension: clock-like ticks, a low pulse, silence-ish so the joke lands
            add(hat(), ts, 0.6); add(hat(), ts + beat / 2, 0.35)
            if b % 2 == 0: add(bass(root - 12 + 12, beat * 0.3), ts, 0.5)
        else:
            if b % 2 == 0: add(kick(), ts, 0.6)
            add(keys(ch, beat * 0.8), ts, 0.6); add(bass(root, beat * 0.8), ts, 0.7)
        b += 1
    add(hp(rng.standard_normal(int(1.5 * SR)), 2000) * env(1.5, 0.002, 0.5) * 0.4, PAY / FPS)
    out = out[: int(TOTAL / FPS * SR)]; f = int(0.6 * SR); out[-f:] *= np.linspace(1, 0, f)
    save(f'public/music/stare_bed_{key}.wav', out)
