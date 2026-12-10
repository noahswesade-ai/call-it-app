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

# id, text, exaggeration, cfg (lower cfg = slower, more dramatic), speed
LINES = [
    ("hook", "Don't... spill... it.", 0.55, 0.3, 1.0),
    ("b1", "Pregame...", 0.8, 0.4, 1.0),
    ("b2", "or grandma's eightieth?", 0.85, 0.4, 1.0),
    ("b3", "This party game causes chaos at both.", 0.75, 0.4, 1.0),
    ("s2", "Leo has never carried a drink... without spilling it.", 0.7, 0.4, 1.0),
    ("s3", "Tonight's party game? Steady hand. Leo versus Ava.", 0.7, 0.4, 1.0),
    ("s4", "And the whole room bet on Ava!", 0.85, 0.4, 1.0),
    ("s5", "Except Maya.", 0.6, 0.3, 1.0),
    ("s6", "In Underdog, back the one nobody picks... and you win triple points!", 0.8, 0.4, 1.0),
    ("s7", "And in party mode? Bet wrong... and you take three sips.", 0.75, 0.4, 1.0),
    ("s8", "Ava goes first. Easy... easy...", 0.6, 0.35, 1.0),
    ("s9", "OH NO!", 1.0, 0.4, 1.0),
    ("s10", "Now Leo just has to beat... that.", 0.6, 0.3, 1.0),
    ("s11", "Careful... careful...", 0.5, 0.3, 1.0),
    ("s12", "HE DID IT!", 1.0, 0.4, 1.0),
    ("s13", "Maya? Triple points!", 0.9, 0.4, 1.0),
    ("s14", "Everyone else? Three sips.", 0.7, 0.4, 1.0),
    ("s15", "So... who's the Leo in your group?", 0.7, 0.4, 1.0),
]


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
    t["c_leo"] = e + 16
    e = say("s10", t["c_leo"] + 24)
    e = say("s11", e + 16)
    t["freeze"] = [t["vo"]["s11"] + 8, e + 10]
    t["c_win"] = e + 26
    e = say("s12", t["c_win"] + 2)
    t["c_pay"] = e + 14
    e = say("s13", t["c_pay"] + 6)
    t["c_sips"] = e + 4
    e = say("s14", t["c_sips"] + 4)
    t["end"] = e + 12
    say("s15", t["end"] + 8)
    t["total"] = t["end"] + 150
    t["dur"] = D
    return t


def main():
    script = {"voice": f"chatterbox:{ENGINE}", "lines": [], "ref": str(ROOT / "reel-research/voice/t15_narrator_ref.wav")}
    for i, text, ex, cfg, sp in LINES:
        script["lines"].append({"id": i, "text": text, "exaggeration": ex, "cfg": cfg, "speed": sp})
    audio = vo._chatterbox_batch(script, script["lines"])
    D = {l["id"]: int(np.ceil(len(a) / vo.SR * FPS)) for l, a in zip(script["lines"], audio)}
    A = {l["id"]: a for l, a in zip(script["lines"], audio)}
    out = {}
    for cut in ("A", "B"):
        t = timeline(D, cut)
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, at in t["vo"].items():
            s = int(at / FPS * vo.SR)
            a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8  # even level per line; the mix sets loudness
            track[s:s + len(a)] += a[: len(track) - s]
        vo._write_wav(ROOT / f"public/vo/t15_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
        t["spans"] = [[at, at + D[i]] for i, at in sorted(t["vo"].items(), key=lambda x: x[1])]
        out[cut] = t
        print(cut, "total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")
    (ROOT / "src/reels/t15_timeline.json").write_text(json.dumps(out, indent=1))
    print("durations", D)


if __name__ == "__main__":
    main()
