"""Acted voice lines with Qwen3-TTS CustomVoice (Apache-2.0) via mlx-audio: a fixed speaker + a per-line acting
instruction ("tense whisper", "shocked shout"). Free and local. Added 10 Dec 2026 when the owner said the Chatterbox
reads of the hook / "OH NO!" / "HE DID IT!" were robotic.
Run with VoiceStudio's python: qwen_batch.py <job.json>; job = {"model", "speaker", "lines": [{"text","instruct","out","seed"}]}"""
import json, sys
import numpy as np, soundfile as sf, mlx.core as mx
from mlx_audio.tts.utils import load_model

job = json.load(open(sys.argv[1]))
model = load_model(model_path=job["model"])
if job.get("list"):
    print("speakers:", model.get_supported_speakers() if hasattr(model, "get_supported_speakers") else "?")
for l in job["lines"]:
    if "seed" in l:
        mx.random.seed(l["seed"])
    chunks = [np.array(r.audio) for r in model.generate(text=l["text"], voice=job["speaker"], instruct=l.get("instruct"),
                                                         lang_code="english", temperature=l.get("temperature", 0.9))]
    sf.write(l["out"], np.concatenate(chunks), model.sample_rate)
    print("ok", l["out"], flush=True)
