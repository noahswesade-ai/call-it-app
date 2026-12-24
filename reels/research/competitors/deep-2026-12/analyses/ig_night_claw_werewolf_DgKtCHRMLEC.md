# Night Claw · Instagram · "In Mafia, stop playing with villagers" (377K) — full analysis

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @night_claw_werewolf ("Werewolf Game: Night Claw"), 666 followers | ig_all.txt grid scrape (Dec 2026) |
| Platform | Instagram Reels | |
| URL | https://www.instagram.com/reel/DgKtCHRMLEC/ | |
| App | Night Claw — "Werewolf Game: Night Claw · Audio narrator for party games" (iOS + Google Play) | end card |
| Date | 25 Nov 2026 | yt-dlp upload_date |
| Length | 65.6 s (720×1280, 30 fps) | probe.txt |
| Views | 377,000 (grid, Dec 2026); 251K on 3 Dec (older breakdown) — still growing 3 weeks after posting | selection.json / reel-research/breakdowns |
| Likes | 20,581 | yt-dlp (Dec 2026); 12,840 on 3 Dec |
| Comments | 83 | yt-dlp |
| Shares / saves | not public on IG | |
| Views ÷ account median (253) | **1,490×** (the account's #1 by far; #2 is 14.4K) | selection.json |
| Views ÷ followers | 566× | computed |
| Engagement rate (likes+comments)/views | (20,581 + 83) / 377,000 = **5.48 %** (shares unknown) | computed |
| Music | not exposed by yt-dlp ("original audio" assumed): low dark-ambient/plucked bed + SFX under VO | listening via RMS / onsets |
| Language | English (the account also posts FR/ES; caption says app is EN/FR/ES) | Whisper `en` |
| Cross-posts | none checked in this study (no TikTok account assigned) | |

## 2. One-line summary + format family

A male narrator delivers a hot-take ("In Mafia, stop playing with villagers. It's boring.") over a circle of cute hooded villager stickers, then gives three ready-to-use role line-ups (5, 8 and 12 players) as cards flipping face-up one by one in a grid, and closes with "Too many roles to handle? The app handles it all" + store card.
**Format family:** "opinion hook + practical list (save-bait) in flat 2D sticker animation with calm VO" — a carousel-style listicle turned into motion.

## 3. The hook (0–3 s)

- **First words (VO):** "In Mafia, stop playing with villagers. It's boring." (0.00–2.92 s).
- **First on-screen text (frame 0):** "IN MAFIA, / STOP PLAYING / WITH VILLAGERS" (3 centred lines, cream white on dark), then a magenta box "IT'S BORING" wipes in left→right at 2.5–3.0 s, synced to the spoken "It's boring" (2.36–2.92).
- **First image:** six hooded villager heads (sticker style, white outline) in a ring around a dark round "table" with a face-down card deck in the middle; three villagers asleep with "z z", three with sad/bored mouths. A large orange-red cratered moon sits top-right. Background is a dark maroon → navy vertical gradient with blurred magenta bokeh blobs.
- **Motion in the first second:** small idle bobbing of the heads and drifting bokeh (frame-diff 2.5–2.9 per 0.5 s, i.e. alive but calm); no camera move; the deck's top card shuffles slightly.
- **First sound:** the VO starts on frame 0 ("In@0.00 Mafia@0.16"), music bed + a soft hit at 0.1 and 0.3 s (onsets).
- **Tension opened:** a contrarian instruction aimed at a large existing community (Mafia/Werewolf players). It implies "you're playing it wrong", which every player wants to check or argue with. The visual makes the claim literal: villagers are literally asleep.
- **Why a thumb would stop:** name recognition ("Mafia") in the first 0.5 s + an imperative + a judgement ("boring") = an argument. The art is cute, not dark, so it reads as friendly content, not an ad.

| t | Frame |
|---|---|
| 0.0 | Headline 3 lines already on screen; ring of 6 villagers (3 asleep, 3 sad); moon top-right |
| 0.5 | Same; heads bob; "z" letters pulse over sleepers |
| 1.0 | Same; deck card wiggles |
| 1.5 | Same |
| 2.0 | Same |
| 2.5 | Magenta box starts wiping in under headline: "IT'S BOR…" |
| 3.0 | Box complete "IT'S BORING"; hold to 3.9 s |

## 4. Full script / voice-over

Verbatim (Whisper large-v3-turbo, segment timestamps):

| Time | VO |
|---|---|
| 0.00–2.92 | In Mafia, stop playing with villagers. It's boring. |
| 3.76–7.62 | A villager sleeps all night, and by day, votes at random. |
| 8.38–11.60 | Here are three balanced games, special roles only. |
| 11.96–17.02 | With five players, Rabid Wolf, Witch, Hunter, Protector, Cupid. |
| 17.68–20.42 | Just one wolf, but it can create a second one. |
| 21.02–28.76 | With eight players, Werewolf, Rabid Wolf, Seer, Witch, Hunter, Protector, Cupid, White Rabbit. |
| 29.46–32.08 | With the White Rabbit, the Hunter can win alone. |
| 33.08–38.20 | With 12 players, three wolves. Werewolf, Rabid Wolf, White Wolf. |
| 38.76–47.50 | And facing them, Seer, Witch, Little Girl, Hunter, Protector, Cupid, Inquisitor, Cursed Jester, Red Riding Hood. |
| 48.20–50.68 | One of the three wolves plays against the other two. |
| 51.26–53.94 | Too many roles to handle? The app handles it all. |
| 54.46–57.70 | It's like Mafia, but the audio narrator runs the whole game. |
| 57.70–61.60 | My voice will guide you. All you have to do is listen. |
| 61.96–64.18 | Download the app before your next game night. |

**Word-timed first 5 s:** In[0.00] Mafia,[0.16–0.56] · stop[0.78] playing[1.10] with[1.42] villagers.[1.60–1.98] · It's[2.36] boring.[2.52–2.92] · (pause 0.84 s) · A[3.76] villager[4.18] sleeps[4.48] all[4.86] night,[5.14–5.50].

**Pace (measured):** 145 words in 64.2 s = 2.26 words/s overall, 2.61 w/s excluding the 13 pauses ≥0.45 s. Pauses are placed after every sentence (0.5–1.0 s; the longest, 1.00 s at 32.1–33.1, sits before the 12-player block). The role lists are read slowly, ~0.6–0.8 s per role name, each name landing on a card flip. Emphasis: "boring", "random", "only", "alone", "against the other two", "it all". The line "My voice will guide you. All you have to do is listen." is a meta-moment: the narrator voice *is* the in-app narrator (same voice, shown as an audio waveform with a green quoted subtitle), so the ad demos the product with its own VO.

## 5. Second-by-second storyboard

Single continuous 2D motion-graphics canvas (no hard cuts; scene_times empty); "scenes" change by element swaps and two wipe transitions.

| Time | On screen | Camera | Transition | On-screen text | Audio |
|---|---|---|---|---|---|
| 0.0–2.5 | Ring of 6 hooded villagers around dark table with deck; 3 asleep (z z), 3 sad; moon TR; bokeh | static | — | IN MAFIA, / STOP PLAYING / WITH VILLAGERS | VO line 1; soft bed; hits 0.1, 0.3, 1.2 |
| 2.5–3.9 | Same; magenta box wipes L→R | static | box wipe ~0.3 s | + IT'S BORING (magenta box) | "It's boring." hit 2.7 |
| 4.0–5.9 | Cut-swap: ring gone, ONE large sleeping villager centre (eyes closed, z z) | static, element scales in | hard element swap at 4.0 (frame diff 26.7) | A VILLAGER SLEEPS / ALL NIGHT (smaller headline) | "A villager sleeps all night," |
| 6.0–8.4 | Same villager now awake, wide blank eyes, "…" thought bubble = clueless | static | face swap (puppet) | + AND BY DAY, / VOTES AT RANDOM (2 magenta boxes, one per line) | "and by day, votes at random." |
| 8.5 | Ring returns, big magenta blobs burst over it (paint-splat wipe) | static | magenta blob wipe ~0.5 s | HERE ARE 3 / BALANCED GAMES | "Here are three balanced games" |
| 9.0–10.4 | Ring of 6 villagers, sad faces | static | — | HERE ARE 3 / BALANCED GAMES | — |
| 10.5–11.9 | Villagers switch to surprised faces with red "!" marks | static | face swap | + SPECIAL ROLES / ONLY (2 boxes) | "special roles only." |
| 12.0–12.4 | Ring gone; one face-down card appears, then 5 cards in a 3+2 grid | static | pop-in | WITH 5 PLAYERS | "With five players," |
| 13.2–17.0 | Cards flip face-up one by one, each with painted role portrait + label: RABID WOLF (13.2), WITCH (14.3), HUNTER (15.0), PROTECTOR (15.8), CUPID (16.5) | static | flip per card, synced to each role word | WITH 5 PLAYERS | role names, card-flip SFX |
| 18.0–18.9 | Sticker pair: grey sleeping angel-winged face ("z z") + wolf head | static | swap | JUST ONE WOLF | "Just one wolf," |
| 19.0–21.0 | Angel face turns yellow, eyes wide, red "!"; small "WOLF" tag under it (= it has been turned) | static | colour/face swap | + BUT IT CAN CREATE / A SECOND ONE (2 boxes) | "but it can create a second one." |
| 21.5–22.4 | 5 face-down cards, then 8 in 3+3+2 grid | static | pop-in | WITH 8 PLAYERS | "With eight players," |
| 22.9–28.8 | Flips: WEREWOLF, RABID WOLF, SEER, WITCH, HUNTER, PROTECTOR, CUPID, WHITE RABBIT | static | flips on each word | WITH 8 PLAYERS | role names |
| 29.5 | Full-frame wipe to warm peach/orange background (same blob shapes in light tones) | static | colour wipe ~0.5 s | — | pause |
| 30.0–32.9 | Hunter sticker (mint-green face, brown cowboy hat) + White Rabbit sticker; crosshair moves from between them onto the rabbit's face; hunter grins with motion lines | static | crosshair slide | WITH THE WHITE RABBIT, / THE HUNTER CAN / WIN ALONE | "With the White Rabbit, the Hunter can win alone." |
| 33.0 | Wipe back to dark night palette | static | colour wipe | — | (1.0 s pause) |
| 33.5–35.9 | 3 face-down cards in a row | static | pop-in | WITH 12 PLAYERS, / 3 WOLVES | "With 12 players, three wolves." |
| 35.9–38.2 | Flips WEREWOLF, RABID WOLF, WHITE WOLF | static | flips | same | wolf names |
| 39.0–39.5 | 1 then 9 face-down cards in 3×3 grid | static | pop-in | AND FACING THEM | "And facing them," |
| 40.4–47.5 | Flips SEER, WITCH, LITTLE GIRL, HUNTER, PROTECTOR, CUPID, INQUISITOR, CURSED JESTER, RED RIDING HOOD | static | flips | AND FACING THEM | 9 names |
| 48.5–49.4 | Three wolf stickers: big white wolf (centre, smug) between two grey wolves | static | swap | ONE OF THE THREE WOLVES | "One of the three wolves" |
| 49.5–51.0 | Grey wolves get red "!" + shocked eyes; white wolf closes eyes smugly | static | face swap | + PLAYS AGAINST / THE OTHER TWO | "plays against the other two." |
| 51.5–52.9 | Ring of 13 role stickers (cowboy hunter, angel, wolves, witch, jester, red hood, inquisitor…) all with "…" bubbles around a phone on the dark table | static | swap | TOO MANY ROLES / TO HANDLE? | "Too many roles to handle?" |
| 53.0–54.4 | Phone screen glows; stickers' bubbles turn to happy faces/motion lines | static | glow | + THE APP HANDLES / IT ALL | "The app handles it all." |
| 54.5–57.9 | Phone mockup of app home screen (NIGHT CLAW title, werewolf howling under moon, "Play" button, "How does it work?") flanked by laughing rabbit and smug white wolf | static | swap | IT'S LIKE MAFIA, BUT (+ boxes THE AUDIO NARRATOR / RUNS THE WHOLE GAME at 56.0) | "It's like Mafia, but the audio narrator runs the whole game." |
| 58.0–61.9 | Same + below the phone: a pill with narrator avatar + audio waveform and a green quoted subtitle « My voice will guide you… all you have to do is listen. » | static | pop-in | as above + quote | "My voice will guide you. All you have to do is listen." |
| 62.0–63.4 | White app card (icon + "Werewolf Game: Night Claw / Audio narrator for party games") + App Store / Google Play badges | static | swap; card pops (grey→white flash 62.0) | DOWNLOAD THE APP | "Download the app" |
| 63.5–65.6 | Same + sad villager sticker bottom-right (callback to the hook) | static | — | + BEFORE YOUR NEXT / GAME NIGHT (2 boxes) | "before your next game night." music tail fades (−49 → −102 dB) |

## 6. On-screen text spec

Measured on a full-res 720×1280 frame at 3.5 s (convert ×1.5 for 1080×1920).

- **Headline style (white):** heavy rounded-geometric sans, all caps, very tight leading. Best match: *Lilita One*/*Luckiest Guy*-like heavy display; closest free: **"Bowlby One" / "Lilita One"** (est.). Colour sampled **#FFFFF9** (warm off-white) with a soft dark drop shadow (#190F10 around strokes). Cap height measured 37 px / 1280 = **2.9 % of frame height** for the hook (3 lines at y = 226–263, 284–321, 342–380 px → 17.7–29.7 % from top). Later headlines are smaller (≈2.2 %, e.g. "A VILLAGER SLEEPS ALL NIGHT") and the "ONE OF THE THREE WOLVES" line smaller still (≈1.6 %). Centre-aligned, max ~2.6 words per line.
- **Highlight box style (magenta):** each spoken second clause gets its own skewed magenta box (**#E91C57**, sampled #E01F59–#E91C57), slightly rotated parallelogram (~−3°), white text inside, cap height ≈2.4 % (hook "IT'S BORING" box spans y = 395–468 px = 31–37 %). Two-line second clauses use two separate boxes stacked and offset left/right (staggered). Animation: L→R wipe reveal ~0.3 s synced to the VO clause.
- **Vertical position:** headline block always top third (y ≈ 16–37 %), illustration centre (y ≈ 40–75 %), bottom 25 % empty (safe for IG UI).
- **Card labels:** tiny white caps labels in dark pill under each role card ("RABID WOLF", "WITCH"…), ~0.8 % cap height — not meant to be read in full; the VO carries it.
- **In-app quote:** green (#C4F784 sampled on a nearby pixel, est.) small sentence-case text in « guillemets » inside a dark rounded rectangle at y ≈ 73–75 %.
- **Max words on screen:** hook 7 words; densest = 8-player grid (3 + 8 labels).

Text timeline: IN MAFIA, STOP PLAYING WITH VILLAGERS 0.0–3.9 · IT'S BORING 2.5–3.9 · A VILLAGER SLEEPS ALL NIGHT 4.0–8.4 · AND BY DAY, / VOTES AT RANDOM 6.0–8.4 · HERE ARE 3 BALANCED GAMES 8.5–11.9 · SPECIAL ROLES / ONLY 10.5–11.9 · WITH 5 PLAYERS 12.0–17.9 · JUST ONE WOLF 18.0–21.4 · BUT IT CAN CREATE / A SECOND ONE 19.0–21.4 · WITH 8 PLAYERS 21.5–29.4 · WITH THE WHITE RABBIT, 30.0–32.9 · THE HUNTER CAN / WIN ALONE 31.0–32.9 · WITH 12 PLAYERS, 3 WOLVES 33.5–38.9 · AND FACING THEM 39.0–48.4 · ONE OF THE THREE WOLVES 48.5–51.4 · PLAYS AGAINST / THE OTHER TWO 49.5–51.4 · TOO MANY ROLES / TO HANDLE? 51.5–54.4 · THE APP HANDLES / IT ALL 53.0–54.4 · IT'S LIKE MAFIA, BUT 54.5–61.9 · THE AUDIO NARRATOR / RUNS THE WHOLE GAME 56.0–61.9 · quote 58.0–61.9 · DOWNLOAD THE APP 62.0–65.6 · BEFORE YOUR NEXT / GAME NIGHT 63.5–65.6.

## 7. Design and art style

- **Style:** 2D flat vector "sticker" characters (thick off-white outline ~6 px at 720 w, flat fills, minimal shading) mixed with **painted, semi-realistic role-card portraits** (the app's own card art: werewolf under red moon, green-skinned witch, hunter with rifle against orange sun, purple seer with crystal ball, etc.). The contrast cute-sticker vs. dramatic card art = "friendly to learn, epic to play".
- **Characters:** round heads only, no bodies. Villagers = brown hood + pitchfork tines poking up behind; skin tones vary (peach #E9B98D-ish and darker brown) — the darker ones are the sleeping/dimmed state. Faces are emoji-simple: dot eyes, line mouths, "z z", "…", red "!". Other stickers: angel with pink wings + halo, wolves (grey, white), cowboy hunter (mint face), white rabbit, jester, witch, red riding hood, inquisitor. Age look: neutral/cartoon.
- **Environment:** no room; abstract night: vertical gradient **#1E0C0B (top, near-black maroon) → #0D2235 / #052234 (bottom, deep navy)**, large semi-transparent magenta/plum blobs (#382038, #3B1A2C, #85183B) and small blurred pink bokeh dots; cratered moon **#ECB98A / orange-red #E8563A (est.)** top-right at x ≈ 70–92 %, y ≈ 3–15 %. The White-Rabbit beat flips to a day palette: peach **#F6D0A8 / #F6BC82 / #F6AB65 / #EE946E** with salmon blobs.
- **Accent:** magenta **#E91C57** (boxes, "!", blob wipe). Text off-white **#FFFFF9**.
- **Lighting:** none (flat), soft glow on the phone (pink-red outer glow) at 53–62 s.
- **App UI shown:** home screen in a black phone mockup (centre, ~22 % frame width) at 54.5–62 s; narrator waveform pill + subtitle; final white store card. No gameplay screens.

## 8. Layers

| Scene | Foreground | Middle | Background |
|---|---|---|---|
| Hook ring | headline + magenta box (information) | 6 villager stickers + deck on round table (emotion: boredom made literal) | gradient + bokeh + moon (mood: night, Werewolf) |
| Single villager | text | one big sticker (character, faces change = joke beat) | same night bg |
| Card grids | headline | role cards flipping (information + satisfying rhythm, "collecting" feeling) | same |
| Rabbit/Hunter | text | 2 stickers + crosshair (mini-story) | day palette (pattern interrupt) |
| CTA | text + boxes | phone + flanking stickers + waveform | night bg |

The moon is a persistent brand anchor in every night scene; the background never changes, so attention stays on the middle layer.

## 9. Sound

- **Music:** low, dark, gentle ambient/pluck bed; tempo estimate 99 bpm (librosa); very even level — no build or drop. Music is audible at ≈ −30 to −35 dB in the VO pauses (RMS 3.0–3.5 s = −34 dB) vs VO peaks −13 to −15 dB → music sits roughly 15–20 dB under the voice (est.).
- **SFX:** soft whoosh/pop at each card flip (onsets cluster at the role names: 13.6, 15.9, 22.9, 23.8 …), a pop on each magenta box, a swoosh on the blob wipe (8.5) and day/night wipes (29.5, 33.0). 4.9 onsets/s overall — lots of tiny ticks, none loud.
- **Meme sounds:** none.
- **VO:** adult male (F0 median 131 Hz, p10–p90 99–234 Hz), neutral/slightly accented English (French-made app; est.), calm, warm, storyteller/narrator tone; slow, deliberate. Likely the in-app narrator voice (possibly high-quality TTS or a voice actor — the line "My voice will guide you" implies it is the product voice). Fade-out tail at 64.5–65.6 s.

## 10. Emotional arc

| Time | Emotion | Cause |
|---|---|---|
| 0–3 | provocation / "wait, what?" | contrarian rule about a game they know |
| 3–8 | recognition + amusement | the sleeping, clueless villager is exactly the boring role |
| 8–12 | interest / promise | "3 balanced games, special roles only" = useful payoff coming |
| 12–29 | satisfying anticipation | cards flip one per name; collecting rhythm; "I could use this" |
| 29–33 | small surprise | day palette + crosshair gag, a rule twist (hunter can win alone) |
| 33–51 | mastery / curiosity | big 12-player setup, twist "one wolf plays against the other two" (betrayal) |
| 51–54 | overwhelm → relief | "too many roles?" → "the app handles it all" |
| 54–62 | product wonder | the narrator voice is the app |
| 62–65 | mild urge | "before your next game night" |

## 11. How the game is described and taught

Order: **opinion → why (villager is boring) → promise (3 setups) → setup 1 + one rule twist → setup 2 + twist → setup 3 + twist → objection (too many roles) → product answer (narrator app) → CTA.** The video doesn't teach Werewolf at all: it assumes the viewer already knows Mafia/Werewolf and sells a *better way to play it*. The product only appears in the last 11 s. Shown vs said: every role name is both said and shown as a card; the twists are shown as sticker mini-gags. A cold viewer who has never played Mafia would not understand — the audience is pre-qualified. Left out: how the app works in detail, price, number of players per phone (caption covers: 5–24 players, offline, one phone).

## 12. Retention and loop devices

- **Open loop at 8.4 s:** "Here are three balanced games" — a numbered list makes viewers wait for #3 (12 players is the biggest, saved for last).
- **Card-flip rhythm:** each name reveals a new painting — micro-reward every ~0.7 s for 35 s.
- **Re-hooks:** twist lines after each list ("it can create a second one" 17.7, "the hunter can win alone" 29.5 with a palette flip, "one of the three wolves plays against the other two" 48.2).
- **Pattern interrupt:** day palette at 29.5–33.0.
- **Save-bait:** the lists are reference material → saves and rewatches; the caption repeats all three line-ups as text.
- **Comment bait:** the claim "balanced" is debatable (top comment: "The whole point is that it isn't balanced", 420 likes on 3 Dec).
- **Loop seam:** end shows the sad villager from the hook next to the store card, a soft callback; not a seamless loop.
- Length 65 s is long, but the information density (21 roles, 3 setups) justifies it for fans.

## 13. CTA and end card

- Spoken: "Too many roles to handle? The app handles it all. It's like Mafia, but the audio narrator runs the whole game. My voice will guide you. All you have to do is listen. Download the app before your next game night." (51.3–64.2 s).
- Shown: phone mockup of the home screen (54.5–62), then white app card "Werewolf Game: Night Claw / Audio narrator for party games" + App Store + Google Play badges + "DOWNLOAD THE APP / BEFORE YOUR NEXT GAME NIGHT" (62.0–65.6).

## 14. Caption, hashtags, pinned comment

> In Mafia, stop playing with Villagers. It's boring 🐺
>
> A Villager sleeps all night. And by day, votes at random.
> Here are 3 balanced games, special roles only:
> 👉 5 players: Rabid Wolf, Witch, Hunter, Protector, Cupid.
> 👉 8 players: Werewolf, Rabid Wolf, Seer, Witch, Hunter, Protector, Cupid, White Rabbit.
> 👉 12 players: Werewolf, Rabid Wolf, White Wolf, Seer, Witch, Little Girl, Hunter, Protector, Cupid, Inquisitor, Cursed Jester, Red Riding Hood.
> Too many roles to handle? The narrator takes care of everything.
>
> 💡 Got a role idea too? Send it to us right in the app.
>
> 🐺 Like Mafia, but the app runs the game
> 🎙️ An audio narrator who runs the whole game
> ⏱️ Game set up in 2 minutes flat
> 📖 No need to know the rules
> 📱 One phone, no cards
> 👥 5 to 24 players
> 📶 Works offline
> 🌍 In English, French and Spanish
>
> On the App Store and Google Play, download the app before your next game night.
> Link in bio 🔗
>
> #mafia #nightclaw #partygame

Pinned comment: none seen (browser tab unavailable at time of writing; yt-dlp comment list shows none pinned).

## 15. What the comments reveal

Top comments with likes (IG page, 3 Dec, from the older breakdown): "The whole point is that it isn't balanced." [420] · "Then there's seventeen...." [17] · "Blood on the Clocktower?" [8] · "Please. I live in germany and its not available. So bring it out for germans please" [6] · "just play BOTC lol" [5] · "How does every role works? … I wanna play it with my friends when it gets boring in class. They love mafia... And what's the rule" [2] · "Mafia42 players, if you see my comment, try this out with me…" [1].
Newer sample (yt-dlp, Dec): "In my class we always play the mafia game when the teacher is not in class, there is one interesting role that we add ourselves which is the joker…" [5] · "Just play "werewolfs" at this point 16 player 4 teams" [4] · "so like one night wolf ulti innit,," [1] · "My friends doesnt Speak English bruhhh ☹️" [1] · "_Blood on the clocktower is typing_…" · "so the Chinese Werewolf game basically… we call it 狼人杀" · "guys just play wolvesville" · "too expensive😢".
**Themes:** (1) experts arguing with the premise (balance), which drove the comment count; (2) comparison with alternatives (BOTC, Wolvesville, One Night, Chinese 狼人杀); (3) school-age audience playing Mafia in class; (4) language/availability requests (German, non-English friends); (5) price objection. Very few tag-a-friend comments: this spread through the Mafia-fan niche, not friend tagging.

## 16. Why it worked

1. **Borrowed audience:** "Mafia" is a huge, well-known game; the hook speaks to existing players in the first word. IG's recommender found the Mafia/Werewolf niche (comments are all from players).
2. **Contrarian + useful:** the opinion triggers argument (comments), the 3 line-ups trigger saves (reference value). Likes grew from 12.8K to 20.6K and views 251K → 377K between 3 Dec and late Dec: long tail typical of saved/searchable content.
3. **Literal visual metaphor:** the sleeping villager makes "boring" funny in 1 s.
4. **Product as the answer to the content's own problem:** listing 21 roles creates the objection "too complex", which the app solves. The CTA feels earned.
5. **Contrast with the account's median (253):** most Night Claw reels are role explainers or generic "like Mafia but…" ads (see competitor file). This one is the only one that picks a fight with how people already play.

## 17. What it would take to reproduce it

- **Assets:** ~15 sticker heads (flat vector, outlined) with 2–3 face states each; role-card art (we have our own app art/cast); night gradient + bokeh + moon equivalent (brand-coloured); phone mockup with a real app screenshot.
- **Animation:** all 2D, static camera, swaps + flips + box wipes → fully doable in **Remotion** (free). Card flips = scaleX 1→0→1 with image swap; magenta box = clip-path wipe 0.3 s; blob wipe = 4 circles scaling up.
- **Voice:** calm male narrator → Kokoro TTS (free) with explicit pauses between sentences (0.6–1.0 s).
- **Music:** soft dark ambient bed at −18 dB under VO; card-flip ticks from our SFX library.
- **Text:** heavy rounded display font, off-white + magenta skew boxes.
- **Nothing needs filming or paid tools.** Effort: 1 day.

## 18. Underdog fit (first thoughts)

- The mechanic that transfers is the **opinion hook about a game people already play + a practical list**: e.g. "Stop playing 'Most likely to' without stakes. It's boring." → "Here are 3 rounds that make your group argue" → each round shown as challenge cards flipping → "Too many rules? The app runs it all: two friends face off, everyone bets, the underdog pays ×3." Our version can use the card-flip grid to reveal *challenges* and the betting split (≤33 % backing = UNDERDOG) as the twist beat ("…but if only 1 of 5 backs her, she's the underdog: ×3").
- Underdog lacks Mafia's name recognition, so the hook must borrow a known game ("Truth or dare", "Never have I ever", "beer pong") or a known party moment.
- Night Claw's narrator-voice meta beat maps to our host phone ("One phone runs the game").
- **Replicability for a small new account: 5/5** (flat 2D, TTS, code-only). **Game fit: 3/5** (format fits; the content relies on a pre-existing game community that Underdog doesn't have — needs a borrowed-game angle).
