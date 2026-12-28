# Daily reel generation: the standard procedure (owner rule, 14 Dec 2026)

When the owner starts the day's reels ("let's generate the reels for today" or similar), **nothing is rendered until the owner has said OK twice.**

| Step | What happens | Then |
|---|---|---|
| **1. Proposal** | Write the day's plan (checklist below) to `reel-research/tests/TEST<N>_<name>.md`, send it to the owner, and summarise it in chat. No VO, no renders, no uploads. | **Wait for the owner's OK on the ideas.** Apply any changes and re-send if asked. |
| **2. First reel** | Build ONE reel only: the base/variant A, fully finished (VO, render, QA, proof-check, phone copy). Show it to the owner. | **Wait for the owner's OK on the first reel.** Fix what they ask, re-show. **The moment they OK it, send the posting guide FIRST** (Drive day folder + the copy-paste caption and pinned comment in chat): their next step is posting it. Only then start building the rest. |
| **3. The rest** | Build the other variants and the Spanish reel from the approved first reel, then QA, proof-check, upload, tracker, posting guide, commit. | Ask whether to send the day to the Instagram posting chat for drafts (CLAUDE.md rule 12). |

Research gate still applies before step 1: read `research/RESEARCH_INDEX.md`, `tests/LEARNINGS.md` and the files they point to.

## What the step-1 proposal must contain (minimum)

1. **The idea**: the concept in two sentences, persona (party or family, and why today), mode, the real bank prompt word for word, cast and who is favourite / underdog / lone backer.
2. **What we're testing**: the one variable (or grid), stated as a question.
3. **Why it matters**: the problem it answers (with the owner's numbers or tracker data), what the research says, and our hypotheses.
4. **The variations**: each one named, exactly what differs between them, and what is held identical (so the comparison is fair).
5. **What we're trying to see**: the metric that decides it (e.g. retention at 5 s / 10 s, % past 3 s, shares per 1K), the size of gap that counts (≈20%), the read-out date, and our prediction per variant.
6. **Implications**: what we will change in future reels for each possible result.
7. **Scene-by-scene storyboard**: time, picture, on-screen text, voice-over line, sound, for every variant (shared parts written once).
8. **The Spanish reel** (PAUSED since 28 Dec 2026, owner: 4 English reels a day instead; see `tests/SPANISH_SERIES.md`): what it is, which Spanish-series variable it tests (see `tests/SPANISH_SERIES.md`), and the matched comparison.
9. **Schedule**: posting slot per reel (Madrid time) and how it fits the trial-reel cap.
10. **Caption, hashtags and end-card question** per reel (draft). The final posting guide opens with copy-paste blocks: one caption and one pinned comment per language used that day.
11. **Assets and cost**: what exists, what is new, and whether anything costs money (anything paid needs a separate spending yes).
12. **Rule check**: persona fit, adults only, sips/drinks rules, "×3 points", browser-join wording, no competitor names, safe zones, length estimate (reading-time rule).
13. **Risks and open questions** for the owner.

## Why

Owner, 14 Dec 2026: reels were being built before the idea was agreed, and fixes after rendering cost a lot of time. Agreeing the plan, then the first reel, keeps every later variant built on an approved base.

## Note on the nightly agent

The scheduled nightly agent built full reels unattended (Tests 19 and 20). Under this procedure it should stop at step 1 (a proposal waiting for the owner). Changing it needs the owner's explicit go-ahead.
