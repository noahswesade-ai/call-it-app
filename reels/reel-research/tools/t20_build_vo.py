"""Test 20 "search history" (13 Dec 2026, daily agent): party / pregame reel (Party mode 18+, sips, plain cups).
Real bank prompt (Spicy · Hard, word for word): "Let the room read your last 3 Google searches. Most embarrassing wins
(refusing = loss)." Sam (pure chaos, the favourite) vs Priya (the quiet one, the underdog: only Maya backs her).
Sam's searches are the most boring ever; Priya's end on "how to delete your search history".

VARIABLE = the END ASK (DESIRE_PLAYBOOK D-T5): the last voice line + the end-card question. Everything before the end
card is identical (same voice track, same frames).
  A · T20A-Searches-Comment : "So, who in your group has the worst search history?"   (comment ask)
  B · T20B-Searches-Send    : "So, whose searches would you read first? Send them this." (send / share ask)

One narrator (Kokoro af_heart, VOICE.md owner decision 10 Dec). Every take is checked with local Whisper.
Usage: ~/.local/reeltools/bin/python reel-research/tools/t20_build_vo.py [tmpdir]
Writes public/vo/t20_A.wav, public/vo/t20_B.wav, src/reels/t20_timeline.json, reel-research/voice/t20_picks.json.
"""
import json, re, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
VOICE = "kokoro:af_heart"

SHARED = [
    ("h1", "Your friends are about to read your search history.", "your friends are about to read your search history"),
    ("h2", "Out loud.", "out loud"),
    ("h3", "And they're betting on it.", "and theyre betting on it"),
    ("s1", "In Underdog, two friends go head to head.", "in underdog two friends go head to head"),
    ("s2", "The room reads your last three searches. Most embarrassing wins.", "the room reads your last three searches most embarrassing wins"),
    ("s3a", "Sam is pure chaos.", "sam is pure chaos"),
    ("s3b", "Priya is the quiet one.", "priya is the quiet one"),
    ("s4", "Which friend wins this?", "which friend wins this"),
    ("s5", "You decide who you back.", "you decide who you back"),
    ("s6", "Everyone bets on Sam.", "everyone bets on sam"),
    ("s7", "Except Maya.", "except maya"),
    ("s8m", "A third of the vote or less? Underdog. Triple points.", "a third of the vote or less underdog triple points"),
    ("r1", "Protein pancakes.", "protein pancakes"),
    ("r2", "Weather tomorrow.", "weather tomorrow"),
    ("r3", "How to fold a fitted sheet.", "how to fold a fitted sheet"),
    ("s10", "The most boring searches ever.", "the most boring searches ever"),
    ("s11", "Priya's turn. If hers are worse, Maya wins triple.", "priyas turn if hers are worse maya wins triple"),
    ("p1", "How to tell if a pigeon likes you.", "how to tell if a pigeon likes you"),
    ("p2", "Can dogs tell when you're lying.", "can dogs tell when youre lying"),
    ("s12", "One search left…", "one search left"),
    ("p3", "How to delete your search history.", "how to delete your search history"),
    ("s13", "Priya wins! The quiet one proved them all wrong.", "priya wins the quiet one proved them all wrong"),
    ("s14", "Maya called it. Triple points!", "maya called it triple points"),
    ("s15", "Everyone who bet on Sam… sips.", "everyone who bet on sam sips"),
]
END = {
    "A": [("eA", "So, who in your group has the worst search history?", "so who in your group has the worst search history")],
    "B": [("eB", "So, whose searches would you read first? Send them this.", "so whose searches would you read first send them this")],
}
SPEED = {"h2": 0.9, "s7": 0.95, "s10": 1.0, "s12": 0.9, "p3": 0.95, "s14": 1.0, "s15": 1.0}
ALIAS = {"its": "its", "youre": "youre", "3": "three"}


