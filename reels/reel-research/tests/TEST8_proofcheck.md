# Test 8 (water wall sit): proof-check report

4 Dec 2026, against `story/PROOF-CHECK.md`, for all three variants. Method: stills at every beat, frames pulled from the rendered MP4s, a timing table against the reading rule, and ffmpeg loudness and black-frame checks.

## 1. Cold-viewer test

| Check | Result | Note |
|---|---|---|
| Head-to-head, names on screen | PASS | Ava vs Jordan split screen with VS and name pills |
| The challenge is readable | PASS | The real card: PHYSICAL CHALLENGE + the bank prompt (physical-054xj3h) |
| Friends back who they believe in | PASS | Maya, Sam, Priya land on Ava (75%); Leo on Jordan (25%), with names |
| Underdog trigger explained | PASS | "33% of the vote or less = UNDERDOG ×3" (app wording); Jordan's panel turns gold + stamp |
| Challenge plays out, winner clear | PASS (A, B) / **by design open (C)** | C withholds the result: that's the variable under test |
| Payoff: underdog *and* backer ×3 | PASS (A, B) / C states the rule only | "Jordan *and* Leo both score ×3" + ×3 badges |
| What is this / how do I get it | PASS | "it's a party game 🎉" + standard end card |

## 2. Hook (0–3 s)

| Check | Result |
|---|---|
| On screen by 0.2 s, sound from frame 0 | PASS: "don't spill the water…" at 0.2 s; drone + heartbeat from frame 0 |
| ≤ 8 words, biggest text | PASS: 4 words, 96 px |
| Something new every ~2 s | PASS: a near-spill at 1.1, 3.2, 4.1, 5.3, 5.9 s; lines at 0.2, 2.4, 4.5 s |
| Opening shows emotion | PASS (stylised): shaking hands, a heartbeat, a bead creeping down the glass |

## 3. Readability (1 s + 0.3 s per word)

| Text | Needs | Shown | Result |
|---|---|---|---|
| don't spill the water… | 2.2 s | 6.1 s | PASS |
| they all believed in you… | 2.5 s | 3.9 s | PASS |
| every. single. one. | 1.9 s | 1.8 s | PASS (−2 frames, a 3-beat chant) |
| she spilled. (A) | 1.6 s | 1.6 s | PASS |
| ⏪ 1 minute earlier (B, C) | 1.9 s | 1.8 s | PASS (fixed: it was "wait." 0.7 s + this line at 1.1 s) |
| it's a party game 🎉 | 2.2 s | 2.1 s | PASS (−2 frames) |
| Challenge card (17 words + label) | 6.1 s | 6.1 s | PASS |
| everyone else bets on who wins | 2.8 s | 3.7 s | PASS |
| 33% of the vote or less = UNDERDOG ×3 | 3.4 s | 3.5 s | PASS |
| 1 minute later… | 1.9 s | 3.2 s | PASS |
| did she spill? 👀 / comment your bet 👇 (C) | 1.9 / 1.9 s | 4.7 / 3.2 s | PASS |
| Jordan and Leo both score ×3 (A, B) | 2.8 s | 2.8 s | PASS |
| End card | ~5 s | 5.0 s | PASS |

| Check | Result |
|---|---|
| Safe zones | PASS: text and UI sit in x 70–920, y 276–1500 |
| Minimum sizes (hook ≥ 90, explanation ≥ 56, labels ≥ 40) | PASS: hook 96; lines 68–124; card 54 (prompt) + 32 label (category tag, as in the app); names 40–48 |
| One text block at a time | PASS |

## 4–7. Design, pacing, audio

| Check | Result | Note |
|---|---|---|
| Its own look (owner, 4 Dec) | PASS | Cinematic dark close-up + sunny split-screen hallway; no sofa, no cast plates |
| Rising action → payoff | PASS | Near-spills → favourite piles up bets → underdog stamp → strain → close-up callback → spill → ×3 |
| Mood follows the beats | PASS | Drone + accelerating heartbeat → record scratch (B, C) or splash + boom (A) → bright 124 bpm groove → ticking clock → heartbeat → release (A, B) / held suspense (C) |
| SFX on every event | PASS | Slosh per near-spill, drips, splash, scratch, whooshes, coins per bet, underdog jingle, clock ticks, jackpot + fanfare |
| Meme sounds | **FAIL (known)** | Synthesised scratch/splash, not the famous clips. Needs the owner's picks |
| Loudness | PASS | −14.0 / −14.3 / −14.4 LUFS, peaks ≤ −0.7 dBFS (compressor + two-pass loudnorm) |
| 1080×1920, 30 fps, no black frames | PASS | 37.9 s |

## 8–12

| Check | Result |
|---|---|
| End card question tied to the hook | PASS: "Who would spill first in your group?" |
| Caption asks a question | PASS |
| No fake claims or competitor names | PASS |
| Paid rules | PASS: Classic mode, water, our own art and audio. **This reel is paid-ad-safe** |
| Everyone is an adult | PASS (adult characters, no age cues) |

**Open items:** meme sounds (needs the owner's picks); no voiceover (Test 7).
