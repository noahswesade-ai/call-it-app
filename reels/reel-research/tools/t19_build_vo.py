"""Test 19 "poker face" (12 Dec 2026, daily agent): family / game-night reel, the owner's parked "poker face vs giggler"
idea (reel-research/IDEAS.md). Variable: the OPENER (first ~5.5 s of words). Picture, music, SFX and everything after
the opener are identical.

  A · T19A-PokerFace-Story     : story hook  "He has never laughed at a joke. / Not once. / Tonight, everyone's betting on it."
  B · T19B-PokerFace-InThisGame: "In this game…" opener (owner, 7 Dec; REF_in_this_game / Test 13 with a voice this time)

One narrator (Kokoro af_heart, VOICE.md owner decision 10 Dec). Every take is checked with local Whisper.
Usage: ~/.local/reeltools/bin/python reel-research/tools/t19_build_vo.py [tmpdir]
Writes public/vo/t19_A.wav, public/vo/t19_B.wav, src/reels/t19_timeline.json, reel-research/voice/t19_picks.json.
"""
import json, os, re, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
VOICE = "kokoro:af_heart"

HOOK = {
    "A": [
        ("hA1", "He has never laughed at a joke.", "he has never laughed at a joke"),
        ("hA2", "Not once.", "not once"),
        ("hA3", "Tonight, everyone's betting on it.", "tonight everyones betting on it"),
    ],
    "B": [
        ("hB1", "In this game, you bet on which friend wins.", "in this game you bet on which friend wins"),
        ("hB2", "Back the one nobody picks…", "back the one nobody picks"),
        ("hB3", "triple points.", "triple points"),
    ],
}
SHARED = [
    ("s1n", "In Underdog, two friends go head to head.", "in underdog two friends go head to head"),
    ("s2n", "First to smile or laugh loses.", "first to smile or laugh loses"),
    ("s3a", "Leo never laughs.", "leo never laughs"),
    ("s3b", "Priya laughs at everything.", "priya laughs at everything"),
    ("s4", "Which friend wins this?", "which friend wins this"),
    ("s5", "You decide who you back.", "you decide who you back"),
    ("s6", "Everyone bets on Leo.", "everyone bets on leo"),
    ("s7", "Except Maya.", "except maya"),
    ("s8m", "A third of the vote or less? Underdog. Triple points.", "a third of the vote or less underdog triple points"),
    ("j1", "Why can't eggs tell jokes?", "why cant eggs tell jokes"),
    ("j2", "They'd crack each other up.", "theyd crack each other up"),
    ("s10", "If Priya laughs first, Maya loses.", "if priya laughs first maya loses"),
    ("s11", "Leo never laughs… until now.", "leo never laughs until now"),
    ("s12", "Priya wins! She proved them all wrong.", "priya wins she proved them all wrong"),
    ("s13", "Maya called it. Triple points!", "maya called it triple points"),
    ("s14", "Game night, or grandma's eightieth.", "game night or grandmas eightieth"),
    ("s15", "So, who in your family never laughs?", "so who in your family never laughs"),
]
SPEED = {"hA2": 0.9, "hA3": 1.0, "hB2": 1.0, "s7": 0.95, "s11": 0.95, "s10": 1.0, "s13": 1.0}
ALIAS = {"cant": "cant", "theyd": "theyd", "vs": "versus", "80th": "eightieth", "eighties": "eightieth", "everyone's": "everyones", "grandmother's": "grandmas"}


