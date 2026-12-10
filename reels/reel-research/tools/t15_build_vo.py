"""Test 15 "steady hand" (10 Dec 2026): synthesise the expressive voice lines ONCE, then lay out both cuts'
timelines from the real line lengths, so every cut, caption and sound effect lands on the voice.

Usage: ~/.local/reeltools/bin/python t15_build_vo.py [turbo|full]
Writes public/vo/t15_A.wav, public/vo/t15_B.wav and src/reels/t15_timeline.json.
Hook-first rule (owner, 10 Dec): cut A opens on 4 s of pure tension (no app, no pitch); cut B opens with the
direct, absurd contrast "Pregame… or grandma's eightieth?". Everything after the hook is the same story.
"""
import json, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
ENGINE = sys.argv[1] if len(sys.argv) > 1 else "turbo"

# v3 (owner, 10 Dec, 3rd round): "the priority is that it sounds natural and not like AI". ONE even narrator
# voice (the same instruction on almost every line), emotion only on the 4 moments that need it, and the take
# picked for being CLOSEST to the narrator's typical pitch and movement (uniform), not the most dramatic.
N = "Natural, relaxed, conversational narration, like telling a friend a funny story. Even and warm, not dramatic, not whispering."
# id, text, acting instruction, words speech-to-text must hear
LINES = [
    ("hook", "Don't... spill... it.", "Quiet, low and slow, calm and serious, natural speaking voice. Not whispering, not breathy.", "dont spill it"),
    ("b1", "Pregame...", N, "pregame"),
    ("b2", "or grandma's eightieth?", N + " A light, amused question.", "or grandmas eightieth"),
    ("b3", "This party game causes chaos at both.", N, "this party game causes chaos at both"),
    ("s2", "Leo has never carried a drink without spilling it.", N, "leo has never carried a drink without spilling it"),
    ("s3", "Tonight's party game: steady hand. Leo versus Ava.", N, "tonights party game steady hand leo versus ava"),
    ("s4", "And the whole room bet on Ava.", N, "and the whole room bet on ava"),
    ("s5", "Except Maya.", N, "except maya"),
    ("s6", "In Underdog, back the one nobody picks, and you win triple points.", N, "in underdog back the one nobody picks and you win triple points"),
    ("s7", "And in party mode, bet wrong and you take three sips.", N, "and in party mode bet wrong and you take three sips"),
    ("s8", "Ava goes first.", N, "ava goes first"),
    ("s9", "Oh no!", "Naturally surprised, like a friend reacting to someone tripping. Not over the top.", "oh no"),
    ("s10a", "Now Leo just has to beat...", N + " Slowing down at the end.", "now leo just has to beat"),
    ("s10b", "That.", N, "that"),
    ("s11", "Careful... careful...", N + " Quieter.", "careful careful"),
    ("s12", "He did it!", "Genuinely happy and excited, natural, not screaming.", "he did it"),
    ("s13a", "Maya called it.", N, "maya called it"),
    ("s13b", "Triple points.", N, "triple points"),
    ("s14", "Everyone else? Three sips.", N, "everyone else three sips"),
    ("s15", "So, who's the Leo in your group?", N, "so whos the leo in your group"),
]
TAKES = 3
FORCE = {}
TEMPO = {}
GAP = {}
QUESTION = {"s13a", "b2", "s15"}


