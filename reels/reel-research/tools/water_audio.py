"""Sound for the water wall-sit reel (Test 8). Free: everything is synthesised in code (spending rule).

Writes:
  public/reelsfx/{slosh,drip,splash,scratch,boom,freeze,tick2}.wav   one-shot effects
  public/music/water_bed_{A,B,C}.wav                                  per-variant score
Score: ominous drone + accelerating heartbeat (cold open) -> pivot -> bright 124 bpm groove (reveal,
explanation) -> thin ticking pulse (duel) -> drone + heartbeat again (climax close-up) -> release (A, B)
or a held suspense freeze (C) -> warm outro (end card).
Frames come from WATER_T in src/reels/WaterCup.tsx (30 fps). Keep them in sync.

Usage: ~/.local/reeltools/bin/python reel-research/tools/water_audio.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, FPS = 44100, 30
COLD_END, PIVOT_END, RULE, DUEL, CLIMAX, SPILL, PAYOFF, END, TOTAL = 190, 240, 600, 705, 800, 845, 860, 985, 1135
rng = np.random.default_rng(11)

def t(n_s): return np.arange(int(n_s * SR)) / SR
def env(length, a=0.003, d=0.2):
    x = t(length); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def lp(x, hz): b, a = butter(2, hz / (SR / 2)); return lfilter(b, a, x)
def hp(x, hz): b, a = butter(2, hz / (SR / 2), 'high'); return lfilter(b, a, x)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def norm(x, peak=0.89): return x / (np.max(np.abs(x)) + 1e-9) * peak
def save(path, x): wavfile.write(path, SR, (norm(x) * 32767).astype(np.int16)); print('wrote', path)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)

# ── one-shots ───────────────────────────────────────────────────────────────
def slosh():
    n = rng.standard_normal(int(0.7 * SR)); x = t(0.7)
    sweep = np.sin(np.pi * np.clip(x / 0.7, 0, 1)) ** 1.5
    y = sum(bp(n, 300 + 200 * k, 700 + 300 * k) * (0.6 ** k) for k in range(3)) * sweep
    gl = np.sin(2 * np.pi * (180 + 120 * x) * x) * np.exp(-x / 0.2) * 0.25  # glug
    return y + gl
def drip():
    x = t(0.35); f = 900 + 1400 * np.exp(-x / 0.03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(0.35, 0.001, 0.07)
def splash():
    n = rng.standard_normal(int(1.4 * SR))
    y = hp(n, 400) * env(1.4, 0.004, 0.35) + bp(n, 150, 900) * env(1.4, 0.002, 0.12) * 1.5
    for k in range(14):  # droplets
        d = drip()[: int(0.2 * SR)] * 0.25; i = int(rng.uniform(0.1, 1.0) * SR); y[i:i + len(d)] += d[: len(y) - i]
    return y
def scratch():  # record scratch: noise through a fast pitch wobble
    x = t(0.55); n = rng.standard_normal(len(x))
    wob = 0.5 + 0.5 * np.sin(2 * np.pi * 7 * x)
    y = bp(n, 800, 3000) * (0.3 + wob) * env(0.55, 0.002, 0.25)
    tone = np.sin(2 * np.pi * np.cumsum(400 + 900 * wob) / SR) * 0.3 * env(0.55, 0.002, 0.2)
    return y + tone
def boom():
    x = t(2.0); f = 38 + 60 * np.exp(-x / 0.15)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(2.0, 0.005, 0.7) + lp(rng.standard_normal(len(x)), 200) * env(2.0, 0.01, 0.4) * 0.5
def freeze():  # suspense hit for the cliffhanger: low boom + high shimmer
    x = t(2.0); b = boom()
    sh = sum(np.sin(2 * np.pi * nhz(m) * x) for m in (84, 87, 91)) * env(2.0, 0.02, 0.9) * 0.15
    return b + sh
def tick2():
    x = t(0.08); return np.sin(2 * np.pi * 2400 * x) * env(0.08, 0.0005, 0.01) + bp(rng.standard_normal(len(x)), 2000, 6000) * env(0.08, 0.0005, 0.006) * 0.5

for name, fn in [('slosh', slosh), ('drip', drip), ('splash', splash), ('scratch', scratch), ('boom', boom), ('freeze', freeze), ('tick2', tick2)]:
    save(f'public/reelsfx/{name}.wav', fn())

# ── score ───────────────────────────────────────────────────────────────────
def kick():
    x = t(0.35); f = 50 + 110 * np.exp(-x / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.12)
def clap(): return np.convolve(rng.standard_normal(int(0.2 * SR)), [1, -0.9], 'same') * env(0.2, 0.001, 0.05) * 0.5
def hat(o=False): return np.diff(np.concatenate([[0], rng.standard_normal(int(0.12 * SR))])) * env(0.12, 0.001, 0.05 if o else 0.015) * 0.25
def marimba(m, length=0.3):
    x = t(length); hz = nhz(m)
    return (np.sin(2 * np.pi * hz * x) + 0.25 * np.sin(2 * np.pi * 4 * hz * x) * np.exp(-x / 0.02)) * env(length, 0.002, 0.1)
def bass(m, length):
    x = t(length); hz = nhz(m)
    return (np.sin(2 * np.pi * hz * x) + 0.3 * np.sin(2 * np.pi * 2 * hz * x)) * env(length, 0.005, length * 0.6) * 0.6
def heartbeat():
    def thump(hz, g):
        x = t(0.25); return np.sin(2 * np.pi * np.cumsum(hz + 40 * np.exp(-x / 0.02)) / SR) * env(0.25, 0.004, 0.06) * g
    y = np.zeros(int(0.5 * SR)); a = thump(55, 1.0); b = thump(50, 0.7)
    y[: len(a)] += a; i = int(0.16 * SR); y[i:i + len(b)] += b[: len(y) - i]
    return y

# D major, I - vi - IV - V (bright and bouncy, a different key and tempo from the Film U bed)
PROG = [(38, [62, 66, 69]), (35, [59, 62, 66]), (43, [62, 67, 71]), (45, [61, 64, 69])]

def build(variant):
    n = int(TOTAL / FPS * SR) + SR; out = np.zeros(n)
    def add(sig, at_s, g=1.0):
        i = int(at_s * SR)
        if i >= n or i < 0: return
        j = min(n, i + len(sig)); out[i:j] += sig[: j - i] * g
    def drone(a, b, swell_to):
        """Ominous drone from frame a to b: A1 + E2 + a dissonant Bb2, filtered, swelling."""
        L = (b - a) / FPS; x = t(L)
        sig = np.sin(2 * np.pi * 55 * x) + 0.6 * np.sin(2 * np.pi * 82.4 * x) + 0.25 * np.sin(2 * np.pi * 116.5 * x)
        sig += 0.15 * lp(rng.standard_normal(len(x)), 300)
        sig *= np.linspace(0.35, swell_to, len(x)) * np.clip(x / 0.3, 0, 1)
        # high glassy tone rising a semitone (tension)
        f = np.linspace(nhz(81), nhz(82), len(x))
        sig += 0.06 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.linspace(0.2, 1, len(x))
        add(sig, a / FPS, 0.55)
    def beats(a, b, bpm0, bpm1, g=1.0):
        s = a / FPS; e = b / FPS
        while s < e:
            p = (s - a / FPS) / (e - a / FPS); add(heartbeat(), s, g * (0.7 + 0.3 * p))
            s += 60 / (bpm0 + (bpm1 - bpm0) * p)
    # cold open
    drone(0, COLD_END, 1.0); beats(0, COLD_END, 72, 132)
    if variant == 'A':
        add(boom(), COLD_END / FPS, 0.6)
    # bright groove from the reveal to the duel, riser into the rule
    bpm = 124; beat = 60 / bpm; start = PIVOT_END / FPS
    b = 0
    while start + b * beat < CLIMAX / FPS:
        ts = start + b * beat; fr = ts * FPS; root, chord = PROG[(b // 4) % 4]
        if fr < DUEL:
            add(kick(), ts, 0.85 if b % 2 == 0 else 0.55)
            if b % 2: add(clap(), ts, 0.7)
            add(hat(), ts + beat / 2, 0.7)
            add(bass(root, beat * 0.45), ts, 0.9)
            for k, m in enumerate([chord[0] + 12, chord[2] + 12, chord[1] + 12, chord[2] + 12]):
                add(marimba(m), ts + k * beat / 4, 0.32 if fr < RULE else 0.32 + 0.3 * (fr - RULE) / (DUEL - RULE))
        else:  # duel: thin pulse + clock ticks
            add(bass(root, beat * 0.3), ts, 0.6)
            for k in range(4): add(hat(), ts + k * beat / 4, 0.3)
            if b % 4 == 0: add(kick(), ts, 0.5)
        b += 1
    # climax close-up
    climax_end = SPILL if variant != 'C' else SPILL
    drone(CLIMAX, climax_end + 6, 1.0); beats(CLIMAX, climax_end, 110, 150)
    if variant == 'C':
        add(freeze(), SPILL / FPS, 0.8)
        # held suspense until the end card: soft drone + slow heartbeat
        drone(SPILL + 20, END, 0.6); beats(SPILL + 40, END, 60, 60, 0.6)
    else:
        # release from the payoff to the end card
        s0 = PAYOFF / FPS; b = 0
        while s0 + b * beat < END / FPS:
            ts = s0 + b * beat; root, chord = PROG[(b // 4) % 4]
            add(kick(), ts, 1.0)
            if b % 2: add(clap(), ts, 0.9)
            add(hat(b % 2 == 1), ts + beat / 2, 0.8)
            add(bass(root, beat * 0.45), ts, 1.0); add(bass(root + 12, beat * 0.4), ts + beat / 2, 0.7)
            for k, m in enumerate([chord[0] + 12, chord[1] + 12, chord[2] + 12, chord[1] + 24]):
                add(marimba(m), ts + k * beat / 4, 0.45)
            b += 1
        crash = rng.standard_normal(int(1.5 * SR)) * env(1.5, 0.002, 0.5) * 0.35
        add(crash, PAYOFF / FPS)
    # warm outro (end card)
    s0 = END / FPS; b = 0
    while s0 + b * beat < TOTAL / FPS:
        ts = s0 + b * beat; root, chord = PROG[(b // 4) % 4]
        if b % 2 == 0: add(kick(), ts, 0.6)
        add(bass(root, beat * 0.8), ts, 0.7)
        add(marimba(chord[2] + 12, 0.5), ts + beat / 2, 0.35)
        b += 1
    out = out[: int(TOTAL / FPS * SR)]
    fade = int(0.6 * SR); out[-fade:] *= np.linspace(1, 0, fade)
    save(f'public/music/water_bed_{variant}.wav', out)

for v in 'ABC':
    build(v)
