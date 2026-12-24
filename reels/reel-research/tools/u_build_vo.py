"""Competitor-replica reels U1–U4 (24 Dec 2026, research/competitors/deep-2026-12/TOP4_UNDERDOG_REPLICAS.md).
Calm deep male narrator (Kokoro am_michael, as the four originals), pauses only at the structural seams.

Usage: ~/.local/reeltools/bin/python reel-research/tools/u_build_vo.py <tmpdir> <U1|U2|U3|U4>
Writes public/vo/u_<cut>.wav and src/reels/u<cut>_timeline.json (line starts in frames + Whisper word timings).
Owner rules kept: betting on friends said in the first 5 s, "points or sips" early, bank prompts word for word
(the VO reads "=" as "equals"), the name + both stores at the end.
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
    # Spec 3: copy of the 951K "In this party game, everyone gets a secret mission"
    "U3": [
        ("u1", "In this party game, everyone bets on which friend will win.", 2, 1.05),
        ("u1b", "For points… or sips.", 4, 1.0),
        ("u2", "Like: who can say “toy boat” five times fast, after a sip of their drink.", 6, 1.05),
        ("u3", "You bet on your phone like normal. But if a third of the room or less backs someone…", 8, 1.08),
        ("u4", "they're the underdog.", 2, 1.0),
        ("u5", "Underdog wins? Triple points, for them and everyone who believed…", 8, 1.05),
        ("u6", "and everyone who doubted… drinks. Or loses the points.", 2, 1.0),
        ("u7", "But here's the thing:", 12, 1.0),
        ("u8", "everyone bets. Every round.", 4, 1.0),
        ("u9", "So every “you got this”… every “I believe in you”… every high five… is suspicious.", 8, 1.05),
        ("u10", "Nobody believes in anybody.", 10, 0.95),
        ("u11", "Send this to whoever's hosting this weekend.", 14, 1.0),
        ("u12", "Underdog. Free on the App Store and Google Play.", 16, 1.0),
    ],
    # Spec 1: copy of the 29.3M "everyone sits in a circle" explainer
    "U1": [
        ("a1", "In this game, everyone sits in a circle… and bets on their friends. For points, or sips.", 2, 1.15),
        ("a2", "Two players are picked to face off.", 6, 1.15),
        ("a3", "The challenge could be easy… or brutal.", 6, 1.12),
        ("a4", "Like: “Text your last ex, hey. Whoever gets a reply first wins. Refusing equals loss.”", 8, 1.15),
        ("a5", "Or: “Who can hold their breath the longest?”", 6, 1.15),
        ("a6", "Then everyone secretly bets on their phone. Leo… or Maya.", 10, 1.15),
        ("a7", "Almost everyone backs Leo. Maya has no idea if anyone believes in her.", 8, 1.15),
        ("a8", "Then the bets are revealed.", 8, 1.12),
        ("a9", "Only one in six backed Maya. She's the underdog.", 8, 1.1),
        ("a10", "If she wins, she and her believer score triple… and everyone who doubted her drinks it. Three sips. Or play for points.", 6, 1.18),
        ("a11", "Be prepared.", 4, 1.05),
        ("a12", "If the favourite wins, the game just moves on.", 10, 1.15),
        ("a13", "But the final round counts double. An upset there is times six.", 8, 1.12),
        ("a14", "This game is sure to create some drama among friends.", 8, 1.1),
        ("a15", "It's called Underdog. Free on the App Store and Google Play.", 10, 1.12),
    ],
    # Spec 2: copy of the 6.6M "Nina" wink-murder explainer
    "U2": [
        ("c1", "Everyone sits in a circle, in total silence.", 2, 0.95),
        ("c2", "Each player secretly bets on their friends. For points, or sips.", 8, 0.97),
        ("c3", "Most back the favourite.", 12, 0.95),
        ("c4", "One backs the underdog.", 12, 0.95),
        ("c5", "Here, it's Sam.", 12, 0.92),
        ("c6", "The challenge: “Hold eye contact with the other challenger as seductively as possible. First to laugh loses.”", 14, 1.0),
        ("c7", "Leo, against Maya.", 8, 0.95),
        ("c8", "If you backed Leo… and Maya cracks first… you're safe.", 10, 0.97),
        ("c9", "But Maya doesn't crack.", 8, 0.95),
        ("c10", "Leo laughs.", 10, 0.95),
        ("c11", "Maya wins.", 10, 0.95),
        ("c12", "Only one in six backed her. Under a third. She's the underdog.", 10, 0.98),
        ("c13", "Maya and Sam score triple.", 6, 0.97),
        ("c14", "Everyone else?", 10, 0.95),
        ("c15", "They drink it. Three sips each. Or lose the points.", 10, 0.98),
        ("c16", "Play Underdog. Free on the App Store and Google Play.", 14, 1.0),
    ],
    # Spec 4: copy of the 983K "do it or double it" escalation explainer
    "U4": [
        ("d1", "All the players sit in a circle. Drinks ready, phones out… to bet on their friends!", 2, 1.05),
        ("d2", "Two players face off. Let's call them Leo… and Maya.", 8, 1.05),
        ("d3", "The challenge could be easy. For example: “Staring contest. First to blink loses!”", 8, 1.05),
        ("d4", "Spicy: “Make the other person blush first. Compliments only.”", 8, 1.05),
        ("d5", "Or even brutal: “Who has kissed more people? Both reveal. Higher number wins.”", 8, 1.05),
        ("d6", "Everyone else has two options.", 10, 1.05),
        ("d7", "Back the favourite… and win one.", 6, 1.05),
        ("d8", "Or back the underdog… and risk it for three.", 6, 1.05),
        ("d9", "Five friends back Leo. Only Sam backs Maya.", 10, 1.05),
        ("d10", "If Leo wins, the five score one point each.", 8, 1.05),
        ("d11", "But if Maya wins, she's the underdog. Sam scores triple… and the five doubters drink three sips each. Or lose the points.", 8, 1.07),
        ("d12", "And it keeps climbing.", 10, 1.0),
        ("d13", "One… three… final round, double… six!", 6, 1.0),
        ("d14", "An upset in the final round is worth times six.", 10, 1.05),
        ("d15", "Six friends. One question. Back it… or doubt it?", 10, 1.0),
        ("d16", "The app is called Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
}
VOICE = "kokoro:am_michael"
TAIL = {"U3": 66, "U1": 54, "U2": 60, "U4": 60}  # end-card hold after the last line (frames)


def main():
    import mlx_whisper
    tmpdir = Path(sys.argv[1])
    cut = sys.argv[2]
    tmpdir.mkdir(parents=True, exist_ok=True)
    t = {"vo": {}, "dur": {}, "words": []}
    A, cur = {}, 0
    for i, text, gap, speed in LINES[cut]:
        p = tmpdir / f"{cut}_{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        else:
            a = _gaps(vo.synth(text, VOICE, speed), vo.SR, 0.42)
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
    t["total"] = cur + TAIL[cut]
    track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
    for i, *_ in LINES[cut]:
        s0 = int(t["vo"][i] / FPS * vo.SR)
        a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
        track[s0:s0 + len(a)] += a[: len(track) - s0]
    vo._write_wav(ROOT / f"public/vo/u_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / f"src/reels/u{cut}_timeline.json").write_text(json.dumps(t, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")


if __name__ == "__main__":
    main()
