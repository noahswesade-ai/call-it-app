"""Test 21 "cup tower" (13 Dec 2026): party reel (Party mode 18+, sips, plain cups). Owner, 13 Dec: "our hooks need
even more, we're still losing over 40% of viewers in the first two seconds." So the test variable is the FIRST 2 SECONDS.

Reel 1 (T21A-AgainstYou, this file): POV hook built from the strongest evidence we have (REEL_PLAYBOOK A1/A2/A3,
breakdowns/_observations.md: Insight's identical animation 3.4K -> 874K from a native "POV: …" bar alone; NextRound's
"you" premise; hits are in motion from frame 0 with big faces):
  frame 0  : native white POV bar + 4 big friend faces already on screen, each stamped "BET: LEO" (0.0/0.23/0.47/0.7 s)
  0.0 s    : voice "Every single friend… bet against you."  (relational stakes, 2nd person, first word at 0.07 s)
  ~2.2 s   : twist "Except one." (Ava's card slams in)   ~3 s: "Now prove them all wrong." (core desire)
Real bank prompt (party, HOST_JUDGED): "Who can stack empty cups or cans the highest in 30 seconds?"

Reel 2 (T21A-ES): the same reel in Spanish (Spain), app words from src/i18n/game/es.ts + the bank's own Spanish prompt.
Reel 3 (T21B-Crash): the same reel, but frame 0 = Leo's 8-cup tower crashing ("Eight cups… and he lost it all."),
then "Here's how." with the crash rewinding; from the wheel on it is identical to reel 1.

Usage: ~/.local/reeltools/bin/python reel-research/tools/t21_build_vo.py <tmpdir> [A|B|ES]
Writes public/vo/t21_<cut>.wav, src/reels/t21<suffix>_timeline.json, reel-research/voice/t21<suffix>_picks.json.
"""
import json, re, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
VOICE = "kokoro:af_heart"

