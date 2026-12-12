# Test 19 proof-check: "poker face" (T19A-PokerFace-Story, T19B-PokerFace-InThisGame), 12 Dec 2026

**Verdict: PASS, ready to post.** Section 0 has no "no" for either cut.

**Open points (none block posting):**
- **Length:** 56.7 s, over the owner's 40–45 s preference. The reading-time rule (PROOF-CHECK §3) wins over the length preference.
- **Payoff screen name:** the real payoff screenshot names the winner "Pickles" (its demo name), not Priya. The caption over it carries the story, and the screen still shows "THE UNDERDOG WON", "+3 POINTS · Underdog bonus ×3" and Maya at the top of the standings. Same known limit as Test 16 (A17: never draw the app).
- **Listening:** nobody has listened by ear. Every voice line passed local Whisper word for word.

Checked on the final renders: contact sheets every 0.5 s, full-size stills of every beat, `TEST19_beats.md` (generated from the real timeline), and `qa_reel.sh`.

## QA numbers

| File | Loudness | Peak | Black frames | Length |
|---|---|---|---|---|
| T19A-PokerFace-Story | −14.0 LUFS | −1.3 dBFS | 0 | 56.7 s (container 56.8) |
| T19B-PokerFace-InThisGame | −14.0 LUFS | −1.5 dBFS | 0 | 56.7 s (container 56.8) |

(Final renders, one QA pass each.)

## 0. Ideal-customer test (persona: the Family Organizer, plus the 18–30 group at a family game night)

