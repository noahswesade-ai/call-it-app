# Shotgun · Instagram · "Secret Santa is boring. Try secret missions" (132K) — full analysis

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @playshotgun.game (Shotgun), 5,489 followers, 21 posts | ig_all.txt grid scrape (21 Dec) |
| Platform | Instagram Reels | |
| URL | https://www.instagram.com/reel/Dgs0Uc5KQIk/ | selection.json |
| App | Shotgun: browser/phone party game (playshotgun.com), "30 mini-games", secret-missions layer, drinks on/off | caption + end card + brand replies on TikTok |
| Date | 8 Dec 2026 | meta.json (upload_date 20261208), post page "December 8" |
| Length | 33.8 s, 720×1280, 30 fps | probe.txt |
| Views | 132,000 | grid scrape / selection.json |
| Likes | 3,468 | meta.json + post page |
| Comments | 2 (one is a friend tag "@zariah_will") | post page "View all 2 comments", meta.json |
| Reposts | 87 | post page (3rd counter) |
| Shares (sends) | 11,500 ("11.5K") | post page (4th counter) |
| Saves | not public | — |
| Views ÷ account median (4,022) | **32.8×** (account's #1 Instagram video) | selection.json |
| Views ÷ followers | 132,000 / 5,489 = **24.0×** | computed |
| Engagement rate | (3,468 + 2 + 11,500) / 132,000 = **11.3 %** | computed |
| Shares ÷ views | **8.7 %** (1 send per 11.5 views; extraordinary; the likes ÷ views is only 2.6 %) | computed |
| Shares ÷ likes | **3.3 sends per like** | computed |
| Music | "Original audio" (male VO over a light, upbeat Christmas-ish bed, 117 bpm est.) | post page, audio_stats.txt |
| Language | English | Whisper |
| Cross-post | Same creative on TikTok: 7717026682024119574 (8 Dec 2026), **610 views, 26 likes, 0 comments, 8 shares, 10 saves** (tt_playshotgun.game.tsv). Not in the TikTok selection; stubbed in `competitor_tt_playshotgun.game.md`. IG outperformed TikTok **216×** with the identical file. | tt_playshotgun.game.tsv |

## 2. One-line summary + format family

A 34-second flat-2D "living-room cartoon" explainer that re-frames Secret Santa as boring and offers "secret missions" instead: four colour-coded bean-people in Santa hats on a sofa each get a secret mission about someone else ("Get Sam to sing a line of any song" / "take a selfie with you" / "say I love you"), the victim's phone asks "Did Chris get you?", "Yes", they drink; ends on "Send this to your Secret Santa group chat" and a neon SHOT/GUN logo card.
**Format family:** seasonal-hook 2D flat-vector explainer with calm male VO + word-by-word karaoke subtitles + headline titles (same template as the 950K TikTok "Everyone has a mission"). Its growth engine is the **share CTA aimed at an existing group chat** ("Send this to your Secret Santa group chat").

## 3. The hook (0–3 s)

- **First words (spoken):** "Secret Santa is boring." (0.00–1.62, 4 words, then a 0.34 s pause) → "This year, we have secret missions." (1.96–4.60).
- **First words (on screen):** headline "SECRET SANTA / IS BORING." (white line 1, orange `#fbb046` line 2) top-centre from frame 0; karaoke subtitle "Secret" at the bottom.
- **First image:** a flat-vector brick fireplace with four neon stockings (magenta, yellow, lime, cyan), orange flames, a red wrapped gift with a yellow bow and one small magenta bean-person in a Santa hat sitting beside it on a red rug; green striped wallpaper `#20543e`, brown wooden floor `#683e1f`.
- **Motion in the first second:** the headline scales up slightly (pop-in, ~95→100 %); subtitles advance word by word. At 1.0 s a **red prohibition circle (🚫) slams over the gift** with a little white sock/gift-tag poking out of it — "the gift is boring" visualised.
- **First sound:** VO starts on frame 0 ("Secret…"), over a soft festive bed (RMS −18 dB in the first 0.5 s).
- **Tension opened:** a contrarian opinion about a universal December ritual ("Secret Santa is boring") — everyone in December is in a Secret Santa group, so it is personally relevant and mildly provocative. Then a **promise of a replacement** ("this year, we have…") creates the "what are secret missions?" gap.
- **Why a thumb stops:** (1) seasonal timing (8 Dec = peak Secret Santa organising week); (2) a hot take on something the viewer is planning *right now*; (3) saturated neon-on-dark-green colours that look like a premium motion-graphic, not UGC; (4) the 🚫 slam at 1.0 s is a visual punch on the word "boring".

| t | Frame (verified on frames f_0001–f_0007) |
|---|---|
| 0.0 | Fireplace scene, headline "SECRET SANTA IS BORING." (smaller, still scaling in), subtitle "Secret" (lime). Magenta bean-person + gift. |
| 0.5 | Headline full size; subtitle "Secret Santa" ("Santa" lime). |
| 1.0 | Red 🚫 ring stamped over the gift; subtitle "boring." (lime). |
| 1.5 | Same, 🚫 settled; subtitle "boring." |
| 2.0 | **Whip-pan transition**: horizontal motion blur to the right (magenta smear of sofa + blurred window) — the room "swings" to a dark scene. No subtitle. |
| 2.5 | Black stage, single **spotlight cone** from top lighting one bean-person (magenta, then yellow); headline "THIS YEAR" (white), subtitle "This year…" ("year…" lime). |
| 3.0 | Spotlight has moved to the lime/cyan characters (sofa dimly visible); headline "THIS YEAR", 3.5 s adds "WE HAVE..." in orange. |

## 4. Full script / voice-over

| Time | Verbatim |
|---|---|
| 0.00–1.62 | Secret Santa is boring. |
| 1.96–4.60 | This year, we have secret missions. |
| 5.28–7.48 | Shotgun is a party game you play on your phones. |
| 8.08–9.62 | Everyone gets a secret mission. |
| 9.90–11.56 | About someone else in the room. |
| 11.88–14.20 | Get Sam to sing a line of any song. |
| 14.50–16.42 | Get Maya to take a selfie with you. |
| 16.72–18.76 | Get Alex to say, "I love you." |
| 19.08–19.88 | Pull it off. |
| 20.06–22.34 | And their phone asks: did Chris get you? |
| 22.58–23.14 | Yes? |
| 23.46–24.24 | They drink. |
| 24.40–26.66 | And you never know who has a mission on you. |
| 26.96–28.98 | Send this to your Secret Santa group chat. |
| 29.0–33.8 | (no VO; logo card + music; Whisper hallucinated "Get Sam." at 28.98) |

**Word-timed first 5 s:** Secret@0.00 Santa@0.38 is@0.80 boring.@1.12 · (pause 0.84 s) · This@1.96 year,@2.52 (0.46 s beat) we@2.98 have@3.48 secret@3.74 missions.@4.18 · (pause 0.68 s) · Shotgun@5.28.

**Speaking rate:** 99 words in 29.0 s of VO window = **3.4 words/s overall**, but very evenly chunked: every sentence is 4–9 words followed by a 0.3–0.7 s pause. The slow open ("This year, … we have…", 8 words over 2.6 s = 3.0 w/s) is deliberately dramatic; the three mission examples run at 3.6–3.9 w/s. **Emphasis** falls on "boring", "secret missions", the names (Sam, Maya, Alex, Chris), "I love you", "Yes", "drink". "Yes?" is read as a small, sheepish question; "They drink." is a deadpan button.

## 5. Second-by-second storyboard

| Time | On screen (subject, action, framing) | Camera | Cut / transition | On-screen text | Audio |
|---|---|---|---|---|---|
| 0.0–1.0 | Fireplace wall, stockings, fire, gift, 1 magenta bean-person; wide | static, slight scale-in on title | open | "SECRET SANTA / IS BORING." + karaoke | VO "Secret Santa is boring", bed |
| 1.0–1.9 | 🚫 red ring stamps on the gift | static | stamp (scale 120→100 % + tiny shake) | same | VO "boring" |
| 1.9–2.3 | Whip pan right, motion blur | fast pan | whip | none | whoosh (est.) |
| 2.3–4.0 | Dark room, spotlight sweeps across the 4 characters on the sofa (one lit at a time) | static w/ moving light | — | "THIS YEAR" → "WE HAVE..." (orange) | VO "This year, we have" |
| 4.0–5.4 | Lights half up: all four on the sofa, window with snow, tree; **red rubber-stamp "SECRET MISSIONS"** slams in, rotated ~−8°, outlined box | static | stamp | "SECRET MISSIONS" (red stamp) + "missions." | VO "secret missions", stamp thud (est.) |
| 5.4–6.0 | Full-lit room: fairy-light garland on top edge, snowy window, tree right; characters slide in onto the sofa (cyan last) | static | hard cut | "Shotgun" | VO "Shotgun is a" |
| 6.0–8.0 | Each bean-person's chest lights a phone rectangle (black → coloured screen) one after another | static | — | "ON YOUR PHONES." (white condensed) | VO "party game you play on your phones" |
| 8.0–9.8 | 🤫 shushing-face emoji tiles pop above each head in sequence | static | pops | "EVERYONE GETS / A SECRET MISSION." (white + red) | VO "Everyone gets a secret mission" |
| 9.8–12.0 | Characters squeeze together; coloured arcs (lime, yellow, cyan) fly from each character to a **target reticle** above another character | static | — | "SOMEONE IN THE / ROOM." | VO "About someone else in the room" |
| 12.0–14.4 | Push-in to 2 characters (magenta + yellow); hanging **mission card** swings in on a string from the ceiling: "🤫 SECRET MISSION / GET SAM TO SING A LINE OF ANY SONG."; magenta holds a microphone, music notes float up, a stage spotlight cone | push-in then static | push / swing | card + karaoke | VO, "sing" |
| 14.4–16.6 | Pan right to yellow + lime; card swings back in: "GET MAYA TO TAKE A SELFIE WITH YOU."; phone pops up, **white flash** at 16.0 s, a polaroid of the two faces drops in at 16.5 | pan | camera-flash white frame | card | VO, shutter click (est.) |
| 16.6–19.0 | Pan right to lime + cyan; card "GET ALEX TO SAY "I LOVE YOU"." swings in with motion blur; a red heart grows between them, small hearts float | pan | swing w/ blur | card | VO "say I love you" |
| 19.0–20.0 | Close: lime + cyan; little burst sparks; both phones in chest | static | — | "MISSION COMPLETE ✓" lime tag pops on at 19.8 | VO "Pull it off" |
| 20.0–22.3 | Same two; cyan's phone glows orange | static | — | "MISSION COMPLETE ✓" | VO "And their phone asks" |
| 22.0–23.4 | Speech bubble from cyan's phone: "DID CHRIS / GET YOU?" (cream bubble, black outline) | static | pop | bubble + "Did Chris get you?" | VO |
| 23.4–25.0 | Lime-outlined tag "YES" (green) replaces the bubble; a **red Solo cup** appears in cyan's hand; cyan tips it to drink at 24.5 with confetti specks | static | pop | "YES" + "Yes?" / "They drink." | VO "Yes? They drink." |
| 25.0–27.0 | Hard cut: dark maroon background `#1f0810`, **snow globe** containing the 4 characters; "?" tiles pop above their heads one by one; globe snow swirls | static | hard cut | "WHO HAS A MISSION / ON YOU?" (white + red `#fc143f`) | VO "And you never know who has a mission on you" |
| 27.0–30.0 | Hard cut: night sky navy `#091035` with falling snow, little house with fairy-light roof and a lit window showing the 4 characters; snow ground white `#f4f4fa` | static, snow particles | hard cut | "SEND THIS TO YOUR / SECRET SANTA / GROUP CHAT." (white/orange/white) | VO "Send this to your Secret Santa group chat" |
| 30.0–31.0 | Black/purple vignette, neon "SHOT" (lime) appears, "GUN" (magenta) fades in from below | static | cut | logo | music |
| 31.0–32.0 | "Everyone plays." (white) then "Drinks optional." (magenta) type in | static | typewriter wipe | tagline | music |
| 32.0–33.8 | Lime pill button "playshotgun.com"; tiny grey "18+ · PLEASE DRINK RESPONSIBLY" at the very bottom (33.0) | static | pop | end card | music tail |

Shot count: ~14 distinct compositions in 34 s (one every 2.4 s), plus constant micro-animation (pops, pans, particles) so no frame is still for more than ~1 s.

## 6. On-screen text spec

Frame measurements on 720×1280 (percent of frame).

| # | Text (verbatim) | In–out (s) | Position | Size (cap height) | Font / style | Colour | Effects / animation |
|---|---|---|---|---|---|---|---|
| 1 | SECRET SANTA / IS BORING. | 0.0–2.0 | centre x, y ≈ 27–33 % | ~2.6 % | condensed heavy sans, all caps (Bebas Neue / Anton class), tight leading | line 1 white `#ffffff`, line 2 orange `#fbb046` | soft black drop shadow (≈4 px, 40 %); scale pop-in |
| 2 | THIS YEAR / WE HAVE... | 2.5–4.0 | centre, y ≈ 28 % | ~2.6 % | same | white / orange | line 2 pops in on "we have" |
| 3 | SECRET MISSIONS | 4.0–5.4 | centre, y ≈ 33 %, rotated ≈ −8° | ~3.2 % | same condensed caps inside a rectangular outline = rubber stamp | red `#fc143f`-ish on transparent, red outline box | stamp slam (scale ~150→100 %, ~4 frames) |
| 4 | ON YOUR PHONES. | 7.0–8.0 | centre, y ≈ 25 % | ~2.4 % | same | white | pop |
| 5 | EVERYONE GETS / A SECRET MISSION. | 8.5–10.5 | centre, y ≈ 22–26 % | ~2.3 % | same | white / red | pop, red line has dark stroke |
| 6 | SOMEONE IN THE / ROOM. | 10.5–12.3 | centre, y ≈ 25 % | ~2.4 % | same | white | pop |
| 7 | 🤫 SECRET MISSION / GET SAM TO SING A LINE OF ANY SONG. | 12.3–14.5 | card at x 8–90 %, y 19–34 % (hanging from a string with a small orange clip) | label ~1.4 % (yellow `#fbb046`, letter-spaced), body ~2.4 % | condensed caps, cream body text `#fff3df`-ish | card red `#e8173f`-ish with diagonal subtle stripes, 4 px black outline, black drop shadow offset ~6 px | swings in from the top (pendulum, ~0.4 s, overshoot) |
| 8 | 🤫 SECRET MISSION / GET MAYA TO TAKE A SELFIE WITH YOU. | 15.0–16.6 | same card | same | same | same | swing |
| 9 | 🤫 SECRET MISSION / GET ALEX TO SAY "I LOVE YOU". | 17.0–19.0 | same card | same | same | same | swing with motion blur |
| 10 | MISSION COMPLETE ✓ | 19.8–21.6 | lime tag, x 20–60 %, y ≈ 42 %, rotated ≈ −5° | ~1.6 % | condensed caps | dark green text on lime `#c1f704`, black outline | pop |
| 11 | DID CHRIS / GET YOU? | 22.0–23.4 | speech bubble x 40–70 %, y ≈ 33–38 % | ~2.0 % | condensed caps black | cream bubble `#fff7e6`, black 3 px outline, tail down to the phone | pop |
| 12 | YES | 23.5–25.0 | tag x 45–70 %, y ≈ 30 %, rotated ≈ −8° | ~3 % | condensed caps | lime `#c1f704` text with lime outline box on transparent | stamp |
| 13 | WHO HAS A MISSION / ON YOU? | 25.0–27.4 | centre, y ≈ 22–26 % | ~2.5 % | condensed caps | white / red `#fc143f` | pop |
| 14 | SEND THIS TO YOUR / SECRET SANTA / GROUP CHAT. | 27.4–30.0 | centre, y ≈ 20–30 % | ~2.3 % | condensed caps | white / orange `#fbb046` / white | pop |
| 15 | SHOT / GUN | 30.0–33.8 | centre, y ≈ 22–30 % | ~5 % each line | ultra-heavy extended sans (Archivo Black / Rubik Mono class), caps | "SHOT" lime `#c8ee00`, "GUN" magenta `#e0218a` (est.) | outer neon glow in the letter colour; "GUN" fades/rises in |
| 16 | Everyone plays. / Drinks optional. | 31.0–33.8 | centre, y ≈ 39–43 % | ~1.6 % | heavy rounded geometric sans | white / magenta | typed in |
| 17 | playshotgun.com | 32.0–33.8 | lime pill, centre, y ≈ 47 % | ~1.4 % | heavy sans, lower-case | dark text on lime `#c5f40c` | pop |
| 18 | 18+ · PLEASE DRINK RESPONSIBLY | 33.0–33.8 | centre, y ≈ 53 % | ~0.5 % | letter-spaced caps | grey | fade |
| K | Karaoke subtitles (every spoken word) | 0.0–29.0 | centre, y ≈ 82–83 % | ~2.4 % | **heavy rounded sans, lower-case** (Fredoka/Baloo-like, black weight) | inactive words white, **active/new word lime `#c1f704`** | 2–4 words on screen at once; ~2 px black outline + soft shadow; page-by-page phrase chunks |

Max words on screen at once: headline (≤6) + karaoke chunk (≤4) + card (≤10) ≈ 15 during the mission cards; otherwise ≤8. **Two text systems**: condensed all-caps headline = the "idea", lower-case karaoke = what is being said.

## 7. Design and art style

- **Style:** pure 2D flat vector, thick black outlines (~4 px at 720 p), no gradients on characters, soft radial vignette on backgrounds. Looks like After Effects / Rive shape animation.
- **Characters:** four gender-neutral "bean-people" (a round head on a dome body, no face, no arms except when holding props), each one solid neon colour: magenta `#e8198b`-ish, yellow `#f9d500`-ish, lime `#c1f704`, cyan `#14e0f0`-ish; Santa hats (red with white brim/pompom). A phone is a rounded rectangle on each chest (black screen, lights in the player's colour when "active"). No diversity cues needed — they are avatars, which keeps it universal and lets names (Sam, Maya, Alex, Chris) do the casting.
- **Environment:** cosy Christmas living room: green vertical-striped wallpaper (`#20543e` → `#3a6545`), brick fireplace with stockings, maroon sofa (`#9a2737`), navy window with falling snow (`#1b2a5c`-ish), Christmas tree with baubles and gold star, fairy-light garland on the top edge; later a maroon snow-globe stage and a navy night-sky house.
- **Palette:** green `#20543e/#3a6545/#132e20`, maroon `#9a2737/#1f0810`, navy `#091035`, brick `#7a2e22`-ish, wood `#683e1f`, red `#fc143f`, orange `#fbb046`, lime `#c1f704`, magenta, cyan, cream `#fff3df`, end card near-black `#040406` with purple vignette `#66293a`.
- **Lighting:** flat, but "theatre" moments use a spotlight cone (2.3–4.0 s) and a mic spotlight (12–14 s); radial vignettes darken edges.
- **App UI shown:** **none literally** — the phone is stylised (glowing rectangle) and the in-app prompt "Did Chris get you?" is redrawn as a speech bubble. The mission card is a redrawn stylisation of the in-app mission. No screenshots, no store badges.

## 8. Layers

| Scene | Foreground | Middle ground | Background |
|---|---|---|---|
| Fireplace (0–2 s) | 🚫 stamp, subtitles | magenta character + gift | fireplace, stockings, wallpaper, floor |
| Spotlight (2.3–4) | headline | spotlight cone + lit character | darkened sofa/room (depth by darkness) |
| Sofa (5.4–12) | headline, 🤫 tiles, target arcs | 4 characters + phones on sofa | window/snow (motion), tree, garland (twinkle) |
| Mission close-ups (12–25) | mission card (information), props (mic, polaroid, heart, cup) | two characters (emotion via props) | window with snow (continuous motion), tree |
| Snow globe (25–27) | headline | globe with characters, "?" tiles | maroon vignette |
| House (27–30) | headline | house + lit window | falling snow, navy sky |

Snow is the always-moving background layer that keeps the frame alive while characters are mostly static.

## 9. Sound

- **Music:** light festive pop/electronic bed, 117 bpm (audio_stats, est.), sits well under VO; RMS in VO gaps ≈ −24 to −29 dB vs −15 to −19 dB with VO → **music ≈ 8–12 dB under the voice**. Swells to −13/−14 dB on the logo card (30–33 s) when the VO stops.
- **SFX (est., from onsets 7.06/s and visuals):** pop on title in; stamp thud on 🚫 (1.0 s) and "SECRET MISSIONS" (4.0 s); whoosh on the whip pan (2.0 s); pops for each 🤫 tile (8.5–10 s); swish for each mission card swing (12.3, 15.0, 17.0 s); camera shutter (16.0 s); sparkle on "MISSION COMPLETE" (19.8 s); pop on "YES" (23.5 s); slurp/gulp (24.5 s, est.).
- **Meme sounds:** none.
- **VO:** adult male, US accent, low (median F0 ≈ 102 Hz), calm, warm, slightly smug "narrator" tone; perfectly even timing → most likely AI TTS (ElevenLabs-class) (est.). Pace 3.4 w/s.

## 10. Emotional arc

| Time | Viewer feeling | Cause |
|---|---|---|
| 0–2 | "Ha, true / hey, how dare you" | hot take on Secret Santa + 🚫 on the gift |
| 2–5 | Curiosity | spotlight reveal "This year, we have…" + stamp "SECRET MISSIONS" |
| 5–8 | Orientation | "a party game you play on your phones" |
| 8–12 | Intrigue, slight paranoia | everyone has a mission about someone else; target arcs |
| 12–19 | Amusement, imagination ("I'd make X sing") | three relatable, harmless social dares with names |
| 19–25 | Payoff / schadenfreude | "Did Chris get you?" → "Yes" → victim drinks |
| 25–27 | Delicious paranoia | "you never know who has a mission on you" |
| 27–30 | Social impulse | "send this to your Secret Santa group chat" — a concrete action with a ready audience |
| 30–34 | Brand recall | neon logo, "Everyone plays. Drinks optional." |

## 11. How the game is described and taught

Order: **villain (Secret Santa is boring) → replacement (secret missions) → what Shotgun is (party game on your phones) → rule 1 (everyone gets a secret mission about someone else) → 3 examples → resolution mechanic (pull it off, their phone asks "did X get you?", yes → they drink) → paranoia twist (you never know who has one on you) → share CTA → logo/URL.**
- A cold viewer understands the whole loop by **24 s** ("They drink."); the concept "you have a secret dare about a friend" is clear by **11.5 s**.
- Shown vs said: everything said is also shown (karaoke + headline + illustration). The confirmation step (victim confirms on their own phone) is the only app-specific mechanic and is shown as a speech bubble from the phone.
- Left out: the "30 mini-games" core of Shotgun, price (free), how to join (browser), how a mission is assigned, what happens if the victim says "No", points/winning. Shotgun sells **only one feature** (secret missions) inside the Secret Santa frame.

## 12. Retention and loop devices

- **Open loop 1 (0–4.6 s):** "Secret Santa is boring… this year we have…" — answered at 4.2 s ("secret missions"), immediately re-opened with "what are they?".
- **Escalating list (12–19 s):** three missions escalating sing → selfie → "I love you" (rule of three; third is the most intimate/funny).
- **Pattern interrupts:** whip pan (2.0), spotlight dark scene (2.3), stamp (4.0), flash (16.0), scene changes to snow globe (25.0) and house (27.4): roughly one every 2–4 s.
- **Re-hook at 25 s:** paranoia line "you never know who has a mission on you" re-frames it from "I do missions" to "someone is doing one on me".
- **Ending:** 4 s logo card, no loop seam (opening fireplace ≠ end card). Information density is high: 14 ideas in 29 s of VO.

## 13. CTA and end card

- **Spoken CTA (26.96–28.98):** "Send this to your Secret Santa group chat." — a **share** CTA, not a download CTA. This explains the 11.5K sends.
- **End card (30.0–33.8, silent):** neon "SHOT / GUN" logo, "Everyone plays. Drinks optional.", lime pill "playshotgun.com", "18+ · PLEASE DRINK RESPONSIBLY". No store badges (Shotgun is a browser game).

## 14. Caption, hashtags, pinned comment

> Secret Santa is boring. Try secret missions 🎅🤫
> Make them sing, get a selfie, get an "I love you". One rule: fall for it, you drink.
>
> Send this to your Secret Santa group chat 🎁
> Free to play 👉 Link in bio
>
> #secretsanta #christmasparty #partygame #drinkinggame #gamenight houseparty

(Note: "houseparty" is missing its "#".) No pinned comment visible; only 2 comments.

## 15. What the comments reveal

Only 2 comments; the one captured is a friend tag ("@zariah_will", 1 like). With 11.5K sends and 2 comments, the conversation happened **in DMs and group chats, not in the comments** — the CTA routed engagement exactly where it asked. Compare the 950K TikTok twin-template video (7707725597862120726), whose comments ask "what if I want to drink" (2,197 likes), "Is it paid?" (567), "I can't find it in the store" (111): the same questions likely exist here but were asked privately.

## 16. Why it worked

1. **Timing + ritual hijack:** posted 8 Dec, when every office/friend group is setting up Secret Santa. The hook attacks a ritual the viewer is literally organising that week, and offers a drop-in upgrade.
2. **Share CTA with a named destination:** "Send this to your Secret Santa group chat" gives a ready-made audience; sends ÷ views 8.7 % vs likes ÷ views 2.6 %. Instagram ranks heavily on sends, so this one line probably did most of the distribution work.
3. **One feature, three vivid examples with names:** the viewer imagines their own Sam/Maya/Alex; missions are harmless, social and slightly flirty ("I love you").
4. **Production polish at a glance:** neon-on-green Christmas palette, constant micro-motion, two-tier type system. It reads as a "real brand" ad.
5. **Account contrast:** Shotgun's IG median is 4,022; its December re-skins of the same "secret mission" template are the top 2 (132K, 97.5K). On TikTok the same file did 610 views — the IG share mechanic (DM sends) is what amplified it; TikTok's FYP didn't pick it up. The 950K TikTok used the same template a month earlier without the seasonal angle, so the template itself is proven on both platforms; distribution luck differs.

## 17. What it would take to reproduce it

- **Assets:** 4 flat bean-character rigs (trivial SVG), a living-room set (wallpaper, sofa, window w/ snow particles, tree, garland), props (mic, phone, polaroid, heart, red cup), mission card, stamp, speech bubble, snow globe, house, logo card. All drawable in code (SVG/Remotion) or ChatGPT flat-vector images.
- **Animation:** Remotion 4 springs for pops/swings/stamps, a whip-pan blur (CSS translate + motion blur), spotlight cone (radial gradient mask), particle snow. No 3D needed.
- **Voice:** Kokoro TTS male voice (e.g. am_michael / am_adam) at ~3.4 w/s with explicit pauses; free.
- **Music:** a 117 bpm light festive loop from our library or synthesized; SFX from our SFX library (stamp, whoosh, pop, shutter, sparkle, gulp).
- **Text:** Bebas Neue/Anton for headlines, Fredoka/Baloo 2 ExtraBold for karaoke with lime active word — all free Google fonts. Karaoke timings from Kokoro word timings or local Whisper.
- **Effort:** ~1 day in Remotion. **Nothing paid, no filming.**

## 18. Underdog fit (first thoughts)

- **Map:** the structure "boring familiar ritual → our twist → 3 named examples → resolution on the phone → drink → share CTA to a group chat" ports directly. Underdog version: "Family board games are boring. This Christmas, bet on your family." Two characters face off on a challenge ("Get Grandpa to name 5 reindeer in 10 s"), the others' phones ask "Who wins?", only 1 of 4 backs Sam → **UNDERDOG** badge → Sam wins → ×3 for Sam and the backer; doubters drink 3 sips (Party mode) or lose points. End: "Send this to your Christmas group chat."
- The bean-people + one phone per chest is exactly how we can show "everyone bets on their own phone" without real footage. The "Did Chris get you?" bubble ↔ our "Who's winning? Sam 25 %" betting screen (we should use **real app screenshots** on the phones per our rules, which Shotgun did not).
- Caveat: the season is over after 25 Dec; the evergreen versions are "Truth or Dare is boring", "Drinking games are boring", "New Year's Eve is boring".
- **Replicability for a small new account: 5/5** (fully code-renderable; the share CTA works regardless of follower count; this account had 5.5K followers).
- **Game fit: 4/5** (the frame and CTA fit perfectly; the mechanic shown is secret dares, not betting, so the middle must be rewritten around the bet and the 33 % underdog reveal).
