# Test 13: What should the first 7.5 seconds say? (story hook vs "In this game…" vs story + promise)

Built 8 Dec 2026 by the daily reel agent. Reel: **SnackGuess** (`src/reels/SnackGuess.tsx`), 46.3 s, built free in code with the **ChatGPT cast** (Maya, Priya and Sam close-ups; the bettors as their in-app avatars). Music synthesised (`reel-research/tools/snack_audio.py`).
Renders: `out/T13A-Story.mp4`, `out/T13B-InThisGame.mp4`, `out/T13C-StoryPromise.mp4` (1080×1920, 30 fps). Proof-check: `TEST13_proofcheck.md`. Captions: `TEST13_captions.md`.
Question: the real bank prompt **"What's {friend}'s go-to snack at 2am?"** (Know Your Friends, type SUBJECT_JUDGED). The app's rule, worded as the app words it: *"{name} secretly locks in the real answer. Best guess wins."* Classic mode, points only: **paid-ad-safe**.

## Why this test (and why now)

- **The owner's 7 Dec rule:** about one concept in three should test the **"In this game…" opener**, which says what the fun is from 0.0 s, so the wrong viewers leave early and the right ones stay. No concept has tested it yet.
- **It is also an open question in LEARNINGS** (Test 7, voice-over vs text) and REEL_PLAYBOOK A4 (every voice-over hit starts at 0.0 s by explaining the game).
- **Voice:** `reel-research/voice/VOICE.md` says no voice is approved yet, so the opener is **text only**. This tests the *words* of the "In this game…" opener; the voice is a later test (Test 13b) once the owner picks a voice.
- **Category:** Tests 8–10 were physical, 11 a word race, 12 trivia. **Know Your Friends** is new, and it's the most "your friends" category in the app (and the picker's highest-weighted fun category).

## The story (identical in all three after 7.5 s)

