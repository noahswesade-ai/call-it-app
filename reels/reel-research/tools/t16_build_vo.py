"""Test 16 "cold pizza" (11 Dec 2026, daily agent): synthesise every voice line in BOTH narrator voices, then lay out
ONE timeline from the longer take of each line, so the two cuts differ only in the voice (the tested variable).

  A · T16A-ColdPizza-Her : Kokoro af_heart (female, the default narrator)
  B · T16B-ColdPizza-Him : Kokoro am_michael (male; VOICE.md names it as the test alternative)

Usage: ~/.local/reeltools/bin/python reel-research/tools/t16_build_vo.py
Writes public/vo/t16_A.wav, public/vo/t16_B.wav, src/reels/t16_timeline.json, reel-research/voice/t16_picks.json.
Voice rules (VOICE.md, owner 10 Dec): one even Kokoro delivery, no acted engines, no one-word questions.
Every take is checked with local Whisper against the script.
"""
import json, os, re, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
VOICES = {"A": "kokoro:af_heart", "B": "kokoro:am_michael"}

# id, text, words Whisper must hear
LINES = [  # v3 (11 Dec): cut to ~50 s (owner likes 40-45 s; the reading-time holds set the floor)
    ("h1", "Five seconds.", "five seconds"),
    ("h2", "Name a breakfast food.", "name a breakfast food"),
    ("h3", "He eats breakfast every single day.", "he eats breakfast every single day"),
    ("s1n", "In Underdog, two friends go head to head.", "in underdog two friends go head to head"),
    ("s2n", "Stall for five seconds, and you lose.", "stall for five seconds and you lose"),
    ("s3m", "This round, Sam versus Priya.", "this round sam versus priya"),
    ("s4", "Which friend wins this?", "which friend wins this"),
    ("s5", "You decide who you back.", "you decide who you back"),
    ("s6", "Everyone bets on Sam.", "everyone bets on sam"),
    ("s7", "Except Leo.", "except leo"),
    ("s8m", "A third of the vote or less? Underdog. Triple points.", "a third of the vote or less underdog triple points"),
    ("s13m", "Sam's turn. If he blanks, Leo scores triple points.", "sams turn if he blanks leo scores triple points"),
    ("s16m", "Priya wins! She proved them all wrong.", "priya wins she proved them all wrong"),
    ("s18m", "Leo called it. Triple points!", "leo called it triple points"),
    ("s21n", "Game night, or grandma's eightieth.", "game night or grandmas eightieth"),
    ("s22", "So, does cold pizza count?", "so does cold pizza count"),
]
SPEED = {"s6": 0.95, "h1": 0.95, "h3": 1.0, "s7": 0.95, "s15": 1.0, "s16": 1.0, "s19": 0.95}
# Whisper spellings that are the same words
ALIAS = {"vs": "versus", "shes": "she", "4": "four", "80th": "eightieth", "eighties": "eightieth", "5": "five"}


