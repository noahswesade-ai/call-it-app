# Test 14: Does a small "Underdog · free app" tag from 5 s turn viewers into searchers? (DESIRE D-T4)

Built 9 Dec 2026 by the daily reel agent (unattended, 04:45–06:15). Reel: **StraightFace** (`src/reels/StraightFace.tsx`), 45.9 s, built free in code with the **ChatGPT cast** (Leo, Priya and Sam close-ups; the bettors as their in-app avatars). Music synthesised (`reel-research/tools/straight_audio.py`). Voice-over: Kokoro `af_heart` (`reel-research/voice/scripts/t14.json` → `public/vo/t14.wav`), from 0.0 s, on both cuts.
Renders: `out/T14A-NoTag.mp4`, `out/T14B-NameTag.mp4` (1080×1920, 30 fps). Proof-check: `TEST14_proofcheck.md`. Captions: `TEST14_captions.md`. Storyboard: `out/T14_storyboard.png` (variant B).

**Question:** the real bank prompt (Party · Easy) **"Keep a straight face while the room tells terrible jokes — first to laugh loses."** **Party-led, 18+, organic only** (not for paid ads). Scoring as the app does it in Party mode (`src/game/scoring.ts`): right calls score ×3 points when the underdog wins; wrong calls (and the loser) sip ×3.

## Why this test (and why now)

- **Usage guard:** the weekly limit was at 86% at the start (> 85%), so this run builds the **small set: one concept, two variants**, and skips the Spanish version of Test 13 (see "Not built tonight").
- **Party-led slot:** the owner's rule is about one concept in three party-led. Tests 10–13 were all points-led, so this one is set at a **pregame** with sips and "18+" on screen. It leads with the game (the bet, the underdog), not with drinking (REEL_PLAYBOOK anti-pattern).
- **The variable:** DESIRE_PLAYBOOK §6 **D-T4** has never been tested: "Name and Free tag visible from about 5 s vs at the end only." It is the test most directly about **downloads**: "what's it called / is it free?" was the most common doubt under competitor reels (24% of coded comments, DESIRE §1 finding 7). It's also a clean two-way test with a cheap build, which suits the small set.
- **Category:** Tests 8–10 physical, 11 word race, 12 trivia, 13 Know Your Friends. **Party (a face-off you can do with nothing)** is new. The straight-face challenge needs no props and no drinking to be funny.

## The story (identical in both cuts)

A warm pregame flat: magenta/orange glow, a string of party lights, a table of plain coloured cups (no bottles, no brands), a neon "PREGAME". **Leo** ("never laughs 😐", blue, the favourite) vs **Priya** ("laughs at everything", pink, the underdog). Pregame (18+) → the app's wheel → a **PARTY MODE · 18+** card with the prompt → "Which friend wins this?" → "You decide who you back." (the app's WHO WINS? CALL IT! buttons) → Sam, Jordan and Ava pile onto Leo one by one → Maya's avatar hovers… lands on Priya alone → UNDERDOG stamp + "33% of the vote or less = UNDERDOG. ×3 points… or ×3 sips 🥤", with the dashed "×3 pts?" on Maya → Sam's worst joke: "Why can't eggs tell jokes? They'd crack up. 🥚" (rimshot) → "Who cracks first…?" → **Leo cracks** (LAUGHED ✗), Priya holds (STRAIGHT FACE ✓) → UNDERDOG WINS ×3 POINTS → "Maya called it! ×3 points. The doubters sip ×3 🥤" (Maya's chip "×3 pts", "🥤 ×3 sips each" over Leo's backers; Leo laughing, not sulking: warm ending, D8) → end card "Who's the giggler in your group? Tag them 👇".

## Beat sheet (frames at 30 fps; hold rule = 1 s + 0.3 s per word, counted from fully visible)

