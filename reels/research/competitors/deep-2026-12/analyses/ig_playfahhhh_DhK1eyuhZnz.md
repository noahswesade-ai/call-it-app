# ig_playfahhhh_DhK1eyuhZnz — FAHHHH "This photo screams pick-me" (template master file)

> **Read this first.** FAHHHH's six breakout reels (137K–247K views) are **one animated template** re-rendered with a different prompt card and different "winning" photo. This file is the **master spec** of that template (every shot, colour, font, timing). The other five files (`ig_playfahhhh_DgxqAScI1D_`, `_Dg2iMNeIGQs`, `_DhFqNECxGF2`, `_DhIQKRvh_X4`, `_DhDGh81hOdI`) restate the essentials and document exactly what changes between versions, which is the account's own A/B test.

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @playfahhhh ("FAHHHH - Partygame") | yt-dlp meta |
| Platform | Instagram Reel | — |
| URL | https://www.instagram.com/reel/DhK1eyuhZnz/ | selection.json |
| App | **Fahhh - Photo Party Game** (iOS App Store; subtitle "Hilarious cards with friends"; in-app purchases). No Android seen ("Android?" comment on a sibling reel) | App Store card in the video's end card |
| Date posted | 2026-12-20 11:50 UTC | IG API `taken_at` |
| Length | 20.71 s (file 20.83 s; VO ends 18.9 s, ~1.6 s of silent end card) | IG API / ffprobe |
| Views (plays) | **247,353** | IG API `play_count`, 24 Dec 2026 |
| Likes | 5,412 | IG API |
| Comments | 13 | IG API |
| Shares (sends) | **14,533** | IG API `reshare_count` |
| Reposts | 278 | IG API `media_repost_count` |
| Saves | not exposed | — |
| Views ÷ account median (8,930) | **27.7×** | computed (median from selection.json) |
| Views ÷ followers (720) | **343×** | computed |
| Engagement rate (likes+comments+shares)/views | **8.07 %** (likes 2.19 %, shares 5.88 %; shares ÷ likes = **2.7**) | computed |
| Music | "Original audio by playfahhhh" — no music bed (measured: gaps between VO sentences fall to −58…−91 dBFS), VO + SFX only | IG API + audio analysis |
| Language | English | Whisper |
| Video | 720×1280, 30 fps, H.264 | ffprobe |

## 2. One-line summary + format family

A 20-second flat-2D motion-graphics **rules explainer** with a calm male (est.) VO and **one-word karaoke captions**: cute jelly-bean blob characters at a card table → phone gallery picking 8 photos → a funny prompt card → anonymous photo rated on a "HELL NAH ↔ FAHHH" slider → winning photo cheered → App Store "Get" tap.
**Format family:** "2D animated rules explainer, 'In this game…' opener, VO + single-word captions, App Store end card". It is the same family as our content type B ("In this party game…"), minus the 3D.

## 3. The hook (0–3 s)

- **Exact first words (spoken):** "In this game, whoever plays the funniest photo from their gallery wins." (0.00–3.02 s, 12 words, 4.0 words/s).
- **On screen:** one word at a time, uppercase white captions: THIS → GAME → PLAYS → FUNNIEST → FROM → GALLERY → WINS (not every word is shown; short words like "In", "the", "their" flash briefly or are skipped at 2 fps sampling).
- **First image (0.0 s):** a top-down-ish 3/4 view of five rounded jelly-bean blob characters (pink, orange, blue with a raised "smug" eyebrow, teal, orange) sitting around a teal oval card table with a dashed inner border; a tiny white card deck in the centre. Background split: mustard-yellow wall (top 33 %, `#fbd142`), orange floor (`#f99257`), a thin dark line between.
- **Motion in the first second:** 0.0→0.5 s a fast push-in: two large purple blob "backs" rise into the foreground at the bottom of the table (over-the-shoulder POV: "you" are sitting at this table). Cards fan out from the deck.
- **First sound:** VO starts at 0.00 s together with a short whoosh/shuffle (high spectral centroid 3.7 kHz at 0.25 s, est. card-shuffle SFX).
- **Tension opened:** "the funniest photo **from their gallery**" — instantly makes every viewer think of the embarrassing photos in their own camera roll (top comment: "How to get your gallery stolen", 15 likes). The open question: *which* photo would I play?
- **Why a thumb stops:** saturated, high-contrast cartoon (yellow/orange/teal) in a feed of real footage; characters' faces react (shock, laughter) at 1.5 s; a burst of polaroids explodes up from the table at 1.5–2.5 s (big motion event inside 2 s); the premise is a one-sentence, self-relevant challenge.