A 2 AM kitchen: navy night, tiled wall, fridge glow, a neon "2:00 AM". **Maya** ("10-year best mate", yellow) vs **Priya** ("3-month friend", blue). The wheel → KNOW YOUR FRIENDS → "What's Sam's go-to snack at 2am?" → "Sam secretly locks in the answer. 🤫" (Sam's card gets a 🔒; the app's "BEST GUESS WINS" chip). "Which friend wins this?" → "You decide who you back." (the app's WHO WINS? CALL IT! buttons) → Sam, Jordan and Ava pile onto Maya one by one → Leo's avatar hovers… lands on Priya alone → UNDERDOG stamp + "33% of the vote or less = UNDERDOG ×3 points" with the dashed "×3 pts?" on Leo. Maya: "Pizza. Obviously. 🍕" Priya: "Dry cereal. From the box. 🥣" The backers cheer. "Sam's locked answer… 🔒" → the chip flips gold: **"dry cereal, straight from the box 🥣"** → pizza ✗ / dry cereal ✓ → UNDERDOG WINS ×3 POINTS → "Leo called it! Priya and Leo ×3 points 🎉", Maya and Sam laughing (a warm ending, D8). End card: "Who knows YOU best? Tag them 👇".

## Beat sheet (frames at 30 fps; hold rule = 1 s + 0.3 s per word, counted from fully visible)

| Time (s) | Frames | On-screen line | Words | Needs | Gets | What animates | Sound | Rule |
|---|---|---|---|---|---|---|---|---|
| 0.0–4.4 | 0–133 | **Opener block 1** (varies, below) | A/C 5, B 8 | 2.5 s (A/C), 3.4 s (B) after the last line lands (1.0 s) | 3.4 s | Staccato lines at f0/f20/f31; Maya smug→laughing, Priya shocked; slow push-out | pops; groove from f0 | A1, A2 |
| 4.4–7.5 | 133–226 | **Opener block 2** (varies) | A 4, B/C 7 | 2.2 s / 3.1 s | 3.1 s | Line pops | whoosh | A3 |
| 7.5–10.4 | 226–311 | game night: the app spins… 📱 | 6 | 2.8 s | 2.8 s | Hero wheel, lands KNOW YOUR FRIENDS at 9.2 s | wheel ticks, ding | D6 |
| 10.4–13.7 | 311–411 | (card) What's Sam's go-to snack at 2am? | 7 | 3.1 s | 3.3 s | The app's challenge card | reveal | A6 |
| 13.7–16.5 | 411–495 | Sam secretly locks in the answer. 🤫 | 6 | 2.8 s | 2.8 s | Sam's card + "BEST GUESS WINS" chip pop; 🔒 slams at 14.9 s | pop, thunk | A4 |
| 16.5–18.7 | 495–561 | Which friend wins this? 🤔 | 4 | 2.2 s | 2.2 s | CALL IT! buttons; Priya gulps | whoosh, pops | D1 |
| 18.7–21.2 | 561–636 | You decide who you back. 👇 | 5 | 2.5 s | 2.5 s | Buttons pulse | 4 clock ticks | D1 |
| 21.2–23.2 | 636–696 | Everyone backs Maya… 👀 | 3 | 1.9 s | 2.0 s | Sam, Jordan, Ava land 0.47 s apart; % climbs | coins + rising dings | D4 |
| 23.2–25.2 | 696–756 | …except Leo. 😳 | 2 | 1.6 s | 2.0 s | Leo hovers, lands on Priya alone at 24.5 s; punch-in | drumroll → land | D3, D4 |
| 25.2–29.2 | 756–876 | 33% of the vote or less = UNDERDOG ×3 points | 10 | 4.0 s | 4.0 s | UNDERDOG stamp; "×3 pts?" dashed on Leo | underdog sting | §4 step 6 |
| 29.2–31.3 | 876–938 | Maya: "Pizza. Obviously. 🍕" | 3 | 1.9 s | 2.1 s | Speech bubble; "pizza 🍕" above her card; cheers | pop | D5 |
| 31.3–33.9 | 938–1018 | Priya: "Dry cereal. From the box. 🥣" | 5 | 2.5 s | 2.7 s | Bubble; "dry cereal 🥣"; Sam shocked | pop, boing | D5 |
| 33.9–36.8 | 1018–1103 | Sam's locked answer… 🔒 | 3 | 1.9 s | 2.8 s | Chip flips gold at 34.9 s; ✗/✓ at 35.8 s | drumroll, reveal, buzzer, jackpot | D4 |
| 36.8–38.3 | 1103–1148 | (burst) UNDERDOG WINS ×3 POINTS | — | — | 1.5 s | Burst + rays | fanfare | A10 |
| 38.3–41.7 | 1148–1250 | Leo called it! Priya and Leo ×3 points 🎉 | 8 | 3.4 s | 3.4 s | Leo's chip "×3 pts", Maya + Sam laughing | coins | D8 |
| 41.7–46.3 | 1250–1390 | End card: Who knows YOU best? Tag them 👇 + standard card | 6 + card | 2.8 s | 4.7 s | Kit EndCard, both store badges | pop, warm outro | A14, D7, D9 |

**Fixed before rendering:** the first build held block 1 for 3.5 s in total, which left B's 8-word title only 2.5 s after its last line landed (needs 3.4 s). The opener was stretched to 7.5 s in all three (block 1 to 4.4 s), so every cut keeps the same timing after the opener. Cost: +0.9 s (45.5 → 46.3 s).

## The variants (the ONE thing that differs: the opener, 0–7.5 s)

| | **A: Story** (control) | **B: "In this game…"** | **C: Story + promise** |
|---|---|---|---|
| Block 1 (0–4.4 s, big staccato title) | 10 YEARS / VS / **3 MONTHS.** | IN THIS GAME, / YOU BET ON / **YOUR FRIENDS.** | 10 YEARS / VS / **3 MONTHS.** |
| Block 2 (4.4–7.5 s, caption line) | Who knows **Sam** better? 🤔 | Back the one nobody picks: **×3 points.** | Back the one nobody picks: **×3 points.** |
| What the first 7.5 s tell a stranger | A rivalry (curiosity) | What the game is and why it pays | A rivalry, then why it pays |

Everything else (pictures, timing, music, sounds, end card, caption, cover style) is identical. All three are 46.3 s.

## What each comparison answers

| Compare | The question |
|---|---|
| **A vs B** | Does opening by saying what the game is ("In this game…") cost reach (% past 3 s) and gain intent (comments, follows, profile visits, desire rate)? This is the owner's question. |
| **A vs C** | Same hook; does putting the ×3 promise at 4.4 s (instead of a curiosity question) raise intent without costing the hook? |
| **B vs C** | Both promise ×3 by 7.5 s. Does the explainer framing ("In this game…") or the story hook do better? |

## Evidence

- **For B (the "In this game" opener):** 18 of 19 animated competitor hits had a voice-over that starts at 0.0 s, and most teach the rules in plain "then…" steps (REEL_PLAYBOOK A4; Social Gamebox's "here's how it works" reels: 6.6M / 2.1M). The owner's reasoning: people who don't like this kind of game leave early, and the ones who stay are buyers.
- **For A (story hook):** A1 is High confidence: hits open on a situation or friendship risk on frame 0 ("4 AMIGOS. 1 SOFÁ. 0 PLANES.", "POV: how to lose friends in 30 seconds?"). Generic or product-first openings flop (A15). "10 years vs 3 months" is a situation + tension, and it creates curiosity.
- **Against B:** without the voice, B's opener is a text explanation, which is closer to the product-first openers that flopped (A15: "The best game for summer???"). The voice may be what made the explainers work. So a B loss would *not* prove the voice-over version loses.
- **C** is the compromise the playbook suggests: situation first (A1), then the unique reward early (STRATEGY lead message "Back the underdog. Win ×3.").

## Predictions

| Question | Prediction | Confidence |
|---|---|---|
| % past 3 s | **A ≈ C > B** (the story hook stops more scrollers; B is a text explainer without its voice) | Medium |
| Avg watch % | **B ≥ C > A**: whoever stays in B wants to know the game | Low |
| Comments + follows + profile visits per 1K | **C** best (hook + promise), B second | Low |
| Desire rate (I + Q + S) | **B** or **C** above A | Low |

## Posting protocol

Three Instagram **trial** reels on **one day, Thu 10 Dec**: 14:30 **C**, 19:00 **B**, 21:30 **A** (Test 12 gave the narrator/control-type cut the 19:00 slot, so this time the control gets the late slot). Same caption, hashtags, pinned comment and cover (the ~1.5 s frame, whole hook visible) on all three. After 72 h (Sun 13 Dec): the insight screenshots + the top 20 comments, coded I/Q/S/R/E/O/N.

## How we'll decide

- **Reach cost:** % past 3 s, B vs A. A gap of 20%+ in A's favour = "the text explainer costs reach".
- **Intent gain:** comments + follows + profile visits per 1K and the desire rate, B and C vs A. A 20%+ gain = "saying the fun early wins intent".
- If B loses reach **and** wins intent, that's the owner's hypothesis confirmed; then build Test 13b with the voice (when approved).
- One posting each: treat gaps under 20% as noise, and repeat a surprising result before trusting it.

## Scoreboard (fill in after 72 h)

| | A: Story | B: In this game | C: Story + promise |
|---|---|---|---|
| Posted (day, time) | | | |
| Views | | | |
| % past 3 s | | | |
| Avg watch time | | | |
| % to the end | | | |
| Comments / 1K | | | |
| Shares / 1K | | | |
| Saves / 1K | | | |
| Follows / 1K | | | |
| Profile visits / 1K | | | |
| Desire rate (I+Q+S)/comments | | | |
| What the comments say | | | |