| Time (s) | Frames | On-screen line | Words | Needs | Gets | Voice-over (starts on the frame) | What animates | Sound | Rule |
|---|---|---|---|---|---|---|---|---|---|
| 0.0–4.4 | 0–133 | THE POKER FACE / VS / THE GIGGLER. | 5 | 2.5 s | 3.4 s after the last line lands | f0 "The poker face…" f40 "versus the giggler!" | Staccato f0/f20/f31; Leo smug, Priya laughing; slow push-out | pops; groove from f0 | A1, A2, A4 |
| 4.4–7.5 | 133–226 | Pregame (18+). Who cracks first? 😶 | 5 | 2.5 s | 3.1 s | f135 "Pregame. Who cracks first?" | Line pop; **B: tag pops in at f150** | whoosh | A3, §5 18+ |
| 7.5–10.4 | 226–311 | pregame: the app spins… 📱 | 4 | 2.2 s | 2.8 s | f228 "The app spins…" | Hero wheel lands RANDOM at 9.2 s | wheel ticks, ding | D6 |
| 10.4–15.7 | 311–471 | (card) PARTY MODE · 18+ / Keep a straight face while the room tells terrible jokes. First to laugh loses. | 15 | 5.5 s | 5.3 s* | f313 the full prompt (ends f441) | The card pops | reveal | A6 |
| 15.7–17.9 | 471–537 | Which friend wins this? 🤔 | 4 | 2.2 s | 2.2 s | f473 | CALL IT! buttons; Priya gulps | whoosh, pops | D1 |
| 17.9–20.4 | 537–612 | You decide who you back. 👇 | 5 | 2.5 s | 2.5 s | f539 | Buttons pulse | 4 clock ticks | D1 |
| 20.4–22.4 | 612–672 | Everyone backs Leo… 👀 | 3 | 1.9 s | 2.0 s | f614 | Sam, Jordan, Ava land 0.47 s apart; % climbs | coins + rising dings | D4 |
| 22.4–24.4 | 672–732 | …except Maya. 😳 | 2 | 1.6 s | 2.0 s | f676 | Maya hovers, lands on Priya alone at 23.7 s; punch-in | drumroll → land | D3, D4 |
| 24.4–29.2 | 732–876 | 33% of the vote or less = UNDERDOG. ×3 points… or ×3 sips 🥤 | 13 | 4.9 s | 4.8 s | f734 "A third of the vote or less?" f786 "Underdog!" f818 "Triple points… or triple sips." | UNDERDOG stamp; "×3 pts?" dashed on Maya | underdog sting | §4 step 6 |
| 29.2–32.9 | 876–986 | Sam: "Why can't eggs tell jokes? They'd crack up. 🥚" (+ chip "😐 FIRST TO LAUGH LOSES · Sam's worst joke… 🤡") | 8 | 3.4 s | 3.0 s from the bubble (f896) | f898 the joke | Sam close-up talking; cheers "HOLD IT LEO!" / "DON'T LAUGH!" | pop, rimshot | D5 |
| 32.9–35.7 | 986–1071 | Who cracks first…? 😶 | 3 | 1.9 s | 2.8 s | f988 | Leo shocked → **cracks at 33.7 s**; verdict ✗/✓ at 34.7 s | drumroll, crack, boing, buzzer, jackpot | D4, D5 |
| 35.7–37.2 | 1071–1116 | (burst) UNDERDOG WINS ×3 POINTS | — | — | 1.5 s | — | Burst + rays (tag hidden in B) | fanfare | A10 |
| 37.2–41.2 | 1116–1236 | Maya called it! ×3 points. The doubters sip ×3 🥤 | 9 | 3.7 s | 4.0 s | f1118 "Maya called it! Triple points." f1180 "The doubters sip, times three." | Maya "×3 pts", "🥤 ×3 sips each" over Leo's backers; Leo + Priya laughing | coins | D8 |
| 41.2–45.9 | 1236–1376 | End card: Who's the giggler in your group? Tag them 👇 + standard card | 8 + card | 3.4 s | 4.7 s | f1240 "Who's the giggler in your group? Tag them!" | Kit EndCard, both store badges, pregame line | pop, warm outro | A14, D7, D9 |

\* The card prompt is the bank's exact wording (15 words); it's on screen 5.3 s and the voice reads it word for word, so the 0.2 s short is covered by the voice. The joke bubble likewise is read aloud in full.

