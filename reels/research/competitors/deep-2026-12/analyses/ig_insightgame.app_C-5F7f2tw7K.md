# Insight · Instagram · "Beach pictograms + real app coin flip, Marcus" (11.5M). Full analysis

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @insightgame.app (Insight), 75.7K followers, 109 posts | data/ig_insightgame.app_fullgrid.txt |
| Platform | Instagram Reels (pinned on the grid) | grid file |
| URL | https://www.instagram.com/reel/C-5F7f2tw7K/ | |
| App | Insight – Play With Friends (App Store page shown blurred at the end) | frames 28–32 s |
| Date | 20 Aug 2024 | meta.json (timestamp 1724157685) |
| Length | 31.9 s (720×1280, 25 fps) | probe.txt |
| Views | 11,500,000 | selection.json (grid scrape; yt-dlp returns no IG views) |
| Likes | 754,566 (older beat sheet, 3 Dec: 757,948) | meta.json |
| Comments | 833 | meta.json |
| Shares / saves | not public on Instagram | — |
| Views ÷ account median (17,650) | **651.6×** | selection.json |
| Views ÷ followers | 152× | computed |
| Engagement rate | (754,566 + 833) / 11.5M = **6.6 %** (likes + comments only; IG hides shares) | computed |
| Music | none credited (original audio: VO + bed) | meta.json |
| Language | English | Whisper |
| Older beat sheet | `reel-research/breakdowns/insight_C-5F7f2tw7K.md` (measured: 13.5 % push-in over the first 3 s, 6 shots, 4.34 w/s by its count) | repo |
| Related | This is the **master edit of Insight's "v2" template**: the same pictograms, spotlight, MEAN/NICE cards, phone coin flip and WON/LOST screens were re-skinned on blue and re-voiced in Polish/Romanian/Italian/Dutch in Dec 2024 (`tt_insight.game_7446744945081306390.md`). | frames |

## 2. One-line summary + format family

A 32-second, fast (3.74 w/s) male-VO rules explainer: white glowing "user" pictograms fall onto an **illustrated beach** and form a circle; a spotlight picks one; a blurred close-up shows him holding a phone; red "MEAN" and green "NICE" headings with "who is the ugliest person here?" / "who would you kiss the most here?"; the spotlit player says **"Marcus"**; a "?" floats over Marcus; a **real phone mockup of the app's coin flip** ("MELCHIOR has chosen Heads", "MARCUS WINS", "WON." with confetti, "LOST."); "This game can either make you laugh a lot or destroy friendship…" on black with a 😂 emoji and a faint skull; CTA over a blurred App Store page.
**Format family:** 2D motion-graphics rules explainer + real app UI in a phone mockup, calm-fast VO, sentence captions in the second half.

## 3. The hook (0–3 s)

- **First words (VO):** "All the players sit in a circle." (0.00–1.38) → "One person receives a question that he's the only one to read." (1.72–4.44)
- **First on-screen text:** "ALL THE" (0.0) → "PLAYERS SIT" (0.3–0.7) → "IN A" (1.0) → "CIRCLE" (1.0–1.4) → "ONE PERSON" → "RECEIVES A" → "QUESTION THAT" → "HE'S THE" (3.0). Two-word chunks, small caps, centre (y ≈ 50 %).
- **First image:** a painted cartoon beach (turquoise sea with foam at the top 15 %, golden sand, blurred palm fronds at the left/right edges): summer, holiday, "party trip".
- **Motion in the first second:** white pictograms **drop in one by one from the sea/top** (0.3 s first one at the top, 0.6 s six on screen, 1.0 s eight in a ring), each with a dark drop shadow. Simultaneous slow push-in (13.5 % over 3 s, measured in the older beat sheet).
- **First sound:** VO at 0.0 + a bed (RMS −13 dB at 0.0 s).
- **Tension:** "a question only he reads": a secret is established by 4.4 s.
- **Why a thumb stops:** warm saturated beach (summer post, Aug 2024), immediate motion, and an instruction voice ("all the players sit in a circle") that implies "you can do this right now".