def timeline(D):
    """Every caption holds >= 1 s + 0.3 s per word from its first frame (PROOF-CHECK §3)."""
    HOLD = lambda n: int(round(30 * (1 + 0.3 * n)))
    t = {"vo": {}}
    def say(i, at):
        t["vo"][i] = at
        return at + D[i]
    # HOOK: one caption box that grows line by line (16 words)
    e = say("h1", 3); e = say("h2", e + 9); e = say("h3", e + 9)
    t["c_room"] = max(e + 10, 3 + HOLD(16), t["vo"]["h3"] + HOLD(5))
    # THE ROUND: the pregame room, the wheel lands, the real bank card (14 words)
    e = say("s1", t["c_room"] + 4)
    t["card"] = max(e + 6, t["vo"]["s1"] + HOLD(8))
    t["wheel"] = [t["c_room"], t["card"] + 4]
    e = say("s2", t["card"] + 8)
    t["c_face"] = max(e + 8, t["card"] + HOLD(14))
    # THE BOARD: Sam and Priya's cards; who they are, then straight into the backing beat (same shot)
    e = say("s3a", t["c_face"] + 6)
    e = say("s3b", e + 8)
    t["c_call"] = max(e + 8, t["vo"]["s3a"] + HOLD(9))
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
    # THE RULE on the real app + the Party-mode stakes
    e = say("s8m", t["c_rule"] + 14)
    t["alert"] = t["vo"]["s8m"] + int(D["s8m"] * 0.72)
    t["c_sam"] = max(e + 12, t["vo"]["s8m"] + HOLD(10))
    # SAM'S TURN (a "SAM'S SEARCHES" header starts the stage): three searches pop one by one, read out
    e = say("r1", t["c_sam"] + 12)
    e = say("r2", e + 8)
    e = say("r3", e + 8)
    t["c_flop"] = max(e + 12, t["vo"]["r1"] + HOLD(10), t["vo"]["r3"] + HOLD(6))
    # MINI-CLIMAX 1 (twist): the chaos guy's searches are the most boring ever
    e = say("s10", t["c_flop"] + 8)
    t["c_pri"] = max(e + 8, t["vo"]["s10"] + HOLD(5))
    # PRIYA'S TURN: the stakes spelled out, then two searches
    e = say("s11", t["c_pri"] + 4)
    t["c_plist"] = max(e + 8, t["vo"]["s11"] + HOLD(9))
    e = say("p1", t["c_plist"] + 4)
    e = say("p2", e + 10)
    t["c_freeze"] = max(e + 12, t["vo"]["p1"] + HOLD(13), t["vo"]["p2"] + HOLD(6))
    # MINI-CLIMAX 2 (freeze): one search left, heartbeat
    e = say("s12", t["c_freeze"] + 6)
    t["reveal"] = max(e + 12, t["vo"]["s12"] + HOLD(3))
    e = say("p3", t["reveal"] + 4)
    t["c_win"] = max(e + 16, t["vo"]["p3"] + HOLD(6))
    # RESOLUTION: the room explodes
    e = say("s13", t["c_win"] + 6)
    t["c_pay"] = max(e + 6, t["vo"]["s13"] + HOLD(9))
    e = say("s14", t["c_pay"] + 4)
    e = say("s15", e + 8)                                   # one caption for s14 + s15 (11 words)
    t["end"] = max(e + 6, t["vo"]["s14"] + HOLD(11))
    ends = {c: say(i, t["end"] + 10) for c, [(i, _, _)] in END.items()}
    t["total"] = max(t["end"] + 135, max(ends.values()) + 45)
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
    tmpdir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/t20_vo")
    tmpdir.mkdir(parents=True, exist_ok=True)
    A, D, picks = {}, {}, {}
    for i, text, want in SHARED + END["A"] + END["B"]:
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
    t["spans"] = {c: sorted([[t["vo"][i], t["vo"][i] + D[i]] for i, _, _ in SHARED + END[c]]) for c in END}
    for cut in END:
        track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
        for i, _, _ in SHARED + END[cut]:
            s0 = int(t["vo"][i] / FPS * vo.SR)
            g = 0.9 if i in ("s10", "p3", "s13", "s14") else 0.8   # the climax lines a little louder
            a = A[i] / max(1e-6, np.abs(A[i]).max()) * g
            track[s0:s0 + len(a)] += a[: len(track) - s0]
        vo._write_wav(ROOT / f"public/vo/t20_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / "src/reels/t20_timeline.json").write_text(json.dumps(t, indent=1))
    (ROOT / "reel-research/voice/t20_picks.json").write_text(json.dumps(picks, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s; story starts", t["c_room"])
    print("MISMATCHES:", [i for i in picks if not picks[i]["match"]])


if __name__ == "__main__":
    main()
