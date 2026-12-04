# Test 1 (Film U, cast): proof-check report

4 Dec 2026, against `story/PROOF-CHECK.md`. It applies to all five variants (only the hook differs; hook rows are per variant).
Method: stills at every beat and text change, a frame grab from the rendered MP4s, a timing table, an audio map, and ffmpeg loudness and black-frame checks.

## 1. Cold-viewer test

| Check | Result | Note |
|---|---|---|
| Head-to-head, names on screen | PASS | "the app picks *two friends* to face off" + Sam (bear) VS Priya (fox) with name pills |
| Wheel picks the challenge (spin, category, challenge readable) | PASS | Real wheel lands on Physical; the real card says PHYSICAL + the bank prompt |
| Friends back who they believe in (avatar + name to a player, pile-up) | PASS | Maya, Jordan, Ava drop onto Sam; Leo onto Priya; live % |
| Underdog trigger *explained* | PASS | "33% of the vote or less = UNDERDOG ×3" (app wording) while Priya's 25% column turns gold |
| Challenge plays out, winner clear | PASS | Sam misses twice, Priya catches |
| Payoff: underdog *and* backers get ×3 | PASS | "Priya *and* Leo both score ×3" + ×3 badges on both |
| What is this / how do I get it | PASS | Logo, Free to play, "Friends join from their browser, no download", App Store |
| Nothing needs outside knowledge | PASS (note) | Jordan and Ava bet without being on the sofa. The board shows them as avatars and names, like the app does for any bettor |

## 2. Hook (0–3 s)

| Check | A | B | C | D | E |
|---|---|---|---|---|---|
| Wording from the hook bank | PASS (1) | PASS (6) | PASS (37) | PASS (ours, playbook C) | PASS (6) |
| ≤ 8 words | PASS 6 | PASS 4 | **FAIL 12, by design** (testing a longer, explaining hook) | PASS 8 | PASS 4 |
| Biggest, boldest text | PASS | PASS | PASS | **FAIL, by design** (native bar = small; that's the style being tested) | **FAIL, by design** |
| On screen by 0.2 s | PASS (frame 0) | PASS | PASS | PASS | PASS |
| Sound from frame 0 | PASS | PASS | PASS | PASS | PASS |
| Opening shows emotion | PASS: Maya laughing, Sam smug, Leo grinning | ← | ← | ← | ← |

## 3. Readability and timing (reading rule: 1 s + 0.3 s per word)

| Text | Words | Needs | Shown | Result |
|---|---|---|---|---|
| Hook (big) + pinned header | 4–12 | ≤ 4.6 s | 2.7 s big, then the whole reel as the header | PASS |
| the app picks two friends to face off | 8 | 3.4 s | 3.47 s | PASS |
| the wheel picks the challenge | 5 | 2.5 s | 2.57 s | PASS |
| Challenge card (bank prompt) | 18 | 6.4 s | 4.6 s full, then the short form ("Catch popcorn in your mouth first") for another 12 s | **PARTIAL**: the full prompt is on screen 1.8 s under the rule. Kept: a longer hold would create the reel's slowest stretch. The retention graph at 9–13 s will tell us if this was wrong |
| everyone else secretly bets | 4 | 2.2 s | 2.4 s | PASS |
| 33% of the vote or less = UNDERDOG ×3 | 8 | 3.4 s | 3.43 s | PASS |
| watch this. / my turn. | 2 | 1.6 s | 1.67 s / 1.6 s | PASS |
| one more round. | 3 | 1.9 s | 1.93 s | PASS (fixed: was 1 frame short) |
| Priya and Leo both score ×3 | 6 | 2.8 s | 2.83 s | PASS |
| End card | about 22 | ~5 s with staggered pops | 5.0 s | PASS (fixed: was 4 s) |

| Check | Result |
|---|---|
| One text block competes at a time | PASS (note): the hook header stays as a small, constant title; the narration and the panel take turns |
| Text never covers a face or the action | PASS: bubbles sit above the heads, and the popcorn flies through the cleared band |
| Safe zones (top 250, bottom 420, right 160) | PASS: all text sits between x 70–920 and y 270–1500 |
| Minimum sizes (hook ≥ 90, explanation ≥ 56, labels ≥ 40) | PASS: hook 108/92, narration 60, card 56, labels 40–44 (compact UNDERDOG stamp raised from 34 to 40) |

## 4–5. Visual design, pacing

| Check | Result | Note |
|---|---|---|
| Size matches importance | PASS (note) | The wheel is 380 px (panel-sized, not full screen) so the cast stays visible |
| Placement keeps faces visible, uses the empty wall | PASS | The owner's empty-space note: the UI now fills the wall |
| Brand colours and fonts | PASS | Real app art: wheel, category icons, avatars, logo |
| Something new every ~2 s | PASS | Worst gap 1.6 s (cast micro-actions added during the challenge card) |
| Rising action | PASS | Picked → challenge → bets pile up → underdog alert → misses → catch |
| Payoff after the action | PASS | |
| Length justified | PASS (note) | 38 s; the hits' median is 46 s. Every beat teaches or escalates |

## 6–7. Audio, familiarity

| Check | Result | Note |
|---|---|---|
| Music from frame 0, mood follows beats | PASS | Synthesised bed: groove → riser (rule) → thin tension (challenge) → full release (×3) → warm outro |
| Music ducks under key moments | PASS | Dips before the ×3 |
| SFX on every event | PASS | Pops, wheel ticks, ding, coins per bet, underdog jingle, whoosh per toss, fail sting per miss, drumroll, catch ding, jackpot + fanfare, land, clock tick |
| No sound without a cause | PASS | |
| Human and meme sounds (laughs, "ooh", "yaaay") | **FAIL** | None are available locally for free, and I won't download unknown files. Gap logged: next batch, the owner picks 3–4 meme sounds, or we add a trending sound once Test 1 is done (not now, to keep the test fair) |
| Loudness about −14 LUFS | PASS | −14.3/−14.4 LUFS after a two-pass loudnorm |

## 8–12

| Check | Result |
|---|---|
| End card question tied to the hook | PASS (note): "Who's the underdog in your group?" is the same for all variants so only the hook differs; it ties to B, D and E directly and to A and C through the story |
| Caption asks a question | PASS |
| Congruence (picture, text, music, SFX push the same emotion) | PASS |
| Conversion end card (logo, Free to play, App Store text, browser) | PASS |
| No fake claims, logos or competitor names | PASS |
| Paid rules | Organic only for now: soda cans on the table (no alcohol), synthesised music and game sounds (both ours, so paid-safe) |
| 1080×1920, 30 fps, no black frames | PASS (38.1 s) |

**Open items:** challenge-card hold (PARTIAL, test-informed); meme sounds (FAIL, needs the owner's picks); no voiceover (by design; Test 7).