| t | Frame |
|---|---|
| 0.0 | Empty beach, "ALL THE". |
| 0.3 | One pictogram at the top (in the sea foam), two at the edges; "PLAYERS SIT". |
| 0.6 | Six pictograms; "PLAYERS SIT". |
| 1.0 | Eight in a ring (y 25–65 %); "IN A". |
| 1.5 | Push-in; "ONE PERSON". |
| 2.0–2.5 | Pictograms large and cropped; "RECEIVES A", "QUESTION THAT". |
| 3.0 | Pink light-leak wipe from the bottom; ring smaller; "HE'S THE". |

## 4. Full script / voice-over

| Time | Verbatim |
|---|---|
| 0.00–1.38 | All the players sit in a circle. |
| 1.72–4.44 | One person receives a question that he's the only one to read. |
| 4.76–6.64 | The question can be mean or nice. |
| 7.08–9.20 | Example, who is the ugliest person here? |
| 9.38–11.26 | Or, who would you kiss the most here? |
| 11.48–15.46 | Then, the player must answer by saying the name of someone present in the room out loud. |
| 15.76–16.86 | Here, he answers Marcus. |
| 17.26–18.74 | Marcus doesn't know the question. |
| 19.10–20.28 | Then, a coin is flipped. |
| 20.54–23.44 | If Marcus wins, the question is revealed to everyone in the room. |
| 23.58–25.44 | If not, we move on to the next round. |
| 25.78–28.02 | This game can either make you laugh a lot or destroy friendship. |
| 28.38–31.52 | Game is called Insight. Available on App Store and Play Store for free. |

**Word-timed first 5 s:** All@0.00 the@0.22 players@0.36 sit@0.68 in@0.92 a@1.02 circle.@1.10 One@1.72 person@1.90 receives@2.18 a@2.56 question@2.74 that@3.06 he's@3.26 the@3.46 only@3.56 one@3.84 to@4.02 read.@4.18 The@4.76 question@5.00

- **Rate:** 118 words / 31.5 s = **3.74 w/s** (measured): the fastest English Insight read in this set.
- **Pauses (measured, all 0.32–0.44 s):** after "circle." 1.38, "read." 4.44, "nice." 6.64, "Or," 9.72, "Marcus." 16.86, "question." 18.74, "round." 25.44, "friendship." 28.02. Regular sentence-end breaths, no dramatic holds.
- **Note the rule inversion:** here "If **Marcus** wins, the question is revealed" (the named person flips), whereas the 2024-03 script says "if the guy who called the name loses, he must reveal". Insight changed the coin rule between versions.
- **Voice:** male, median F0 ≈ 170 Hz (measured; music lifts it), lighter and quicker than the 3D narrator, slightly non-native accent (est.), neutral-friendly.

## 5. Second-by-second storyboard

