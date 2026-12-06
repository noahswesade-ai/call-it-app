"""Sound for the alphabet-backwards race (Test 11). Free: synthesised in code (spending rule).

Writes public/reelsfx/{wheelticks,beep_lo,beep_hi,letters_race,buzzer}.wav and public/music/alpha_bed.wav.
Frames come from T in src/reels/AlphabetRace.tsx (keep in sync).
Arcade chiptune: bouncy square-wave groove (124 bpm, A minor) through hook / wheel / bets -> drop to ticking under the
countdown -> fast double-time drums during the race -> stop dead on the stall (record scratch is an SFX) -> resume ->
major-key release on the win -> warm outro under the end card.
Usage: ~/.local/reeltools/bin/python reel-research/tools/alpha_audio.py
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

SR, FPS = 44100, 30
rng = np.random.default_rng(11)
T = dict(count=668, go=743, stall=806, song=848, restart=893, finish=968, burst=1004, end=1159, total=1309)
def t(s): return np.arange(int(s * SR)) / SR
def env(L, a=0.003, d=0.2): x = t(L); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def hp(x, hz): b, a = butter(2, hz / (SR / 2), 'high'); return lfilter(b, a, x)
def lp(x, hz): b, a = butter(2, hz / (SR / 2), 'low'); return lfilter(b, a, x)
def save(p, x): x = x / (np.max(np.abs(x)) + 1e-9) * 0.89; wavfile.write(p, SR, (x * 32767).astype(np.int16)); print('wrote', p)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)
def sq(hz, L, duty=0.5): x = t(L); return np.where((x * hz) % 1 < duty, 1.0, -1.0)
def place(out, s, at, g=1.0):
    i = int(at * SR)
    if 0 <= i < len(out): j = min(len(out), i + len(s)); out[i:j] += s[: j - i] * g

def blip(m, L=0.07, g=1.0): return lp(sq(nhz(m), L, 0.25), 6000) * env(L, 0.002, L * 0.5) * g

# --- one-shot effects ---
def wheelticks():  # the wheel slowing down over ~46 frames
    out = np.zeros(int(1.7 * SR)); tt = 0.0; gap = 0.035
    while tt < 1.5: place(out, bp(rng.standard_normal(int(0.02 * SR)), 2000, 6000) * env(0.02, 0.0005, 0.004), tt, 0.8); tt += gap; gap *= 1.09
    return out
def beep(m, L): return lp(sq(nhz(m), L, 0.5), 5000) * env(L, 0.003, L) * np.clip((L - t(L)) / 0.02, 0, 1)
def buzzer(): x = t(0.6); return lp(sq(110, 0.6) + sq(116, 0.6), 2500) * np.clip((0.6 - x) / 0.05, 0, 1) * 0.5
def letters_race():
    """Both racers' letters: Priya's steady high blips Z..A, Sam's fast low blips Z..Q, nothing on the stall,
    the wrong-way 'L M N O P' (rising notes), then his slow restart P..M."""
    L = (T['finish'] - T['go']) / FPS + 0.5; out = np.zeros(int(L * SR))
    for k in range(26):  # Priya
        at = k / 26 * (T['finish'] - 4 - T['go']) / FPS; place(out, blip(84 - (k % 5), 0.06, 0.6), at)
    for k in range(10):  # Sam fast
        at = k / 10 * (T['stall'] - 2 - T['go']) / FPS; place(out, blip(64 - (k % 4), 0.07, 0.8), at)
    for k, m in enumerate([60, 62, 64, 65, 67]):  # the song, forwards (wrong)
        at = (T['song'] - T['go']) / FPS + k / 5 * (T['restart'] - 4 - T['song']) / FPS; place(out, blip(m, 0.12, 0.9), at)
    for k in range(4):  # slow restart
        at = (T['restart'] - T['go']) / FPS + k / 4 * (T['finish'] - T['restart']) / FPS; place(out, blip(62 - k, 0.08, 0.7), at)
    return out
for n, x in [('wheelticks', wheelticks()), ('beep_lo', beep(72, 0.18)), ('beep_hi', beep(84, 0.4)), ('buzzer', buzzer()), ('letters_race', letters_race())]:
    save(f'public/reelsfx/{n}.wav', x)

# --- music bed ---
def kick(): x = t(0.25); f = 50 + 120 * np.exp(-x / 0.03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.1)
def snare(): return bp(rng.standard_normal(int(0.12 * SR)), 1200, 6000) * env(0.12, 0.0005, 0.04)
def hat(): return hp(rng.standard_normal(int(0.05 * SR)), 7000) * env(0.05, 0.0005, 0.01) * 0.5
def bass(m, L): return lp(sq(nhz(m), L, 0.5), 900) * env(L, 0.003, L * 0.6) * 0.5
def arp(m, L): return lp(sq(nhz(m), L, 0.25), 5000) * env(L, 0.002, L * 0.5) * 0.22
MINOR = [(45, [69, 72, 76]), (41, [65, 69, 72]), (43, [67, 71, 74]), (40, [64, 68, 71])]   # Am F G E
MAJOR = [(45, [69, 73, 76]), (50, [74, 78, 81]), (52, [76, 80, 83]), (45, [69, 73, 76])]   # A D E A
n = int(T['total'] / FPS * SR) + SR; out = np.zeros(n)
beat = 60 / 124; b = 0
while b * beat < T['total'] / FPS:
    ts = b * beat; fr = ts * FPS
    if fr < T['count']:  # groove
        root, ch = MINOR[(b // 4) % 4]
        place(out, kick(), ts, 0.9 if b % 2 == 0 else 0.5)
        if b % 2: place(out, snare(), ts, 0.7)
        place(out, hat(), ts + beat / 2, 0.8)
        place(out, bass(root, beat * 0.45), ts); place(out, bass(root + 12, beat * 0.3), ts + beat / 2, 0.6)
        for k in range(2): place(out, arp(ch[(b * 2 + k) % 3] + 12, beat * 0.45), ts + k * beat / 2)
    elif fr < T['go']:  # countdown: ticking only (beeps are SFX)
        place(out, hat(), ts, 0.6)
    elif fr < T['finish']:  # race: double-time drums, stops dead on the stall
        if not (T['stall'] <= fr < T['song']):
            root, ch = MINOR[(b // 2) % 4]
            for k in range(2): place(out, kick(), ts + k * beat / 2, 0.8)
            place(out, snare(), ts + beat / 4, 0.4); place(out, snare(), ts + 3 * beat / 4, 0.6)
            for k in range(4): place(out, hat(), ts + k * beat / 4, 0.6)
            place(out, bass(root, beat * 0.22), ts); place(out, bass(root, beat * 0.22), ts + beat / 2)
    elif fr < T['end']:  # release
        root, ch = MAJOR[(b // 4) % 4]
        place(out, kick(), ts, 0.9); place(out, snare(), ts + beat / 2, 0.5) if b % 2 else None
        place(out, hat(), ts + beat / 2, 0.8); place(out, bass(root, beat * 0.45), ts)
        for k in range(4): place(out, arp(ch[k % 3] + 12, beat * 0.22), ts + k * beat / 4)
    else:  # warm outro
        root, ch = MAJOR[(b // 4) % 4]
        if b % 2 == 0: place(out, kick(), ts, 0.6)
        place(out, bass(root, beat * 0.8), ts, 0.8)
        for k in range(2): place(out, arp(ch[(b + k) % 3], beat * 0.45), ts + k * beat / 2, 0.8)
    b += 1
place(out, hp(rng.standard_normal(int(1.4 * SR)), 2500) * env(1.4, 0.002, 0.45) * 0.35, T['finish'] / FPS)
out = out[: int(T['total'] / FPS * SR)]; fo = int(0.6 * SR); out[-fo:] *= np.linspace(1, 0, fo)
save('public/music/alpha_bed.wav', out)
