"""Score for Test 16 "cold pizza" (11 Dec 2026). Free: synthesised in code (spending rule).

Writes public/music/t16_bed.wav (one bed for both cuts: the cuts differ only in the narrator's voice).
Frames come from src/reels/t16_timeline.json (written by t16_build_vo.py), so run that first.
Shape (PROOF-CHECK §6): hook = NO music (the clock ticks carry it) -> playful 118 bpm marimba groove (wheel, face-off,
bets) -> thinner pulse with a clock tick (the turns duel) -> low drone + heartbeat (Sam's last turn, the callback to
the hook) -> silence on the freeze -> bright release (win, payoff) -> warm, softer groove (warm ending, family line,
end card).

Usage: ~/.local/reeltools/bin/python reel-research/tools/t16_audio.py
"""
import json
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

ROOT = Path(__file__).resolve().parents[2]
T = json.loads((ROOT / "src/reels/t16_timeline.json").read_text())
SR, FPS = 44100, 30
rng = np.random.default_rng(16)


def t(n_s): return np.arange(int(n_s * SR)) / SR
def env(length, a=0.003, d=0.2):
    x = t(length); return np.clip(x / a, 0, 1) * np.exp(-x / d)
def lp(x, hz): b, a = butter(2, hz / (SR / 2)); return lfilter(b, a, x)
def nhz(m): return 440 * 2 ** ((m - 69) / 12)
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
def tock():
    x = t(0.09); return np.sin(2 * np.pi * 1300 * x) * env(0.09, 0.0005, 0.012)
def heartbeat():
    def thump(hz, g):
        x = t(0.25); return np.sin(2 * np.pi * np.cumsum(hz + 40 * np.exp(-x / 0.02)) / SR) * env(0.25, 0.004, 0.06) * g
    y = np.zeros(int(0.5 * SR)); a = thump(55, 1.0); b = thump(50, 0.7)
    y[: len(a)] += a; i = int(0.16 * SR); y[i:i + len(b)] += b[: len(y) - i]
    return y

# F major, I - V - vi - IV: sunny breakfast-table feel, different key and tempo from Tests 8 and 15
PROG = [(41, [65, 69, 72]), (36, [64, 67, 72]), (38, [65, 69, 74]), (46, [65, 70, 74])]
TOTAL = T["total"]
n = int(TOTAL / FPS * SR) + SR
out = np.zeros(n)


def add(sig, at_s, g=1.0):
    i = int(at_s * SR)
    if i >= n or i < 0: return
    j = min(n, i + len(sig)); out[i:j] += sig[: j - i] * g


bpm = 118; beat = 60 / bpm


def groove(a, b, level=1.0, thin=False, bright=False):
    s0 = a / FPS; k = 0
    while s0 + k * beat < b / FPS:
        ts = s0 + k * beat; root, chord = PROG[(k // 4) % 4]
        if thin:
            add(bass(root, beat * 0.3), ts, 0.55 * level)
            add(tock(), ts, 0.35 * level)
            if k % 4 == 0: add(kick(), ts, 0.45 * level)
        else:
            add(kick(), ts, (0.9 if k % 2 == 0 else 0.6) * level)
            if k % 2: add(clap(), ts, 0.7 * level)
            add(hat(bright and k % 2 == 1), ts + beat / 2, 0.7 * level)
            add(bass(root, beat * 0.45), ts, 0.9 * level)
            if bright: add(bass(root + 12, beat * 0.4), ts + beat / 2, 0.6 * level)
            for q, m in enumerate([chord[0] + 12, chord[2] + 12, chord[1] + 12, chord[2] + 12 + (12 if bright else 0)]):
                add(marimba(m), ts + q * beat / 4, 0.34 * level)
        k += 1


def drone(a, b):
    L = (b - a) / FPS; x = t(L)
    sig = np.sin(2 * np.pi * 43.65 * x) + 0.6 * np.sin(2 * np.pi * 65.4 * x) + 0.2 * np.sin(2 * np.pi * 92.5 * x)
    sig += 0.12 * lp(rng.standard_normal(len(x)), 300)
    sig *= np.linspace(0.35, 1.0, len(x)) * np.clip(x / 0.3, 0, 1) * np.clip((L - x) / 0.15, 0, 1)
    add(sig, a / FPS, 0.5)


def beats(a, b, bpm0, bpm1, g=1.0):
    s = a / FPS; e = b / FPS
    while s < e:
        p = (s - a / FPS) / max(1e-6, e - a / FPS); add(heartbeat(), s, g * (0.7 + 0.3 * p))
        s += 60 / (bpm0 + (bpm1 - bpm0) * p)


groove(T["c_room"], T["c_duel"])
groove(T["c_duel"], T["c_turn"], thin=True)
drone(T["c_turn"], T["freeze"][0]); beats(T["c_turn"] + 10, T["freeze"][0], 80, 140, 0.8)
# freeze -> pizza -> buzzer: silence (the SFX carry it); release on the win
groove(T["c_win"], T["c_fam"], 1.0, bright=True)
crash = rng.standard_normal(int(1.5 * SR)) * env(1.5, 0.002, 0.5) * 0.35
add(crash, T["c_win"] / FPS)
groove(T["c_fam"], TOTAL, 0.75)
out = out[: int(TOTAL / FPS * SR)]
fade = int(0.8 * SR); out[-fade:] *= np.linspace(1, 0, fade)
out = out / (np.max(np.abs(out)) + 1e-9) * 0.89
wavfile.write(ROOT / "public/music/t16_bed.wav", SR, (out * 32767).astype(np.int16))
print("wrote public/music/t16_bed.wav", round(TOTAL / FPS, 1), "s")