| t | Frame (what you see) |
|---|---|
| 0.0 s | Wide: 5 blobs round the teal table, small deck centre. Caption "THIS". Characters smiling, blue one smug. |
| 0.5 s | Push-in; two purple blobs' backs enter foreground bottom-centre (POV players). Cards spread on the table. Caption "GAME". |
| 1.0 s | Same framing; cards fanning in hands; blue blob winks. "PLAYS". |
| 1.5 s | A stack of polaroids shoots upward from the table centre (feet-on-beach, poo/chocolate slice, shocked man, cat in a cone). Orange blob mouth "O" shock, pink blob laughing (X-eyes grin). "FUNNIEST". |
| 2.0 s | Polaroids explode into the yellow sky, rotating; all blobs react (shock, laugh). "FROM". |
| 2.5 s | Polaroids continue up and out of the top edge; a couple tumble down. "GALLERY". |
| 3.0 s | Camera tilts/rotates ~10° and zooms out, polaroids rain down past the table. "WINS". Cut at 3.53 s. |

## 4. Full script / voice-over

Verbatim, Whisper segments:

| Time | VO |
|---|---|
| 0.00–3.02 | In this game, whoever plays the funniest photo from their gallery wins. |
| 3.30–4.86 | Pick eight photos from your gallery. |
| 5.14–6.14 | Those are your cards. |
| 6.52–8.60 | Every round, everyone sees the same prompt. |
| 8.88–10.76 | Pick the funniest of your eight and play it. |
| 11.08–12.18 | Nobody knows whose it is. |
| 12.36–13.08 | Everyone rates it. |
| 13.1–14.9 | *(no VO: rating animation + SFX; a very low tonal sound at 13.3–14.8 s, median F0 ≈ 60 Hz, likely a low "FAHHH"/whoomp meme-style sting as the votes slide to FAHHH, est.)* |
| 14.88–16.84 | The funniest photo wins the round. |
| 17.40–18.90 | Fa[hhh], the photo party game. |
| 18.9–20.7 | *(silence; end card with tapping hand)* |

**Word-timed first 5 s:** In@0.00 this@0.12 game,@0.28 whoever@0.68 plays@1.04 the@1.36 funniest@1.46 photo@1.72 from@2.02 their@2.20 gallery@2.34 wins.@2.66 · (pause 0.6 s) · Pick@3.30 eight@3.74 photos@3.90 from@4.22 your@4.38 gallery.@4.50 · (pause 0.3 s) · Those@5.14 …

**Rate:** 58 words in 18.9 s total = 3.1 w/s overall; inside sentences 3.6–4.0 w/s; pauses of 0.3–0.6 s between every sentence (each sentence = one shot/beat), plus one 1.8 s no-VO gap for the vote animation. **Emphasis:** the VO slows on "eight" (0.44 s gap before it) and "Those" (0.48 s on one word), giving a deliberate, teacher-like cadence. **Voice:** median F0 150 Hz (p10 109, p90 254 Hz) → most likely an adult male voice with lively intonation (est.); clean studio/TTS-clean quality, no room tone (gaps drop to −58…−91 dBFS, consistent with a high-quality TTS or heavily gated VO). Tone: friendly, matter-of-fact, unhurried.

## 5. Second-by-second storyboard

Cuts measured at 3.53, 6.63, 9.07, 11.17, 14.37, 15.27, 17.33 s (frame-difference detector). 8 shots, avg 2.6 s/shot. Each shot = one VO sentence.