**Fixed before rendering (storyboard pass):** (1) B's tag covered the card's "PARTY MODE · 18+" header → the card moved down 60 px in both cuts; (2) Sam's joke bubble covered the "FIRST TO LAUGH LOSES" chip → Sam's row moved down and shortened; (3) the "×3 sips each" chip sat at y≈1536, outside the safe zone → it now replaces the "75% on Leo" header at the payoff; (4) the tag overlapped the UNDERDOG burst → hidden for those 1.5 s.

## The variants (the ONE thing that differs: the name tag)

| | **A: No tag** (control) | **B: Name tag** |
|---|---|---|
| 0–5.0 s | identical | identical |
| 5.0 s → end card | nothing extra | a small gold pill, top-left of the text band: **"📱 Underdog · free app"** (36 px, under the main lines; hidden during the 1.5 s burst) + a soft pop as it appears |
| End card | standard (name, Free to play, both stores) | identical |

Everything else (pictures, timing, voice, music, sounds, caption, pinned comment, cover) is identical. Both are 45.9 s.

## What the comparison answers

| Compare | The question |
|---|---|
| **A vs B** | Does telling the viewer the name and "free" early (instead of only on the end card) raise **profile visits and link taps per 1K**, and cut the "what's it called / is it free?" comments, without costing reach (% past 3 s, avg watch %)? |

## Evidence

- **For B:** "What's it called? / Is it free? / Android?" were the most common doubts (24% of coded comments) even under reels that named the app at the end (DESIRE §1 finding 7, D7). Many viewers leave before the end card; a tag reaches them while they're still watching. A tag is small and doesn't break the story (D4: one main text block at a time still holds).
- **For A:** an always-on brand tag can read as an ad (PROOF-CHECK §0 "Feel": a fun video, not a corporate push), and ad-like signals are linked to faster scrolling (REEL_PLAYBOOK A15: product-first openings flop). Our end card already answers the four doubts.
- **Unknown:** no competitor reel in our set used a persistent tag, so we have no direct evidence either way. That's why it's a test.

## Predictions

| Question | Prediction | Confidence |
|---|---|---|
| % past 3 s | **A ≈ B** (the tag appears at 5 s, after the hook) | Medium |
| Avg watch % | **A ≥ B** (small ad-feel cost) | Low |
| Profile visits + link taps per 1K | **B > A** | Low–Medium |
| Share of "what's it called / free?" comments | **B < A** | Medium |
| Desire rate (I + Q + S) | about the same | Low |

## Posting protocol

Two Instagram **trial** reels on **Fri 11 Dec**: **14:30 A**, **21:30 B** (README rollout: 2 variants → 14:30 + 21:30; the 19:00 slot is for the Spanish post when one is built). Same caption, hashtags, pinned comment and cover (the ~1.5 s frame, whole hook visible; the tag isn't on screen yet, so the covers are identical). After 72 h (Mon 14 Dec): insight screenshots (including **profile visits** and **link taps** if shown) + the top 20 comments, coded I/Q/S/R/E/O/N, and a count of name/free questions.

## How we'll decide

- **Intent:** profile visits + link taps per 1K, B vs A. A 20%+ gain for B = "show the name early".
- **Reach cost:** % past 3 s and avg watch %. A 20%+ drop for B = the tag costs attention; then try it only on the end third.
- One posting each: gaps under 20% are noise; repeat a surprising result before trusting it.

## Not built tonight

- **Spanish version of Test 13** (LANGUAGE_PLAN: each run also builds yesterday's predicted-best variant in Spanish). Skipped by the usage guard (weekly limit 86% > 85% → one concept, two variants). The T12B2-ES build from the first-run note was also not found in the repo. The 19:00 slot on Fri 11 Dec is left free for a Spanish post if one is built later.

## Scoreboard (fill in after 72 h)

| | A: No tag | B: Name tag |
|---|---|---|
| Posted (day, time) | | |
| Views | | |
| % past 3 s | | |
| Avg watch time | | |
| % to the end | | |
| Comments / 1K | | |
| Shares / 1K | | |
| Saves / 1K | | |
| Follows / 1K | | |
| Profile visits / 1K | | |
| Link taps / 1K | | |
| "What's it called / free?" comments | | |
| Desire rate (I+Q+S)/comments | | |
| What the comments say | | |
