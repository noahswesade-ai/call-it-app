"""Run mlx_audio's Kokoro generator with the Spanish phonemizer forced to Latin-American Spanish (espeak 'es-419':
seseo, so "cinco" = /sinko/, not /θinko/). Same voices (ef_dora, em_alex); only the accent changes.
Used by vo.synth for voices written "kokoro-la:<voice>". Spanish series S1 (reel-research/tests/SPANISH_SERIES.md)."""
import runpy, sys
from misaki import espeak

_Orig = espeak.EspeakG2P


class LatamG2P(_Orig):
    def __init__(self, language="es-419", **kw):
        super().__init__(language="es-419" if language.startswith("es") else language, **kw)


espeak.EspeakG2P = LatamG2P
sys.argv = ["mlx_audio.tts.generate"] + sys.argv[1:]
runpy.run_module("mlx_audio.tts.generate", run_name="__main__")
