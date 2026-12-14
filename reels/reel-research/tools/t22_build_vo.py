"""Test 22 "popcorn catch" (14 Dec 2026): family / game night (Classic, points only). Owner, 14 Dec: ~80% of viewers
are gone by 4 s, exactly where the reel switches to the app. Variable = WHAT HAPPENS AT SECOND 4 (hook identical):
  A (T22A-StoryNeverStops): no cut away; the app only appears on the friends' phones inside the room.
  B (T22B-SecondHook): the app reveal stays at ~4 s, rebuilt as a fast "second hook" (new question every ~1.5 s).
Real bank prompt (physical, E, HOST_JUDGED): "Who can throw a piece of popcorn (or paper) in the air and catch it in
their mouth first?"  Sam (never misses, favourite) vs Priya (never caught one, underdog). Leo, Jordan, Ava back Sam;
Maya alone backs Priya (1 of 4 = 25%, under 33% = UNDERDOG x3). Plan: reel-research/tests/TEST22_fourseconds.md.

Usage: ~/.local/reeltools/bin/python reel-research/tools/t22_build_vo.py <tmpdir> [A|B]
Writes public/vo/t22_<cut>.wav, src/reels/t22<cut>_timeline.json, reel-research/voice/t22<cut>_picks.json.
"""
import json, re, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402
from t21_build_vo import _gaps  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
VOICE = "kokoro:af_heart"

HOOK = [
    ("h1", "She has never caught one. Not once.", "she has never caught one not once"),
    ("h2", "And every friend… bet against her.", "and every friend bet against her"),
    ("h3", "Except one.", "except one"),
]
BRIDGE_A = [
    ("a1", "Maya's the only one who backed her.", "mayas the only one who backed her"),
    ("a2", "Under a third of the votes? She's the underdog.", "under a third of the votes shes the underdog"),
    ("a3", "If she catches it… Maya wins triple points.", "if she catches it maya wins triple points"),
    ("a4", "The app picked tonight's challenge: first to catch one wins.", "the app picked tonights challenge first to catch one wins"),
]
BRIDGE_B = [
    ("b1", "Here's tonight's challenge.", "heres tonights challenge"),
    ("b2", "first to catch one wins.", "first to catch one wins"),
    ("b3", "Who would you bet on?", "who would you bet on"),
    ("b4", "Under a third of the votes? If Priya catches it… Maya wins triple points.", "under a third of the votes if priya catches it maya wins triple points"),
]
REST = [
    ("s1", "And Sam… never misses.", "and sam never misses"),
    ("s2", "Or does he?", "or does he"),
    ("s3", "Priya. Miss.", "priya miss"),
    ("s4", "Sam… that's Leo's hair.", "sam thats leos hair"),
    ("s5", "Last throw. Everything on Priya.", "last throw everything on priya"),
    ("s6", "She caught it!", "she caught it"),
    ("s7", "Priya wins. And Maya? Triple points.", "priya wins and maya triple points"),
    ("s8", "Never bet against the underdog.", "never bet against the underdog"),
    ("s9", "So… who in your family would you never bet on?", "so who in your family would you never bet on"),
]

