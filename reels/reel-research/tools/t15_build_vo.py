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
LINES = [  # v5 (owner, 10 Dec): stakes spelled out at every key moment; "prove them all wrong"; natural, fluid read
    ("hook", "Don't spill it.", N, "dont spill it"),
    ("hookC", "If he spills this, everyone who bet on him drinks.", N, "if he spills this everyone who bet on him drinks"),
    ("b1", "Pregame...", N, "pregame"),
    ("b2", "or grandma's eightieth?", N, "or grandmas eightieth"),
    ("b3", "This party game causes chaos at both.", N, "this party game causes chaos at both"),
    ("s2", "Leo has never carried a drink without spilling it.", N, "leo has never carried a drink without spilling it"),
    ("s3", "Each round, two players go head to head.", N, "each round two players go head to head"),
    ("s3b", "This round, it's Leo versus Ava.", N, "this round its leo versus ava"),
    ("s4", "So the whole room bets against him.", N, "so the whole room bets against him"),
    ("s5", "Except Maya. She backs the underdog.", N, "except maya she backs the underdog"),
    ("s6a", "In Underdog, you bet on your friends, and picking right matters.", N, "in underdog you bet on your friends and picking right matters"),
    ("s6", "Back the one nobody picks, and you win triple points.", N, "back the one nobody picks and you win triple points"),
    ("s7", "And in party mode, bet wrong and you take three sips.", N, "and in party mode bet wrong and you take three sips"),
    ("s8", "Ava goes first.", N, "ava goes first"),
    ("s8b", "Easy... easy...", N, "easy easy"),
    ("s9", "Oh no!", N, "oh no"),
    ("s9b", "And she was the favourite!", N, "and she was the favourite"),
    ("s10", "Now it's Leo's turn.", N, "now its leos turn"),
    ("s10u", "The underdog steps up, and only Maya believes in him.", N, "the underdog steps up and only maya believes in him"),
    ("s11", "If he doesn't spill, everyone who bet against him drinks.", N, "if he doesnt spill everyone who bet against him drinks"),
    ("s11q", "Can he prove them all wrong?", N, "can he prove them all wrong"),
    ("s12", "He did it!", N, "he did it"),
    ("s12b", "He proved them all wrong!", N, "he proved them all wrong"),
    ("s13a", "Maya called it.", N, "maya called it"),
    ("s13b", "Triple points!", N, "triple points"),
    ("s14", "And everyone who bet against him? Three sips.", N, "and everyone who bet against him three sips"),
    ("s15", "So, who's the underdog in your group?", N, "so whos the underdog in your group"),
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
    elif cut == "C":                             # same cup picture as A; the hook states the stakes instead of a command
        e = say("hookC", 12)
        t["c_carry"] = max(120, e + 10)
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
    e = say("s3", t["c_room"] + 4)       # the in-game wheel spins + lands + question card pops UNDER this line (owner 10 Dec)
    t["wheel"] = [t["c_room"], t["c_room"] + 72]
    t["card"] = t["c_room"] + 68
    e = say("s3b", max(e + 8, t["card"] + 10))
    e = say("s4", e + 8)
    t["bets"] = [t["vo"]["s4"] + D["s4"] // 2 + k * 6 for k in range(3)]
    t["c_maya"] = e + 8
    e = say("s5", t["c_maya"] + 4)
    t["maya_bet"] = e - 2
    t["c_rule"] = e + 14
    e = say("s6a", t["c_rule"] + 6)          # over the real bet screen
    t["c_reveal"] = e + 4                     # the app's bets reveal + UNDERDOG takeover, rebuilt from the app code
    e = say("s6", t["c_reveal"] + 8)
    t["alert"] = t["vo"]["s6"] + int(D["s6"] * 0.7)   # takeover lands on "triple points", after the 33% callout has been seen
    t["c_party"] = e + 6
    e = say("s7", t["c_party"] + 6)
    t["c_ava"] = e + 6
    e = say("s8", t["c_ava"] + 6)
    e = say("s8b", e + 10)
    t["wobble"] = [t["vo"]["s8b"], e + 22]      # ~0.7 s of silent wobble after "easy… easy…", then the spill
    t["c_spill"] = e + 22
    e = say("s9", t["c_spill"] + 2)
    e = say("s9b", e + 4)
    t["c_turn"] = e + 14                          # "Now it's Leo's turn." on its own shot
    e = say("s10", t["c_turn"] + 4)
    e = say("s10u", e + 8)
    t["c_leo"] = e + 8                            # the shaking cup, now WITH stakes
    e = say("s11", t["c_leo"] + 12)
    e = say("s11q", e + 12)
    t["freeze"] = [e + 16, e + 50]                # a held breath: freeze, heartbeat, no voice
    t["c_win"] = t["freeze"][1] + 8
    e = say("s12", t["c_win"] + 2)
    e = say("s12b", e + 4)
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
K_SPEED = {"hook": 0.95, "s8b": 0.9, "s11q": 1.0, "s15": 1.0}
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
        elif i == "s8b":
            import librosa
            full = vo.synth("Easy... easy...", KOKORO, sp)
            iv = librosa.effects.split(full, top_db=35)
            second = full[max(0, iv[-1][0] - 300): iv[-1][1] + 600]
            first = _gaps(vo.synth("Easy.", KOKORO, 1.0), vo.SR, 0.1)
            a = np.concatenate([first, np.zeros(int(0.35 * vo.SR)), second])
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
    for cut in ("A", "B", "C"):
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
