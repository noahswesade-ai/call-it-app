# Test 16 "cold pizza": proof-check (11 Dec 2026, daily agent)

Checked against every section of `story/PROOF-CHECK.md` on the final renders `out/T16A-ColdPizza-Her.mp4` and `out/T16B-ColdPizza-Him.mp4` (53.3 s, 1080×1920, 30 fps). The two cuts are frame-identical; only the voice track differs, so every visual check applies to both.

**Result: PASS, with three flagged items** (length 53 s over the 40–45 s target; the payoff caption sits over the top of the real "upset" screen; the ❌ stamp partly covers the "…COLD PIZZA?!" bubble on purpose). No section-0 "no".

## Problems found and fixed during the build

| Problem | Fix |
|---|---|
| First script ran ~70 s (26 voice lines) | Cut to 19 lines: merged the rule lines, dropped "Sam goes first", "Priya is not messing around", "Can she prove them all wrong?" (kept in "she proved them all wrong") and the separate "cold pizza does not count" line (the buzzer + ❌ say it). 53 s is the floor once every caption holds 1 s + 0.3 s/word |
| Hook captions too short to read (1.0 s for "5 seconds:") | h1 + h2 became one growing caption ("5 seconds: name a breakfast food.", 2.8 s); h3 waits for it |
| The 33% rule line (10 words) held 3.7 s, needs 4.0 s | Timeline rule fixed (HOLD(10)); beat sheet now 0 fails |
| Whisper heard "Leah" for "Leo" in "Leo wins triple points" (both voices) | Rewritten "Leo scores triple points"; both takes now word-perfect |
| "Everyone backs Sam" heard as "Everyone back Sam" (both voices: the s/s run together) | Rewritten "Everyone bets on Sam." |
| The app's UNDERDOG takeover showed Party text ("All points & sips ×3", "doubters drink ×3") in a family reel | `AppReveal party={false}`: now "All points ×3" |
| The 5-second ring covered Sam's chin in the hook and the callback | Ring moved down onto his chest (y 1370, inside the safe zone) |
| The ❌ stamp covered Sam's whole face | Smaller ❌ on the answer bubble instead |
| Face-off name pills overlapped the VS stamp | Pills moved apart (y 770 / 1070) |
| In the win shot Leo's jump pose hid Priya, the winner | Leo laughs in his seat; Priya is fully visible, laughing |
| Duel close-ups too small, lots of empty wall | Puppets scaled 0.62 → 0.8 |

## 0. Ideal-customer test (family organiser / game-night host, zero knowledge of Underdog)

| Question | A · Her | B · Him |
|---|---|---|
| Party game app you play together in one room? | Yes: everyone on the sofa with phones, "In Underdog, two friends go head to head", the real app screens | Yes (same) |
| Could I explain it step by step? | Yes: two friends face off (Sam vs Priya) → the wheel lands on a category → the question card → everyone backs who they think wins → a third of the vote or less = underdog → backers of a winning underdog get triple points (Leo, on the real payoff screen) | Yes (same) |
| Every ×3 says ×3 *what*? | Yes: "triple points" (voice), "×3 points" (end card), "All points ×3" (app). No sips anywhere (family reel) | Yes |
| When / where / with whom? | Yes: game night on the sofa with friends, and "grandma's 80th" over the family-party plate | Yes |
| How to get it and start? | Yes: end card "Free to play", "One phone hosts. Friends can join with the app or a browser.", App Store + Google Play badges | Yes |
| Pregame / sips / Party mode? | Not shown, by design: **written reason** in TEST16_coldpizza.md (hook-first rotation, Test 15 was party; family-only, Classic, `audience="family"`) | Same |
| One language throughout? | Yes, English only (text, voice, end card, caption, pinned comment) | Yes |
| Voice-over from 0.0 s saying what's on screen? | Yes: first word at 0.1 s; every caption is the line's words | Yes |
| Can I picture my own group? | Yes: everyone has blanked on an easy question under a timer; everyone knows "the food guy" | Yes |
| Does the backing moment make me feel something? | Yes: "Which friend wins this?" → "You decide who you back" with a 3·2·1 → bets pile on Sam one by one → Leo hovers… lands alone on Priya (record scratch) → "×3 pts?" | Yes |
| Do I want to play? | Yes: the cold-pizza argument is the kind of moment a group wants to recreate | Yes |
| Could I convince my friends? | Yes: the rules are simple enough to retell, and the question "does cold pizza count?" is a reason to send it | Yes |
| Feels like a fun feed video, not slop or an ad? | Mostly: hook has no app for 5.8 s, cartoon cast, meme sounds (record scratch, rimshot, buzzer, boing). The real app screens are clearly an app, which is the point | Same |
| Doubts left? | Price (answered: free), do we all need the app (answered: app or browser), is it a drinking game (not raised), player count (not raised, unverified so not claimed) | Same |