| Time | On screen | Camera | Transition | Text | Audio |
|---|---|---|---|---|---|
| 0.0–1.0 | Beach; pictograms drop in | Slow push-in | Drop-ins | ALL THE / PLAYERS SIT / IN A | VO |
| 1.0–2.9 | Ring of 8; push-in continues until pictograms crop | Push-in | — | CIRCLE / ONE PERSON / RECEIVES A / QUESTION THAT | VO |
| 3.0–3.4 | Pink light-leak sweeps up from the bottom; ring re-framed smaller | Reset | Light-leak | HE'S THE | swoosh |
| 3.5–4.0 | Ring with the sand darkening; zoom toward one | Push | — | ONLY ONE | VO |
| 4.0–5.4 | **Yellow spotlight** (soft ellipse) on one pictogram; others greyed | Static | Spot | TO READ / THE / QUESTION CAN | VO |
| 5.5–5.9 | Whip-blur into a close-up | Whip | Blur | BE MEAN (red "MEAN" ghosting in) | whoosh |
| 6.0–14.0 | **Blurred close-up**: huge grey pictogram head/shoulders from behind holding a black phone (app list visible, blurred); red **MEAN** heading at y≈28 %, green **NICE** heading at y≈62 %; "who is the ugliest person here?" types under MEAN (8.0–9.0); "who would you kiss the most here?" under NICE (10.0–11.0) | Static | Type-on | Small caps captions continue between the headings (OR NICE, EXAMPLE, WHO IS, THE UGLIEST, PERSON HERE, OR WHO, WOULD YOU, MOST HERE, THEN, THE PLAYER, MUST ANSWER, BY SAYING, THE NAME) | VO |
| 14.0–15.9 | Back to the spotlit pictogram, wide-ish | Static | Cut | PRESENT IN / THE ROOM / OUT LOUD / HERE | VO |
| 16.0–17.4 | **"Marcus"** in quotes appears above the spotlit pictogram (white bold, y≈27 %) | Static | Fade-in | HE ANSWERS / MARCUS | VO |
| 17.5–17.9 | Spotlight moves to another pictogram (Marcus) | Pan | Slide | MARCUS | whoosh |
| 18.0–19.4 | Marcus spotlit with a big white **"?"** over his head | Static | Pop | DOESN'T KNOW / THE QUESTION / THEN | VO + pop |
| 19.5–19.9 | Wide beach ring; a phone slides in from the bottom | Static | Slide-in | A COIN | whoosh |
| 20.0–20.9 | **Phone mockup (real app)**, centred, ~50 % height: "MELCHIOR has chosen" + red pill "Heads", red coin ring, "Click on the coin" | Static, slight tilt | — | IS FLIPPED / MARCUS WINS | coin SFX |
| 21.0–21.4 | App: **"WON."** with confetti, "MARCUS WINS" caption | Static | Cut | WON. / MARCUS WINS | win SFX |
| 21.5–23.4 | Phone blurs; sentence caption builds word by word: "The question is revealed TO EVERYONE in the room." (bold white sentence case, y≈42 %) | Blur-out | Blur | sentence | VO |
| 23.5–24.4 | Phone sharp again: **"LOST."** screen | Static | Cut | IF / WE MOVE | lose SFX |
| 24.5–25.4 | Phone blurred; "We move on to the next round." (sentence) + app card text "STRANGEST PERSON IN SOCIETY?" faint | Blur | — | sentence | VO |
| 25.5–25.9 | **Ink/paint splash transition to black** | — | Splash | — | swoosh |
| 26.0–26.9 | Black; **😂 emoji** bounces from centre to bottom right | Static | Pop | "This game can / either make" (sentence, top-third) | VO |
| 27.0–28.4 | Black; faint grey **skull** in the background (destroy friendship) | Static | Cross-fade | "This game can either make you laugh a lot or destroy friendship…" | VO |
| 28.5–31.9 | **Blurred, darkened App Store page** (Insight – Play With Friends) | Static | Cut | "The game is called Insight, available on App Store and Play Store for free." builds word by word (+ big caps "IS CALLED", "INSIGHT") | VO |

## 6. On-screen text spec

- **Phase 1 captions (0–21 s):** ALL CAPS, 1–2 words per chunk, centred y ≈ 50 %, very small (cap height ≈ 1.5 % of frame height), white, Montserrat ExtraBold, soft dark shadow, hard cut per chunk.
- **Headings:** "MEAN" red #E01010-ish (sampled region dominated by the grey blur; est.) and "NICE" green #6AD234 (sampled), Montserrat Black caps, cap height ≈ 3.5 %, centred x, y ≈ 28 % and 62 %; soft glow.
- **Example lines:** white bold sentence case (Montserrat SemiBold), ≈ 1.8 % cap height, two lines, typewriter reveal, under each heading.
- **"Marcus"** with quotes: white bold, ≈ 2.2 % cap, y ≈ 27 %.
- **"?"**: white, ≈ 6 % tall, with shadow.
- **Phase 2 captions (21.5–32 s):** full sentences in white bold sentence case (Montserrat Bold), ≈ 2.2 % cap height, building word by word (later words fade in at 40 % opacity first, karaoke-like), 2–3 lines, centred at y ≈ 35–45 %; occasional big emphasis caps over them ("TO EVERYONE", "ROUND", "IS CALLED", "INSIGHT").
- Max on screen: 2 words (phase 1), up to ~16 words (phase 2).

