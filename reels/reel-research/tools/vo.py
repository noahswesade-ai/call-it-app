"""Voice-over for Underdog reels, using free local text-to-speech (owner, 8 Dec 2026).

Engines:
  - "kokoro:<voice>" (DEFAULT, chosen 8 Dec): Kokoro-82M (Apache-2.0, commercial use OK), run through
    VoiceStudio's own Python environment with mlx-audio. Voice ids: English af_heart, am_michael, am_puck...
    (lang a), Spanish ef_dora, em_alex (lang e). Example: "voice": "kokoro:af_heart".
  - a Piper model name (e.g. "en_US-ryan-high"), if Piper voices are installed.
  - NEVER VoiceStudio's default OmniVoice model or its ready-made presets: their weights are non-commercial
    (CC-BY-NC), and reels promote the app.

Usage (run with ~/.local/reeltools/bin/python):
  vo.py check                      lists the voices it can find and whether Piper works
  vo.py build <script.json> <out>  synthesises every line, places it on the timeline, writes <out>.wav + <out>.json
  vo.py mix <music.wav> <vo.wav> <out.wav> [--duck -9]   ducks the music under the voice and mixes them

script.json:
  {"voice": "en_US-ryan-high", "speed": 1.08, "fps": 30, "total": 1316,
   "lines": [{"id": "hook", "at": 0, "text": "In this game, you bet on which friend wins."}, ...]}
  - Per line, optional: "speed" (overrides the script speed; ~0.85-0.95 for words to stress) and "gain_db"
    (+1 to +3 for an emphasised word). For emphasis, give the key word its OWN line with a pause before it
    ("A third of the vote or less?" ... "Underdog!" ... "Triple points!"), never one fast run-on sentence.
  - "at" is the frame where the line starts. It must match the frame where the same words appear on screen.
  - The report (<out>.json) gives each line's length in frames and flags any line that runs into the next one.
    Fix those by moving beats, never by speeding the voice past about 1.15.

Voices are looked up in: $UNDERDOG_VOICES, ~/Downloads/Underdog/voices, and the Piper app's data folder.
Free and local only: never call a paid voice API from here (spending rule).
"""
import json, os, subprocess, sys, tempfile, wave
from pathlib import Path

import numpy as np

SR = 48000
VS_PY = Path.home() / "Library/Application Support/VoiceStudio/runtime/project/.venv/bin/python3"
KOKORO = "mlx-community/Kokoro-82M-bf16"
SEARCH = [
    os.environ.get("UNDERDOG_VOICES", ""),
    str(Path.home() / "Downloads/Underdog/voices"),
    str(Path.home() / "Library/Group Containers/group.pipertts.data"),
]


def find_models():
    found = {}
    for d in SEARCH:
        if d and Path(d).exists():
            for m in Path(d).rglob("*.onnx"):
                found.setdefault(m.stem, m)
    return found


def _read_wav(path):
    with wave.open(str(path)) as w:
        sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
        a = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    if ch > 1:
        a = a.reshape(-1, ch).mean(axis=1)
    if sr != SR:  # simple linear resample, fine for speech
        x = np.linspace(0, len(a) - 1, int(len(a) * SR / sr))
        a = np.interp(x, np.arange(len(a)), a)
    return a


def _write_wav(path, a):
    a = np.clip(a, -1, 1)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((a * 32767).astype(np.int16).tobytes())


def synth(text, voice, speed=1.0):
    """Returns mono float audio at 48 kHz for one line."""
    models = find_models()
    tmp = Path(tempfile.mkdtemp()) / "line.wav"
    if voice.startswith("kokoro:") or voice.startswith("kokoro-la:"):
        vid = voice.split(":", 1)[1]
        lang = {"a": "a", "b": "b", "e": "e"}.get(vid[0], "a")
        # "kokoro-la:" = the same Spanish voice with a Latin-American accent (es-419 phonemes), see kokoro_la.py
        runner = [str(Path(__file__).with_name("kokoro_la.py"))] if voice.startswith("kokoro-la:") else ["-m", "mlx_audio.tts.generate"]
        subprocess.run([str(VS_PY), *runner, "--model", KOKORO, "--text", text,
                        "--voice", vid, "--lang_code", lang, "--speed", str(speed), "--output_path", str(tmp.parent),
                        "--file_prefix", "line", "--join_audio", "--audio_format", "wav"],
                       check=True, capture_output=True)
        tmp = sorted(tmp.parent.glob("line*.wav"))[0]
    elif voice in models:
        from piper import PiperVoice  # pip install piper-tts
        v = PiperVoice.load(str(models[voice]))
        with wave.open(str(tmp), "wb") as wf:
            try:  # piper-tts >= 1.3
                from piper import SynthesisConfig
                v.synthesize_wav(text, wf, syn_config=SynthesisConfig(length_scale=1 / speed))
            except ImportError:  # older piper-tts
                v.synthesize(text, wf, length_scale=1 / speed)
    else:  # a macOS system voice name (e.g. a Piper app voice, if it shows in `say -v ?`)
        aiff = tmp.with_suffix(".aiff")
        subprocess.run(["say", "-v", voice, "-r", str(int(185 * speed)), "-o", str(aiff), text], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(aiff), "-ar", str(SR), "-ac", "1", str(tmp)], check=True)
    a = _read_wav(tmp)
    nz = np.nonzero(np.abs(a) > 0.01)[0]  # trim silence
    return a[max(nz[0] - 480, 0): nz[-1] + 2400] if len(nz) else a


