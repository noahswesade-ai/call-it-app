# Underdog reels: rules for every session

## Spending rule (owner, 3 Dec 2026; overrides everything else, permanently)

- **Never use anything that costs money, credits or tokens without the owner's explicit "yes" in chat for that specific action.** This covers Higgsfield (all of its tools), Canva AI generation, paid stock or music, paid text-to-speech, paid transcription and any paid API, even when the account is already connected.
- **Research runs only on free, local tools:** ffmpeg, yt-dlp, local Whisper (not the OpenAI API), librosa, OpenCV and local OCR.
- **Reels built entirely in code** (code-rendered animation, synthesized audio, free local tools) may be made without asking.
- **Any reel needing a paid platform is a MANUAL HANDOFF.** Never generate it yourself. Write `reel-research/handoff/<reel>.md`, wait for the owner's files, then do the free assembly.
- **Unsure whether something costs money?** Treat it as paid and ask.

## Reel workflow

For any reel task (an idea, an R-number, "today's reel", or competitor research), follow `.claude/skills/underdog-reel/SKILL.md`. It covers classifying the reel, the shot list with rule tags, checkpoints, handoffs, the pre-show QA and the proof-check. The playbook is `reel-research/REEL_PLAYBOOK.md`; the motion tokens are `src/brand/motionTokens.ts`; the cast is `reel-research/avatars/CAST.md`.

## Research and quality

1. **Research first.** Before planning, scripting or building any reel, read `research/RESEARCH_INDEX.md`, then open the files it lists as relevant to the task.
2. **Proof-check gate.** No reel goes to the owner as finished until it passes `story/PROOF-CHECK.md` (mirrored in the Google Doc tab "Reel Proof-Check"). Report pass/fail per item with the reel.
3. **Existing research stays valid** unless new research clearly refutes it. If new findings (e.g. the competitor-reel research) conflict with it:
   - choose what the research shows works best, even over the owner's earlier instructions (owner rule, 4 Dec)
   - apply it and log it in the index's Decision log, with the evidence
   - tell the owner in one line; don't wait for approval
   - never override the spending rule or the safety, legal and content rules
4. **REEL_PLAYBOOK.md** (when it exists) adds to the indexed research. It doesn't replace any of it.

## Permanence (owner rule, 3 Dec 2026)

The working folder is a temporary session workspace. Anything not pushed to GitHub or saved to Google Drive can be lost.

5. **Pull first.** At the start of every session, run `git pull` on the current branch before doing anything else.
6. **Commit and push often.** Do it after every checkpoint, every finished reel, and every playbook, token, cast or research change.
   - Remote: `origin` = github.com/noahswesade-ai/call-it-app.
   - Branch: the current one (`build/core-game`).
7. **Everything lives in the repo.**
   - Skills you create go in `reels/.claude/skills/`.
   - Research goes in `reels/research/`, with sources in `reels/research/sources/`.
   - Never keep the only copy in the workspace root or a temp folder.
8. **Commit these:** breakdowns, contact sheets, strips, the playbook, tokens, cast, research notes, our own footage (`public/footage/`) and our own renders (`out/`).
9. **Never commit downloaded competitor videos.** They're too big and not ours to redistribute.
   - Store them only in `research/competitors/_downloads/`, which is ignored.
   - Record each source link so they can be downloaded again.
10. **Drive backups.** Keep Google Docs copies of the key documents in the owner's Drive, in the folder **Underdog / Reel Research**, and update each copy whenever its file changes. The key documents are `research/RESEARCH_INDEX.md`, `reel-research/REEL_PLAYBOOK.md`, `reel-research/avatars/AVATAR_STUDY.md` and `reel-research/avatars/CAST.md`. Doc ids are listed under "Drive backups" in `research/RESEARCH_INDEX.md`.

## Repo hygiene

11. **Stay in your lane.**
    - Commit only files inside `call-it-app/reels/`, staged by name, because another session shares this folder.
    - Don't touch `call-it-app/src` or `call-it-app/website`.
    - Never switch branches, stash or reset.