| Time | On screen | Camera | Cut/transition | On-screen text | Audio |
|---|---|---|---|---|---|
| 0.0–0.5 | 5 blob characters round teal oval table, yellow wall/orange floor | Wide, slight high angle | open | THIS | VO "In this game" + whoosh |
| 0.5–1.5 | 2 purple foreground backs rise in (POV seat), cards fanned | push-in, static after | — | GAME / PLAYS | VO |
| 1.5–2.5 | Polaroids burst up from deck and fly out top; blobs shocked/laughing | static, objects move | — | FUNNIEST / FROM / GALLERY | VO; pop/burst SFX (est.) |
| 2.5–3.53 | Frame rotates ~10°, zooms out; photos rain down | rotate + zoom-out (dynamic) | hard cut 3.53 | GALLERY / WINS | VO ends 3.02; 0.3 s gap |
| 3.53–6.63 | Teal bg (`#06a4a5`); cartoon phone (white bezel, black outline) centred, 4×3 grid of cartoon photos; pink check badges pop on one by one; unselected thumbnails fade to 50 %; pill counter "1/8" (purple) → "5/8" → "8/8" (turns pink) | static, phone bobs slightly | hard cut 6.63 | PICK / PHOTOS / GALLERY / ARE / CARDS | VO "Pick eight photos… Those are your cards." + tick/pop SFX per check (est.) |
| 6.63–9.07 | Yellow wall/orange floor line; blobs walk in from the left in a row (teal, orange, blue, purple), each holding a phone (white rectangles that turn purple); purple prompt card drops from top, tilted ~5°: "This photo screams pick-me"; blobs grin | static wide | hard cut 9.07 | EVERY / ROUND / SEES / SAME / PROMPT | VO "Every round, everyone sees the same prompt." + drop SFX (est.) |
| 9.07–11.17 | Yellow sunburst (`#fcd044` + `#fdda73` rays); prompt card centre, wobbling; at 10.5 a polaroid (sad dog in a cone of shame) slides up under the card | static; card wobble | hard cut 11.17 | PICK / FUNNIEST / EIGHT / IT | VO "Pick the funniest of your eight and play it." |
| 11.17–14.37 | Dark navy bg (`#29234d`); prompt shrinks to a purple pill at top; a face-down purple card with "?" flips to reveal a feet-on-beach photo with black label "ANONYMOUS"; below it a rainbow gradient slider (blue→cyan→yellow→orange→pink→magenta), labels "HELL NAH" (light blue) left and "FAHHH" (pink) right; at 12.5 s little coloured emoji faces drop onto the slider and slide **left**; "HELL NAH" label grows | static | hard cut 14.37 | NOBODY / KNOWS / IS / RATES / IT (then no caption 13.1–14.4) | VO "Nobody knows whose it is. Everyone rates it." then vote pops + low sting |
| 14.37–15.27 | Purple sunburst (`#8c71fe`); the dog-cone photo (ANONYMOUS) on the same slider; emoji votes cluster at the **right**, "FAHHH" label enlarged | static | hard cut 15.27 | (none, then FUNNIEST) | SFX; VO starts 14.88 |
| 15.27–17.33 | Yellow sunburst over orange floor; three blobs (teal, orange, blue) cheering with arms up, holding the dog photo aloft; prompt pill above; confetti burst at 16.5 s | static; photo bounces | hard cut 17.33 | FUNNIEST / PHOTO / WINS / ROUND | VO "The funniest photo wins the round." + confetti pop |
| 17.33–18.5 | Purple sunburst (`#7759fd`); real App Store listing card (screenshot) slides in tilted, settles: banner "FAHHHH" in chrome-teal balloon letters over a fan of real photos; icon orange square with chrome-teal "F"; "Fahhh - Photo Party Game / Hilarious cards with friends / Get". 3 blobs at the bottom edge, mouths "O" | static | — | FAHHH / PHOTO | VO "Fahhh, the photo party game." |
| 18.5–20.7 | White cartoon glove hand on a teal arm enters from bottom right and taps "Get" (yellow burst lines, button press); blobs switch to laughing ">  <" faces | static | end (loops) | GAME (held) | silence after 18.9 |

## 6. On-screen text spec

**A. Karaoke captions (single word).**
- Strings: one word of the VO at a time, uppercase, synced to Whisper word starts (THIS 0.1, GAME 0.3, PLAYS 1.0, FUNNIEST 1.5, FROM 2.0, GALLERY 2.3, WINS 2.7, PICK 3.3, EIGHT 3.7, PHOTOS 3.9, GALLERY 4.5, THOSE/ARE 5.1–5.7, CARDS 5.8, EVERY 6.5, ROUND 6.9, EVERYONE 7.2, SEES 7.6, SAME 8.1, PROMPT 8.3, PICK 8.9, FUNNIEST 9.4, EIGHT 10.0, PLAY/IT 10.3–10.6, NOBODY 11.1, KNOWS 11.4, WHOSE/IT/IS 11.7–12.0, EVERYONE 12.4, RATES 12.6, IT 12.9 → none 13.1–14.9 → THE/FUNNIEST/PHOTO/WINS/THE/ROUND 14.9–16.6, FAHHH 17.4, THE/PHOTO/PARTY/GAME 17.9–18.6, GAME held to end).
- Position: horizontally centred, vertical centre ≈ 75 % of frame height (y ≈ 960/1280 → 1440 px on 1080×1920). Same position in every shot.
- Size: cap height ≈ 3.5–4 % of frame height (≈ 45–50 px at 1280; ≈ 70 px at 1920). Long words (EVERYONE) render slightly larger in the dark-bg shot (≈ 5 %).
- Font: geometric heavy sans, best match **Poppins Black / ExtraBold** (round O, flat-terminal S), all caps, tight tracking.
- Colour: fill `#fafafc` (near-white); outline dark navy `#181633` ≈ 4–5 px at 720 wide (≈ 7 px at 1080) plus a 3–4 px hard drop shadow down-right in the same navy (sticker look).
- Animation: hard cut word-to-word (no fade), possibly a 1–2 frame scale pop. Max 1 word on screen.

