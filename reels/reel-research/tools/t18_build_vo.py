"""Test 18 "text your ex" voice-over (Kokoro af_heart): three hooks, one shared story. Writes public/vo/t18_{A,B,C}.wav + src/reels/t18_timeline.json."""
"""Test 17 "who knows Sam?" (11 Dec 2026, hook-first rebuild of Test 13): synthesise the expressive voice lines ONCE, then lay out both cuts'
timelines from the real line lengths, so every cut, caption and sound effect lands on the voice.

Usage: ~/.local/reeltools/bin/python t15_build_vo.py [turbo|full]
Writes public/vo/t18_<cut>.wav and src/reels/t18_timeline.json.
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
LINES = [  # Test 18 "text your ex": party (Party mode 18+, sips); 3 hooks, identical after the hook
    ("hookA", "Text your ex, hey. First reply wins.", N, "text your ex hey first reply wins"),
    ("hookC", "We made two friends text their ex.", N, "we made two friends text their ex"),
    ("s2", "This is a real challenge in Underdog, the party game where you bet on your friends.", N, "this is a real challenge in underdog the party game where you bet on your friends"),
    ("s3", "Each round, two players go head to head. Tonight, Maya versus Leo.", N, "each round two players go head to head tonight maya versus leo"),
    ("s3b", "Maya got dumped two weeks ago. Her ex still texts her every weekend.", N, "maya got dumped two weeks ago her ex still texts her every weekend"),
    ("s3c", "Leo hasn't spoken to his ex in two years.", N, "leo hasnt spoken to his ex in two years"),
    ("s4", "So the whole room bets on Maya.", N, "so the whole room bets on maya"),
    ("s5", "Except Ava. She backs the underdog.", N, "except ava she backs the underdog"),
    ("s6", "Back the one nobody picks, and you win triple points.", N, "back the one nobody picks and you win triple points"),
    ("s6b", "And in Party mode, if Leo wins, everyone who bet on Maya drinks three sips.", N, "and in party mode if leo wins everyone who bet on maya drinks three sips"),
    ("s7", "Both of them send it.", N, "both of them send it"),
    ("s7b", "Hey.", N, "hey"),
    ("s8", "Nothing...", N, "nothing"),
    ("s8b", "Then, Maya's phone. She's typing...", N, "then mayas phone shes typing"),
    ("s9", "And she stopped.", N, "and she stopped"),
    ("s10", "And then...", N, "and then"),
    ("s11", "Leo's phone!", N, "leos phone"),
    ("s11b", "Hey, stranger.", N, "hey stranger"),
    ("s12", "Two years of silence, and he proved them all wrong.", N, "two years of silence and he proved them all wrong"),
    ("s12b", "Ava called it. Triple points!", N, "ava called it triple points"),
    ("s12c", "And everyone who bet on Maya? Three sips each.", N, "and everyone who bet on maya three sips each"),
    ("s13", "Maya? Still waiting.", N, "maya still waiting"),
    ("s14", "Who in your group would get a reply first? Tag them.", N, "who in your group would get a reply first tag them"),
    # Cut B v3 (owner OK 12 Dec): "In this game..." walkthrough modelled on Insight (5.6-12.2M) + NextRound party hits.
    # Spicy is a moment, never the theme (owner, 12 Dec): the voice never says "spicy".
    ("b1", "In this game, you bet on your friends.", N, "in this game you bet on your friends"),
    ("b2", "Every round, two of them face off in a challenge.", N, "every round two of them face off in a challenge"),
    ("b3", "It could be a quiz question, a physical duel, a party dare...", N, "it could be a quiz question a physical duel a party dare"),
    ("b4", "Like, hold an ice cube in your open palm. First to drop it loses.", N, "like hold an ice cube in your open palm first to drop it loses"),
    ("b5", "Tonight, Maya and Leo got this one.", N, "tonight maya and leo got this one"),
    ("b7", "Maya's ex still texts her every weekend.", N, "mayas ex still texts her every weekend"),
    ("b9", "Think about it... who would you bet on?", N, "think about it who would you bet on"),
    ("b11", "And here's where it gets dangerous.", N, "and heres where it gets dangerous"),
    ("b12", "If a third of the room or less backs you, you're the underdog, and your backers win triple points.", N, "if a third of the room or less backs you youre the underdog and your backers win triple points"),
    ("b13", "And in Party mode, everyone who bet wrong... sips.", N, "and in party mode everyone who bet wrong sips"),
    ("b15", "Ava gets triple points.", N, "ava gets triple points"),
    ("b16", "Everyone else? Three sips each.", N, "everyone else three sips each"),
    ("b17", "Every round, a new challenge, and a new chance to prove your friends wrong.", N, "every round a new challenge and a new chance to prove your friends wrong"),
    ("b18", "This game is called Underdog, free on the App Store and Google Play.", N, "this game is called underdog free on the app store and google play"),
]
TAKES = 3
FORCE = {}
TEMPO = {}
GAP = {}
QUESTION = set()
CUTS = ("A", "B", "C")


def timeline(D, cut):
    if cut == "B":
        return timeline_b(D)
    """D = frames per line. The cuts differ ONLY in the hook line (hookA/B/C); c_intro is the same for all."""
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    say("hook" + cut, 10)
    t["c_intro"] = max(120, 10 + max(D["hookA"], D["hookC"]) + 30)
    t["wheel"] = [t["c_intro"], t["c_intro"] + 66]
    t["card"] = t["c_intro"] + 62
    e = say("s2", t["c_intro"] + 4)
    t["c_duel"] = max(e, t["card"] + 40) + 6
    e = say("s3", t["c_duel"] + 4)
    e = say("s3b", e + 8)
    e = say("s3c", e + 8)
    t["c_bets"] = e + 8
    e = say("s4", t["c_bets"] + 4)
    t["bets"] = [t["vo"]["s4"] + D["s4"] // 3 + k * 6 for k in range(3)]
    t["c_ava"] = e + 8
    e = say("s5", t["c_ava"] + 4)
    t["ava_bet"] = e - 2
    t["c_reveal"] = e + 12
    e = say("s6", t["c_reveal"] + 70)          # the room's bets appear first, then the line
    t["alert"] = t["vo"]["s6"] + int(D["s6"] * 0.3)
    e = say("s6b", e + 8)
    t["c_send"] = e + 10
    e = say("s7", t["c_send"] + 4)
    e = say("s7b", e + 6)
    t["sent"] = t["vo"]["s7b"]
    t["c_wait"] = e + 14
    e = say("s8", t["c_wait"] + 20)
    e = say("s8b", e + 16)
    t["typing"] = [t["vo"]["s8b"] + D["s8b"] // 2, 0]
    e = say("s9", e + 24)
    t["typing"][1] = t["vo"]["s9"]
    e = say("s10", e + 14)
    t["freeze"] = [e + 4, e + 34]
    t["c_win"] = t["freeze"][1]
    e = say("s11", t["c_win"] + 2)
    t["buzz"] = t["c_win"]
    e = say("s11b", e + 4)
    t["c_party"] = e + 10
    e = say("s12", t["c_party"] + 4)
    t["c_pay"] = e + 8
    e = say("s12b", t["c_pay"] + 4)
    t["c_sips"] = e + 8
    e = say("s12c", t["c_sips"] + 4)
    t["c_maya2"] = e + 10
    e = say("s13", t["c_maya2"] + 4)
    t["end"] = e + 16
    say("s14", t["end"] + 8)
    t["total"] = t["end"] + 150
    t["dur"] = D
    return t


def timeline_b(D):
    """Cut B: the "In this game..." walkthrough (its own order; reuses the story's suspense lines s7-s11b, s3c, s4, s5, s12)."""
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    e = say("b1", 8)
    t["bets0"] = [t["vo"]["b1"] + int(D["b1"] * 0.55) + k * 7 for k in range(3)]
    t["c_round"] = e + 8
    e = say("b2", t["c_round"] + 2)
    t["c_quiz"] = e + 8
    b3 = say("b3", t["c_quiz"] + 2)
    t["c_phys"] = t["c_quiz"] + int(D["b3"] * 0.36)
    t["c_dare"] = t["c_quiz"] + int(D["b3"] * 0.68)
    t["c_ice"] = b3 + 6
    e = say("b4", t["c_ice"] + 2)
    t["c_tonight"] = e + 10
    e = say("b5", t["c_tonight"] + 2)
    t["card"] = e + 2
    e = say("hookA", e + 8)
    t["c_duel"] = e + 14
    e = say("b7", t["c_duel"] + 4)
    e = say("s3c", e + 8)
    t["c_think"] = e + 10
    e = say("b9", t["c_think"] + 2)
    t["c_bets"] = e + 30                      # 1 s for the viewer to pick (NextRound "Think about it")
    e = say("s4", t["c_bets"] + 4)
    t["bets"] = [t["vo"]["s4"] + D["s4"] // 3 + k * 6 for k in range(3)]
    t["c_ava"] = e + 8
    e = say("s5", t["c_ava"] + 4)
    t["ava_bet"] = e - 2
    t["c_reveal"] = e + 12
    e = say("b11", t["c_reveal"] + 40)
    e = say("b12", e + 8)
    t["alert"] = t["vo"]["b12"] + int(D["b12"] * 0.45)
    e = say("b13", e + 10)
    t["c_send"] = e + 10
    e = say("s7", t["c_send"] + 4)
    e = say("s7b", e + 6)
    t["sent"] = t["vo"]["s7b"]
    t["c_wait"] = e + 14
    e = say("s8", t["c_wait"] + 20)
    e = say("s8b", e + 16)
    t["typing"] = [t["vo"]["s8b"] + D["s8b"] // 2, 0]
    e = say("s9", e + 24)
    t["typing"][1] = t["vo"]["s9"]
    e = say("s10", e + 14)
    t["freeze"] = [e + 4, e + 34]
    t["c_win"] = t["freeze"][1]
    t["buzz"] = t["c_win"]
    e = say("s11", t["c_win"] + 2)
    e = say("s11b", e + 4)
    t["c_party"] = e + 10
    e = say("s12", t["c_party"] + 4)
    t["c_pay"] = e + 8
    e = say("b15", t["c_pay"] + 4)
    t["c_sips"] = e + 8
    e = say("b16", t["c_sips"] + 4)
    t["c_close"] = e + 10
    e = say("b17", t["c_close"] + 4)
    t["end"] = e + 10
    e = say("b18", t["end"] + 6)
    t["total"] = max(t["end"] + 150, e + 50)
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
K_SPEED = {"hookA": 0.95, "b1": 0.95, "b9": 0.95, "hookC": 0.95, "s8": 0.9, "s10": 0.95, "s14": 1.0}
K_PARTS = {}  # 10 Dec: split words sounded unnatural ("espill"); whole lines only
K_TEXT = {"hookA": "Text your ex. Hey! First reply wins.", "s6b": "And in Party mode, if Lee-oh wins, everyone who bet on Maya drinks three sips."}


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
        tmp = Path("/private/tmp/claude-501/s/799381766779/scratchpad/vo18/k_" + i + ".wav"); tmp.parent.mkdir(parents=True, exist_ok=True)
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
        vo._write_wav(ROOT / f"public/vo/t18_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
        t["spans"] = [[at, at + D[i]] for i, at in sorted(t["vo"].items(), key=lambda x: x[1])]
        out[cut] = t
        print(cut, "total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")
    (ROOT / "src/reels/t18_timeline.json").write_text(json.dumps(out, indent=1))
    (ROOT / "reel-research/voice/t18_picks.json").write_text(json.dumps(picks, indent=1))


if __name__ == "__main__":
    main()
