# Test 20 proof-check ("search history", 13 Dec 2026, daily agent)

**Verdict: PASS for both cuts. They are ready to post, with one flag: the length.** At 67.8 s the reel is well over the owner's 40–45 s preference. The reading-time rule and the two-turn story set it (details in §5).

Files: `out/T20A-Searches-Comment.mp4`, `out/T20B-Searches-Send.mp4`. Both are 1080×1920, 30 fps, 67.9 s, −14.0 LUFS, peaks −1.3 / −1.4 dBFS, 0 black frames (`qa_reel.sh`, run once per file).

**Checked by:**
- the contact sheets every 0.5 s (0–40 s) and every 0.67 s (40–68 s), frame by frame;
- the storyboard `out/T20_storyboard.png`;
- the beat sheet `TEST20_beats.md` (0 reading-time fails);
- local Whisper on every voice line (`voice/t20_picks.json`, 0 mismatches).

## Problems found and fixed during the build

| Problem | Fix |
|---|---|
| The first timeline was 77.4 s | Cut a separate Party-mode rule line (sips stay in the app reveal and the payoff), merged Priya's two intro lines, merged the two payoff lines, and shortened the opening line. Result: 67.8 s. |
| Hook: the blurred search list covered Priya's eyes | The list moved below her chin (y 1480), as her phone. The face is fully visible under the caption. |
| Win shot: the `t15_pregame` plate shows Leo and Ava *arguing*, and the caption covered two faces | Replaced it with the cast rig on the sofa (everyone laughing, faces low in frame, caption above the heads). |
| End card: the question ran onto 3 lines and overlapped the avatar row | Added an optional `qpx` to the kit `EndCard` (default 76, unchanged for other reels). Test 20 uses 60 px, so both questions fit on 2 lines. |
| The face-off caption (9 words) held 3.4 s, but needs 3.7 s | The timeline hold was raised to HOLD(9). The render was restarted with the fix. |

## 0. The ideal-customer test (persona: the Pregame Crew, 18–30, zero knowledge of Underdog)