# T22A-LA (14 Dec evening): Instagram refused T21A-LA as "too similar" to T21A-ES (same picture). Spanish series S1
# (Latin-American Spanish) moves to a NEW picture: reel A's popcorn story, voiced in neutral Latin-American Spanish.
HOOK_LA = [
    ("h1", "Nunca ha atrapado una. Ni una sola vez.", "nunca ha atrapado una ni una sola vez"),
    ("h2", "Y todos sus amigos… apostaron en su contra.", "y todos sus amigos apostaron en su contra"),
    ("h3", "Menos una.", "menos una"),
]
BRIDGE_LA = [
    ("a1", "Maya es la única que apostó por ella.", "maya es la unica que aposto por ella"),
    ("a2", "¿Un tercio de los votos o menos? Es la underdog.", "un tercio de los votos o menos es la underdog"),
    ("a3", "Si la atrapa… Maya gana el triple de puntos.", "si la atrapa maya gana el triple de puntos"),
    ("a4", "La app eligió el reto de esta noche: gana quien atrape una primero.", "la app eligio el reto de esta noche gana quien atrape una primero"),
]
REST_LA = [
    ("s1", "Y Sam… nunca falla.", "y sam nunca falla"),
    ("s2", "¿O sí?", "o si"),
    ("s3", "Priya… ¡falla!", "priya falla"),
    ("s4", "Sam… ese es el pelo de Leo.", "sam ese es el pelo de leo"),
    ("s5", "Último tiro. Todo depende de Priya.", "ultimo tiro todo depende de priya"),
    ("s6", "¡La atrapó!", "la atrapo"),
    ("s7", "Gana Priya. ¿Y Maya? Triple de puntos.", "gana priya y maya triple de puntos"),
    ("s8", "Nunca apuestes contra el underdog.", "nunca apuestes contra el underdog"),
    ("s9", "Entonces… ¿a quién de tu familia nunca le apostarías?", "entonces a quien de tu familia nunca le apostarias"),
]

SPEED = {"b1": 0.95, "h1": 1.0, "h2": 1.05, "h3": 1.0, "s2": 1.0, "s3": 0.95, "s5": 0.95, "s6": 1.1}


def timeline(D, cut="A"):
    """Every caption holds >= 1 s + 0.3 s per word from its first frame (PROOF-CHECK §3)."""
    HOLD = lambda n: int(round(30 * (1 + 0.3 * n)))
    t = {"vo": {}}
    v = t["vo"]
    def say(i, at):
        v[i] = at
        return at + D[i]
    # ── HOOK (identical in A and B) ──
    e = say("h1", 2)
    e = say("h2", e + 6)
    t["stamps"] = [4, 12, 20]  # the pile-on is in motion from frame 0 (T21 hook, owner liked the slams)
    e = say("h3", e + 4)
    t["maya_in"] = v["h3"] + 2
    t["c_bridge"] = max(e + 10, v["h3"] + HOLD(2), t["maya_in"] + 22)
    if cut == "A":
        # ── BRIDGE A: never leave the room ──
        e = say("a1", t["c_bridge"] + 2)
        e = say("a2", max(e + 6, v["a1"] + HOLD(7)))
        t["alert"] = v["a2"] + int(D["a2"] * 0.72)
        e = say("a3", max(e + 6, v["a2"] + HOLD(9)))
        t["c_app"] = max(e + 8, v["a3"] + HOLD(7))
        e = say("a4", t["c_app"] + 4)
        t["spin"] = [t["c_app"] + 2, v["a4"] + int(D["a4"] * 0.55)]  # lands on "first to catch"
        t["c_sam"] = max(e + 10, v["a4"] + HOLD(10))
    else:
        # ── BRIDGE B: full-screen app beats, a new question every ~1.5 s ──
        e = say("b1", t["c_bridge"] + 2)
        t["spin"] = [t["c_bridge"], v["b1"] + D["b1"] + 2]
        t["c_card"] = t["spin"][1] + 4
        e = say("b2", t["c_card"] + 2)
        t["c_vote"] = max(e + 6, v["b2"] + HOLD(5))
        e = say("b3", t["c_vote"] + 4)
        t["tap"] = e + 4
        t["c_rule"] = max(t["tap"] + 14, v["b3"] + HOLD(5))
        e = say("b4", t["c_rule"] + 2)
        t["alert"] = v["b4"] + int(D["b4"] * 0.3)
        t["c_sam"] = max(e + 10, v["b4"] + HOLD(13))
    # ── from here identical ──
    e = say("s1", t["c_sam"] + 4)
    t["c_t1"] = max(e + 8, v["s1"] + HOLD(4))
    t["throw1"] = t["c_t1"] + 4
    t["bonk1"] = t["throw1"] + 30
    e = say("s2", t["bonk1"] - 4)
    t["c_t2"] = max(e + 14, v["s2"] + HOLD(3), t["bonk1"] + 26)
    t["throw2"] = t["c_t2"] + 4
    t["miss2"] = t["throw2"] + 30
    e = say("s3", t["miss2"] - 2)
    t["c_t3"] = max(e + 12, v["s3"] + HOLD(2), t["miss2"] + 24)
    t["throw3"] = t["c_t3"] + 4
    t["hair"] = t["throw3"] + 26
    e = say("s4", t["hair"] - 6)
    t["c_t4"] = max(e + 16, v["s4"] + HOLD(4), t["hair"] + 30)
    e = say("s5", t["c_t4"] + 6)
    t["throw4"] = e + 6
    t["catch"] = t["throw4"] + 54  # slow motion
    t["c_catch"] = t["catch"]
    e = say("s6", t["catch"] + 4)
    t["c_pay"] = max(e + 20, v["s6"] + HOLD(3) + 8)
    e = say("s7", t["c_pay"] + 4)
    t["c_warm"] = max(e + 8, v["s7"] + HOLD(7))
    e = say("s8", t["c_warm"] + 4)
    t["end"] = max(e + 6, v["s8"] + HOLD(5))
    e = say("s9", t["end"] + 8)
    t["total"] = max(t["end"] + 150, e + 60)
    t["dur"] = D
    return t