**Verdict A (female, af_heart):** strong for the family / game-night organiser: a relatable panic hook, a clear full loop, a funny debatable climax and a warm ending; the main risk is the 53 s length losing some viewers before the end card.
**Verdict B (male, am_michael):** the same reel and the same risk; every line is clear and word-perfect (Whisper). Expect no big difference; the test tells us whether voice matters at all. (Not judged by ear in this unattended run: the owner should listen to both before posting.)

## 1. Cold-viewer test
- [x] Head-to-head: "this round: Sam vs Priya", split screen, VS stamp, name pills.
- [x] Wheel picks the challenge: in-game wheel spins (ticks), lands on BASIC KNOWLEDGE, the real card "Name breakfast foods." (A0b: the voice says the head-to-head line, not "the wheel picks").
- [x] Friends back who they believe in: Jordan, Maya, Ava chips land under Sam one by one; Leo's chip lands under Priya.
- [x] Underdog trigger explained: "a third of the vote or less? underdog. triple points." over the real app reveal (25% vs 75%, "⬆ 33% or less", UNDERDOG ×3 takeover).
- [x] The challenge plays out: Eggs! / Shakshuka. / Sam's ring runs out → "…COLD PIZZA?!" → buzzer + ❌.
- [x] Payoff: "Priya wins! she proved them all wrong" → real payoff screen (+3 points, "The underdog won", ×3 points tripled) → "Leo called it. triple points!"
- [x] What is it / how to get it: end card (name, free, app or browser, both stores).
- [x] Nothing relies on knowledge the viewer lacks: the Turns rule is said ("stall for 5 seconds and you lose") before the duel.

## 2a. Hook-first gate
- [x] Designed from the first 4 s (plan: shot, sound, voice, payoff).
- [x] Muted: a panicked face, a draining red ring, a sweat drop, then a freeze. Sound only: accelerating beeps and ticks, then a record scratch.
- [x] Not just a caption: the ring, the pulse and the freeze carry it.
- [x] Mini-climaxes: Leo's lone bet (record scratch), "Shakshuka." (rimshot, Sam shocked), the freeze on "1", "…COLD PIZZA?!" + buzzer (reversal).
- [x] Voice: one even Kokoro read (owner, 10 Dec: no acted engines); punctuation carries the emotion; lines split so pauses are real.
- [x] Direction 1 (not an ad): first app mention "In Underdog…" at 5.8 s.
- [x] Audience: family / game night, the opposite of Test 15 (party). The variable is one caveat (voice).
- [x] Party mode: not named (family concept), logged in the plan.
- [x] Every caption on a solid dark box; checked at phone size on its real background.
- [x] Every voice line checked by local Whisper in both voices: 19/19 word-perfect after the two rewrites (`voice/t16_picks.json`). Kokoro doesn't rise on questions; the questions here are full sentences ("Which friend wins this?", "So, does cold pizza count?"), no one-word questions.

## 2b. Owner rules (10 Dec)
- [x] Phone screens fit the phone (kit `AppPhone`, width-fit, rounded): F1 + rebuilt reveal, F2 payoff.
- [x] Captions off faces and the hero prop. **Flag:** the payoff caption ("Leo called it. triple points!") sits over the top strip of the real F2 screen ("Pickles WINS!"), not over the key info (+3 points, "The underdog won", ×3). The F2 screenshot shows other names (A17: closest real screen), so hiding its header is a small plus.
- [x] Voice natural first: Kokoro, one even delivery.
- [x] Stakes at every key moment: whose turn ("Sam's turn"), what's at stake ("if he blanks, Leo scores triple points"), who the underdog is, the resolution ("she proved them all wrong").
- [x] "Prove your friends wrong": in the resolution line.
- [x] Each stage has a clear start: "this round", "which friend wins this?", "Sam's turn".