def timeline(D, cut):
    """D = frames per line. Returns {line_id: at, ...} plus named cuts and beats."""
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    if cut == "A":
        say("hook", 14)
        t["c_carry"] = 120                       # 4 s of tension, then the reveal
    else:
        t["c_pre"] = 0
        e = say("b1", 4)
        t["c_gran"] = e + 2
        e = say("b2", t["c_gran"] + 2)
        t["c_split"] = e + 4
        e = say("b3", t["c_split"] + 2)
        t["c_carry"] = e + 8
    e = say("s2", t["c_carry"] + 6)
    t["c_room"] = e + 6
    e = say("s3", t["c_room"] + 4)
    e = say("s4", e + 6)
    t["bets"] = [t["vo"]["s4"] + D["s4"] // 2 + k * 6 for k in range(3)]
    t["c_maya"] = e + 8
    e = say("s5", t["c_maya"] + 4)
    t["maya_bet"] = e - 2
    t["c_rule"] = e + 14
    e = say("s6", t["c_rule"] + 6)
    t["c_party"] = e + 6
    e = say("s7", t["c_party"] + 6)
    t["c_ava"] = e + 6
    e = say("s8", t["c_ava"] + 6)
    t["c_spill"] = e + 2
    e = say("s9", t["c_spill"] + 2)
    t["c_leo"] = e + 12
    e = say("s10a", t["c_leo"] + 14)
    e = say("s10b", e + 20)          # the hanging pause: "beat…  that."
    e = say("s11", e + 14)
    t["freeze"] = [t["vo"]["s11"] + 8, e + 10]
    t["c_win"] = e + 18
    e = say("s12", t["c_win"] + 2)
    t["c_pay"] = e + 14
    e = say("s13a", t["c_pay"] + 6)
    e = say("s13b", e + 4)
    t["c_sips"] = e + 4
    e = say("s14", t["c_sips"] + 4)
    t["end"] = e + 12
    say("s15", t["end"] + 8)
    t["total"] = t["end"] + 150
    t["dur"] = D
    return t


def _gaps(a, sr, cap=0.45):
    """Shorten silences inside a take to at most `cap` s (the model sometimes waits 2-3 s between words)."""
    import librosa
    iv = librosa.effects.split(a, top_db=38, frame_length=1024, hop_length=256)
    if len(iv) == 0:
        return a
    out, g = [], int(cap * sr)
    for k, (x, y) in enumerate(iv):
        if k:
            out.append(np.zeros(min(x - iv[k - 1][1], g)))
        out.append(a[max(0, x - 240): y + 480])
    return np.concatenate(out)


# v4 (owner, 10 Dec): back to VoiceStudio's Kokoro "af_heart" (the voice the owner finds most natural).
# One even delivery; emotion only through punctuation and a slightly slower speed on the few key words.
# Lines given as a list are said as separate words/parts and joined with the given pause (s), e.g. the hook.
KOKORO = "kokoro:af_heart"
K_SPEED = {"hook": 0.9, "s10a": 0.95, "s10b": 0.85, "s11": 0.9, "s15": 1.0}
K_PARTS = {"hook": (["Don't...", "spill...", "it."], 0.38), "s11": (["Careful...", "careful..."], 0.3)}
K_TEXT = {"s9": "Oh no!", "s12": "He did it!", "s13b": "Triple points!", "s10b": "that."}


def main_kokoro():
    import mlx_whisper, re
    norm = lambda x: re.sub(r"[^a-z ]", "", x.lower().replace("'", "")).split()
    A, D, picks = {}, {}, {}
    for i, t, ins, want in LINES:
        sp = K_SPEED.get(i, 1.05)
        if i in K_PARTS:
            parts, gap = K_PARTS[i]
            segs = []
            for k, w in enumerate(parts):
                if k:
                    segs.append(np.zeros(int(gap * vo.SR)))
                segs.append(_gaps(vo.synth(w, KOKORO, sp), vo.SR, 0.1))
            a = np.concatenate(segs)
        else:
            a = _gaps(vo.synth(K_TEXT.get(i, t), KOKORO, sp), vo.SR, 0.45)
        tmp = Path("/private/tmp/claude-501/s/159494880458/scratchpad/vo/k_" + i + ".wav"); tmp.parent.mkdir(parents=True, exist_ok=True)
        vo._write_wav(tmp, a)
        heard = mlx_whisper.transcribe(str(tmp), path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"].strip()
        A[i] = a; D[i] = int(np.ceil(len(a) / vo.SR * FPS))
        picks[i] = {"heard": heard, "match": norm(heard) == want.split(), "sec": round(len(a) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    return A, D, picks


def main():
    import subprocess, tempfile, re, librosa, mlx_whisper
    if ENGINE == "kokoro":
        A, D, picks = main_kokoro()
        return finish(A, D, picks)
    import os
    cached = os.environ.get("T15_TAKES")
    d = Path(cached) if cached else Path(tempfile.mkdtemp())
    job = {"model": "mlx-community/Qwen3-TTS-12Hz-0.6B-CustomVoice-bf16", "speaker": "ryan",
           "lines": [{"text": t, "instruct": ins, "out": str(d / f"{i}_{k}.wav"), "seed": k} for i, t, ins, _ in LINES for k in range(1, TAKES + 1)]}
    (d / "job.json").write_text(json.dumps(job))
    if not cached:
        subprocess.run([str(vo.VS_PY), str(Path(__file__).with_name("qwen_batch.py")), str(d / "job.json")], check=True)
    norm = lambda x: re.sub(r"[^a-z ]", "", x.lower().replace("'", "")).split()
    A, D, picks, feats = {}, {}, {}, {}
    for i, t, ins, want in LINES:
        for k in ([FORCE[i]] if i in FORCE else range(1, TAKES + 1)):
            src = d / f"{i}_{k}.wav"
            if i in TEMPO:
                tmp = d / f"{i}_{k}_t.wav"
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", f"atempo={TEMPO[i]}", str(tmp)], check=True)
                src = tmp
            a = _gaps(vo._read_wav(src), vo.SR, GAP.get(i, 0.45))
            heard = mlx_whisper.transcribe(str(src), path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"]
            y = librosa.resample(a, orig_sr=vo.SR, target_sr=22050)
            f0, _, _ = librosa.pyin(y, fmin=70, fmax=600, sr=22050)
            v = f0[~np.isnan(f0)]
            med = float(np.median(v)) if len(v) else 0.0
            st = 12 * np.log2(v / med) if len(v) > 3 else np.zeros(1)
            tail = st[int(len(st) * 0.6):]
            rise = float(tail[-3:].mean() - tail[:3].mean()) if len(tail) > 6 else 0.0
            feats[(i, k)] = dict(a=a, heard=heard.strip(), ok=norm(heard) == want.split(), med=med, sd=float(np.std(st)), rise=rise,
                                 rate=len(a) / vo.SR / max(1, len(want.split())))
    ok = [f for f in feats.values() if f["ok"] and f["med"] > 0]
    M = float(np.median([f["med"] for f in ok])); SD = float(np.median([f["sd"] for f in ok])); RATE = float(np.median([f["rate"] for f in ok]))
    print(f"narrator median pitch {M:.0f} Hz, movement {SD:.1f} st, {RATE:.2f} s/word", flush=True)
    for i, t, ins, want in LINES:
        best = None
        for (j, k), f in feats.items():
            if j != i:
                continue
            dev = abs(12 * np.log2(max(f["med"], 1) / M)) + abs(f["sd"] - SD) + 4 * abs(np.log2(max(f["rate"], 0.05) / RATE))
            score = (100 if f["ok"] else 0) - dev + (min(f["rise"], 6) if i in QUESTION else 0)
            if best is None or score > best[0]:
                best = (score, k, f)
        f = best[2]
        A[i] = f["a"]; D[i] = int(np.ceil(len(f["a"]) / vo.SR * FPS))
        picks[i] = {"take": best[1], "heard": f["heard"], "match": f["ok"], "pitch_hz": round(f["med"]), "sd": round(f["sd"], 1), "rise": round(f["rise"], 1), "sec": round(len(f["a"]) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    return finish(A, D, picks)


def finish(A, D, picks):
    out = {}
    for cut in ("A", "B"):
        t = timeline(D, cut)
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, at in t["vo"].items():
            s0 = int(at / FPS * vo.SR)
            a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
            track[s0:s0 + len(a)] += a[: len(track) - s0]
        vo._write_wav(ROOT / f"public/vo/t15_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
        t["spans"] = [[at, at + D[i]] for i, at in sorted(t["vo"].items(), key=lambda x: x[1])]
        out[cut] = t
        print(cut, "total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")
    (ROOT / "src/reels/t15_timeline.json").write_text(json.dumps(out, indent=1))
    (ROOT / "reel-research/voice/t15_v2_picks.json").write_text(json.dumps(picks, indent=1))


if __name__ == "__main__":
    main()
