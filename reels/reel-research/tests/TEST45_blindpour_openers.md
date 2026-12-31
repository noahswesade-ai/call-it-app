# Test 45: which opener makes a 3D reel work? (one idea, three re-staged variations: the blindfolded pour)

Built Thu 31 Dec 2026 (New Year's Eve), day 2 of the variation loop. Owner, 31 Dec: "create three trial reel variations of the other type of videos than yesterday (3D animation, NOT the still image ones)… see if they perform better with what we have learned. Additionally, yesterdays variations didn't get pushed besides the first one as they were TOO similar to the first, so keep this in mind."

## 1. The idea

**In two sentences:** at a New Year's party, the bartender friend and the clumsy friend both pour champagne blindfolded, to the halfway line. Everyone bets on the bartender except you; he overpours, and the clumsy one stops right on the line.

| | |
|---|---|
| **Persona** | Party / pregame friends (Test 43 was family, so it's the party side's turn) |
| **Mode** | Party round: points or sips. "Five of six bet sips" early, "everyone else drinks three sips" at the end. Adults only (18+) |
| **Bank prompt, word for word** (Party, party-1qhcwt9) | "Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins." |
| **Favourite** | Jordan, "the bartender" (yellow) |
| **Underdog** | Kai, "the clumsy guy" (blue) |
| **Lone backer** | You |

**Why this idea**
- **Everyone has a bartender friend and a clumsy friend.** That gives people someone to send it to (the reset's send trigger). The reel ends on "Send this to your bartender friend."
- **The expert loses and the clumsy one wins,** which is the underdog upset without any rules to learn.
- **You can see who won without reading:** one glass overflowing, one on the line.
- **It's New Year's Eve tonight,** and champagne is tonight's drink.

## 2. What we learned, and how this test uses it

| Lesson | Source | In this test |
|---|---|---|
| 3D reels that open on an **odd action** held best: U8 13 s / 30% / 295 views vs 6.5 s for claim openers ("In this party game…") | Test 41 notes, tracker 28 Dec | Opener A is an odd action |
| Openers that put **the viewer in it** hold better (guess-along 2–3× story reels; "you" = second person) | Test 23, `sell-the-fun` | Opener B: you are the lone backer, POV from your seat |
| **Payoff by 50%**, and most viewers leave at 4–10 s | STRATEGY_RESET §3 rule 3, RETENTION_DIAGNOSIS | Opener C shows the ending first; all three land "right on the line" at 54–57% |
| **15–25 s, hard cap 30 s** | STRATEGY_RESET rule 1 | 25.9 s / 26.8 s / 29.5 s, end card included |
| **Premise first, one rule only** | STRATEGY_RESET rule 2 | No rule block; "back the underdog = triple" is said once, at the win |
| **One overlay at a time** | STRATEGY_RESET rule 4 | Subtitles hide while the challenge card is up; one stamp at the win |
| **A cast that emotes** | STRATEGY_RESET rule 7 | New in `kit3d`: mouths (smile, grin, o, flat, frown) and blindfolds |
| **Near-copies don't get pushed** (owner, 31 Dec: T43B/C not pushed; T21A-LA refused as "too similar", 14 Dec) | owner, LEARNINGS 14 Dec | Every variation is re-staged (§3) |

## 3. The variations

**The variable: the first 3–5 seconds (the opener).** Everything after it tells the same story with the same beats and words: the challenge card, 5 of 6 on the bartender, the overflow, "right on the line", triple points, three sips, the send line, the end card.

| | T45A-BlindPour | T45B-BlindPourYou | T45C-BlindPourEnding |
|---|---|---|---|
| **Opener (tested)** | **Odd action**: "We blindfolded the bartender… and the clumsy guy… then bet on who pours better." Close-ups as the blindfolds go on | **You're the lone backer**: "Everyone at this party bet on the bartender. You bet on the guy who spills everything." Your hand holds the real bet screen | **The ending first**: the overflowing glass, the perfect one, Kai grinning, the doubters sulking: "Nobody bet on the clumsy guy. Big mistake." Then "⏪ one minute earlier" |
| **Re-staged so Instagram sees three different videos** | warm living room, fairy lights, red blindfolds, low side camera | neon pink room, black blindfolds, first-person camera from your seat | black and gold, gold blindfolds, high camera |
| Narrator | af_heart (female, our default) | am_michael (male, calm) | af_bella (female) |
| Music | party_bed | straight_bed | t20_bed |
| Subtitles | lower-case karaoke | one word at a time, caps | caps, two lines |
| End question | "Who's the underdog at YOUR party tonight?" | "Who would YOU bet on tonight?" | "Who's the clumsy one in YOUR group?" |
| Length | 26.8 s | 29.5 s | 25.9 s |
| "Right on the line" at | 15.2 s (57%) | 16.9 s (57%) | 13.9 s (54%) |

**What isn't clean, on purpose.** The voice, music, palette, camera and end question also differ. On 31 Dec the owner showed that near-identical variations don't get pushed at all, and an unpushed reel gives us no data. So the originality check comes first, and the test reads the opener mostly through **% past 3 s** and **% at 5 s**, which the later differences can't affect much. The voice is the biggest risk (Test 16 on voices has no result yet); if two variations finish close, treat it as "no difference yet".

**Hypotheses**
- **H1:** A (odd action) beats our 3D median on % past 3 s, as U8 did.
- **H2:** B (you) keeps more people from 3 to 10 s than A, because you have a stake.
- **H3:** C (the ending first) has the best % past 3 s but a lower average watch %, because the answer is already given.

## 4. How we read it

- **At ~24 h:** views, % past 3 s, average watch time, average watch %, shares (sends), saves, follows. Owner: screenshots of each retention graph.
- **Win rule:** a gap of at least 20% on % past 3 s (first read) and on sends per 1,000 views (second read).
- **Compared with:** the 3D type B median (~100 views, 6.4–8 s average watch), U8 (13 s, 30%), and yesterday's T43A.
- **Next day:** the best one goes out as a normal reel (not trial), per the variation loop.

## 5. Results (fill in at 24 h)

| Reel | Posted (Vienna) | Views | % past 3 s | Avg watch | Avg % | Shares | Saves | Follows | Notes |
|---|---|---|---|---|---|---|---|---|---|
| T45A-BlindPour | | | | | | | | | |
| T45B-BlindPourYou | | | | | | | | | |
| T45C-BlindPourEnding | | | | | | | | | |

## 6. Build notes

- Code: `src/reels/u3d/T45BlindPour.tsx` (one component, three looks); `kit3d.tsx` gains `mouth` and `blind` on `Glowy` (default off, older reels unchanged).
- Voice: `reel-research/tools/u_build_vo.py` cuts T45A / T45B / T45C (local Kokoro + Whisper, free).
- Real app screens: f1_bet-on-your-friends (B's opener), f2_the-upset (the send line, all three).
- All drawn in code; nothing paid.
