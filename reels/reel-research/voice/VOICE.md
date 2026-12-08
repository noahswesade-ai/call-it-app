# Voice-over voices (owner, 8 Dec 2026: every reel gets a voice-over)

**Status: ready.** The engine is **Kokoro-82M**, run through VoiceStudio (installed 8 Dec, Apple-chip version 0.5.10). The tool is `reel-research/tools/vo.py`; set `"voice": "kokoro:<id>"` in the script.

## Defaults (the owner can change them after hearing the samples)

| Use | Voice id | Notes |
|---|---|---|
| **English** | `kokoro:af_heart` | Kokoro's highest-rated voice: warm and clear. Whisper transcribed the test line word for word. |
| **Spanish** | `kokoro:em_alex` | A male Spanish voice. The test line was clear ("ganáis" said correctly). |
| Alternatives | `am_michael`, `am_puck` (English, male); `ef_dora` (Spanish, female) | Use them as a test variable (male vs female voice), not at random. |

- **Speed:** 1.05. Never go above about 1.15; move the beats instead.
- **Samples:** `~/Downloads/Underdog/voices/samples/` (the same test line in each voice).

## Rules

- **Licence:** Kokoro's weights are Apache-2.0, so commercial use is allowed. **Never use VoiceStudio's default OmniVoice model or its ready-made presets** (The Librarian, Spanish Narrator, etc.). Their weights are CC-BY-NC (non-commercial), and our reels promote a commercial app.
- **No cloning** of real people's voices.
- **If the VoiceStudio runtime is missing:** `vo.py check` says so. Build without a voice-over and say so at the top of the summary. Never fall back to paid voices.
- **Possible upgrade (test later):** Qwen3-TTS VoiceDesign (MLX) can design a voice from a description, for example "energetic young Spanish (Spain) presenter". Check its licence and whether it fits in 8 GB of memory first.

## How it runs (for agents)

`vo.py` calls VoiceStudio's Python environment (`~/Library/Application Support/VoiceStudio/runtime/project/.venv/bin/python3`) with `mlx_audio.tts.generate --model mlx-community/Kokoro-82M-bf16`. The VoiceStudio app doesn't need to be open.