## 7. Design and art style

- **Mixed 2D:** painted cartoon beach background (sea #24392F/#719166 tones at top, sand #A87920 / #B59449 / #CFC39C), white flat pictograms with drop shadows and a soft glow, darkened/blurred depth-of-field close-ups, a black phone mockup with real app screen recordings (dark purple #180929 UI).
- **Characters:** faceless pictograms (no gender colours, all white).
- **Lighting:** a warm yellow spotlight ellipse for "chosen" moments; the rest is darkened (vignette).
- **App UI:** coin-flip screen ("MELCHIOR has chosen Heads", "Click on the coin"), result screens "WON." (confetti) and "LOST.", round card "STRANGEST PERSON IN SOCIETY?", buttons "Reveal the question (if penalty)" / "Next round". End: App Store page, blurred.

## 8. Layers

| Scene | Foreground | Middle | Background |
|---|---|---|---|
| Ring | Caption (info) | Pictograms (group) | Beach (summer mood, warmth) |
| Spotlight | Caption + "Marcus"/"?" | Spotlit pictogram | Darkened ring + beach |
| Close-up | MEAN/NICE + examples (rules, shock) | Blurred body + phone (secret) | Blurred beach |
| Phone | Caption | Phone mockup (proof) | Beach + pictograms (context) |
| Black | Sentence + 😂 | Skull ghost (threat) | Black |
| CTA | Sentence | Blurred App Store page | — |

## 9. Sound

- Bed: light upbeat track (librosa 94 bpm), RMS −13 to −20 dB, dips at sentence ends (−24/−31 dB). Mostly carried by the VO.
- SFX (est. from onsets + visuals): drop pops (0.1–1.7), light-leak swoosh (3.0), whoosh (5.5), type ticks (8–11), whoosh (17.5), pop on "?" (18.0), coin (20.0), win jingle (21.0), lose sting (23.5), splash whoosh (25.5).
- Old beat sheet note from the same account's comments: "BROTHER USES BRAWL STARS SOUNDS": recognisable mobile-game SFX.
- VO male, quick (3.74 w/s). Mix: bed ≈ −12 dB under VO (est.).

## 10. Emotional arc

| Time | Emotion | Cause |
|---|---|---|
| 0–3 | Summer mood, curiosity | Beach + falling pictograms |
| 4–6 | Intrigue | Spotlight, secret question |
| 7–11 | Shock + giggle | "who is the ugliest person here?" / "who would you kiss the most here?" |
| 15–19 | Dramatic irony | "Marcus" named; Marcus "?" |
| 19–23 | Suspense → payoff | Real coin flip, "MARCUS WINS", confetti, question revealed |
| 23–25 | Contrast | LOST → next round |
| 26–28 | Laugh / threat | 😂 + skull: "laugh a lot or destroy friendship" |
| 28–32 | Want | Name + free |

## 11. How the game is described and taught

Order: circle → one person gets a secret question → mean or nice → mean example → romantic example → answer = name someone out loud → named "Marcus" (a concrete name) → Marcus doesn't know → coin → Marcus wins = reveal → else next round → laugh-or-destroy-friendship → CTA. Understood by ~23 s. The app screens **show** the coin flip and result; everything else is told. Left out: phones/players count, price, packs.

## 12. Retention and loop devices

- 32 s total: 35 % shorter than the TT original, same information (faster VO, cut asides).
- Pattern interrupts: 3.0 light-leak, 4.0 spotlight, 5.5 whip to CU, 8.0/10.0 type-on examples, 16.0 "Marcus", 18.0 "?", 19.5 phone slide-in, 21.0 confetti, 23.5 LOST, 25.5 ink splash, 26.0 emoji, 28.5 store.
- Dramatic irony via the named character "Marcus".
- Caption style switch at 21.5 s (words → sentences) is itself a re-hook.
- No loop seam (ends on the store page).

## 13. CTA and end card

- Spoken: "Game is called Insight. Available on App Store and Play Store for free." (28.4–31.5)
- Shown: blurred App Store page + the sentence; big "INSIGHT" emphasis word. No badges, no logo.
- Caption: no CTA ("The best game to play at parties 😈 best way to create problems!").

## 14. Caption, hashtags, pinned comment

- Caption verbatim: "The best game to play at parties 😈 best way to create problems!"
- Hashtags: none. Pinned comment: none seen.

## 15. What the comments reveal

From yt-dlp (11 comments fetched of 833; sorted by likes) and the older beat sheet (3 Dec):
- "Oh boy, and I thought playing Uno was risky for friendships" **[59,578 likes]** (older beat sheet; the reel's top comment: the friendship-risk joke)
- "Nah this guy reposting the EXACT SAME VID over and over and over" [12]
- "STOP SPAMMING THE SAME SHIT" [6]
- "What's the name of the game on insight?" [5]
- "Anyone wanna play this game with me???🙌🙌" [5]
- "I have no one to play with😢" [4]
- "Oh you have to pay to play this game and you can't play offline" [2]
- "You guys should make it so we only have to buy one time to unlock everything, not paying monthly" [2]
- "OMGG I MADE THIS GAME BUT WITH REALS KARTS😍😍" [2]
- "Some of the stuff in this app cost money 💰" [2]
- "Does the game removed the coin flip mode" [0]

**Themes:** (1) friendship-risk humour (the 59.6K-like top comment is the engine: people tag friends under it); (2) **repost fatigue**: regular viewers notice Insight re-posts the same script; (3) **paywall complaints** (subscription, can't play offline): the "free" CTA creates a trust gap; (4) loneliness / "anyone wanna play" (the game needs a group); (5) "you don't need an app" variant ("I made this game with real cards").

## 16. Why it worked

1. **Same proven script, faster cut.** 32 s vs 49 s: Instagram rewards completion; this is the shortest English full-rules Insight video, and it is the account's #2 on IG (11.5M).
2. **Concrete name "Marcus".** Naming the victim turns rules into a mini-story with dramatic irony.
3. **Romantic example added** ("who would you kiss the most here?"): broadens from "mean" to "flirty", which drives tagging.
4. **Real app proof**: the phone coin flip with confetti makes it a real product, not an idea.
5. **Summer beach background** posted 20 Aug: seasonal relevance (holiday group trips).
6. **Comment engine:** the Uno joke got 59.6K likes; the comment section itself became entertainment.

## 17. What it would take to reproduce it

- Background: a painted beach (ChatGPT image, free on the owner's plan) or any illustrated location.
- Pictograms, spotlight, light-leak, whip blur, ink-splash transition, emoji, skull: Remotion (SVG + CSS filters) + free assets.
- Real phone mockup with our own app screen recordings (we have Underdog).
- VO: Kokoro male at ~3.7 w/s (fast). Captions: two styles (2-word caps chunks, then building sentences).
- Nothing paid; no filming.

## 18. Underdog fit (first thoughts)

- Structure is ideal for Underdog's "real app screens" rule: pictograms on a party location → spotlight picks **two** players ("Marcus vs Leo") → challenge card (red heading "CHALLENGE", example "Who can do more push-ups in 20 s?") → everyone bets (phone mockup: live bet screen, 75 % / 25 %) → "UNDERDOG" badge on Leo → real result screen "UNDERDOG WINS ×3" with confetti → black screen + emoji "your friends who doubted him drink 3 sips 😂" → store page.
- Copy the named characters, the romantic/spicy example as one line (not the theme), the 32-s length, the sentence-caption switch for the payoff.
- **Replicability: 5/5. Game fit: 5/5** (the phone-mockup payoff is exactly where Underdog's ×3 reveal lives).