ALIAS = {"3": "three", "1": "one"}


def main():
    import mlx_whisper
    import unicodedata
    deacc = lambda x: "".join(c for c in unicodedata.normalize("NFD", x) if unicodedata.category(c) != "Mn")
    norm = lambda x: [ALIAS.get(w, w) for w in re.sub(r"[^a-z0-9' ]", " ", deacc(x.lower()).replace("-", " ")).replace("'", "").split()]
    tmpdir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/t22_vo")
    cut = sys.argv[2] if len(sys.argv) > 2 else "A"
    lines = HOOK_LA + BRIDGE_LA + REST_LA if cut == "LA" else HOOK + (BRIDGE_A if cut == "A" else BRIDGE_B) + REST
    voice = "kokoro-la:ef_dora" if cut == "LA" else VOICE
    tmpdir.mkdir(parents=True, exist_ok=True)
    A, D, picks = {}, {}, {}
    for i, text, want in lines:
        p = tmpdir / f"{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        else:
            a = _gaps(vo.synth(text, voice, SPEED.get(i, 1.05) if cut != "LA" else 1.0), vo.SR, 0.4)
            if i == "h1":  # the hook's first word lands at once
                nz = np.flatnonzero(np.abs(a) > 0.02 * np.abs(a).max())
                a = a[max(0, nz[0] - int(0.04 * vo.SR)):] if len(nz) else a
            vo._write_wav(p, a)
        heard = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo", **({"language": "es"} if cut == "LA" else {}))["text"].strip()
        A[i] = a
        D[i] = int(np.ceil(len(a) / vo.SR * FPS))
        picks[i] = {"heard": heard, "match": norm(heard) == want.split(), "sec": round(len(a) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    t = timeline(D, "B" if cut == "B" else "A")
    t["spans"] = sorted([[t["vo"][i], t["vo"][i] + D[i]] for i, _, _ in lines])
    track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
    for i, _, _ in lines:
        s0 = int(t["vo"][i] / FPS * vo.SR)
        a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
        track[s0:s0 + len(a)] += a[: len(track) - s0]
    vo._write_wav(ROOT / f"public/vo/t22_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / f"src/reels/t22{cut}_timeline.json").write_text(json.dumps(t, indent=1))
    (ROOT / f"reel-research/voice/t22{cut}_picks.json").write_text(json.dumps(picks, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s; bridge starts", t["c_bridge"], "Sam at", t["c_sam"])
    print("MISMATCHES:", [i for i in picks if not picks[i]["match"]])


if __name__ == "__main__":
    main()
