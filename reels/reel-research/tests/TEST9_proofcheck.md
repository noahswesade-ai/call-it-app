# Test 9 (party, bottle flip): proof-check report

4 Dec 2026, against `story/PROOF-CHECK.md`, for all three variants. Method: stills at every beat, frames pulled from the rendered MP4s, a reading-rule timing table, and ffmpeg loudness and black-frame checks.

## 1. Cold viewer

| Check | Result | Note |
|---|---|---|
| Head-to-head with names | PASS | Leo vs Maya face-off card + name pills on the counter |
| Challenge readable | PASS | The real card: PHYSICAL, "Bottle flip — first to land one wins!" |
| Friends bet, the pile-up is visible | PASS | Sam, Ava, Jordan → Leo 75%; Priya → Maya 25% |
| Underdog trigger explained | PASS | "33% of the vote or less = UNDERDOG ×3" (app wording) + stamp |
| Stakes clear before the action | PASS | A: "her backers score ×3 🏆"; B/C: "doubters drink ×3 🍺" |
| Winner clear | PASS | Leo ✗ ✗, Maya "LANDED IT!" in slow-mo |
| Payoff matches the real scoring | PASS | A: Maya + Priya +3 each, doubters 0. B/C: 🍺 DRINK 3 SIPS for Leo + 3 doubters (scoring.ts: loser and wrong calls drink ×3 when the underdog wins), Maya + Priya ×3 |
| What is it / how to get it | PASS | Standard end card; B/C add the 18+ and "one unlock for the whole room" line (Party Mode is a paid unlock, so "Free to play" alone would mislead) |

## 2. Hook

| Check | A / B | C |
|---|---|---|
| ≤ 8 words, on screen at frame 0, sound at frame 0 | PASS (7) | PASS (5) |
| Reading time | PARTIAL: 7 words need 3.1 s, shown 3.0 s | PASS |
| Opening shows emotion | PASS: Leo smug with the bottle, friends grinning | ← |

## 3. Readability (1 s + 0.3 s per word)

| Text | Needs | Shown | Result |
|---|---|---|---|
| the app picks Leo vs Maya | 2.8 s | 3.3 s | PASS |
| Challenge card | 3.7 s | 4.7 s | PASS |
| everyone else bets on who wins | 2.8 s | 3.7 s | PASS |
| 33% of the vote or less = UNDERDOG ×3 | 3.4 s | 3.5 s | PASS |
| Stakes line B/C (6 words) | 2.8 s | 2.8 s | PASS |
| Stakes line A (7 words) | 3.1 s | 2.8 s | PARTIAL (0.3 s short; the same slot in all variants keeps the timing identical) |
| Payoff line + banner | 2.8 s | 3.7 s | PASS |
| End card (B/C have about 8 more words) | ~5–5.5 s | 5.0 s | PASS (A) / PARTIAL (B, C) |

| Check | Result |
|---|---|
| Text never covers a face | PARTIAL: Leo's "watch and learn." bubble (0.4–3 s) covers Ava's and Jordan's faces in the back row. Names stay visible; their faces don't matter until the bets |
| Safe zones | PASS: text and UI in x 70–920, y 270–1500 |
| Minimum sizes | PASS: hook 100/112; lines 64–66; card 70; labels 40–44 |

## 4–7. Design, pacing, audio

| Check | Result | Note |
|---|---|---|
| Its own look | PASS | A warm night kitchen, two-row counter staging, a tabletop close-up for the flips |
| Something new every ~2 s | PASS | |
| Rising action → payoff | PASS | Brag → face-off → bets pile on Leo → UNDERDOG → stakes → misses → slow-mo land → ×3 → consequences |
| Music + SFX | PASS | 128 bpm pregame groove (synth), riser into the stakes, tension under the flips, release on ×3; whoosh/clatter per miss, drumroll, thunk on the land, gulps per sip (B/C), coins (A) |
| Meme sounds | FAIL (known) | Needs the owner's picks |
| Loudness | PASS | −13.7 / −13.5 / −13.5 LUFS, peaks ≤ −0.8 dBFS |
| 1080×1920, 30 fps, no black frames | PASS | 37.1 s |

## 8–12. Rules

| Check | Result |
|---|---|
| Party is organic only, 18+ shown | PASS: "🍺 PARTY MODE · 18+" tag on the card and board; 18+ line on the end card; 18+ in the caption (B, C) |
| No excessive drinking (Apple 1.4.3, Google) | PASS: 3 sips (the app's own rule), no chugging, speed or volume, no bottles or brands, "any drink counts, non-alcoholic too" |
| Adults only, nobody pressured | PASS |
| Paid rules | A is paid-safe (Classic, snacks, our own audio). B and C are organic only |
| No competitor names or fake claims | PASS |
| Grandma stays out of party reels | PASS |

**Open items:** meme sounds; the three small reading-time partials; the hook bubble over back-row faces.
