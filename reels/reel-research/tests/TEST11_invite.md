# Test 11: Does inviting the viewer in make them act? ("Nobody bet on her.")

Started 4 Dec 2026, **reworked 6 Dec** (see below). Reel: **AlphabetRace** (`src/reels/AlphabetRace.tsx`), 43.6 s, built free in code with the **ChatGPT cast** (Sam and Priya close-ups; the other four as their in-app avatars). Music and sound effects synthesised (`reel-research/tools/alpha_audio.py`).
Renders: `out/T11A-NoInvite.mp4`, `out/T11B-PlayAlong.mp4`, `out/T11C-PlaceBet.mp4` (1080×1920, 30 fps, −14 LUFS). Proof-check: `TEST11_12_proofcheck.md`.
Challenge: the real bank prompt physical-0v2umw8, "Who can say the alphabet backwards the fastest?". Classic mode, points only: **paid-ad-safe**.

## The story (identical in all three)

An arcade speed-run look: two neon race lanes, each with a face close-up, a big letter tile, the last letters said, a timer and a Z→A progress bar. The app's bet board sits underneath.

| Time | What happens |
|---|---|
| 0–3 s | Hook (hook bank #6): "NOBODY BET / ON HER." over Sam (smug, "easy.") and Priya ("the quiet one") |
| 3–6 s | "game night: the app spins… 📱" → the app's wheel lands on PHYSICAL |
| 6–9.9 s | The real challenge card |
| 9.9–12.1 s | "Which friend wins this? 🤔": the app's "WHO WINS? CALL IT!" prompt with SAM / PRIYA buttons; Priya gulps |
| 12.1–14.6 s | "*You* decide who you back. 👇": the buttons pulse, clock ticks |
| 14.6–16.6 s | "Everyone backs *Sam*… 👀": Maya, Jordan, Ava land on Sam one by one, rising dings, 100% on Sam |
| 16.6–18.6 s | "…except *Leo*. 😳": Leo's avatar wobbles between the sides (drumroll)… lands alone on Priya, punch-in |
| 18.6–22.3 s | "33% of the vote or less = UNDERDOG ×3 points": UNDERDOG stamp, Priya's lane turns gold, a dashed "×3 pts?" hovers over Leo (a promise, not a win) |
| 22.3–24.8 s | **3 · 2 · 1 · GO! + the variant's viewer line** |
| 24.8–32.3 s | The race. Backers bounce and shout ("GO SAM! 📣", "C'MON PRIYA! 📣"). Sam flies Z→Q, blanks (record scratch), then **sings the alphabet song forwards** ("wait… is he singing the song? 🎵"), restarts. Priya never stops: Z→A in 7.5 s |
| 32.3–35.1 s | DONE! 🏁 vs STUCK ON M → UNDERDOG WINS ×3 POINTS |
| 35.1–38.6 s | "Leo called it! *Priya and Leo ×3 points* 🎉" |
| 38.6–43.6 s | End card: **the variant's question** + "Back the underdog. Win ×3 points." + Free to play + browser join + App Store |

**6 Dec rework (owner feedback, `DESIRE_PLAYBOOK.md` §4–5):** the old one-block "bet on your friends" was replaced by the animated build-up and reveal above, in second person; every ×3 now says points; the end card's first line is now "Back the underdog. Win ×3 points."; the wheel line says "game night" so a cold viewer knows when you'd play. Cost: +6.5 s (37.2 → 43.6 s).

**What this does to the test:** all three variants now ask the viewer "you decide who you back" in the story itself. So the variable is now *an extra, explicit invite* on top of that (none / play along / bet in the comments), not "invite vs no invite". A vs C now asks: does a second, comment-shaped bet prompt add comments beyond the built-in one?

Why this story sells the fun (owner, 4 Dec): the bets and the cheering are on screen the whole race, and the joke ("he sang the song") is the one everyone has done.

## The three variants: exactly what differs

| | **A: No invite** | **B: Play along** | **C: Place your bet** |
|---|---|---|---|
| Under the countdown (15.7–18.2 s) | Nothing (bigger digits) | "*say it with them* 🗣️" | "your bet? *Sam* or *Priya* 👇" |
| End-card question | "Who in your group could actually do it?" | "What was YOUR time? ⏱️👇" | "Who did you bet on? 👇" |

Everything else (timing, pictures, music, sound) is identical.

## What each comparison answers

| Compare | The question |
|---|---|
| **A vs B** | Does asking viewers to *do the challenge themselves* raise comments, shares and rewatches? (A play-along gives a reason to rewatch.) |
| **A vs C** | Does asking viewers to *bet* (our core mechanic) raise comments, and does it raise follows (they've "played" the app's loop)? |
| **B vs C** | Which kind of participation fits our audience better: doing or betting? |

## Evidence for and against

- **For inviting:** comments and shares drive distribution. Questions viewers can answer in two words get the most comments (Test 8 reasoning; playbook A14). C mirrors the app's own loop, so it's also product education.
- **Against:** a mid-reel prompt can break the story's flow. Proof-check §8 already puts a question on every end card, so A isn't "no question", just no mid-reel invite and a general question.
- **Verdict:** test it. It's the cheapest lever we have (two lines of text), and the answer applies to every reel.

## Predictions

| Question | Prediction | Confidence |
|---|---|---|
| Comments / 1K | **C** first (betting is a two-word answer: "Priya!"), B second | Medium |
| Shares / 1K | **B** (people send it to the friend who'd sing the song) | Low–Medium |
| Avg watch time | **B** (people try it during the race and rewatch) | Low |
| Follows / 1K | **C** | Low |

## Posting protocol

Instagram trial reels, the same weekday, about an hour apart, the same caption, hashtags and cover (frame 0). No Instagram music. Screenshots after 72 h: retention graph, views, avg watch time, % past 3 s, % to the end, likes, comments, shares, saves, follows, profile visits. **Also copy the top 10 comments**: for this test, *what* people comment matters (bets? times? tags?).

**Caption (all three):**
> nobody bet on her 😳 could YOU say the alphabet backwards? 👇
>
> #gamenight #partygames #friendgroup #alphabetchallenge #challenge

## How we'll decide

Main metric: **comments per 1,000 views**, then shares and follows per 1,000. % past 3 s should tie (same first 15 s); a gap is posting noise. A winner needs to be about **20% ahead**.

## Scoreboard (fill in after 72 h)

| | A No invite | B Play along | C Place bet |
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
| What the comments say | | | |
