"""Expressive voice lines with Chatterbox (Resemble AI, MIT licence) via mlx-audio. Free and local.
Run with VoiceStudio's python: cb_batch.py <jobs.json> ; jobs = {"model": "...", "ref": optional wav,
"lines": [{"text", "out", "exaggeration", "cfg", "temperature"}]}. Writes one wav per line.
Chosen 10 Dec 2026 after the owner said the Kokoro read was monotone (hook-first rule)."""
import json, sys
import numpy as np, soundfile as sf
from mlx_audio.tts.utils import load_model

job = json.load(open(sys.argv[1]))
model = load_model(model_path=job["model"])
for l in job["lines"]:
    kw = dict(text=l["text"], exaggeration=l.get("exaggeration", 0.6), cfg_weight=l.get("cfg", 0.4),
              temperature=l.get("temperature", 0.8))
    if job.get("ref"):
        kw["ref_audio"] = job["ref"]
    chunks = [np.array(r.audio) for r in model.generate(**kw)]
    sf.write(l["out"], np.concatenate(chunks), model.sample_rate)
    print("ok", l["out"], flush=True)