| Question | A (comment ask) | B (send ask) |
|---|---|---|
| A party game app you play with friends in the same room? | ✅ The pregame room, phones out, the in-app wheel, card and screens. | ✅ same |
| Could I explain how it works step by step? | ✅ Two friends head to head → the wheel lands on a category → the card → "you decide who you back" → everyone bets on Sam, except Maya → "a third of the vote or less? underdog. triple points." → the round → Maya called it, triple points. | ✅ same |
| Is every ×3 named? | ✅ "triple points" (voice), "All points & sips ×3" (the app's Party wording), "Win ×3 points" (end card). No bare ×3. | ✅ |
| When, where, with whom? | ✅ "At the pregame…" is in the plate (cups, string lights, phones); the end card says "Pregame? Play for sips · Party mode 18+". | ✅ |
| How do I get it and start? | ✅ End card: free, App Store + Google Play, "One phone hosts. Friends can join with the app or a browser." | ✅ |
| Points AND sips / Party mode? | ✅ Card "SPICY · PARTY MODE 18+", the app reveal (sips ×3), "everyone who bet on Sam… sips 🥤", the end-card pregame line. | ✅ |
| One language? | ✅ English only (text, voice, end card, caption, hashtags, pinned comment). | ✅ |
| Voice-over from 0.0 s that says what's on screen? | ✅ Kokoro af_heart from 0.1 s. Each line starts with its caption. | ✅ |
| Can I picture my friends playing? | ✅ Everyone has a friend who's "pure chaos" and one who's "the quiet one", and everyone dreads their own search history. | ✅ |
| Does the backing moment make me feel something? | ✅ The 3·2·1 pause, the pile-on one by one, Maya hovering and landing alone, then the UNDERDOG takeover. | ✅ |
| Do I want to play, not just understand? | ✅ The search reveals are the fun: the boring twist, then "how to delete your search history". | ✅ |
| Could I convince my friends? | ✅ "There's one where the room reads your last three searches and we bet whose are worse." | ✅ Plus the reel *asks* me to send it to that friend. |
| Fun feed video, not AI slop or a corporate push? | ✅ The cast, a story, a punchline. The app isn't named until 6.4 s. | ✅ |
| Doubts left? | Price (answered: free), Android (answered), "do we all need the app?" (answered), "is it a drinking game?" (answered: points or sips, your group decides). Search-history privacy: it's the game's dare and "refusing = loss" is on the card, so nobody is forced. | same |

**Verdict A:** strong for the Pregame Crew. A relatable dread hook, a real twist and a perfect punchline. It should get confession comments ("mine is worse"). The risk is the length: 68 s may lose some viewers before the payoff.
**Verdict B:** the same reel. Its last 4 s ask for the share that *this* concept naturally invites ("whose searches would you read first?" has an obvious friend attached), so it should bring more sends.

## 1. Cold-viewer test

| Check | Pass | Note |
|---|---|---|
| Head-to-head, names on screen | ✅ | SAM / PRIYA face cards with pills |
| The wheel picks the challenge | ✅ | The wheel spins hero-sized and lands, then 🌶️ SPICY, then the card. **Known simplification:** our code wheel has the Classic slices only, so it lands on the red slice with the app's Spicy label (the real Party-mode wheel has a Spicy slice). Logged in RESEARCH_INDEX. |
| Friends back who they believe in | ✅ | Jordan, Leo, Ava land one by one on Sam; Maya hovers, then lands alone |
| Underdog trigger explained | ✅ | The real reveal shows 25% vs 75%, then the takeover; the voice says the rule in three beats |
| The challenge plays out, the winner is clear | ✅ | Both lists are read out; "Priya wins!" |
| Payoff in points (and sips) | ✅ | The F2 screen "+3 POINTS"; "Maya called it: triple points!"; "everyone who bet on Sam… sips" |
| How to get it | ✅ | End card |
| No step needs prior knowledge | ✅ | |

## 1b. Challenge choice: persona fit

| Check | Pass | Note |
|---|---|---|
| Persona named | ✅ | Pregame Crew |
| "Would we play this without the app?" | ✅ | No. A revealing phone dare plus a bet. |
| Exciting, and for whom | ✅ | The whole room reads the phones, and the bet adds suspense |
| Pitch test | ✅ | In the plan |
| Underdog-specific | ✅ | Everyone has a stake in whose searches are worse |
| Real bank prompt, word for word | ✅ | Spicy · Hard |
| Safe for the platform | ✅ | Suggestive premise, harmless content (pancakes, a pigeon, a dog); nothing sexual on screen |
| Spicy is a moment, not the theme | ✅ | The voice never says "spicy"; only the app's card label and the wheel label show it |

## 2a. Hook-first gate

| Check | Pass | Note |
|---|---|---|
| Designed from the first 4 s | ✅ | The plan opens with the hook table |
| Muted 0–4 s: a reason to stay? | ✅ | A shocked face over a blurred "Recent searches" list |
| Sound only: a reason to stay? | ✅ | Heartbeat plus "Your friends are about to read your search history." |
| Not just a caption on an ordinary shot | ✅ | Close-up, heartbeat vignette, the blurred list |
| ≥ 2 mini-climaxes | ✅ | (1) Sam's boring searches (twist, scratch); (2) "one search left…" (freeze, heartbeat); then the reveal |
| Voice acts | ✅ | Kokoro, one even delivery (owner 10 Dec). Key lines slower ("out loud", "one search left…", the reveal) and the climax lines mixed +1 dB. |
| Direction stated | ✅ | (1) Not an ad: the app is first named at 6.4 s |
| Audience opposite to the last concept | ✅ | Party (Test 19 was family) |
| Party mode named, logged | ✅ | The plan's "Party mode: named" section |
| Every text readable on its background | ✅ | A solid dark box behind every caption; the search lists are on white cards |
| Voice lines sound human; speech-to-text matches | ✅ | 0 mismatches. "Can dogs tell when you're lying" is said as a statement (Kokoro doesn't rise), and the caption has no "?" to match. |

## 2b. Owner rules (10 Dec)

| Check | Pass | Note |
|---|---|---|
| Phone screens fit the phone | ✅ | `AppPhone` (F1 + overlay, F2), the same fit as Test 19. The search lists are not drawn as a phone or as our app. |
| Captions never cover key visuals | ✅ | Checked with captions off for the hook and win. The payoff caption sits over the F2 header (the frog avatar); "+3 POINTS" and the standings stay clear. |
| Natural voice | ✅ | Kokoro af_heart |
| Stakes spelled out at key moments | ✅ | "If hers are worse, Maya wins triple." / "one search left…" / "Maya called it: triple points! everyone who bet on Sam… sips" |
| "Prove your friends wrong" | ✅ | "the quiet one proved them all wrong" |
| Clear start to each stage | ✅ | "SAM'S LAST 3 SEARCHES" header; "Priya's turn." |

## 2. Hook (0–3 s)

| Check | Pass | Note |
|---|---|---|
| Wording | ✅ | Second-person dread, 9 words in the first line. The ≤ 8-word aim is missed by one; the voice makes it land, and it's a single line. |
| Biggest text, readable, high contrast, not over a face | ✅ | 92 px on a dark box |
| On screen by ~0.2 s | ✅ | 0.1 s |
| Sound from frame 0 | ✅ | Drone + heartbeat |
| The opening image shows emotion | ✅ | Priya's caught, wide-eyed face |

## 3. Readability and timing

✅ **0 reading-time fails** (`TEST20_beats.md`).
- One text block at a time ✅. The exceptions are labels that sit with their main block: the "WHO WINS? CALL IT!" header, the 3·2·1 and the name pills.
- Safe zone ✅. The only text outside it is the hook list's blurred bars (no text) at y > 1500.
- Sizes ✅: hook 92 px; lines 60–84 px; list rows 56 px; labels 40–56 px; the end-card question 60 px (lines ≥ 56).

## 4. Visual design

| Element | Purpose | Pass |
|---|---|---|
| Blurred search list (hook) | Curiosity: what's on it? Paid off at the climax. | ✅ |
| Spicy wheel + card | The app picks tonight's round; the real prompt, word for word | ✅ |
| Face cards + pills | Who's who, in 2 words each | ✅ |
| Bet chips, hover chip | The pile-on and the lone believer | ✅ |
| App reveal | The 33% rule on the real screen | ✅ |
| Search lists | The challenge playing out; each row pops with the voice | ✅ |
| Gold reveal row | The punchline, biggest and gold, with a shake | ✅ |
| Sofa laugh, F2 payoff, end card | Release, proof, conversion | ✅ |

## 5. Pacing and retention

| Check | Pass | Note |
|---|---|---|
| Something new every ~2 s | ✅ | Rows pop every ~1.5 s; cuts every 3–5 s |
| Rising action | ✅ | |
| Payoff after the action | ✅ | |
| No beat outstays its text | ✅ | Each beat ends at its reading minimum |
| Length justified | ⚠️ **Flag** | 67.8 s. Every second teaches or entertains, but it's 23 s over the owner's preference. Option for the owner: a one-turn cut (Priya only, about 55 s), at the cost of the boring-Sam twist. |

## 6. Audio

| Check | Pass | Note |
|---|---|---|
| Music frame 0 → end | ✅ | `t20_bed.wav` |
| Mood follows the beats | ✅ | Drone + heartbeat → 122 bpm party groove → thin pulse for the lists → drop-out on the flop → drone + fast heartbeat on the freeze → bright release → groove under the end card |
| Ducks under the voice | ✅ | 0.16 → 0.07 around every voice span |
| Every event has a sound | ✅ | Wheel ticks, card reveal, pops for pills and rows, 3·2·1 ticks, dings, drumroll, scratch, land, underdog sting, flop scratch + "lose", freeze, boom, fanfare + jackpot, coin, gulp on "sips", end pop |
| No sound without a cause | ✅ | |
| Game + human/meme sounds | ✅ | Record scratch, "lose" sting, boom, gulp. No real viral audio (owner-pick open question, as in earlier tests). |
| Mix | ✅ | −14.0 LUFS, peak ≤ −1.3 dBFS |

## 7. Familiar, relatable, fun · 8. Engagement · 9. Congruence · 10. Conversion

- **§7 ✅:** a pregame couch, phones, cups; the chaos friend, the quiet friend, the lone believer; lowercase friend-voice captions.
- **§8 ✅:**
  - **A:** "Who in your group has the worst search history? 👇"
  - **B:** "Whose searches would you read first? Send them this 📲"
  - Both are questions tied to the hook; B adds the share ask (the test variable).
  - The caption also asks a question.
- **§9 ✅:** tension visuals with tension audio, release with release.
- **§10 ✅:** the kit `EndCard` (logo, Free to play, both store badges, the join line, the pregame line), held 4.5 s.

## 11. Compliance

✅
- No fake claims, no Apple/Google logos (the badges are plain text), no competitor names.
- The search engine is named only inside the bank prompt's own words ("Google searches"), and no logo is drawn.
- Party mode is labelled 18+; organic only, never a paid ad.
- Drinking is implied, never named on our side: "sips", plain cups 🥤. The app's own reveal text says "doubters drink ×3" in small print. That is the real UI, kept as is (same as Test 18).
- Adults only, no Grandma.

## 12. Technical

✅ 1080×1920, 30 fps, 67.9 s, 0 black frames, clean cuts. No AI art glitches (only the existing approved cast assets and plates).
