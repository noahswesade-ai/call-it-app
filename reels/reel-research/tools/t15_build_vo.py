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

# v2 (owner, 10 Dec): Qwen3-TTS CustomVoice "ryan" acted per line; 3 takes each, best picked by vo_score logic
# (speech-to-text must give back the script; then the most pitch movement; questions must rise).
# id, text, acting instruction, words speech-to-text must hear
LINES = [
    ("hook", "Don't... spill... it.", "A tense, breathy whisper, very quiet and slow, like holding your breath in a scary movie.", "dont spill it"),
    ("b1", "Pregame...", "Excited and loud, like hyping up a party, stretching the word.", "pregame"),
    ("b2", "or grandma's eightieth?", "Amused and playful, the question rising, holding back a laugh.", "or grandmas eightieth"),
    ("b3", "This party game causes chaos at both.", "Mischievous and grinning, a confident tease.", "this party game causes chaos at both"),
    ("s2", "Leo has never carried a drink... without spilling it.", "A storyteller roasting a friend, dry and funny, slowing down at the end.", "leo has never carried a drink without spilling it"),
    ("s3", "Tonight's party game? Steady hand. Leo versus Ava.", "Building excitement like a sports announcer introducing a showdown.", "tonights party game steady hand leo versus ava"),
    ("s4", "And the whole room bet on Ava!", "Loud and amused, the punchline of a story.", "and the whole room bet on ava"),
    ("s5", "Except Maya.", "Sly and conspiratorial, quiet, like revealing a secret.", "except maya"),
    ("s6", "In Underdog, back the one nobody picks... and you win triple points!", "Enthusiastic and clear, slowing for the last two words.", "in underdog back the one nobody picks and you win triple points"),
    ("s7", "And in party mode? Bet wrong... and you take three sips.", "Playful and cheeky, the question rising, then a teasing warning.", "and in party mode bet wrong and you take three sips"),
    ("s8", "Ava goes first. Easy... easy...", "Relaxed and confident at first, then slow and tense.", "ava goes first easy easy"),
    ("s9", "Oh no!", "A sudden shocked shout, loud and high, genuinely horrified.", "oh no"),
    ("s10a", "Now Leo just has to beat...", "Tense and slow, the voice trailing off and hanging on the last word, suspense.", "now leo just has to beat"),
    ("s10b", "that.", "One short, heavy, dramatic word, low and ominous.", "that"),
    ("s11", "Careful... careful...", "A nervous whisper, holding your breath.", "careful careful"),
    ("s12", "He did it!", "Screaming with joy and disbelief, like a fan whose team just scored.", "he did it"),
    ("s13a", "Maya?", "Asking a teasing question with a strongly rising pitch.", "maya"),
    ("s13b", "Triple points!", "Triumphant and loud, celebrating.", "triple points"),
    ("s14", "Everyone else? Three sips.", "A rising teasing question, then a deadpan, cheeky answer.", "everyone else three sips"),
    ("s15", "So... who's the Leo in your group?", "Warm and curious, asking the audience directly, rising at the end.", "so whos the leo in your group"),
]
TAKES = 3
FORCE = {"hook": 4, "s7": 2, "s10b": 4}            # take 3 cut to its three whispered words with 0.4–0.5 s gaps (hook_4; owner wanted that cadence)
TEMPO = {"s6": 1.3, "s7": 1.25, "s2": 1.08, "s4": 1.15, "s8": 1.3, "s14": 1.1, "s3": 1.08}  # keep the reel near 45 s without rushing the acted lines
GAP = {"hook": 0.42}           # max silence between words inside a take, per line (default 0.45 s)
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


def main():
    import subprocess, tempfile, re, librosa, mlx_whisper
    import os
    cached = os.environ.get("T15_TAKES")
    d = Path(cached) if cached else Path(tempfile.mkdtemp())
    job = {"model": "mlx-community/Qwen3-TTS-12Hz-0.6B-CustomVoice-bf16", "speaker": "ryan",
           "lines": [{"text": t, "instruct": ins, "out": str(d / f"{i}_{k}.wav"), "seed": k} for i, t, ins, _ in LINES for k in range(1, TAKES + 1)]}
    (d / "job.json").write_text(json.dumps(job))
    if not cached:
        subprocess.run([str(vo.VS_PY), str(Path(__file__).with_name("qwen_batch.py")), str(d / "job.json")], check=True)
    norm = lambda x: re.sub(r"[^a-z ]", "", x.lower().replace("'", "")).split()
    A, D, picks = {}, {}, {}
    for i, t, ins, want in LINES:
        best = None
        for k in ([FORCE[i]] if i in FORCE else range(1, TAKES + 1)):
            src = d / f"{i}_{k}.wav"
            if i in TEMPO:
                tmp = d / f"{i}_{k}_t.wav"
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", f"atempo={TEMPO[i]}", str(tmp)], check=True)
                src = tmp
            a = _gaps(vo._read_wav(src), vo.SR, GAP.get(i, 0.45))
            heard = mlx_whisper.transcribe(str(d / f"{i}_{k}.wav"), path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"]
            y = librosa.resample(a, orig_sr=vo.SR, target_sr=22050)
            f0, _, _ = librosa.pyin(y, fmin=70, fmax=600, sr=22050)
            v = f0[~np.isnan(f0)]
            st = 12 * np.log2(v / np.median(v)) if len(v) > 3 else np.zeros(1)
            tail = st[int(len(st) * 0.6):]
            rise = float(tail[-3:].mean() - tail[:3].mean()) if len(tail) > 6 else 0.0
            ok = norm(heard) == want.split()
            score = (100 if ok else 0) + float(np.std(st)) + (rise if i in QUESTION else 0) - max(0, len(a) / vo.SR - 1.6 * len(want.split()) / 2.5 - 1.0) * 3
            if best is None or score > best[0]:
                best = (score, k, a, heard.strip(), ok, rise)
        A[i] = best[2]; D[i] = int(np.ceil(len(best[2]) / vo.SR * FPS))
        picks[i] = {"take": best[1], "heard": best[3], "match": best[4], "rise": round(best[5], 1), "sec": round(len(best[2]) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    out = {}
    for cut in ("A", "B"):
        t = timeline(D, cut)
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, at in t["vo"].items():
            s0 = int(at / FPS * vo.SR)
            a = A[i] / max(1e-6, np.abs(A[i]).max()) * (0.72 if i in ("hook", "s11") else 0.8)
            track[s0:s0 + len(a)] += a[: len(track) - s0]
        vo._write_wav(ROOT / f"public/vo/t15_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
        t["spans"] = [[at, at + D[i]] for i, at in sorted(t["vo"].items(), key=lambda x: x[1])]
        out[cut] = t
        print(cut, "total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")
    (ROOT / "src/reels/t15_timeline.json").write_text(json.dumps(out, indent=1))
    (ROOT / "reel-research/voice/t15_v2_picks.json").write_text(json.dumps(picks, indent=1))


if __name__ == "__main__":
    main()
