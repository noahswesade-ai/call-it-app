"""Test 17 "who knows Sam?" (11 Dec 2026, hook-first rebuild of Test 13): synthesise the expressive voice lines ONCE, then lay out both cuts'
timelines from the real line lengths, so every cut, caption and sound effect lands on the voice.

Usage: ~/.local/reeltools/bin/python t15_build_vo.py [turbo|full]
Writes public/vo/t17_<cut>.wav and src/reels/t17_timeline.json.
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
LINES = [  # hook-first; stakes spelled out; prove-them-wrong; Classic mode (points only, no sips)
    ("hook", "Ten years of friendship... on the line.", N, "ten years of friendship on the line"),
    ("s2", "Maya has been Sam's best friend for ten years.", N, "maya has been sams best friend for ten years"),
    ("s2b", "Priya met him three months ago.", N, "priya met him three months ago"),
    ("s3", "Each round, two players go head to head.", N, "each round two players go head to head"),
    ("s3b", "This round, who knows Sam better?", N, "this round who knows sam better"),
    ("s3c", "Sam secretly locks in the real answer.", N, "sam secretly locks in the real answer"),
    ("s4", "So the whole room bets on Maya.", N, "so the whole room bets on maya"),
    ("s5", "Except Leo. He backs the underdog.", N, "except leo he backs the underdog"),
    ("s6a", "In Underdog, you bet on your friends, and picking right matters.", N, "in underdog you bet on your friends and picking right matters"),
    ("s6", "Back the one nobody picks, and you win triple points.", N, "back the one nobody picks and you win triple points"),
    ("s7", "Maya goes first.", N, "maya goes first"),
    ("s7b", "Pizza. Obviously.", N, "pizza obviously"),
    ("s8", "Now it's Priya's turn.", N, "now its priyas turn"),
    ("s8b", "The underdog, and only Leo believes in her.", N, "the underdog and only leo believes in her"),
    ("s9", "If she's right, she and Leo win triple points.", N, "if shes right she and leo win triple points"),
    ("s9b", "She says... dry cereal. Straight from the box.", N, "she says dry cereal straight from the box"),
    ("s10", "And Sam's real answer is...", N, "and sams real answer is"),
    ("s11", "Dry cereal!", N, "dry cereal"),
    ("s11b", "Three months beat ten years!", N, "three months beat ten years"),
    ("s12", "She proved them all wrong.", N, "she proved them all wrong"),
    ("s12b", "And Leo called it. Triple points!", N, "and leo called it triple points"),
    ("s13", "And Maya? She's still not over it.", N, "and maya shes still not over it"),
    ("s14", "So, who knows you best? Tag them.", N, "so who knows you best tag them"),
    ("e2", "It's free. One phone hosts, and friends join with the app or a browser.", N, "its free one phone hosts and friends join with the app or a browser"),
]
TAKES = 3
FORCE = {}
TEMPO = {}
GAP = {}
QUESTION = set()
CUTS = ("A", "B")


def timeline(D, cut):
    """D = frames per line. A = tag ending; B = "how to get it" ending (e2 instead of s14)."""
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    say("hook", 16)
    t["c_intro"] = max(120, t["vo"]["hook"] + D["hook"] + 24)   # ~4 s of phone glow + heartbeat
    e = say("s2", t["c_intro"] + 4)
    e = say("s2b", e + 6)
    t["c_room"] = e + 6
    e = say("s3", t["c_room"] + 4)          # the logo wheel spins + lands on Know Your Friends under this line
    t["wheel"] = [t["c_room"], t["c_room"] + 72]
    t["card"] = t["c_room"] + 68
    e = say("s3b", max(e + 8, t["card"] + 10))
    t["c_lock"] = e + 6                      # the real KYF screen: "Sam secretly locks in the real answer"
    e = say("s3c", t["c_lock"] + 4)
    t["c_bets"] = e + 8
    e = say("s4", t["c_bets"] + 4)
    t["bets"] = [t["vo"]["s4"] + D["s4"] // 2 + k * 6 for k in range(2)]
    t["c_leo"] = e + 8
    e = say("s5", t["c_leo"] + 4)
    t["leo_bet"] = e - 2
    t["c_rule"] = e + 14
    e = say("s6a", t["c_rule"] + 6)
    t["c_reveal"] = e + 4
    e = say("s6", t["c_reveal"] + 8)
    t["alert"] = t["vo"]["s6"] + int(D["s6"] * 0.7)
    t["c_maya"] = e + 8
    e = say("s7", t["c_maya"] + 4)
    e = say("s7b", e + 8)
    t["pizza"] = t["vo"]["s7b"]
    t["c_priya"] = e + 12
    e = say("s8", t["c_priya"] + 4)
    e = say("s8b", e + 6)
    e = say("s9", e + 8)
    e = say("s9b", e + 10)
    t["cereal"] = t["vo"]["s9b"] + int(D["s9b"] * 0.35)
    t["c_sam"] = e + 10
    e = say("s10", t["c_sam"] + 4)
    t["freeze"] = [e + 4, e + 34]               # held breath: drumroll, no voice
    t["c_win"] = t["freeze"][1]
    e = say("s11", t["c_win"] + 2)
    e = say("s11b", e + 4)
    e = say("s12", e + 6)
    t["c_pay"] = e + 8
    e = say("s12b", t["c_pay"] + 4)
    t["c_maya2"] = e + 10
    e = say("s13", t["c_maya2"] + 4)
    t["end"] = e + 12
    say("s14" if cut == "A" else "e2", t["end"] + 8)
    t["total"] = t["end"] + (150 if cut == "A" else max(150, D["e2"] + 40))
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
K_SPEED = {"hook": 0.95, "s10": 0.95, "s14": 1.0}
K_PARTS = {}  # 10 Dec: split words sounded unnatural ("espill"); whole lines only
K_TEXT = {}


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
        elif False:
            import librosa
            full = vo.synth("Easy... easy...", KOKORO, sp)
            iv = librosa.effects.split(full, top_db=35)
            second = full[max(0, iv[-1][0] - 300): iv[-1][1] + 600]
            first = _gaps(vo.synth("Easy.", KOKORO, 1.0), vo.SR, 0.1)
            a = np.concatenate([first, np.zeros(int(0.35 * vo.SR)), second])
        tmp = Path("/private/tmp/claude-501/s/799381766779/scratchpad/vo17/k_" + i + ".wav"); tmp.parent.mkdir(parents=True, exist_ok=True)
        if tmp.exists() and i not in K_PARTS:  # reuse a line already recorded (resume after a stop)
            a = vo._read_wav(tmp)
        else:
            if i not in K_PARTS:
                a = _gaps(vo.synth(K_TEXT.get(i, t), KOKORO, sp), vo.SR, 0.45)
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
    for cut in CUTS:
        t = timeline(D, cut)
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, at in t["vo"].items():
            s0 = int(at / FPS * vo.SR)
            a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
            track[s0:s0 + len(a)] += a[: len(track) - s0]
        vo._write_wav(ROOT / f"public/vo/t17_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
        t["spans"] = [[at, at + D[i]] for i, at in sorted(t["vo"].items(), key=lambda x: x[1])]
        out[cut] = t
        print(cut, "total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")
    (ROOT / "src/reels/t17_timeline.json").write_text(json.dumps(out, indent=1))
    (ROOT / "reel-research/voice/t17_picks.json").write_text(json.dumps(picks, indent=1))


if __name__ == "__main__":
    main()
