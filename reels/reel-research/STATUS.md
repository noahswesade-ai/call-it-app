# Competitor reel research: status (resume here)

Updated 3 Dec 2026 when the usage limit was reached.

**Done**
- Spending rule saved in CLAUDE.md and memory.
- Free tools installed: venv `~/.local/reeltools` (whisper, librosa, opencv, easyocr) and `~/.local/bin/yt-dlp`.
- All 34 reels downloaded to `reels/` (gitignored). No cookies.txt was ever created, because Chrome worked once and the TikToks need no login.
- Metadata in `meta/reels_meta.json`. Cuts in `meta/shots/`. Contact sheets in `contact-sheets/`.
- Motion measurements for the key hits are in `meta/motion/` and `motion-strips/`.
- Visual findings are in `breakdowns/_observations.md`. Key finding: Insight 874K vs 3.4K is the same animation; only the native "POV: how to lose friends in 30 seconds?" caption bar differs.
- `avatars/AVATAR_STUDY.md`, `avatars/CAST.md`, and `handoff/chatgpt-assets.md` (with the ChatGPT-vs-code table) are written.

**Running or partial**
- `tools/analyze.py` (Whisper + librosa + OCR) runs in 2 background workers. It skips finished reels, so to resume just re-run:
  `~/.local/reeltools/bin/python tools/analyze.py`

**Left before Checkpoint 1**
1. Per-reel beat sheets `breakdowns/<account>_<id>.md`: combine meta, shots, analysis, motion and observations. Add a Spanish translation for PadConsole.
2. `REEL_PLAYBOOK.md`: Part A (universal) and Part B (code-built), plus `motion-tokens.json` and `src/brand/motionTokens.ts`.
3. Calibration renders in `calibration/`, compared side by side with the hit strips.
4. Underdog translation and conflicts with STRATEGY.md:
   - The native caption-bar hook supports the owner's 3 Dec hook direction.
   - Free code-built Film U with ChatGPT avatars instead of Higgsfield.
5. Save the workflow as a skill in `reels/.claude/skills/`.
6. Push, back up to Drive, stop caffeinate, then Checkpoint 1.
