"""Score for Test 20 "search history" (13 Dec 2026). Free: synthesised in code (spending rule).

Writes public/music/t20_bed.wav (one bed for both cuts: they differ only in the last voice line and the end-card question)
and public/music/t20_heart.wav (heartbeats only: hook + the freeze, on the frames SearchHistory.tsx pulses).
Frames come from src/reels/t20_timeline.json (written by t20_build_vo.py), so run that first.
Shape (PROOF-CHECK §6): hook = low drone + heartbeat (dread: your friends read your searches) -> party groove, 122 bpm in A
minor-ish (wheel, card, board, bets, rule) -> thin tock pulse (each turn: searches read out) -> drop-out on the flop
(scratch) -> pulse again (Priya) -> drone + fast heartbeat (one search left) -> boom + bright release (win, payoff)
-> groove under the end card.

Usage: ~/.local/reeltools/bin/python reel-research/tools/t20_audio.py
"""
import json
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter

ROOT = Path(__file__).resolve().parents[2]
T = json.loads((ROOT / "src/reels/t20_timeline.json").read_text())
SR, FPS = 44100, 30
rng = np.random.default_rng(20)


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

# A minor, i - VI - III - VII, 122 bpm (party energy; a different key and tempo from Tests 16 and 19)
PROG = [(45, [69, 72, 76]), (41, [69, 72, 77]), (48, [67, 72, 76]), (43, [67, 71, 74])]
TOTAL = T["total"]
n = int(TOTAL / FPS * SR) + SR
out = np.zeros(n)
heart = np.zeros(n)


def add(sig, at_s, g=1.0, buf=None):
    buf = out if buf is None else buf
    i = int(at_s * SR)
    if i >= n or i < 0: return
    j = min(n, i + len(sig)); buf[i:j] += sig[: j - i] * g


bpm = 122; beat = 60 / bpm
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


def beats(a, b, period, g=1.0):
    """Heartbeats on the exact frames PokerFace.tsx pulses (heartBeats(a, b, period))."""
    for x in range(a, b, period):
        add(heartbeat(), x / FPS, g, heart)



drone(0, T["c_room"]); beats(0, T["c_room"], 26, 1.0)
groove(T["c_room"], T["c_sam"])
groove(T["c_sam"], T["c_flop"], thin=True)
# the flop: music drops out under the record scratch, comes back thin for Priya
groove(T["c_flop"] + 24, T["c_freeze"], 0.8, thin=True)
drone(T["c_freeze"], T["reveal"]); beats(T["c_freeze"], T["reveal"], 18, 1.0)
groove(T["reveal"] + 6, T["end"], 1.0, bright=True)
crash = rng.standard_normal(int(1.5 * SR)) * env(1.5, 0.002, 0.5) * 0.35
add(crash, T["reveal"] / FPS)
groove(T["end"], TOTAL, 0.75)
for name, buf in (("t20_bed", out), ("t20_heart", heart)):
    buf = buf[: int(TOTAL / FPS * SR)]
    if name == "t20_bed":
        fade = int(0.8 * SR); buf[-fade:] *= np.linspace(1, 0, fade)
    buf = buf / (np.max(np.abs(buf)) + 1e-9) * 0.89
    wavfile.write(ROOT / f"public/music/{name}.wav", SR, (buf * 32767).astype(np.int16))
    print("wrote", name, round(TOTAL / FPS, 1), "s")
