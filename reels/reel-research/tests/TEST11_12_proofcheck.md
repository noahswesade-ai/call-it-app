# Tests 11 and 12: proof-check report

4 Dec 2026, against `story/PROOF-CHECK.md`, for all 9 cuts (T11 A–C, T12 A1–C2). Method:
1. Stills at every beat during the build.
2. A contact sheet of the **final MP4s** at 2 frames/second (`reel-research/tools/qa_reel.sh`), checked beat by beat.
3. A reading-time table for every text block.
4. ffmpeg loudness, peak and black-frame checks.

**Problems found and fixed before sign-off** (so the owner doesn't have to):

| Reel | Problem | Fix |
|---|---|---|
| T11 | The lanes were invisible on frame 0 (they sprang in) | On screen from frame 0 |
| T11 | The 3-line hook ran into Sam's lane | 2 lines |
| T11 | The letter trail read forwards ("T UVW" looked like the normal alphabet) | The trail sits left of the tile: "W V U [T]" |
| T11 | UNDERDOG / STUCK stamps covered the name tag, then Sam's timer | Moved onto the shoulders of each face circle; no wrapping |
| T12 | Stamps covered the characters' chins; guess bubbles covered the type labels | Shorter cards; guesses above the cards; the verdict lives inside the guess bubble (red ✗ / gold ✓) |
| T12 | Big empty band between the caption and the cards | The question stays on screen there while they bet and guess |
| T12 | The 9-word backer title hook wasn't readable before it left | Hook 5 s in all six cuts |
| T12 | 5 s of static hook (the "something new every 2 s" rule) | Faces react during the hook + slow push-in |
| T12 | Peaks above 0 dBFS after loudness normalising | Peak limiter added to the QA script; all ≤ −1.2 dBFS |

## 1. Cold viewer (both reels)

| Check | T11 | T12 |
|---|---|---|
| Head-to-head with names | PASS: lanes with names + type tags | PASS: cards with names + type labels |
| Wheel picks the challenge | PASS: hero wheel spins → PHYSICAL | PASS: → BASIC KNOWLEDGE |
| Challenge readable | PASS: real card | PASS: real card, then kept on screen |
| Bets visible, pile-up shows the favourite | PASS: 75% on Sam | PASS: 75% on Maya |
| Underdog rule explained | PASS: exact wording + gold lane | PASS: same |
| How it's won is clear | PASS: progress bars, DONE! vs STUCK ON M | PASS: number line, ✗ / ✓ |
| Payoff: underdog *and* backer ×3 | PASS | PASS |
| What it is / how to get it | PASS: standard end card | PASS |

## 2. Hook

| Cut | Words | On screen at frame 0 | Holds | Needs | Result |
|---|---|---|---|---|---|
| T11 all | NOBODY BET ON HER. (4) | yes + sound | 3.0 s | 2.2 s | PASS |
| T12 A1 / A2 | she never loses trivia. (4) | yes | 5.0 s | 2.2 s | PASS |
| T12 B1 / B2 | POV: you're the only one who bet on Leo (9) | yes | 4.0 s after the last line lands | 3.7 s | PASS |
| T12 C1 / C2 | POV: nobody bet on you. (5) | yes | 5.0 s | 2.5 s | PASS |

The opening shows emotion in all of them (smug favourite, nervous underdog).

## 3. Readability (1 s + 0.3 s per word), every block

**T11:**
| Block | Needs | Shown | Result |
|---|---|---|---|
| the app spins… | 1.9 s | 3.1 s | PASS |
| Challenge card (9 words) | 3.7 s | 3.8 s | PASS |
| bet on your friends | 2.2 s | 2.3 s | PASS |
| 33% … UNDERDOG ×3 | 3.4 s | 3.5 s | PASS |
| B: say it with them / C: your bet? Sam or Priya | 2.2 / 2.5 s | 2.5 s | PASS |
| Sam is flying… | 1.9 s | 2.3 s | PASS |
| wait… is he singing the song? | 2.8 s | 2.9 s | PASS |
| Priya hasn't stopped once | 2.2 s | 2.2 s | PASS |
| Leo called it! Priya and Leo ×3 | 3.1 s | 3.5 s | PASS |

**T12:**
| Block | Needs | Shown | Result |
|---|---|---|---|
| Question card (11 words) | 4.3 s | 4.4 s (then kept on screen) | PASS |
| Bets line, longest: "bet on your friends and cheer them on" (8) | 3.4 s | 3.5 s | PASS |
| 33% … UNDERDOG ×3 | 3.4 s | 3.5 s | PASS |
| closest number wins | 1.9 s | 2.3 s | PASS |
| Guess line, longest: "please be close, Leo" (4) | 2.2 s | 2.3 s | PASS |
| the answer: about 15,000–20,000 | 2.2 s | 3.7 s | PASS |
| Payoff, longest: "Ava called it! Leo and Ava ×3" (7) | 3.1 s | 3.5 s | PASS |

| Check | Result |
|---|---|
| One text block at a time in the top band | PASS |
| Text never covers a face | PASS (after the fixes above) |
| Safe zones: text and UI in x 40–920, y 252–1500 | PASS |
| Minimum sizes (hook ≥ 90, lines ≥ 56, labels ≥ 40) | PASS |

## 4–7. Design, pacing, audio

| Check | T11 | T12 |
|---|---|---|
| Its own look | Arcade speed-run HUD, neon grid | Pop-art quiz set, number line |
| Uses the cast | Sam, Priya close-ups with talk, faces | Maya, Leo close-ups with talk, faces |
| Sells the fun (owner) | Hype bet line, backers bounce + shout during the race | Same, plus the POV lines in B/C |
| Something new every ~2 s | PASS | PASS (after the hook fix) |
| Rising action → payoff | PASS | PASS |
| Music follows the beats | Chiptune groove → ticking countdown → double-time race → dead stop on the blank → release | Marimba quiz bounce → ticking clock + drumroll → release on the answer |
| Every event has a sound | wheel ticks + ding, coins, underdog, beeps, letter blips per racer, scratch, buzzer, jackpot, fanfare | wheel, coins, underdog, beeps, pops on guesses, drumroll, ding on the answer, buzzer, jackpot, fanfare |
| Meme sounds | FAIL (known): still need the owner's picks |
| Loudness | −14.0 LUFS, peaks −0.8 dBFS | −13.9 LUFS, peaks ≤ −1.2 dBFS |
| 1080×1920, 30 fps, no black frames | PASS, 37.2 s | PASS, 38.5 s |

## 8–12. Rules

| Check | Result |
|---|---|
| End card asks a question tied to the hook | PASS (it is the variable in T11; per perspective in T12) |
| Classic only, no drinks: paid-safe | PASS |
| Adults only, no competitor names, no fake claims | PASS |
| Facts are the app's own | PASS: T12's answer is the bank's "About 15,000–20,000" |
| Plain-text "App Store", standard end card | PASS |

**Open items:** meme sounds (owner). Length is 37–38.5 s, above playbook C1's 25–35 s; Test 10 will tell us whether that matters.
