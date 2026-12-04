---
name: underdog-reel
description: Make an Underdog reel from a one-line idea, a reel ID (R1–R11) or "today's reel"; also covers competitor-reel research, the spending rule, the Instagram login check and the ChatGPT avatar asset flow. Use for any Underdog reel planning, building, editing or research.
---

# Underdog reel workflow

## 0. Always first
1. `git pull` in `call-it-app/`.
2. **Spending rule** (`reels/CLAUDE.md`, top): never use anything paid (Higgsfield, Canva AI, paid TTS, music, stock, APIs) without the owner's explicit "yes" for that action. If unsure, treat it as paid. Reels needing a paid platform are a **manual handoff**.
3. **Read, in this order:**
   - `reels/research/RESEARCH_INDEX.md`
   - `reels/reel-research/REEL_PLAYBOOK.md` (Part A always, Part B for code-built reels)
   - `reels/reel-research/avatars/CAST.md`
   - `reels/story/PROOF-CHECK.md`
   - `reels/story/STRATEGY.md`
   
   **Decisions follow the evidence (owner rule, 4 Dec):** when research and an earlier instruction (or STRATEGY) disagree, pick what the research shows works best, apply it, log it in the index's Decision log and tell the owner in one line. Don't wait for approval. The spending rule, safety and legal/content rules (adults only, Classic-only and no drinks in paid, no competitor names, no unverifiable claims, ×3 wording) are never overridden.
4. **Run unattended-safe:**
   - Nothing that triggers pop-ups or needs the owner's input. Skip it, carry on, and list it at the next checkpoint.
   - Run `caffeinate` during long work and stop it at checkpoints.

## 1. Classify the reel
- **FREE / AUTOMATIC**: built fully in code with free tools. Characters use the approved ChatGPT cast assets in `reel-research/avatars/assets/`.
- **NEEDS MANUAL HANDOFF**: a part needs a paid platform. Say which part and why, give the cheapest option and a rough cost (marked as an estimate), and **always say whether a free code version would work instead**.
- **NEEDS MY FOOTAGE**: the owner has to film something.

## 2. Shot list
- Write it in beat-sheet format: `time | visual | motion | on-screen text | voiceover | music/SFX | transition | rule`.
- Tag every beat with the playbook rule it applies (A1, A4, B5…). Part B values come only from `src/brand/motionTokens.ts`.
- Use the cast and keep them consistent (names, colours, seating).
- Include: the hook on frame 0 (A1/A2), the full game loop (A4), names (A5), the play-along question (A6), escalation (A10), and the callback + standard end card + question (A14).

**CHECKPOINT 2:** wait for the owner's approval of the shot list (and, for handoffs, of the spend).

## 3. Make it
- **FREE:** build in Remotion (`reels/src/reels/`) and render with `node scripts/render.mjs <ID>`.
- **HANDOFF:**
  - Write `reel-research/handoff/<reel>.md` for a non-expert:
    - the platform and model
    - numbered copy-paste prompts, with seconds per clip
    - settings: 9:16, duration, resolution, consistency options
    - the expected number of generations
    - an accept-checklist
    - export steps, exact file names and the drop folder
  - Then wait. When the files arrive, do all assembly for free.
- **FOOTAGE:** give a short filming checklist (shots, angles, durations, vertical framing, light, who does what), then edit.
- **ChatGPT assets** (cast, rooms, props): follow `reel-research/handoff/chatgpt-assets.md`.
  - When files arrive, check each file against its master (consistency, alignment, transparency, missing files).
  - Fix alignment yourself. Name the exact redo and fix-up prompt for anything else.
  - Rig the puppets per playbook B9 and render a 4–5 s test with frames next to PadConsole in `avatars/compare/`.

## 4. Before showing any finished reel
1. Make a contact sheet and hook motion strips (`reel-research/tools/shots.py`, `tools/motion.py`; copy the render into `reel-research/reels/` temporarily).
2. Compare them with the closest hit's breakdown: hook speed, cut rate, text timing, audio hits, and the motion feel (code-built). Fix weak spots.
3. Run `story/PROOF-CHECK.md` and report pass/fail per item.
4. Show the reel with:
   - a 3-line note on how it matches the playbook
   - the caption, ending with a question
   - hashtags
5. Commit and push (our renders are fine; never commit competitor videos or cookies). Update the Drive backups if a key doc changed.

## Competitor research (when asked to study new reels)
- **Tools** (free, local):
  - venv `~/.local/reeltools` (whisper, librosa, opencv, easyocr)
  - `~/.local/bin/yt-dlp`
  - `~/.local/bin/ffmpeg`
- **Instagram login check:**
  1. Test one reel with `yt-dlp --cookies-from-browser chrome` (Chrome had a working login on 3 Dec).
  2. If that fails, tell the owner in one message to log into Instagram in their normal browser and type "done".
  3. **Export the cookies once** to a `cookies.txt` outside the repo, then use `--cookies cookies.txt` for every download. This avoids the repeated macOS keychain prompt.
  4. Never commit or upload `cookies.txt`, and delete it when the downloads are done.
  
  TikTok needs no login.
- **Pipeline:**
  1. List the links in `reel-research/reels.tsv`.
  2. Download to `reel-research/reels/` (gitignored).
  3. Run `tools/shots.py`, then `tools/analyze.py`, then `tools/motion.py <name> <t0> <t1> <label>` for key moments.
  4. Write hand notes in `breakdowns/_notes/<name>.md`, then run `tools/breakdown.py`.
  5. Update REEL_PLAYBOOK.md (it adds to the research; log conflicts).