def timeline(D):
    """Every caption holds >= 1 s + 0.3 s per word from its first frame (PROOF-CHECK §3)."""
    HOLD = lambda n: int(round(30 * (1 + 0.3 * n)))
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    # HOOK: lay out both openers on their own clocks; the shared story starts when the longer one is done.
    # Each opener is ONE caption that grows line by line (like T16's h1+h2): the block holds HOLD(all words) from its
    # first frame, and the last line added still gets HOLD(its own words).
    hook_end = 0
    for cut, lines in HOOK.items():
        at, words = 3, 0
        for i, text, _ in lines:
            e = say(i, at)
            words += len(text.split())
            last = (t["vo"][i], len(text.split()))
            at = e + 9
        hook_end = max(hook_end, e + 10, 3 + HOLD(words), last[0] + HOLD(last[1]))
    t["c_room"] = hook_end
    # THE ROUND: wheel lands on Physical, the real bank card pops, then the rule in plain words
    e = say("s1n", t["c_room"] + 4)
    t["card"] = t["vo"]["s1n"] + HOLD(8)
    t["wheel"] = [t["c_room"], t["card"] + 4]
    e = say("s2n", max(e + 4, t["card"] + 6))
    t["c_face"] = max(e + 6, t["vo"]["s2n"] + HOLD(6), t["card"] + HOLD(11))   # the card itself needs its 11 words
    # FACE-OFF: one caption, two voice lines
    e = say("s3a", t["c_face"] + 6)
    e = say("s3b", e + 8)
    t["c_call"] = max(e + 8, t["vo"]["s3a"] + HOLD(7))
    # THE BACKING BEAT (owner's 5 steps)
    e = say("s4", t["c_call"] + 4)
    e = say("s5", max(e + 4, t["vo"]["s4"] + HOLD(4)))
    t["pause"] = [e + 2, e + 32]
    t["c_bets"] = max(e + 32, t["vo"]["s5"] + HOLD(5))
    e = say("s6", t["c_bets"] + 2)
    t["bets"] = [t["vo"]["s6"] + 4 + k * 12 for k in range(3)]
    t["hover"] = max(t["bets"][2] + 10, t["vo"]["s6"] + HOLD(4))
    e = say("s7", t["hover"] + 2)
    t["land"] = e + 14
    t["c_rule"] = max(t["land"] + 20, t["vo"]["s7"] + HOLD(2))
    e = say("s8m", t["c_rule"] + 24)
    t["alert"] = t["vo"]["s8m"] + int(D["s8m"] * 0.72)
    t["c_duel"] = max(e + 14, t["vo"]["s8m"] + HOLD(10))
    # THE STARE-DOWN: Sam's joke (two bubbles, no voice), Priya wobbles
    # Sam's worst joke, read by the narrator word for word with the bubbles (VO = on-screen words)
    e = say("j1", t["c_duel"] + 10)
    t["joke"] = [t["vo"]["j1"], 0]
    e = say("j2", max(e + 10, t["vo"]["j1"] + HOLD(5)))
    t["joke"][1] = t["vo"]["j2"]
    t["wobble"] = t["joke"][1] + 10                       # Priya's lips twitch on the punchline
    t["c_freeze"] = max(e + 10, t["vo"]["j2"] + HOLD(5))
    # MINI-CLIMAX 1: freeze on Priya about to crack, stakes spelled out
    e = say("s10", t["c_freeze"] + 6)
    t["c_crack"] = max(e + 14, t["vo"]["s10"] + HOLD(6))
    # MINI-CLIMAX 2 (reversal): Leo snorts. Hook callback: the same close-up, now cracking
    t["snort"] = t["c_crack"] + 26                      # the hook's stone face held ~0.9 s before he cracks
    t["buzz"] = t["snort"] + 16
    e = say("s11", t["buzz"] + 14)
    t["c_win"] = max(e + 8, t["vo"]["s11"] + HOLD(5))
    e = say("s12", t["c_win"] + 4)
    t["c_pay"] = max(e + 6, t["vo"]["s12"] + HOLD(7))
    e = say("s13", t["c_pay"] + 4)
    t["c_fam"] = max(e + 6, t["vo"]["s13"] + HOLD(5))
    e = say("s14", t["c_fam"] + 4)
    t["end"] = max(e + 6, t["vo"]["s14"] + HOLD(5))
    say("s15", t["end"] + 8)
    t["total"] = t["end"] + 135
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
    norm = lambda x: [ALIAS.get(w, w) for w in re.sub(r"[^a-z0-9' ]", "", x.lower().replace(",", " ").replace("-", " ")).replace("'", "").split()]
    tmpdir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/t19_vo")
    tmpdir.mkdir(parents=True, exist_ok=True)
    A, D, picks = {}, {}, {}
    for i, text, want in HOOK["A"] + HOOK["B"] + SHARED:
        p = tmpdir / f"{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        else:
            a = _gaps(vo.synth(text, VOICE, SPEED.get(i, 1.05)), vo.SR, 0.4)
            vo._write_wav(p, a)
        heard = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"].strip()
        A[i] = a
        D[i] = int(np.ceil(len(a) / vo.SR * FPS))
        picks[i] = {"heard": heard, "match": norm(heard) == want.split(), "sec": round(len(a) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    t = timeline(D)
    t["spans"] = {c: sorted([[t["vo"][i], t["vo"][i] + D[i]] for i, _, _ in HOOK[c] + SHARED]) for c in HOOK}
    for cut in HOOK:
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, _, _ in HOOK[cut] + SHARED:
            s0 = int(t["vo"][i] / FPS * vo.SR)
            a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
            track[s0:s0 + len(a)] += a[: len(track) - s0]
        vo._write_wav(ROOT / f"public/vo/t19_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / "src/reels/t19_timeline.json").write_text(json.dumps(t, indent=1))
    (ROOT / "reel-research/voice/t19_picks.json").write_text(json.dumps(picks, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s; story starts", t["c_room"])
    print("MISMATCHES:", [i for i in picks if not picks[i]["match"]])


if __name__ == "__main__":
    main()
