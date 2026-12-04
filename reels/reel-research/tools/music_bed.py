"""Synthesised music bed for the cast Film U reels (free, made in code; spending rule).

Bright pop groove at 117 bpm (hit median, REEL_PLAYBOOK A13/B10) whose sections follow the reel's beats:
  groove (hook, face-off, wheel, bets) -> riser (underdog alert) -> tension (the challenge, thin pulse)
  -> release (x3 payoff, full + arpeggio) -> warm outro (end card) with a final hit.
Section frames come from FILMU_CAST_TIMELINE in src/reels/FilmUCast.tsx (30 fps).

Usage: ~/.local/reeltools/bin/python reel-research/tools/music_bed.py public/music/filmu_cast_bed.wav
"""
import sys
import numpy as np
from scipy.io import wavfile

SR = 44100
FPS = 30
BPM = 117
# Section boundaries in frames (keep in sync with FILMU_CAST_TIMELINE).
RULE, CHALLENGE, PAYOFF, END, TOTAL = 520, 627, 772, 990, 1140

beat = 60 / BPM
n = int(TOTAL / FPS * SR) + SR
out = np.zeros(n)
rng = np.random.default_rng(7)

def t_of(frame):
    return frame / FPS

def add(sig, at_s, gain=1.0):
    i = int(at_s * SR)
    if i >= n:
        return
    j = min(n, i + len(sig))
    out[i:j] += sig[: j - i] * gain

def env(length_s, attack=0.003, decay=0.2):
    t = np.arange(int(length_s * SR)) / SR
    a = np.clip(t / attack, 0, 1)
    return a * np.exp(-t / decay)

def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 50 + 110 * np.exp(-t / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)

def clap():
    s = rng.standard_normal(int(0.2 * SR))
    s = np.convolve(s, [1, -0.9], 'same')
    return s * env(0.2, 0.001, 0.05) * 0.5

def hat(open_=False):
    s = rng.standard_normal(int(0.12 * SR))
    s = np.diff(np.concatenate([[0], s]))
    return s * env(0.12, 0.001, 0.05 if open_ else 0.015) * 0.25

def note_hz(m):
    return 440 * 2 ** ((m - 69) / 12)

def saw(hz, length_s):
    t = np.arange(int(length_s * SR)) / SR
    x = sum(np.sin(2 * np.pi * hz * k * t) / k for k in range(1, 8))
    return x

def pluck(m, length_s=0.25, decay=0.12):
    t = np.arange(int(length_s * SR)) / SR
    hz = note_hz(m)
    x = np.sin(2 * np.pi * hz * t) + 0.35 * np.sin(2 * np.pi * 2 * hz * t) + 0.12 * np.sin(2 * np.pi * 3 * hz * t)
    return x * env(length_s, 0.002, decay)

def stab(chord, length_s=0.18):
    x = sum(saw(note_hz(m), length_s) for m in chord) / len(chord)
    return x * env(length_s, 0.004, 0.09) * 0.35

def bass(m, length_s):
    hz = note_hz(m)
    t = np.arange(int(length_s * SR)) / SR
    x = np.sin(2 * np.pi * hz * t) + 0.3 * np.sin(2 * np.pi * 2 * hz * t)
    return x * env(length_s, 0.005, length_s * 0.6) * 0.6

# I - V - vi - IV in C major (bright, familiar).
PROG = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]

def bar_at(b):
    return PROG[b % 4]

total_beats = int(t_of(TOTAL) / beat) + 1
for b in range(total_beats):
    ts = b * beat
    fr = ts * FPS
    root, chord = bar_at(b // 4)
    if fr < RULE:  # groove
        add(kick(), ts, 0.9 if b % 2 == 0 else 0.6)
        if b % 2 == 1:
            add(clap(), ts, 0.8)
        for k in range(2):
            add(hat(k == 1 and b % 2 == 1), ts + k * beat / 2, 0.7)
        add(stab(chord), ts + beat / 2, 0.8)
        add(bass(root, beat * 0.45), ts, 0.9)
        add(bass(root + 12 if b % 2 else root, beat * 0.4), ts + beat / 2, 0.6)
    elif fr < CHALLENGE:  # riser: 8th kicks building, filtered chord swell
        p = (fr - RULE) / (CHALLENGE - RULE)
        for k in range(2 if p < 0.5 else 4):
            add(kick(), ts + k * beat / (2 if p < 0.5 else 4), 0.35 + 0.4 * p)
        add(stab(chord, beat * 0.9), ts, 0.4 + 0.5 * p)
        add(hat(), ts + beat / 2, 0.5)
    elif fr < PAYOFF:  # tension: thin pulse, low bass, ticking hats
        add(bass(root - 12 + 12, beat * 0.3), ts, 0.7)
        add(bass(root, beat * 0.3), ts + beat / 2, 0.5)
        for k in range(4):
            add(hat(), ts + k * beat / 4, 0.35)
        if b % 4 == 0:
            add(kick(), ts, 0.6)
    elif fr < END:  # release: full groove + arpeggio
        add(kick(), ts, 1.0)
        if b % 2 == 1:
            add(clap(), ts, 0.9)
        for k in range(2):
            add(hat(k == 1), ts + k * beat / 2, 0.8)
        add(stab(chord), ts + beat / 2, 0.9)
        add(bass(root, beat * 0.45), ts, 1.0)
        add(bass(root + 12, beat * 0.4), ts + beat / 2, 0.7)
        for k, m in enumerate([chord[0] + 12, chord[1] + 12, chord[2] + 12, chord[1] + 12]):
            add(pluck(m), ts + k * beat / 4, 0.35)
    else:  # warm outro: half-time, chords held, final hit at the last beat
        if b % 2 == 0:
            add(kick(), ts, 0.7)
        add(stab(chord, beat * 0.8), ts, 0.6)
        add(bass(root, beat * 0.8), ts, 0.8)
        add(pluck(chord[2] + 12, 0.4, 0.2), ts + beat / 2, 0.3)

# Payoff crash (noise swell) right on the x3.
crash = rng.standard_normal(int(1.5 * SR)) * env(1.5, 0.002, 0.5) * 0.35
add(crash, t_of(PAYOFF))

out = out[: int(t_of(TOTAL) * SR)]
# Fade out the last 0.6 s, normalise to -1 dBFS peak (the reel mixes it down to -16 dB).
fade = int(0.6 * SR)
out[-fade:] *= np.linspace(1, 0, fade)
out = out / np.max(np.abs(out)) * 0.89
wavfile.write(sys.argv[1], SR, (out * 32767).astype(np.int16))
print('wrote', sys.argv[1], f'{len(out) / SR:.1f}s')
