"""Score voice takes so the best one of each line can be picked without guessing (owner, 10 Dec: robotic reads).
Run with ~/.local/reeltools/bin/python: vo_score.py <dir-with-wavs> [<expected.json>]
For each wav: what speech-to-text hears (whisper-large-v3-turbo, local), length, pitch movement (semitones SD),
loudness movement, and the pitch slope over the last 40% (a question should RISE: > +2 st).
expected.json maps a line id (file prefix before "_") to the exact words, to flag mispronunciations."""
import glob, json, os, re, sys
import numpy as np, librosa
import mlx_whisper

d = sys.argv[1]
exp = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else {}
norm = lambda s: re.sub(r"[^a-z ]", "", s.lower()).split()
rows = []
for p in sorted(glob.glob(os.path.join(d, "*.wav"))):
    y, sr = librosa.load(p, sr=22050)
    f0, _, _ = librosa.pyin(y, fmin=70, fmax=600, sr=sr)
    v = f0[~np.isnan(f0)]
    st = 12 * np.log2(v / np.median(v)) if len(v) > 3 else np.zeros(1)
    tail = st[int(len(st) * 0.6):]
    slope = float(tail[-3:].mean() - tail[:3].mean()) if len(tail) > 6 else 0.0
    rms = librosa.feature.rms(y=y)[0]
    heard = mlx_whisper.transcribe(p, path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"].strip()
    i = os.path.basename(p).split("_")[0]
    ok = norm(heard) == norm(exp[i]) if i in exp else None
    rows.append({"file": os.path.basename(p), "heard": heard, "match": ok, "sec": round(len(y) / sr, 2),
                 "pitch_sd": round(float(np.std(st)), 1), "end_slope": round(slope, 1),
                 "loud_sd": round(float(np.std(20 * np.log10(rms[rms > 0.005] + 1e-9))), 1)})
for r in rows:
    print(f"{r['file']:14s} {str(r['match']):5s} {r['sec']:4.1f}s pitchSD {r['pitch_sd']:4.1f} endSlope {r['end_slope']:+5.1f} loudSD {r['loud_sd']:4.1f}  heard: {r['heard']}")
json.dump(rows, open(os.path.join(d, "scores.json"), "w"), indent=1)