LINES = [
    ("h1", "Every single friend… bet against you.", "every single friend bet against you"),
    ("h2", "Except one.", "except one"),
    ("h3", "Now prove them all wrong.", "now prove them all wrong"),
    ("s1", "In Underdog, you bet on which friend wins the challenge.", "in underdog you bet on which friend wins the challenge"),
    ("s2", "Tonight: who can stack cups the highest in thirty seconds?", "tonight who can stack cups the highest in thirty seconds"),
    ("s3", "You're up against Leo.", "youre up against leo"),
    ("s3b", "He has never lost a party game.", "he has never lost a party game"),
    ("s4", "So the whole room backs Leo.", "so the whole room backs leo"),
    ("s5", "Except Ava.", "except ava"),
    ("s6", "A third of the vote or less? You're the underdog.", "a third of the vote or less youre the underdog"),
    ("s6b", "If you win, you AND Ava get triple points.", "if you win you and ava get triple points"),
    ("s7", "And in Party mode, because you're the underdog, everyone who bet on Leo… sips three times.", "and in party mode because youre the underdog everyone who bet on leo sips three times"),
    ("s8", "Thirty seconds. Go!", "thirty seconds go"),
    ("s9", "Leo's flying. Six! Seven! Eight!", "leos flying six seven eight"),
    ("s10", "You? Only five.", "you only five"),
    ("s11", "If you lose, Ava loses too.", "if you lose ava loses too"),
    ("s12", "Leo goes for nine…", "leo goes for nine"),
    ("s13", "It's all on the floor!", "its all on the floor"),
    ("s14", "Three… two… one!", "three two one"),
    ("s15", "Seven cups to zero. You proved them all wrong!", "seven cups to zero you proved them all wrong"),
    ("s16", "Triple points for you AND Ava!", "triple points for you and ava"),
    ("s17", "Everyone who backed Leo? Three sips each!", "everyone who backed leo three sips each"),
    ("s18", "So… who in your group would bet against you?", "so who in your group would bet against you"),
]
LINES_B = [
    ("hb1", "Eight cups… and he lost it all.", "eight cups and he lost it all"),
    ("hb2", "Here's how.", "heres how"),
] + LINES[3:]
LINES_ES = [  # Spain Spanish, "tú"; never mixed with English (owner, 8 Dec)
    ("h1", "Todos tus amigos… apostaron contra ti.", "todos tus amigos apostaron contra ti"),
    ("h2", "Menos una.", "menos una"),
    ("h3", "Ahora demuéstrales que se equivocan.", "ahora demuestrales que se equivocan"),
    ("s1", "En Underdog, apuestas por qué amigo gana el reto.", "en underdog apuestas por que amigo gana el reto"),
    ("s2", "Esta noche: ¿quién apila más alto vasos o latas vacías en treinta segundos?", "esta noche quien apila mas alto vasos o latas vacias en treinta segundos"),
    ("s3", "Te enfrentas a Leo.", "te enfrentas a leo"),
    ("s3b", "Nunca ha perdido un juego de fiesta.", "nunca ha perdido un juego de fiesta"),
    ("s4", "Así que todo el grupo apuesta por Leo.", "asi que todo el grupo apuesta por leo"),
    ("s5", "Menos Ava.", "menos ava"),
    ("s6", "¿Un tercio de los votos o menos? Eres el underdog.", "un tercio de los votos o menos eres el underdog"),
    ("s6b", "Si ganas, tú y Ava ganáis el triple de puntos.", "si ganas tu y ava ganais el triple de puntos"),
    ("s7", "Y en modo Party, como eres el underdog, todos los que apostaron por Leo… beben tres sorbos.", "y en modo party como eres el underdog todos los que apostaron por leo beben tres sorbos"),
    ("s8", "Treinta segundos. ¡Ya!", "treinta segundos ya"),
    ("s9", "Leo va volando. ¡Seis! ¡Siete! ¡Ocho!", "leo va volando seis siete ocho"),
    ("s10", "¿Y tú? Solo cinco.", "y tu solo cinco"),
    ("s11", "Si pierdes, Ava pierde también.", "si pierdes ava pierde tambien"),
    ("s12", "Leo va a por el nueve…", "leo va a por el nueve"),
    ("s13", "¡Todo al suelo!", "todo al suelo"),
    ("s14", "Tres… dos… uno.", "tres dos uno"),
    ("s15", "Siete vasos a cero. ¡Les has demostrado que se equivocaban!", "siete vasos a cero les has demostrado que se equivocaban"),
    ("s16", "¡Triple de puntos para ti y para Ava!", "triple de puntos para ti y para ava"),
    ("s17", "¿Los que apostaron por Leo? ¡Tres sorbos cada uno!", "los que apostaron por leo tres sorbos cada uno"),
    ("s18", "Entonces… ¿quién de tu grupo apostaría contra ti?", "entonces quien de tu grupo apostaria contra ti"),
]
# Reel 4 (T21A-LA, 14 Dec, Spanish series S1): neutral Latin-American Spanish. Same picture, voice timbre (ef_dora) and
# slot as T21A-ES; only the accent (es-419 phonemes: seseo) and the Spain-only wording change ("ganáis" → "ganan",
# "va a por" → "va por", "has demostrado" → "demostraste").
_LA = {"s6b": ("Si ganas, tú y Ava ganan el triple de puntos.", "si ganas tu y ava ganan el triple de puntos"),
       "s12": ("Leo va por el nueve…", "leo va por el nueve"),
       "s15": ("Siete vasos a cero. ¡Les demostraste que estaban equivocados!", "siete vasos a cero les demostraste que estaban equivocados")}
LINES_LA = [(i, *_LA[i]) if i in _LA else (i, a, b) for i, a, b in LINES_ES]
# s9 is said as separate parts with short pauses so each number lands on its cup (the EN take was rebuilt the same way)
PARTS_ES = {"s9": (["Leo va volando.", "¡Seis!", "¡Siete!", "¡Ocho!"], 0.22)}
SPEED = {"h1": 1.08, "h2": 1.0, "h3": 1.05, "s5": 0.95, "s9": 1.0, "s11": 1.0, "s12": 0.95, "s14": 0.95, "s13": 1.1}
ALIAS_ES = {"30": "treinta", "3": "tres", "2": "dos", "1": "uno", "6": "seis", "7": "siete", "8": "ocho", "5": "cinco", "9": "nueve", "0": "cero"}
ALIAS = {"30": "thirty", "3": "three", "2": "two", "1": "one", "6": "six", "7": "seven", "8": "eight", "5": "five", "9": "nine", "0": "zero"}