CB_MODELS = {"turbo": "mlx-community/chatterbox-turbo-8bit", "full": "mlx-community/chatterbox-fp16"}


def _chatterbox_batch(s, lines):
    """Expressive engine (10 Dec): "voice": "chatterbox:turbo" or "chatterbox:full". Per line: "exaggeration"
    (0.3 calm .. 1.0 wild; default from the script's "exaggeration"), "cfg" (lower = slower, more dramatic),
    "temperature". Optional script "ref": a wav to keep one narrator timbre. Turbo also reads tags like [laugh]."""
    d = Path(tempfile.mkdtemp())
    job = {"model": CB_MODELS[s["voice"].split(":", 1)[1]], "ref": s.get("ref"), "lines": []}
    for i, l in enumerate(lines):
        job["lines"].append({"text": l["text"], "out": str(d / f"{i:03d}.wav"),
                             "exaggeration": l.get("exaggeration", s.get("exaggeration", 0.6)),
                             "cfg": l.get("cfg", s.get("cfg", 0.4)), "temperature": l.get("temperature", 0.8)})
    (d / "job.json").write_text(json.dumps(job))
    subprocess.run([str(VS_PY), str(Path(__file__).with_name("cb_batch.py")), str(d / "job.json")], check=True)
    out = []
    for i, l in enumerate(lines):
        a = _read_wav(d / f"{i:03d}.wav")
        sp = l.get("speed", s.get("speed", 1.0))
        if abs(sp - 1) > 0.01:  # tempo change without pitch change
            t = d / f"{i:03d}_s.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(d / f"{i:03d}.wav"), "-af", f"atempo={sp}", str(t)], check=True)
            a = _read_wav(t)
        nz = np.nonzero(np.abs(a) > 0.01)[0]
        out.append(a[max(nz[0] - 480, 0): nz[-1] + 2400] if len(nz) else a)
    return out


def build(script_path, out):
    s = json.loads(Path(script_path).read_text())
    fps, total = s.get("fps", 30), s["total"]
    track = np.zeros(int(total / fps * SR) + SR)
    lines = sorted(s["lines"], key=lambda l: l["at"])
    report = []
    pre = _chatterbox_batch(s, lines) if s["voice"].startswith("chatterbox:") else None
    for i, l in enumerate(lines):
        raw = pre[i] if pre is not None else synth(l["text"], s["voice"], l.get("speed", s.get("speed", 1.0)))
        a = raw * 0.9 * 10 ** (l.get("gain_db", 0) / 20)
        start = int(l["at"] / fps * SR)
        track[start:start + len(a)] += a[: len(track) - start]
        frames = int(np.ceil(len(a) / SR * fps))
        nxt = lines[i + 1]["at"] if i + 1 < len(lines) else total
        report.append({"id": l.get("id", i), "at": l["at"], "frames": frames, "ends": l["at"] + frames,
                       "room": nxt - l["at"], "overlaps_next": l["at"] + frames > nxt})
    _write_wav(f"{out}.wav", track[: int(total / fps * SR)])
    Path(f"{out}.json").write_text(json.dumps(report, indent=1))
    bad = [r for r in report if r["overlaps_next"]]
    print(f"{len(report)} lines -> {out}.wav; {len(bad)} run into the next line" + (": " + ", ".join(f"{r['id']} needs {r['frames']} has {r['room']}" for r in bad) if bad else ""))


def mix(music, vo, out, duck_db=-9.0):
    m, v = _read_wav(music), _read_wav(vo)
    n = max(len(m), len(v)); m = np.pad(m, (0, n - len(m))); v = np.pad(v, (0, n - len(v)))
    env = np.convolve(np.abs(v) > 0.02, np.ones(int(0.25 * SR)) / (0.25 * SR), mode="same")  # voice present
    env = np.convolve(np.clip(env * 4, 0, 1), np.ones(int(0.12 * SR)) / (0.12 * SR), mode="same")  # smooth attack/release
    gain = 10 ** (duck_db / 20 * env)
    _write_wav(out, m * gain + v)
    print(f"mixed -> {out} (music ducked {duck_db} dB under the voice)")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "check"
    if cmd == "check":
        ms = find_models()
        print("Kokoro (via VoiceStudio):", "ready" if VS_PY.exists() else "VoiceStudio runtime not found")
        print("Piper voices found:", ", ".join(sorted(ms)) or "none")
        try:
            import piper  # noqa: F401
            print("Piper program: installed")
        except ImportError:
            print("Piper program: NOT installed (run: ~/.local/reeltools/bin/python -m pip install piper-tts)")
    elif cmd == "build":
        build(sys.argv[2], sys.argv[3])
    elif cmd == "mix":
        duck = float(sys.argv[sys.argv.index("--duck") + 1]) if "--duck" in sys.argv else -9.0
        mix(sys.argv[2], sys.argv[3], sys.argv[4], duck)