**B. Prompt card.** "This photo screams pick-me" (in at 7.5 s, as card until 11.17, then pill until 17.33). Card: purple `#7759fd`, corner radius ≈ 8 % of card width, 3 px navy outline + navy offset shadow (≈ 8 px down-right), tilted −5° to +5° with wobble. Text: white, **Poppins Bold/ExtraBold**, sentence case, 3 lines centred, cap height ≈ 2.8 % of frame. Pill version: full-width rounded capsule at y ≈ 12 %, one line, cap height ≈ 2 %.

**C. UI labels.** "1/8"… "8/8" pill counter (white text on `#7759fd`, turns pink `#f0457b`-ish at 8/8); "ANONYMOUS" (white Poppins ExtraBold caps on black capsule at bottom of polaroid); slider labels "HELL NAH" (light blue `#8fb8ff`-ish, navy outline) and "FAHHH" (pink `#f6b3fb`, navy outline), cap height ≈ 2 %, the winning label scales up ×1.4 when votes land.

**D. End card.** App Store screenshot text (SF Pro): "Fahhh - Photo Party Game", "Hilarious cards with friends", "Get", "In-App Purchases". Banner "FAHHHH" in 3D chrome balloon letters.

## 7. Design and art style

- **Style:** 100 % flat 2D vector motion graphics with a sticker look: thick dark navy outlines (≈ 3 px at 720), flat fills, one white highlight streak on each blob, no gradients except the slider bar and the sunbursts. Only real asset: the App Store listing screenshot.
- **Characters:** "jelly bean / finger puppet" blobs: rounded-top rectangles (≈ 1:1.6), two dot eyes with white glints, tiny line arms, stick legs, no clothes, no gender, no skin tone, so universally relatable and diversity-neutral. Colours: pink `#fb6d99`, orange `#fc7f2a`/`#fb8327`, blue `#3186fc`, teal `#2199a5`, purple `#7759fd`. Expressions: smile, smug brow, "O" shock, ">  <" laughing, wink.
- **Cartoon photos ("gallery"):** polaroid frames (white, thick navy outline) containing gag drawings: feet on a beach, chocolate/poo slice, shocked man with peace sign, cat in a cone, dog in a cone of shame, X-eyes dog, sunset/lamp, pug face, cake. These stand in for "your embarrassing photos" without showing real photos.
- **Environments:** (1) card table room: yellow wall `#fbd142` / orange floor `#f99257` / teal table `#06a4a5`; (2) teal full-bleed `#06a4a5` for the phone; (3) yellow sunburst `#fcd044` + `#fdda73`; (4) dark navy `#29234d` for the anonymous reveal (the "serious moment" colour); (5) purple sunburst `#8c71fe`/`#7759fd` for the win + end card.
- **Palette summary:** `#fbd142` yellow, `#f99257` orange floor, `#06a4a5` teal, `#7759fd` purple, `#29234d` navy, `#181633` outline, `#fafafc` text white, accents pink `#fb6d99`, blue `#3186fc`.
- **Lighting/texture:** none; flat. Sunbursts rotate slowly for energy.
- **App UI:** shown as **illustrated UI**, not screenshots: cartoon phone with gallery grid + counter; prompt card; anonymous reveal card + rating slider. Only the store listing is real.

## 8. Layers