def timeline(D, cut="A", W=None, marks=None):
    """Every caption holds >= 1 s + 0.3 s per word from its first frame (PROOF-CHECK §3). For Spanish the hold
    grows with the line's own word count (W)."""
    W = W or {}
    HOLD0 = lambda n: int(round(30 * (1 + 0.3 * n)))
    t = {"vo": {}}
    v = t["vo"]
    _last = {"id": None}
    def HOLD(n):
        return HOLD0(max(n, W.get(_last["id"], 0)))
    def say(i, at):
        v[i] = at
        _last["id"] = i
        return at + D[i]
    # ── HOOK (0 → c_intro) ──
    if cut == "B":
        e = say("hb1", 2)
        t["stamps"], t["ava_in"] = [], -1000
        e = say("hb2", e + 8)
        t["rewind"] = [v["hb2"], v["hb2"] + max(D["hb2"] + 8, 30)]
        t["c_intro"] = max(t["rewind"][1] + 4, v["hb1"] + HOLD0(7))
    else:
        e = say("h1", 2)
        t["stamps"] = [0, 7, 14, 21]
        e = say("h2", e + 6)
        t["ava_in"] = v["h2"] + 2
        e = say("h3", max(e + 6, v["h2"] + HOLD(2) - 6))
        t["c_intro"] = max(e + 10, v["h3"] + HOLD(5), HOLD0(7))
    # ── THE GAME in one line, over the real wheel screen ──
    e = say("s1", t["c_intro"] + 4)
    t["c_card"] = max(e + 14, v["s1"] + HOLD(10))  # +14: the wheel lands on Party after the line
    # ── the real bank card ──
    e = say("s2", t["c_card"] + 6)
    t["c_face"] = max(e + 10, v["s2"] + HOLD(10), t["c_card"] + HOLD(13))
    # ── Leo, the favourite ──
    e = say("s3", t["c_face"] + 4)
    e = say("s3b", e + 6)
    t["c_bets"] = max(e + 10, v["s3b"] + HOLD(7))
    # ── the backing beat ──
    e = say("s4", t["c_bets"] + 4)
    t["bets"] = [v["s4"] + 6 + k * 9 for k in range(4)]
    t["hover"] = max(t["bets"][3] + 10, v["s4"] + HOLD(6))
    e = say("s5", t["hover"] + 2)
    t["land"] = e + 12
    t["c_rule"] = max(t["land"] + 20, v["s5"] + HOLD(2))
    # ── the rule on the real app ──
    e = say("s6", t["c_rule"] + 22)
    t["alert"] = v["s6"] + int(D["s6"] * 0.75)
    e = say("s6b", max(e + 8, v["s6"] + HOLD(9)))
    e = say("s7", max(e + 8, v["s6b"] + HOLD(9)))
    t["c_race"] = max(e + 10, v["s7"] + HOLD(17))
    # ── the race ──
    e = say("s8", t["c_race"] + 6)
    t["go"] = v["s8"] + int(D["s8"] * 0.75)
    e = say("s9", max(e + 6, v["s8"] + HOLD(3)))
    t["leo"] = [t["go"] + 6 + k * 9 for k in range(5)] + [v["s9"] + int(D["s9"] * x) for x in (marks or (0.35, 0.61, 0.86))]  # word onsets of "six", "seven", "eight" in the s9 take
    e = say("s10", max(e + 6, v["s9"] + HOLD(5)))
    t["you"] = [t["go"] + 14 + k * 16 for k in range(4)] + [v["s10"] + int(D["s10"] * 0.75)]
    t["c_freeze"] = max(e + 8, v["s10"] + HOLD(3))
    e = say("s11", t["c_freeze"] + 6)
    t["c_unfreeze"] = max(e + 10, v["s11"] + HOLD(6))
    e = say("s12", t["c_unfreeze"] + 4)
    t["wobble"] = v["s12"]
    t["crash"] = max(e + 8, v["s12"] + HOLD(4))
    e = say("s13", t["crash"] + 14)
    e = say("s14", max(e + 8, v["s13"] + HOLD(5)))
    t["you"] += [v["s14"] + int(D["s14"] * 0.3), v["s14"] + int(D["s14"] * 0.65)]
    t["buzz"] = e + 4
    t["c_win"] = t["buzz"] + 16
    # ── win, payoff, sips, end ──
    e = say("s15", t["c_win"] + 4)
    t["c_pay"] = max(e + 8, v["s15"] + HOLD(9))
    e = say("s16", t["c_pay"] + 4)
    t["c_sips"] = max(e + 6, v["s16"] + HOLD(6))
    e = say("s17", t["c_sips"] + 4)
    # owner 13 Dec: the last clip lingered ~1 s too long before the end card, so cut on the last caption's minimum hold
    t["end"] = max(e + 6, v["s17"] + HOLD(7))
    e = say("s18", t["end"] + 8)
    t["total"] = max(t["end"] + 150, e + 60)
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
    norm = lambda x: [ALIAS.get(w, w) for w in re.sub(r"[^a-z0-9' ]", " ", x.lower().replace("-", " ")).replace("'", "").split()]
    import unicodedata
    tmpdir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/t21_vo")
    cut = sys.argv[2] if len(sys.argv) > 2 else "A"
    es = cut in ("ES", "LA")
    lines = {"A": LINES, "B": LINES_B, "ES": LINES_ES, "LA": LINES_LA}[cut]
    voice = ("kokoro-la:ef_dora" if cut == "LA" else "kokoro:ef_dora") if es else VOICE
    alias = ALIAS_ES if es else ALIAS
    deacc = lambda x: "".join(c for c in unicodedata.normalize("NFD", x) if unicodedata.category(c) != "Mn")
    if es:
        norm = lambda x: [alias.get(w, w) for w in re.sub(r"[^a-z0-9 ]", " ", deacc(x.lower()).replace("-", " ")).split()]
    tmpdir.mkdir(parents=True, exist_ok=True)
    A, D, picks, marks = {}, {}, {}, None
    for i, text, want in lines:
        p = tmpdir / f"{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        elif es and i in PARTS_ES:
            parts, gap = PARTS_ES[i]
            segs = []
            for k, w in enumerate(parts):
                if k:
                    segs.append(np.zeros(int(gap * vo.SR)))
                segs.append(_gaps(vo.synth(w, voice, SPEED.get(i, 1.05)), vo.SR, 0.1))
            a = np.concatenate(segs)
            vo._write_wav(p, a)
        else:
            a = _gaps(vo.synth(text, voice, SPEED.get(i, 1.05)), vo.SR, 0.4)
            # the hook's first word must land at once: trim leading silence to 40 ms
            if i == "h1":
                nz = np.flatnonzero(np.abs(a) > 0.02 * np.abs(a).max())
                a = a[max(0, nz[0] - int(0.04 * vo.SR)):] if len(nz) else a
            vo._write_wav(p, a)
        heard = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo")["text"].strip()
        A[i] = a
        D[i] = int(np.ceil(len(a) / vo.SR * FPS))
        if es and i in PARTS_ES:  # where each number starts inside the take (fraction of the line)
            import librosa
            iv = librosa.effects.split(a, top_db=38, frame_length=1024, hop_length=256)
            starts = [x for k, (x, y) in enumerate(iv) if k == 0 or x - iv[k - 1][1] > int(0.15 * vo.SR)]
            marks = [round(x / len(a), 3) for x in starts[-3:]]
        picks[i] = {"heard": heard, "match": norm(heard) == want.split(), "sec": round(len(a) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    W = {i: len(txt.split()) for i, txt, _ in lines} if es else {}
    t = timeline(D, cut, W, marks)
    t["spans"] = sorted([[t["vo"][i], t["vo"][i] + D[i]] for i, _, _ in lines])
    track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
    for i, _, _ in lines:
        s0 = int(t["vo"][i] / FPS * vo.SR)
        a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
        track[s0:s0 + len(a)] += a[: len(track) - s0]
    suf = "" if cut == "A" else cut
    vo._write_wav(ROOT / f"public/vo/t21_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / f"src/reels/t21{suf}_timeline.json").write_text(json.dumps(t, indent=1))
    (ROOT / f"reel-research/voice/t21{suf}_picks.json").write_text(json.dumps(picks, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s; intro ends", t["c_intro"])
    print("MISMATCHES:", [i for i in picks if not picks[i]["match"]])


if __name__ == "__main__":
    main()
