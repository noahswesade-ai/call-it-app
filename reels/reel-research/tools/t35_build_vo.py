"""Test 35 (23 Dec 2026): type B "In this party game…" as a 3D animation (owner: 3D like the saved
TikToks, betting in the first 5 s, subtitle-style captions). Real Spicy card spicy-16... see LINES b4.

Usage: ~/.local/reeltools/bin/python reel-research/tools/t35_build_vo.py <tmpdir> [B3]
Writes public/vo/t35_<cut>.wav and src/reels/t35<cut>_timeline.json (line starts in frames + word timings
for the subtitles, from local Whisper word timestamps).
"""
import json, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402
from t21_build_vo import _gaps  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30

# (id, text, gap in frames BEFORE this line, speed)
LINES = {
    "B3": [
        ("b1", "In this party game… you bet on your friends.", 4, 1.0),
        ("b2", "For points… or for sips.", 6, 1.0),
        ("b3", "Every round, two of them face off.", 10, 1.05),
        ("b4", "Like this one: text your last ex, “hey.” First to get a reply wins.", 8, 1.02),
        ("b5", "Everyone else places their bet.", 26, 1.05),
        ("b6", "Three back the smooth talker… only one backs him.", 6, 1.02),
        ("b7", "A third of the room or less? He's the underdog. Now everything is triple.", 34, 1.0),
        ("b8", "Ten seconds later…", 20, 0.95),
        ("b9", "His ex replies first.", 26, 0.95),
        ("b10", "Underdog wins! Triple points for him… and for the one friend who believed.", 30, 1.02),
        ("b11", "And everyone who doubted him? Three sips each.", 14, 1.0),
        ("b12", "Plus a wheel of dares, stunts and trivia… and questions you write yourselves.", 30, 1.05),
        ("b13", "It's called Underdog. It's free. Who in your group would you never bet on?", 14, 1.0),
    ]
}
VOICE = {"B3": "kokoro:af_heart"}
TAIL = 150  # end card hold after the last line (frames)


def main():
    import mlx_whisper
    tmpdir = Path(sys.argv[1])
    cut = sys.argv[2] if len(sys.argv) > 2 else "B3"
    tmpdir.mkdir(parents=True, exist_ok=True)
    t = {"vo": {}, "dur": {}, "words": []}
    A, cur = {}, 0
    for i, text, gap, speed in LINES[cut]:
        p = tmpdir / f"{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        else:
            a = _gaps(vo.synth(text, VOICE[cut], speed), vo.SR, 0.4)
            nz = np.flatnonzero(np.abs(a) > 0.02 * np.abs(a).max())
            a = a[max(0, nz[0] - int(0.04 * vo.SR)):] if len(nz) else a
            vo._write_wav(p, a)
        A[i] = a
        cur += gap
        t["vo"][i] = cur
        d = int(np.ceil(len(a) / vo.SR * FPS))
        t["dur"][i] = d
        r = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="en", word_timestamps=True)
        heard = r["text"].strip()
        for seg in r["segments"]:
            for w in seg.get("words", []):
                t["words"].append({"line": i, "w": w["word"].strip(), "s": cur + int(round(w["start"] * FPS)), "e": cur + int(round(w["end"] * FPS))})
        print(i, cur, d, "|", heard, flush=True)
        cur += d
    t["end"] = cur + 6
    t["total"] = cur + TAIL
    track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
    for i, *_ in LINES[cut]:
        s0 = int(t["vo"][i] / FPS * vo.SR)
        a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
        track[s0:s0 + len(a)] += a[: len(track) - s0]
    vo._write_wav(ROOT / f"public/vo/t35_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / f"src/reels/t35{cut}_timeline.json").write_text(json.dumps(t, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")


if __name__ == "__main__":
    main()
