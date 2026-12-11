# Voice-over voices (owner, 8 Dec 2026: every reel gets a voice-over)

**Status: ready.** The engine is **Kokoro-82M**, run through VoiceStudio (installed 8 Dec, Apple-chip version 0.5.10). The tool is `reel-research/tools/vo.py`; set `"voice": "kokoro:<id>"` in the script.

## Defaults (confirmed by the owner, 8 Dec 2026)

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

## Pacing and emphasis (owner feedback, 8 Dec 2026; applies to every reel)

The first Test 12 voice-over was "WAY too fast" on the rule. Write voice-over the way a person would say it out loud:
- **One idea per line, with a pause between lines.** The rule is three lines, not one sentence: "A third of the vote or less?" … (≈0.4 s) "Underdog!" … (≈0.4 s) "Triple points."
- **Key words get their own line:** "Underdog!", the payoff ("Triple points!") and the answer reveal. Give them `"speed": 0.85–0.95` and `"gain_db": +1 to +2.5` (supported by `tools/vo.py`).
- **Use punctuation for emotion:** "?" for set-ups, "!" for wins, "…" for suspense or a trailing beat ("And Leo… just guesses.").
- **Time each line to what's on screen:** start it on the frame its text or event appears, never earlier, and leave at least 6 frames of silence before the next line.
- **After boosting, check the peaks:** a louder word can clip. Run `qa_reel.sh` and add a limiter (`alimiter=limit=0.85`) if the peak goes above 0 dBFS.

## Owner decision, 10 Dec 2026: stay on VoiceStudio Kokoro
Tried "acted" engines for Test 15 (Chatterbox Turbo, Qwen3-TTS CustomVoice with per-line acting instructions). The owner rejected both: over-acted, emotion jumping line to line, "sounds like AI". **Use Kokoro `af_heart` with one even delivery**; emotion only via punctuation and a slightly slower speed on key words. Kokoro does NOT rise on questions (measured on 7 spellings), so avoid one-word questions ("Maya?") — rewrite them as statements ("Maya called it."). Split dramatic pauses into separate clips joined with 0.3–0.4 s gaps (e.g. "Don't… / spill… / it."). Builder: `tools/t15_build_vo.py kokoro`.

## Test 16 (11 Dec 2026): female vs male narrator
The first voice test: `T16A-ColdPizza-Her` (`af_heart`) vs `T16B-ColdPizza-Him` (`am_michael`), identical otherwise. Builder: `tools/t16_build_vo.py` (one timeline from the longer take of each line; every take checked by local Whisper, results in `voice/t16_picks.json`). Keep `af_heart` as the default unless B wins by 20% or more (TEST16_coldpizza.md).