def timeline(D):
    """Every caption gets >= 1 s + 0.3 s per word from its first frame (PROOF-CHECK §3): HOLD(n) frames."""
    HOLD = lambda n: int(round(30 * (1 + 0.3 * n)))
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    # HOOK. One caption carries h1+h2 ("5 seconds: name a breakfast food."), so h3 waits for that 6-word hold
    e = say("h1", 3)
    e = say("h2", e + 10)
    e = say("h3", max(e + 12, 3 + HOLD(6)))
    t["hook_freeze"] = e + 8
    t["c_room"] = max(e + 20, t["vo"]["h3"] + HOLD(6))
    # THE ROUND: wheel spins + lands under s1n (A0b), the real card pops, then the real Turns rule
    e = say("s1n", t["c_room"] + 4)
    t["card"] = t["vo"]["s1n"] + HOLD(8)               # the s1n caption holds its 8 words, then the card replaces it
    t["wheel"] = [t["c_room"], t["card"] + 4]
    e = say("s2n", max(e + 4, t["card"] + 6))
    t["c_face"] = max(e + 6, t["vo"]["s2n"] + HOLD(7))
    e = say("s3m", t["c_face"] + 4)
    t["c_call"] = max(e + 6, t["vo"]["s3m"] + HOLD(5))
    e = say("s4", t["c_call"] + 4)
    e = say("s5", max(e + 4, t["vo"]["s4"] + HOLD(4)))
    t["pause"] = [e + 2, e + 32]                        # D1: the viewer picks a side (3·2·1 pulse)
    t["c_bets"] = max(e + 32, t["vo"]["s5"] + HOLD(5))
    e = say("s6", t["c_bets"] + 2)
    t["bets"] = [t["vo"]["s6"] + 4 + k * 12 for k in range(3)]
    t["hover"] = max(t["bets"][2] + 10, t["vo"]["s6"] + HOLD(4))
    e = say("s7", t["hover"] + 2)
    t["land"] = e + 14
    t["c_rule"] = max(t["land"] + 20, t["vo"]["s7"] + HOLD(2))
    e = say("s8m", t["c_rule"] + 24)                    # the app's who-backs-who reveal plays first
    t["alert"] = t["vo"]["s8m"] + int(D["s8m"] * 0.72)  # UNDERDOG takeover lands on "triple points"
    t["c_duel"] = max(e + 14, t["vo"]["s8m"] + HOLD(10))
    t["answers"] = [t["c_duel"] + 8 + k * HOLD(1) for k in range(2)]   # Sam: Eggs! / Priya: Shakshuka. (rimshot)
    t["c_turn"] = t["answers"][1] + HOLD(1) + 8
    e = say("s13m", t["c_turn"] + 4)
    t["freeze"] = [max(e + 6, t["vo"]["s13m"] + HOLD(9)), 0]
    t["freeze"][1] = t["freeze"][0] + 30                # a held breath on "1"
    t["pizza"] = t["freeze"][1]
    t["buzz"] = t["pizza"] + HOLD(2)                    # "...COLD PIZZA?!" stays to the cut
    t["c_win"] = t["buzz"] + 36                         # buzzer + ❌: no words needed
    e = say("s16m", t["c_win"] + 4)
    t["c_pay"] = max(e + 6, t["vo"]["s16m"] + HOLD(7))
    e = say("s18m", t["c_pay"] + 4)
    t["c_fam"] = max(e + 6, t["vo"]["s18m"] + HOLD(5))
    e = say("s21n", t["c_fam"] + 4)
    t["end"] = max(e + 6, t["vo"]["s21n"] + HOLD(5))
    say("s22", t["end"] + 8)
    t["total"] = t["end"] + 135                         # end card 4.5 s
    t["dur"] = D
    return t


def _gaps(a, sr, cap=0.45):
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
    import mlx_whisper
    norm = lambda x: [ALIAS.get(w, w) for w in re.sub(r"[^a-z0-9 ]", "", x.lower().replace("'", "").replace(",", " ").replace("-", " ")).split()]
    tmpdir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/t16_vo")
    tmpdir.mkdir(parents=True, exist_ok=True)
    pk = ROOT / "reel-research/voice/t16_picks.json"
    old = json.loads(pk.read_text()) if pk.exists() else {}
    A = {c: {} for c in VOICES}
    picks = {c: {} for c in VOICES}
    D = {}
    for cut, voice in VOICES.items():
        for i, text, want in LINES:
            p = tmpdir / f"{cut}_{i}.wav"
            if p.exists():  # re-layout from takes already made (same text, same voice)
                a = vo._read_wav(p)
            else:
                a = _gaps(vo.synth(text, voice, SPEED.get(i, 1.05)), vo.SR, 0.4)
                vo._write_wav(p, a)
            if os.environ.get("RELAYOUT") and i in old.get(cut, {}):
                heard = old[cut][i]["heard"]  # same take as last run: keep its speech-to-text check
            else:
                heard = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"].strip()
            A[cut][i] = a
            D[i] = max(D.get(i, 0), int(np.ceil(len(a) / vo.SR * FPS)))
            picks[cut][i] = {"heard": heard, "match": norm(heard) == want.split(), "sec": round(len(a) / vo.SR, 2)}
            print(cut, i, picks[cut][i], flush=True)
    t = timeline(D)
    t["spans"] = [[at, at + D[i]] for i, at in sorted(t["vo"].items(), key=lambda x: x[1])]
    for cut in VOICES:
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, at in t["vo"].items():
            s0 = int(at / FPS * vo.SR)
            a = A[cut][i] / max(1e-6, np.abs(A[cut][i]).max()) * 0.8
            track[s0:s0 + len(a)] += a[: len(track) - s0]
        vo._write_wav(ROOT / f"public/vo/t16_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / "src/reels/t16_timeline.json").write_text(json.dumps(t, indent=1))
    (ROOT / "reel-research/voice/t16_picks.json").write_text(json.dumps(picks, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")
    bad = [(c, i) for c in picks for i in picks[c] if not picks[c][i]["match"]]
    print("MISMATCHES:", bad)


if __name__ == "__main__":
    main()