| Question | A · story hook | B · "In this game…" |
|---|---|---|
| Party game app played with friends in the same room? | Yes: the wheel, the phones, the sofa, from 6 s | Yes, from 0 s ("In this game, you bet on which friend wins") |
| Could I explain it step by step (two friends → wheel → everyone backs one → 33% or less = underdog → backers ×3 points)? | Yes. Every step is on screen with its own voice line | Yes. The bet and the triple points are said twice (opener + rule beat) |
| Every ×3 is "×3 *what*"? | Yes: "triple points" (voice), "×3 pts?", "3× multiplier · all points ×3", "+3 POINTS", end card "Win ×3 points" | Same |
| When, where, with whom? | Sofa game night with friends, then "game night… or grandma's 80th" | Same |
| How to get it and start? | End card: free, both stores, "One phone hosts. Friends can join with the app or a browser." Caption repeats it | Same |
| Pregame / sips / Party mode? | Not shown, **on purpose**: family-only concept, reason written in TEST19_pokerface.md (rotation + the owner's "family reel" note). `audience="family"` | Same |
| One language throughout? | Yes, English: text, voice, end card, caption, hashtags, pinned comment | Same |
| Voice-over from 0.0 s, saying what's on screen? | Yes. First word at 0.1 s; every caption is the voice's words (the joke bubbles too) | Yes |
| Can I picture my own family/friends? Lived it? | Yes: everyone has the uncle or friend who "never laughs", and the cousin who giggles at everything | Yes, though the "never laughs" angle arrives at 13.7 s instead of 0 s |
| Does the backing moment build and reveal? | Yes: question → "you decide" + 3·2·1 → three chips pile on Leo → Maya hovers, lands alone → the real app's 25% reveal → UNDERDOG takeover | Same |
| Do I want to play? | Yes: the bet makes a familiar game tense (the freeze on Priya), and the reversal is funny | Yes; B tells me the reward up front, so the payoff feels promised |
| Could I convince my family? | "There's one where we bet on who cracks first" fits in one sentence | Same |
| Feels like a fun feed video, not an ad? | Yes: a story first, app named at 6 s | Mostly. It opens as a game pitch, which is the variable being tested |
| Doubts left? | Price: answered (free). Players: "one phone hosts", friends join. "Is it a drinking game?": no drinks on screen. "Cringe?": a warm ending, everyone laughs | Same |

**Verdict A:** strong hook for curiosity ("Not once."). The family persona recognises the situation instantly, and the reversal pays off the opening line. Predicted the better reach of the two.

**Verdict B:** the clearest version for a cold viewer (they know what the app does in 2 s). It may lose some scrollers who smell an ad, but the ones who stay are the right ones. Predicted slightly more intent per viewer.

## 1. Cold-viewer test

| Check | Result |
|---|---|
| Head-to-head with names | ✅ Split screen, VS stamp, "LEO 😐" / "PRIYA 😂" pills, caption "Leo never laughs. Priya laughs at everything." |
| Wheel picks the challenge | ✅ The hero wheel spins and lands on PHYSICAL. The real card shows the bank prompt word for word for 4.3 s |
| Friends back who they believe in | ✅ Jordan, Sam and Ava chips land on Leo one by one; Maya's chip hovers, then lands alone on Priya |
| Underdog rule explained | ✅ "a third of the vote or less? underdog. triple points." over the app's real 25% / "33% or less" reveal + UNDERDOG takeover |
| The challenge plays out | ✅ Stare-down, Sam's joke, Priya's twitch, freeze, Leo snorts, buzzer + ❌ |
| Payoff: underdog and backers ×3 points | ✅ "Priya wins! she proved them all wrong" → "Maya called it. triple points!" on the real payoff screen (+3 POINTS, ×3 Points tripled) |
| What is it / how to get it | ✅ End card (both badges, free, the join line) + caption |
| No step needs outside knowledge | ✅ |

## 1b. Challenge choice (persona fit)

- **Persona:** Family Organizer.
- **"Would we play this without the app?"** Yes: it's a familiar game. That's allowed for family reels only, and the hook carries the excitement ("He has never laughed at a joke… Not once."). ✅
- **Why it excites the persona:** PG, any age can play, and everyone has a "Leo" in the family. ✅
- **Pitch test:** "At Christmas: there's one where we all bet on who cracks first." ✅
- **Underdog-specific:** the bet creates the freeze tension ("If Priya laughs first, Maya loses"). ✅
- **Real bank prompt:** Physical · Easy, Classic, word for word. ✅
- **Safe:** nothing explicit; the joke is the PG egg joke. ✅

## 2a. Hook-first gate

| Check | Result |
|---|---|
| Designed from the first 4 s; hook stated as shot + sound + voice | ✅ TEST19_pokerface.md "The hook" |
| Muted 0–4 s: a reason to stay? | ✅ A deadpan extreme close-up, a thumping red vignette and a big caption. Sound only: a heartbeat + drone + the voice line |
| Not just a caption on an ordinary shot | ✅ Pushed-in close-up with a heartbeat pulse; the same shot comes back as the climax |
| At least two mini-climaxes | ✅ (1) the freeze on Priya about to crack, (2) the reversal (Leo snorts), (3) the payoff reveal |
| Voice | ✅ One even Kokoro read (owner, 10 Dec). Pauses are separate clips ("Not once." alone, "…until now.") |
| Direction stated | ✅ A = (1) not an ad, app at 6.0 s. B = (2) direct game hook (this is the variable) |
| Audience opposite to last concept | ✅ Family (Test 18 was party) |
| Party mode decision logged | ✅ Not named: family concept (TEST19 plan) |
| Every caption readable on its background | ✅ Solid dark box on every caption. Joke bubbles are white boxes with dark text. Stills checked |
| Voice lines sound human; STT gives back the script | ✅ 22/22 Whisper matches (`voice/t19_picks.json`). No one-word questions. The questions ("Which friend wins this?", "Why can't eggs tell jokes?", "who in your family never laughs?") are wh-questions, where falling intonation sounds natural |

## 2b. Owner rules, 10 Dec

| Check | Result |
|---|---|
| Phone screens fit the phone | ✅ `AppPhone` (width-fit, top-aligned, rounded). F1 + AppReveal and F2 checked full size |
| Captions never cover a key visual | ✅ The hook caption sits above Leo's face (it touches his hair only). The SNORT bubble moved off his mouth to the top band (fixed). ❌ placed at the top right, clear of the face. Payoff caption sits over the frog header, not the ×3 / standings rows |
| Voice natural first | ✅ Kokoro af_heart |
| Stakes spelled out at key moments | ✅ "Everyone bets on Leo / Except Maya", "triple points", "If Priya laughs first, Maya loses", "Priya wins! she proved them all wrong", "Maya called it. triple points!" |
| "Prove your friends wrong" | ✅ "she proved them all wrong" |
| Each stage has a micro-climax and a clear start | ✅ Wheel lands → card. Face-off stamp. 3·2·1 → lone chip lands. UNDERDOG takeover. Joke punchline (rimshot). Freeze. Snort + buzzer. Fanfare |

## 2. Hook (0–3 s)

| Check | Result |
|---|---|
| Wording | ✅ A: recognition + curiosity, 6 words in the first line. B: the owner's "In this game…" formula (REF) |
| Visual weight | ✅ 92 px bold, biggest text in the reel, in the safe zone, not over the face |
| On screen by ~0.2 s | ✅ The first line pops at 0.1 s with the voice |
| Sound from frame 0 | ✅ Heartbeat + drone from frame 0 |
| Opening image shows emotion | ⚠️ Deadpan *is* the emotion: the joke is that he shows none. Intentional |

## 3. Readability and timing

✅ **0 reading-time fails** (TEST19_beats.md: every caption gets ≥ 1 s + 0.3 s/word).
- The card failed in the first build (3.0 s for 11 words). Fixed by holding the shot to 4.3 s (+1.3 s).
- One text block at a time ✅
- Sizes: hook 92 px, lines 60–84 px, labels 44–56 px ✅
- Safe zone: all text in x 70–920, y 250–1500 ✅. (The white box behind Sam's first joke line reaches x≈980 at y 360–565, above Instagram's right-hand buttons; the words stay inside. Minor.) The first build's B opener ran to y≈1700 at the bottom; fixed by moving it to the top band.

## 4. Visual design

| Element | Purpose | OK |
|---|---|---|
| Hook close-up + heartbeat | Show "never laughs", build tension | ✅ |
| Wheel + card | Show the app picks the challenge | ✅ Hero-sized, real category art |
| Face-off split | Who vs who, their traits | ✅ |
| Bet board + chips | The pile-on and the lone believer | ✅ One by one, hover, land |
| AppReveal + UNDERDOG | The rule, on the real app | ✅ |
| Stare-down + joke bubbles | The challenge, the room's attack | ✅ "SAM 🐻" label shows who's talking |
| Freeze on Priya | Near-miss tension | ✅ Desaturated, blue tint, heartbeat |
| Callback close-up + SNORT + ❌ | The reversal | ✅ Stone face held 0.9 s, then the crack (fixed: the first render cracked too early) |
| Room laughing | Warm ending (D8) | ✅ Leo laughing too |
| F2 payoff | ×3 points, Maya called it | ✅ |
| Grandma plate | When / with whom | ✅ |
| End card | Convert | ✅ Family audience, both badges |

## 5. Pacing and retention

- Something new at least every ~2 s ✅. The longest static stretch is the end card (4.5 s, needed for reading).
- Rising stakes ✅. The payoff comes after the action ✅.
- Length: 56.7 s. Every beat teaches or entertains, but this is above the 40–45 s preference (see top).

## 6. Audio

- **Music:** 112 bpm G-major marimba groove for wheel, face-off and bets. Thin tock pulse for the stare-down. Drone + heartbeat for the hook, the freeze and the held stone face. Silence on the snort and buzzer. Bright release on the win; warm groove for the family line and end card. Ducked about 9 dB under the voice ✅
- **SFX:** whooshes on cuts, wheel ticks, card reveal, rimshot on the VS, pops on the face-off pills, 3 ticks for 3·2·1, rising dings per chip, drumroll on the hover, record scratch + land, underdog sting, pops on the joke bubbles, rimshot on the punchline, freeze, heartbeat, boing on the snort, buzzer, fanfare + jackpot, coin on "triple points" ✅
- **Human/meme sounds:** rimshot, boing and record scratch (synthesised) ✅
- **Mix:** −14.0 LUFS, peaks −1.3 / −1.5 dBFS ✅

## 7–9. Familiar, engagement, congruence

- **Familiar:** the never-laughs relative, the giggler, the worst dad joke ✅
- **Characters:** named, with clear personalities (the deadpan favourite, the giggler, the one believer, the joker Sam) ✅
- **End question tied to the hook:** "Who in your family never laughs? 😐👇" (voice: "So, who in your family never laughs?"). The caption asks the same question ✅
- **Congruence:** picture, text and sound push the same emotion per beat ✅

## 10–12. Conversion, compliance, technical

- **End card:** logo, "Free to play", both badges, the join line (browser as an option, app first) ✅
- **Compliance:** no claims, no competitor names, no drinks, Classic, no Apple/Google logos beyond the kit's plain-text badges ✅
- **Technical:** 1080×1920, 30 fps, 0 black frames, clean cuts ✅

## Problems found and fixed during the build

1. **Hook face:** Leo's default face looked surprised, not deadpan. Switched to his half-lidded "smug" face everywhere he must look stone-faced.
2. **Hook caption too small and out of the safe zone:** 80 px at the bottom, and B overflowed to y≈1700. Fixed: moved to the top band at 92 px, with Leo framed lower.
3. **SNORT bubble over Leo's mouth.** Fixed: moved to the top band, shown until "until now" starts. ❌ moved to the top right.
4. **Card reading time:** 3.0 s for 11 words. Fixed: 4.3 s.
5. **First draft ran 60 s.** Cut by merging each opener into one growing caption and having the narrator read Sam's joke instead of announcing it.
6. **Reversal came too fast:** Leo cracked within 0.3 s of the callback shot. Fixed: the stone face holds 0.9 s with the heartbeat, then he snorts.