## 2. Hook (0–3 s)
- [x] Recognition hook (A1: a situation your group has lived), 6 words a line. Not from the hook bank verbatim; derived from A1 ("the group plus a tension").
- [x] Biggest text: 84–96 px on a dark box; Sam's face is the visual hook.
- [x] On screen at 0.1 s; sound from frame 0 (beep + voice).
- [x] Emotion on the first frame (panic).

## 3. Readability and timing
- [x] Reading-time rule: **0 fails** (`TEST16_beats.md`, generated from the real timeline). Bubbles 1.3 s each (need 1.3), card 3.3 s (needs 2.2), end card 4.5 s.
- [x] One text block at a time (the question card + the rule caption are UI + voice, like Test 15; labels are name pills).
- [x] Text never covers a face (fixed: ring, ❌).
- [x] Safe zone: captions y 262–1480, x 70–920; rings end at y 1499.
- [x] Sizes: hook 84–96 px, lines 60–84 px, labels 52 px, bubbles 76–84 px.

## 4. Visual design
- Hook ring: tension (green → gold → red, pulse on each second). Wheel: hero-sized while it spins. Question card: the real app card. Face cards + chips: who backs who, piling up. App reveal: the real 33% rule. Answer bubbles: one at a time, the climax answer in gold. ❌: the verdict. Family plate: when else you'd play. End card: standard kit.
- [x] One focal point per moment; brand fonts and colours throughout.

## 5. Pacing and retention
- [x] Something new at least every ~2 s (cuts, chips, ring seconds, bubbles).
- [x] Rising action: round → face-off → pile-on → lone backer → rule → duel → last turn → freeze → reversal.
- [x] Payoff after the action. **Flag:** 53.3 s total, over the 40–45 s preference; the reading-time rule set the floor (logged in the decision log). If retention drops after ~40 s, the next family reel drops the family plate (2.6 s) and the rule caption gets shorter.

## 6. Audio
- [x] Hook: no music, beeps + ticks + scratch (tension). Round/bets: playful 118 bpm marimba. Duel: thin pulse with a clock tock. Last turn: low drone + accelerating heartbeat. Freeze → buzzer: silence + SFX. Win: bright release + crash. End: warm groove.
- [x] SFX on every event: wheel ticks, card reveal, rimshot on VS, 3·2·1 ticks, a ding per bet (rising), drumroll on the hover, scratch on the landing, underdog sting on the takeover, pops on bubbles, rimshot on "Shakshuka", freeze hit, boing on "cold pizza", buzzer, fanfare, coin on "triple points".
- [x] Music ducks under the voice (0.07 vs 0.16).
- [x] Mix: −14.0 LUFS, peak −1.3 dBFS (A) / −1.5 dBFS (B).

## 7. Familiar, relatable, fun
- [x] The blank-mind panic, the friend who "knows food", the cold-pizza debate. Named characters with clear roles (Sam the favourite, Priya the quiet underdog, Leo the one believer).

## 8. Engagement prompt
- [x] End card question tied to the hook: "Does cold pizza count? 🍕👇" (a debatable yes/no, A8). The caption asks the same; the pinned comment asks who you'd back (D9).

## 9. Congruence
- [x] Picture, text, music and SFX push the same emotion per beat (tension with tension, joy with joy).

## 10. Conversion
- [x] End card: name + logo, "Free to play", app-or-browser join, both store badges, held 4.5 s.

## 11. Compliance
- [x] No fake claims, no competitor names, no Apple/Google logos (text badges only).
- [x] Classic, no alcohol, no drinks named: safe for a paid version later.
- [x] Only verified product claims: the Turns rule is the app's own text; no player count, no mid-game join.
- [x] Audio rights: everything synthesised in code; Kokoro voice (Apache-2.0).

## 12. Technical
- [x] 1080×1920, 30 fps, 53.3 s, 0 black frames.
- [x] No glitches: puppets are pixel-aligned head swaps; plates static.
- [x] Clean frames at every cut.