| Scene | Foreground | Middle | Background | Function |
|---|---|---|---|---|
| Table (0–3.5) | purple POV blob backs; flying polaroids | 5 blobs + table | flat yellow/orange split | POV = "you are playing"; polaroid burst = motion hook |
| Phone (3.5–6.6) | counter pill + check badges | phone + grid | teal flat | information (8 photos = your hand) |
| Prompt (6.6–9.1) | dropping card | row of blobs with phones | yellow/orange split | "everyone sees the same prompt" |
| Pick (9.1–11.2) | polaroid sliding up | prompt card | rotating yellow sunburst | energy + the chosen card |
| Rating (11.2–15.3) | emoji vote faces, slider labels | anonymous photo | dark navy / purple sunburst | suspense → payoff |
| Win (15.3–17.3) | confetti | photo held up by blobs | yellow sunburst + orange floor | celebration |
| End (17.3–20.7) | tapping hand, blobs at bottom | App Store card | purple sunburst | CTA |
| Captions | always top layer at y 75 % | | | literacy / sound-off viewing |

## 9. Sound

- **Music:** none. Measured: between VO sentences the level falls to −58 dBFS (6.5 s), −79 (13.25 s), −91 dBFS (5.25 s, 19.25 s): there is no bed. audio_stats "tempo 125 bpm" is a false reading from speech rhythm.
- **SFX (est. from spectral peaks; not audible to the analyst):** whoosh/shuffle at 0.25 s; burst/pop as photos fly ~1.5–2.0 s; tick/pop per gallery check 3.5–5.5 s; drop thud at prompt card ~7.5 s; flip at ~11.3 s; vote pops 12.4–14.0 s; a very low tonal sting 13.5–14.5 s (F0 ≈ 60 Hz; consistent with a pitched-down "FAHHH" meme voice or bass whoomp) and the loudest moment of the reel at 14.5 s (−11 dBFS) when the winning photo appears; confetti pop ~16.5 s.
- **Meme sound:** the brand itself is the "FAHHH" meme exclamation; the VO says "Fahhh" at 17.4 s as the name.
- **VO:** male (est.), adult, neutral/US-leaning accent (est.), calm explainer tone, 3.6–4.0 w/s inside sentences. Likely TTS or very clean studio.
- **Mix:** VO peaks around −13 to −16 dBFS (0.25 s RMS), SFX at a similar level in gaps; nothing under the VO.

## 10. Emotional arc

| Time | Emotion | Cause |
|---|---|---|
| 0–1.5 | curiosity, "cute" | bright cartoon table, POV seat, "In this game…" |
| 1.5–3.5 | amusement + self-reference ("my gallery!") | polaroid explosion, "funniest photo from their gallery" |
| 3.5–6.6 | understanding, mild anxiety | picking 8 of *your* photos |
| 6.6–11.2 | anticipation, laugh at prompt | "This photo screams pick-me" + sad dog in cone |
| 11.2–14.4 | suspense, schadenfreude | anonymous reveal, votes slide to HELL NAH for the feet photo |
| 14.4–17.3 | payoff, joy | dog photo gets FAHHH, confetti, cheering |
| 17.3–20.7 | desire to try / share | App Store card, tapping hand; "send this to the group chat" (shares 14.5K) |

## 11. How the game is described and taught

Order: **premise/win condition (0–3 s) → setup (pick 8 photos = your hand) → round structure (same prompt for all) → action (play your funniest) → twist (anonymous) → judging (everyone rates on HELL NAH↔FAHHH) → payoff (funniest wins the round) → brand + CTA.** Shown vs said: everything said is also shown literally (counter 1/8→8/8 while saying "eight"; prompt card while saying "prompt"; slider while saying "rates"). A cold viewer understands the whole game by ~11 s (Apples-to-Apples/Cards Against Humanity with your own photos; comment "isnt this like card against humanity??" on a sibling). Left out: number of players, how scoring across rounds works, whether players must be in the same room (comment on a sibling: "Do they have to be with me in the same house?"), price, Android.

## 12. Retention and loop devices

- Open loop at 0–3 s: "whoever plays the funniest photo… wins" → you wait to see a winning photo (paid off at 14.4 s).
- Self-insertion: "from **your** gallery" makes viewers mentally scroll their own roll (comment: "I deleted the embarrassing photos… IM NOT GONNA WIN" on a sibling, 103 likes).
- Shot change every 2–3 s with a new background colour each time (yellow → teal → yellow → sunburst → navy → purple → yellow → purple) = constant pattern interrupts.
- Re-hook at 11.2 s: background goes dark, mystery "?" card flips ("Nobody knows whose it is").
- Contrast device: first photo bombs (votes slide to HELL NAH), second wins → mini story with a loser and a winner.
- Silent VO gap 13.1–14.9 s lets the vote animation breathe (tension).
- Ending/loop seam: 1.8 s of silent end card with tapping hand then loop to the busy table; short enough (20.7 s) that many viewers see it twice. Info density high: 58 words, 8 shots in 19 s.

