# Test 16: Does a male or a female narrator keep more people watching? ("cold pizza", 11 Dec 2026, daily agent)

- **Concept:** a hook-first **family / game-night** reel (the audience rotation: Test 15 was party). Classic only, no drinks, so it is also the first reel built to be **paid-ad safe**.
- **Challenge:** the real bank prompt **"Name breakfast foods."** (Basic Knowledge, `[Turns · Easy]`), with the app's real Turns rule: *"Take turns answering. Repeat one, stall for 5 seconds or get one wrong and you lose."* (`src/i18n/game/en.ts`, `ph.rule.turns`). Turns hasn't been used in any reel yet (T12 trivia, T13 know your friends, T14 straight face, T15 physical).
- **Build:** `src/reels/ColdPizza.tsx`; timeline + voice from `reel-research/tools/t16_build_vo.py`; score from `reel-research/tools/t16_audio.py`.
- **Art:** existing cast only (puppets, sofa room, kitchen-free), the existing `t15_grandma` plate for the family line, real app screens F1 and F2 (A17). No new images (an unattended run can't ask the owner's ChatGPT).

## Why this test (and why now)

- Every reel now has a voice-over (owner, 8 Dec), and the voice starts at 0.0 s, so the narrator is part of the hook. Yet the voice itself has never been tested: Tests 13–15 all used the same female Kokoro voice (`af_heart`).
- `reel-research/voice/VOICE.md` names the male voices (`am_michael`, `am_puck`) as alternatives *"to use as a test variable (male vs female voice), not at random"*. This is that test.
- It is a clean one-caveat test: the picture, captions, music, sound effects and every timing are identical (the timeline is built from the longer take of each line, so both voices fit the same frames).
- Not chosen: D-T1 (dropping "You decide who you back" breaks an owner rule), D-T5 (end question; only the few who reach the end see it, so it needs bigger samples), D-T6 (the owner already wants warm endings). Opener and hook-direction tests (13, 15) have no results yet.

## The hook (designed first, REEL_PLAYBOOK A0, direction 1: not an ad)

| | 0–4 s |
|---|---|
| Picture | Extreme close-up of Sam, frozen in panic. A 5-second ring drains under his face (green → gold → red), the screen pulses red on every second, a sweat drop slides down. On "1": freeze frame, colour drains. |
| Sound | No music. Clock beeps getting louder, ticks between them, then a record scratch on the freeze. |
| Voice | "Five seconds." … "Name a breakfast food." … "He eats breakfast every single day." |
| Why they stay | Everyone has blanked on an easy question under pressure (recognition, A1). Will he say anything? What's at stake? |
| First "app/game" mention | "Each round of Underdog…" at about 5 s |

