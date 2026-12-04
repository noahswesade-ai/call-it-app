"""Sound for the bottle-flip party reel (Test 9). Free: synthesised in code (spending rule).

Writes public/reelsfx/{thunk,clatter,gulp,swoosh2}.wav and public/music/party_bed.wav (one score for all
three variants, so only the stakes differ). 128 bpm bouncy pregame groove -> riser into the rule ->
thin tension under the flips -> release on the x3 -> warm outro. Frames from PARTY_T in src/reels/PartyFlip.tsx.
Usage: ~/.local/reeltools/bin/python reel-research/tools/party_audio.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, FPS = 44100, 30
RULE, FLIPS, PAYOFF, END, TOTAL = 440, 630, 800, 960, 1110
rng = np.random.default_rng(23)
def t(s): return np.arange(int(s * SR)) / SR
def env(L, a=0.003, d=0.2): x = t(L); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def lp(x, hz): b, a = butter(2, hz / (SR / 2)); return lfilter(b, a, x)
def save(p, x): x = x / (np.max(np.abs(x)) + 1e-9) * 0.89; wavfile.write(p, SR, (x * 32767).astype(np.int16)); print('wrote', p)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)

def knock(hz=180, d=0.06):
    x = t(0.3); return (np.sin(2 * np.pi * hz * x) * env(0.3, 0.001, d) + bp(rng.standard_normal(len(x)), 800, 3000) * env(0.3, 0.0005, 0.01) * 0.6)
def thunk(): return knock(140, 0.08) + 0.5 * knock(320, 0.03)  # bottle lands upright on wood
def clatter():
    y = np.zeros(int(0.8 * SR))
    for k, (at, g) in enumerate([(0, 1), (0.12, 0.7), (0.22, 0.5), (0.3, 0.35), (0.36, 0.2)]):
        s = knock(260 + 60 * k, 0.04) * g; i = int(at * SR); y[i:i + len(s)] += s[: len(y) - i]
    return y
def gulp():
    x = t(0.28); f = 220 + 260 * np.sin(np.pi * x / 0.28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(0.28, 0.01, 0.1) + lp(rng.standard_normal(len(x)), 500) * env(0.28, 0.01, 0.06) * 0.4
def swoosh():
    x = t(0.4); n = rng.standard_normal(len(x)); return bp(n, 600, 4000) * np.sin(np.pi * x / 0.4) ** 2
for n, fn in [('thunk', thunk), ('clatter', clatter), ('gulp', gulp), ('swoosh2', swoosh)]:
    save(f'public/reelsfx/{n}.wav', fn())

def kick(): x = t(0.3); f = 52 + 120 * np.exp(-x / 0.035); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.11)
def clap(): return np.convolve(rng.standard_normal(int(0.2 * SR)), [1, -0.9], 'same') * env(0.2, 0.001, 0.05) * 0.5
def hat(o=False): return np.diff(np.concatenate([[0], rng.standard_normal(int(0.12 * SR))])) * env(0.12, 0.001, 0.06 if o else 0.015) * 0.25
def saw(hz, L): x = t(L); return sum(np.sin(2 * np.pi * hz * k * x) / k for k in range(1, 7))
def stab(ch, L=0.16): return sum(saw(nhz(m), L) for m in ch) / len(ch) * env(L, 0.003, 0.07) * 0.35
def bass(m, L): x = t(L); hz = nhz(m); return (np.sin(2 * np.pi * hz * x) + 0.4 * np.sin(2 * np.pi * 2 * hz * x)) * env(L, 0.004, L * 0.5) * 0.6
def pluck(m, L=0.22): x = t(L); hz = nhz(m); return (np.sin(2 * np.pi * hz * x) + 0.3 * np.sin(2 * np.pi * 2 * hz * x)) * env(L, 0.002, 0.08)
# A minor, vi-IV-I-V feel (Am F C G): a "pregame" pop-house colour, different from the other beds
PROG = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (43, [55, 59, 62])]
n = int(TOTAL / FPS * SR) + SR; out = np.zeros(n)
def add(s, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < n: j = min(n, i + len(s)); out[i:j] += s[: j - i] * g
beat = 60 / 128; b = 0
while b * beat < TOTAL / FPS:
    ts = b * beat; fr = ts * FPS; root, ch = PROG[(b // 4) % 4]
    if fr < RULE or (PAYOFF <= fr < END):
        rel = fr >= PAYOFF
        add(kick(), ts, 1.0 if rel else 0.85)
        if b % 2: add(clap(), ts, 0.8)
        add(hat(True), ts + beat / 2, 0.8)
        add(stab(ch), ts + beat / 2, 0.9)  # offbeat house stab
        add(bass(root, beat * 0.4), ts + beat / 2, 0.9)
        if rel:
            for k, m in enumerate([ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]): add(pluck(m), ts + k * beat / 4, 0.35)
    elif fr < FLIPS:  # riser into the rule and the stakes
        p = (fr - RULE) / (FLIPS - RULE)
        for k in range(2 if p < 0.5 else 4): add(kick(), ts + k * beat / (2 if p < 0.5 else 4), 0.35 + 0.45 * p)
        add(stab(ch, beat * 0.8), ts, 0.4 + 0.5 * p); add(hat(), ts + beat / 2, 0.6)
    elif fr < PAYOFF:  # tension under the flips: bass pulse + ticking hats
        add(bass(root - 12 + 12, beat * 0.25), ts, 0.7)
        for k in range(4): add(hat(), ts + k * beat / 4, 0.3)
        if b % 4 == 0: add(kick(), ts, 0.5)
    else:  # outro
        if b % 2 == 0: add(kick(), ts, 0.6)
        add(stab(ch, beat * 0.7), ts, 0.55); add(bass(root, beat * 0.7), ts, 0.7)
    b += 1
add(rng.standard_normal(int(1.5 * SR)) * env(1.5, 0.002, 0.5) * 0.35, PAYOFF / FPS)
out = out[: int(TOTAL / FPS * SR)]; f = int(0.6 * SR); out[-f:] *= np.linspace(1, 0, f)
save('public/music/party_bed.wav', out)