## 13. CTA and end card

- 17.33–20.7 s: real App Store listing card (banner "FAHHHH", orange "F" icon, "Fahhh - Photo Party Game / Hilarious cards with friends", blue "Get") on purple sunburst; cartoon glove hand taps "Get" at ~18.5 s with burst lines; 3 blobs below go from shocked to laughing.
- Spoken: "Fahhh, the photo party game." No "download now", no store badges, no link mention. Caption "FAHHHH" only.

## 14. Caption, hashtags, pinned comment

- Caption: `FAHHHH` (verbatim, nothing else). No hashtags. No pinned comment seen.

## 15. What the comments reveal

13 comments (IG API + yt-dlp):
- 147 likes — (GIF/sticker comment, no text) by fnaf_fan_990742
- 15 — "How to get your gallery stolen"
- 7 — (sticker) ptcruisin
- 3 — "@joona_35futis @chelsius_fck @vasuz57 @kasperi_kivilehto joku päivä pelaa" (Finnish: "let's play some day")
- 1 — "@waguri1972, @fanni140112, @rotyaskolok"

Themes: **tagging friends** (multi-tag comments, international: Finnish), privacy joke about the gallery. Very few comments relative to 14.5K shares → this content spreads by **DM sends**, not discussion. Sibling reels add: "Game name??" (45), "Dixit ahh" (10), "isnt this like card against humanity??", "Do they have to be with me in the same house?", "Android?", "Is this a free game?".

## 16. Why it worked

1. **Share mechanic**: shares are 5.9 % of views and 2.7× likes. The premise ("play the funniest photo from your gallery") is a challenge you instantly picture with *specific friends* → you send it to the group chat. FAHHHH's whole top-6 has share/like 2.5–3.8, versus One of Us 0.4–0.95.
2. **Self-relevance in the first sentence** ("from their gallery") and a prompt that is itself a joke ("screams pick-me") → laughs at 7–10 s.
3. **Teaches the whole game in 11 s** with literal visual matches for every sentence (no confusion comments).
4. **Hard visual hook inside 2 s** (polaroid explosion + reacting faces) in a high-saturation style that pops in a real-footage feed.
5. **Template volume**: the account posted ≥6 versions in 10 days (10–20 Dec); all six cleared 15× median. The template is the winner, not a lucky single.
6. Short (20.7 s) → high completion and replays.

## 17. What it would take to reproduce it

- **All free with our stack:** flat 2D vector characters and props drawn in SVG/React (Remotion 4), sunburst backgrounds, slider, cards, confetti, glove hand; Poppins Black captions with outline + offset shadow; word-timed captions from our TTS timestamps (Kokoro) or Whisper; SFX from our library (whoosh, pop, tick, thud, confetti, a "FAHHH"-style sting we'd replace with our own sting). Real asset needed: our App Store / Play listing screenshot for the end card.
- **Effort:** ~8 shots × 2–3 s, mostly 2D tweening; a 1-day Remotion build, then each variant = swap prompt text + winning image + slider result (minutes).
- **Nothing paid needed.** No filming.

## 18. Underdog fit (first thoughts)

- Map: table of blobs = friend group; "pick 8 photos" → "two friends face off on a challenge"; prompt card → challenge card ("Who can name 10 Pokémon fastest?"); rating slider → **betting bar**: little emoji backers slide onto player A or player B; the side with ≤33 % lights up "UNDERDOG"; underdog wins → "×3" burst + confetti for them and their backers; party mode: doubters "drink 3 sips" stamp; final round ×2 → ×6.
- The HELL NAH↔FAHHH slider is almost exactly our bet split visual. The "loser then winner" contrast maps to "favourite loses, underdog wins".
- Keep: "In this game…" first sentence with win condition, one word captions at 75 % height, 8 shots/20 s, no music bed, App Store tap end card, minimal caption.
- **Replicability for a small new account: 5/5** (pure code, template-able, proven on a 720-follower account). **Game fit: 4/5** (explainer structure maps 1:1; our hook needs a self-relevant line as strong as "from your gallery", e.g. "…and everyone bets against you").
