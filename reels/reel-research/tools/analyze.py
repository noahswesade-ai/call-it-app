"""Transcript (local Whisper), audio (librosa) and on-screen text (EasyOCR) for each reel.

Free and local only. Run with the tool venv:
  ~/.local/reeltools/bin/python tools/analyze.py [name ...]
Writes meta/analysis/<name>.json. Skips reels already analysed.
"""
import json, os, subprocess, sys, glob, warnings

warnings.filterwarnings("ignore")
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REELS = os.path.join(ROOT, "reels")
OUT = os.path.join(ROOT, "meta", "analysis")
WORK = os.path.join(ROOT, "work")
FF = os.path.expanduser("~/.local/bin/ffmpeg")
os.makedirs(OUT, exist_ok=True)

_whisper = None
_ocr = None


def wav(name):
    p = os.path.join(WORK, name, "audio.wav")
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if not os.path.exists(p):
        subprocess.run([FF, "-y", "-loglevel", "error", "-i", os.path.join(REELS, name + ".mp4"), "-vn", "-ac", "1", "-ar", "16000", p])
    return p


def transcribe(p):
    global _whisper
    import whisper
    if _whisper is None:
        _whisper = whisper.load_model("small")
    r = _whisper.transcribe(p, word_timestamps=True, fp16=False, condition_on_previous_text=False)
    words = [dict(w=w["word"].strip(), s=round(w["start"], 2), e=round(w["end"], 2))
             for seg in r["segments"] for w in seg.get("words", [])]
    segs = [dict(s=round(s["start"], 2), e=round(s["end"], 2), t=s["text"].strip(), nsp=round(s.get("no_speech_prob", 0), 2)) for s in r["segments"]]
    return dict(lang=r.get("language"), text=r["text"].strip(), segments=segs, words=words)


def audio(p, cuts):
    import librosa
    y, sr = librosa.load(p, sr=16000)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    bt = librosa.frames_to_time(beats, sr=sr)
    on = librosa.onset.onset_detect(y=y, sr=sr, units="time", backtrack=False)
    env = librosa.onset.onset_strength(y=y, sr=sr)
    # strong onsets = likely SFX hits
    of = librosa.time_to_frames(on, sr=sr)
    strength = env[np.clip(of, 0, len(env) - 1)] if len(of) else np.array([])
    thr = np.percentile(strength, 85) if len(strength) else 0
    strong = [round(float(t), 2) for t, s in zip(on, strength) if s >= thr]
    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=1600)[0]  # 0.1s
    db = 20 * np.log10(np.maximum(rms, 1e-6))
    on_beat = []
    for c in cuts:
        d = float(np.min(np.abs(bt - c))) if len(bt) else 9
        on_beat.append(dict(cut=c, nearest_beat_off=round(d, 3), on_beat=d <= 0.08))
    return dict(tempo=round(float(np.atleast_1d(tempo)[0]), 1), n_beats=len(bt), beats=[round(float(b), 2) for b in bt],
                strong_onsets=strong, loudness_db_per_0_1s=[round(float(v), 1) for v in db],
                mean_db=round(float(np.mean(db)), 1), cuts_on_beat=on_beat)


def ocr(name, fps=2):
    global _ocr
    import easyocr, cv2
    if _ocr is None:
        _ocr = easyocr.Reader(["en", "es"], gpu=False, verbose=False)
    cap = cv2.VideoCapture(os.path.join(REELS, name + ".mp4"))
    vf = cap.get(cv2.CAP_PROP_FPS) or 30
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    H = cap.get(cv2.CAP_PROP_FRAME_HEIGHT)
    step = max(1, int(round(vf / fps)))
    events, prev = [], None
    for i in range(0, n, step):
        cap.set(cv2.CAP_PROP_POS_FRAMES, i)
        ok, fr = cap.read()
        if not ok:
            break
        scale = 720 / fr.shape[0]
        small = cv2.resize(fr, None, fx=scale, fy=scale)
        res = _ocr.readtext(small)
        items = []
        for box, txt, conf in res:
            if conf < 0.4 or len(txt.strip()) < 2:
                continue
            ys = [p[1] for p in box]
            xs = [p[0] for p in box]
            items.append(dict(t=txt.strip(), y=round(np.mean(ys) / 720, 2), x=round(np.mean(xs) / (fr.shape[1] * scale), 2),
                              h_pct=round((max(ys) - min(ys)) / 720 * 100, 1)))
        key = " | ".join(sorted(it["t"] for it in items))
        if key != prev:
            events.append(dict(time=round(i / vf, 2), items=items))
            prev = key
    return events


def main(names):
    for name in names:
        out = os.path.join(OUT, name + ".json")
        if os.path.exists(out):
            continue
        shots = json.load(open(os.path.join(ROOT, "meta", "shots", name + ".json")))
        p = wav(name)
        res = dict(name=name)
        res["transcript"] = transcribe(p)
        res["audio"] = audio(p, shots["cuts"])
        res["ocr"] = ocr(name)
        json.dump(res, open(out, "w"), ensure_ascii=False, indent=1)
        print("done", name, res["transcript"]["lang"], res["audio"]["tempo"], len(res["ocr"]), flush=True)


if __name__ == "__main__":
    names = sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(REELS, "*.mp4")))
    main(names)