**How the story pays it off:** the same shot comes back at the climax (Sam's last turn), now with stakes spelled out (A0b): "If he blanks, Priya wins, and Leo gets triple points. Can she prove them all wrong?" → freeze → "…COLD PIZZA?!" → buzzer.

## The story (identical in both cuts; final cut 53.3 s)

1. **Hook** (above), 0–5.7 s.
2. **The round:** "In Underdog, two friends go head to head." The in-game wheel spins and lands on Basic Knowledge; the real question card pops: "Name breakfast foods." "Stall for five seconds, and you lose." (the app's own Turns rule).
3. **Face-off:** "This round, Sam versus Priya." Split screen, VS stamp, name pills: Sam 🍳 the food guy, Priya 🤫 the quiet one.
4. **The backing beat (owner's 5 steps, DESIRE §4):** "Which friend wins this?" → "You decide who you back." + a 3·2·1 (D1) → "Everyone bets on Sam." (Jordan, Maya, Ava chips land one at a time, rising dings) → "Except Leo." (his chip hovers… lands alone on Priya, record scratch, dashed "×3 pts?") → the real app reveal + UNDERDOG takeover: "A third of the vote or less? Underdog. Triple points."
5. **The duel (mini-climax 1):** Sam: "Eggs!" Priya: **"Shakshuka."** (gold bubble, rimshot, Sam's face drops).
6. **Sam's last turn (mini-climax 2, the hook's callback):** "Sam's turn. If he blanks, Leo scores triple points." The ring drains, heartbeat, **freeze on "1"**.
7. **Reversal (mini-climax 3):** "…COLD PIZZA?! 🍕" → buzzer + ❌.
8. **Resolution + warm ending (D8):** the room: shock turns to laughter, Sam included. "Priya wins! She proved them all wrong." → real payoff screen: "Leo called it. Triple points!"
9. **Family line:** the grandma's-80th plate: "Game night… or grandma's eightieth."
10. **End card** (`audience="family"`): "Does cold pizza count? 🍕👇" (voice: "So, does cold pizza count?").

Cut from the first draft to get from ~70 s to 53 s: "Sam goes first", Pancakes/Bacon, "Priya is not messing around", "Can she prove them all wrong?", "Cold pizza does not count!" (the buzzer says it) and a separate warm-ending shot.

## Audience: why this is a family / game-night reel (written reason, PARTY_POSITIONING)

The hook-first rotation (owner, 10 Dec) makes this concept the **family** one, because Test 15 (steady hand) was party. So: no sips, no Party mode, no pregame line (`EndCard audience="family"`), Classic only. The "when/where/with whom" answer is "game night… or grandma's 80th" (the family organiser persona, PROOF-CHECK §0). Grandma Rosa appears only on the family plate, never in a party scene (CAST rule). Being drink-free also makes this the first reel that could become a paid ad unchanged (once the audio is licensed, which it already is: everything is synthesised).

## Beat sheet

See `TEST16_beats.md` (generated from the real timeline: every line, its word count, the hold it needs and the hold it gets).

## The variants (the ONE thing that differs: the narrator's voice)

| | A · `T16A-ColdPizza-Her` | B · `T16B-ColdPizza-Him` |
|---|---|---|
| Voice | Kokoro `af_heart` (female, our default since 8 Dec) | Kokoro `am_michael` (male) |
| Everything else | identical: picture, captions, music, SFX, timings, end card, caption, hashtags, pinned comment, cover | identical |

Both voices are free and local (Kokoro, Apache-2.0). Every line in both voices was checked by local Whisper against the script (`reel-research/voice/t16_picks.json`).

## What the comparison answers

- **% past 3 s and average watch %:** does the narrator's voice change how many people stay through the hook? (The voice is heard from 0.0 s.)
- **Comments, shares and follows per 1K:** does one voice make the reel feel more like a friend telling a story (more comments, D2) or more like an ad?
- Secondary: compared with Tests 13–15 (all female), it tells us whether our voice choice has been holding results back.

## Evidence

- **For a test (not a default):** REEL_PLAYBOOK A4: 18 of 19 animated hits had a voice-over; the competitor set mixes male and female narrators, with hits on both sides, so the research does not pick one. VOICE.md flags male vs female as the test to run.
- **For female (A):** our default; the owner confirmed `af_heart` as the most natural voice (8 and 10 Dec). Kokoro's highest-rated voice.
- **For male (B):** the party-game audience in our research skews to young men in the comment samples (DESIRE §1, weak evidence); a male narrator saying "he eats breakfast every single day" may read as a friend teasing a friend.
- **Against reading too much into it:** one pair, Instagram variance is huge (REEL_PLAYBOOK A16: the same reel got 3.3K to 12.2M views). Treat a gap under ~20% as "no difference yet" (STRATEGY §5).

## Predictions

| Metric | Prediction | Confidence |
|---|---|---|
| % past 3 s | No clear difference (< 20% gap) | Medium |
| Average watch % | A slightly higher (the owner's tuned, natural voice) | Low |
| Comments / 1K | About the same; the cold-pizza debate drives both | Low |
| Overall pick | **A** (female, af_heart), because it is the owner-approved, most natural read | Low |

If B wins by 20% or more on % past 3 s or follows, repeat the test once on the next family concept before switching the default.

## Posting protocol

Two Instagram **trial** reels on **Sun 13 Dec** (the first free day after Test 14 on Sat 12 Dec): **14:30 B (male)**, **21:30 A (female)**. B goes first so the default voice doesn't always get the first slot. The 19:00 slot is left free for the Spanish post (not built tonight, see below). Same caption, hashtags, pinned comment and cover. After 72 h (Wed 16 Dec): insight screenshots + the top 20 comments coded I/Q/S/R/E/O/N, plus a count of comments that answer the cold-pizza question.

## How we'll decide

1. Main metric: **% past 3 s**, then **average watch %**.
2. Tie-break: comments + follows per 1K.
3. A gap under 20% = no difference: keep `af_heart` (the owner's pick).
4. Log the lesson in LEARNINGS.md and VOICE.md.

## Not built tonight

- **The Spanish version of yesterday's concept (Test 15).** Test 15 is still being reworked with the owner (v6 on 10 Dec; the owner asked for one base reel first, variations only after their OK), so translating it now risks translating a cut that changes. The 19:00 slot on Sun 13 Dec stays free for it.

## Scoreboard (fill in after 72 h)

| | A: Female narrator | B: Male narrator |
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
| Cold-pizza answers in comments | | |
| Desire rate (I+Q+S)/comments | | |
| What the comments say | | |
