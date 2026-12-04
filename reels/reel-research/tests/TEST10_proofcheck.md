# Test 10 (stare-down, length): proof-check report

4 Dec 2026, against `story/PROOF-CHECK.md`, for all three cuts. Method: stills at every beat of each cut, a reading-rule timing table, and ffmpeg loudness and black-frame checks on the final MP4s.

## 1. Cold viewer

| Check | Result | Note |
|---|---|---|
| Head-to-head with names | PASS | Two panels with name pills and type labels ("laughs at everything" / "best poker face"); C adds the "who you got?" face-off |
| Challenge readable | PASS (B, C) / PARTIAL (A) | A has no challenge card; the hook "FIRST TO LAUGH / LOSES." plus the stare carries it. That is exactly what A vs B tests |
| Friends bet, the pile-up is visible | PASS | Maya, Leo, Jordan → Priya 75%; Ava → Sam 25% |
| Underdog trigger explained | PASS | "33% of the vote or less = UNDERDOG ×3" (exact wording) + stamp + gold panel |
| Winner clear | PASS | CRACKED! on Priya, laugh meter maxes, UNDERDOG WINS ×3, WINS ×3 on Sam |
| Payoff matches the real scoring | PASS | Underdog wins → Sam and his only backer Ava score ×3 (scoring.ts, Classic) |
| What is it / how to get it | PASS | Standard end card |

## 2. Hook

| Check | Result |
|---|---|
| ≤ 8 words, on screen at frame 0, sound at frame 0 | PASS (4 words) |
| Reading time (2.2 s needed) | PASS: 2.5 s (A), 3.0 s (B, C) |
| Opening shows emotion | PASS: Sam laughing, Priya deadpan |

## 3. Readability (1 s + 0.3 s per word)

| Text | Needs | A | B | C |
|---|---|---|---|---|
| Sam vs Priya… who you got? | 2.8 s | — | — | 3.3 s PASS |
| Challenge card (12 words) | 4.6 s | — | 4.7 s PASS | 5.0 s PASS |
| bet on your friends (and cheer them on) | 2.2 / 3.1 s | 2.2 s PASS | 2.3 s PASS | 3.7 s PASS |
| 33% of the vote or less = UNDERDOG ×3 | 3.4 s | 3.5 s PASS | 3.5 s PASS | 3.5 s PASS |
| everyone else? try to make them laugh | 2.8 s | — | — | 3.2 s PASS |
| what do you call a fake noodle? | 3.1 s | 3.1 s PASS | 3.1 s PASS | 3.1 s PASS |
| …an impasta. | 1.6 s | 1.6 s PASS | 1.7 s PASS | 2.0 s PASS |
| Ava called it! Sam and Ava ×3 | 3.1 s | 3.1 s PASS | 3.5 s PASS | 3.7 s PASS |

The joke beats were lengthened after the first render (the setup had 1.5–2.5 s). Otherwise the Short cut would have been "unreadable" as well as short, which would confound the test. The cuts grew from 20/28/37 s to 22/29/38 s.

| Check | Result |
|---|---|
| Text never covers a face | PASS: the joke-teller's round inset was moved from between the panels (it covered the name pills) to the empty space below the cheer pills |
| Safe zones | PASS: text and UI in x 60–1020, y 270–1500; the inset's lower edge reaches y 1755 (a face, no text) |
| Minimum sizes | PASS: hook 112; lines 66–84; labels 40–44; cheer pills 42 |

## 4–7. Design, pacing, audio

| Check | Result | Note |
|---|---|---|
| Its own look | PASS | Game-show stage (spotlights, bulb panels, laugh meters), not the sofa room, kitchen or hallway |
| Uses the cast (owner, 4 Dec) | PASS | Sam, Priya, Leo, Maya close-ups from the ChatGPT cast, with talk, blink and face cues |
| Sells the fun (owner, 4 Dec) | PASS | Hype line "bet on your friends 📣", backers bounce and shout during the stare, celebration payoff |
| Something new every ~2 s | PASS | |
| Rising action → payoff | PASS | Hook → bets pile on Priya → UNDERDOG → (Maya's try) → the joke → crack → ×3 |
| Music + SFX | PASS | Synth game-show bed per cut (ducks under the joke), coin per bet, boing, rimshot on the punchline, crack, lose, jackpot, fanfare |
| Meme sounds | FAIL (known) | Needs the owner's picks |
| Loudness | PASS | −14.1 / −13.9 / −13.7 LUFS, peaks ≤ −0.9 dBFS |
| 1080×1920, 30 fps, no black frames | PASS | 22.4 / 28.7 / 37.7 s |

## 8–12. Rules

| Check | Result |
|---|---|
| Classic only, no drinks | PASS: paid-ad-safe |
| Adults only | PASS |
| No competitor names or fake claims | PASS |
| Plain-text "App Store", standard end card | PASS |

**Open items:** meme sounds.
