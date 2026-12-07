# Test 12: Whose story is it? × Which hook style? (a 3×2 grid)

Started 4 Dec 2026, **reworked 6 Dec** (see below). Reel: **BlinkGuess** (`src/reels/BlinkGuess.tsx`), 43.9 s, built free in code with the **ChatGPT cast** (Maya and Leo close-ups; the bettors as their in-app avatars). Music synthesised (`reel-research/tools/blink_audio.py`).
Renders: six files `out/T12*.mp4` (1080×1920, 30 fps, −13.9 LUFS). Proof-check: `TEST11_12_proofcheck.md`.
Question: the real bank prompt basic-14st9od, "How many times does the average person blink in a day?" (type SPOKEN_CLOSEST, answer "About 15,000–20,000"). The app's rule: count down 3-2-1, both say a number, closest wins. Classic mode, points only: **paid-ad-safe**.

## Why a grid (owner, 4 Dec)

The owner asked for variants *of* variants, "to truly understand WHAT it is that makes a reel successful". This reel has two things worth testing that don't depend on each other, so it's a 3×2 grid: **6 cuts, one build**. Each factor gets 2–3 cuts at each level, which makes its main effect much more reliable than a single A-vs-B.

## The story (identical in all six)

A bright pop-art quiz set with two chunky cards: **Maya** ("knows every fact", yellow) vs **Leo** ("guesses everything", red). The wheel → BASIC KNOWLEDGE → the question. Sam, Priya and Jordan bet on Maya (75%); only **Ava** backs Leo (25% → UNDERDOG ×3). The question stays on screen while they bet and while they guess. "closest number wins 🔢", 3-2-1, SAY IT! Maya: "1,200!" Leo: "20,000?" The backers cheer. A **number line** shows the answer (about 15,000–20,000, pin at ≈17,000): Maya's guess turns red "1,200 ✗", Leo's gold "20,000 ✓". UNDERDOG WINS ×3. End card.

The number line exists so a cold viewer *sees* "closest wins" instead of reading about it.

## Factor 1: perspective (whose story)

| | **A: Narrator** | **B: Backer POV** (you are Ava) | **C: Underdog POV** (you are Leo) |
|---|---|---|---|
| Hook words | she never loses trivia. | POV: you're the only one who bet on Leo | POV: nobody bet on you. |
| Pile-on → lone backer | Everyone backs *Maya*… 👀 → …except *Ava*. 😳 | Everyone backs *Maya*… 👀 → …except *me*. 😬 | Everyone backs *Maya*… 😶 → …except *Ava*. 🥹 |
| While they guess | who's closer? 👀 | please be close, Leo 🙏 | i just guessed 😅 |
| Payoff | Ava called it! *Leo and Ava ×3 points* 🎉 | told you. *Leo and me ×3 points* 😌 | me and my one believer: *×3 points* 🎉 |
| "you" tag | — | on Ava's avatar | "Leo (you)" |
| End question | Who's the know-it-all in your group? | Who would YOU have bet on? 👇 | Who in your group would nobody bet on? 👇 |

**6 Dec rework (owner feedback, `DESIRE_PLAYBOOK.md` §4–5), the same in all six:** after the question card, "Which friend wins this? 🤔" (the app's WHO WINS? CALL IT! buttons) → "*You* decide who you back. 👇" → the pile-on → the lone backer's avatar wobbles between the sides and lands on Leo → "33% of the vote or less = UNDERDOG ×3 points" with a dashed "×3 pts?" promise. Every ×3 says points; the end card says "Back the underdog. Win ×3 points."; the wheel line says "game night". Cost: +5.4 s (38.5 → 43.9 s). The perspective variable now lives in the hook, the pile-on/lone-backer pair, the guess line, the payoff and the end question.

## Factor 2: hook style (REEL_PLAYBOOK A2/C3)

| **1: Big title** (staccato, lines land at 0 / 0.7 / 1 s) | **2: Native bar** (white caption bar, from frame 0) |
|---|---|
| The same words in big bold capitals | The same words, lowercase where natural, looking like organic content |

The six IDs: `T12A1-Narrator-Title`, `T12A2-Narrator-Bar`, `T12B1-Backer-Title`, `T12B2-Backer-Bar`, `T12C1-Underdog-Title`, `T12C2-Underdog-Bar`. The hook holds 5 s in all six, so the 9-word backer title is readable after its last line lands.

## What it answers

| Compare | The question |
|---|---|
| **A vs B vs C** (average both styles) | Which perspective makes people share, comment and follow? **B is the one that sells betting** (the owner's main download motivator); C is the classic underdog identity hook. |
| **Title vs Bar** (average all three) | Does the native bar beat the big title on % past 3 s? Playbook C3 says bar for POV hooks and title for situation hooks. This tests it on 3 hooks instead of Test 1's one. |
| **The interaction** | Does the bar help the POV hooks (B, C) more than the narrator hook (A)? If yes, C3 is confirmed. |

## Evidence

- **For POV:** Insight's identical animation got 12.2M views with a POV hook vs 3.4K with none (playbook A1). Test 1 D/E use POV once.
- **Against:** POV can read as a meme template and hide the product. The narrator version names the conflict more clearly.
- **Verdict:** test it. The grid costs six postings but no new build.

## Predictions

| Question | Prediction | Confidence |
|---|---|---|
| Perspective with most shares / comments | **B (backer)**: "who would you have bet on?" invites a bet | Medium |
| Perspective with most % past 3 s | **C (underdog)**: shortest, most personal hook | Low–Medium |
| Hook style on % past 3 s | **Bar** wins for B and C, **title** wins for A (C3) | Low |

## Posting protocol

Six Instagram trial reels over **two days** (three a day, about an hour apart, mixing perspectives and styles so no factor always goes first). Same caption, hashtags and cover (frame 0). After 72 h: the usual insight screenshots + the top 10 comments.

**Caption, pinned comment and posting order (all six):** see `TEST12_captions.md` (7 Dec). Test 12 is the **first trial-reel experiment** on the new Underdog Instagram account (owner, 7 Dec). Track it in the Google Sheet "Underdog Reel Tracker".

## How we'll decide

- Perspective: compare the **average** of each pair (A1+A2, B1+B2, C1+C2) on shares, comments and follows per 1K.
- Hook style: compare the **average** of the three titles vs the three bars on % past 3 s and views.
- A winner needs to be about **20% ahead**. With one posting each, treat small gaps as noise.

## Scoreboard (fill in after 72 h)

| | A1 | A2 | B1 | B2 | C1 | C2 |
|---|---|---|---|---|---|---|
| Posted (day, time) | | | | | | |
| Views | | | | | | |
| % past 3 s | | | | | | |
| Avg watch time | | | | | | |
| % to the end | | | | | | |
| Comments / 1K | | | | | | |
| Shares / 1K | | | | | | |
| Saves / 1K | | | | | | |
| Follows / 1K | | | | | | |
| What the comments say | | | | | | |
