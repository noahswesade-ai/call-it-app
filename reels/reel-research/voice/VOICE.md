# Voice-over voices (owner, 8 Dec 2026: every reel gets a voice-over)

**Status: waiting for the voices to be downloaded.** The tool is `reel-research/tools/vo.py`. Run `vo.py check` to see which voices it finds.

## Chosen voices (free, Piper, run locally)

| Use | Piper voice | Why |
|---|---|---|
| **English, main** | `en_US-ryan-high` (male, US) | The most natural male Piper voice, with an upbeat, narrator-style read that suits reels. |
| **English, second** | `en_US-lessac-high` (female, US) | The clearest Piper voice. Male vs female becomes a test variable later. |
| **Spanish, main** | `es_ES-davefx-medium` (male, Spain) | Spain accent (not Latin American), and the best of the Spain voices. |
| **Spanish, second** | `es_ES-sharvard-medium` (Spain, male and female speakers) | A backup Spain voice, and a female option. |

**Default:** Ryan for English, davefx for Spanish, at speed 1.08. Use the second voices only as a test variable.

**Fallback:** if a Piper voice can't be loaded, the agent builds without a voice-over and says so. It never uses macOS `say` voices in a finished reel (too robotic), and never paid voices without a yes.

## Where the voices live

`vo.py` looks for `.onnx` voice files in:
1. `~/Downloads/Underdog/voices/`
2. the Piper app's data folder

Every voice is a pair of files: `<name>.onnx` and `<name>.onnx.json`.
