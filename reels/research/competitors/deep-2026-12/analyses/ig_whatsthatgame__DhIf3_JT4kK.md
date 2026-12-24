# What's That Game? · Instagram · "Wink Murder" (Part 19, 9.09M) — full analysis

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @whatsthatgame_ (What's That Game?), 94.3K followers on 24 Dec 2026 (94.2K in competitors.md), 42 posts | profile page / competitors.md |
| Platform | Instagram Reels | |
| URL | https://www.instagram.com/reel/DhIf3_JT4kK/ | |
| App | What's That Game? — "The app for learning and discovering games" (a library of real-world card / party / dice games with rules; free on iOS + Google Play). It is **not** an in-app party game: the video teaches a game you play with a deck of cards, the app is where you find more. | end card, bio |
| Date | 20 Dec 2026 (yt-dlp upload_date 19 Dec, UTC offset) | IG API taken_at |
| Length | 53.2 s | IG API video_duration / probe 53.29 s |
| Views (plays) | **9,089,717** (IG-only plays 8,051,256) | IG API play_count / ig_play_count |
| Likes | 353,118 | IG API |
| Comments | 1,017 | IG API |
| Shares (reshares) | **364,613** | IG API reshare_count (page shows 364K; also 16.9K "reposts") |
| Saves | not exposed | — |
| Views ÷ account median (105K) | **86.6×** (selection.json: 85.7× on 9.0M) | computed |
| Views ÷ followers | 96.4× | computed |
| Engagement rate | (353,118 + 1,017 + 364,613) / 9,089,717 = **7.91 %** (shares alone 4.0 % of views, more than likes) | computed |
| Music | "Original audio" — VO + SFX only, **no music bed** (RMS falls to −79…−92 dB = digital silence in VO gaps at 12.0 s and 29.0 s) | IG API, audio_stats |
| Language | English (male narrator, f0 median 127 Hz) | Whisper, pyin |
| Series | "New games to play with friends part 19!" — the account's numbered series; every winner on the account is from it | caption |
| Cross-post | The TikTok account @whatsthatgame_ posts the same series but gets 260–8,197 views per video (tt_whatsthatgame_.tsv); part 19 is not in that list. This creative lives on Instagram. | tt_whatsthatgame_.tsv |

## 2. One-line summary + format family

A hand-drawn, top-down "stick-figure table" animation teaches the classic parlour game **Wink Murder** with a playing-card setup (ace = murderer, magnifying glass = detective); it **cold-opens on the juiciest rule** ("The murderer kills people by winking at them… die dramatically!") with a death animation, then shows a handwritten title card "New Games To Play With Friends / Part 19 / Wink Murder", then walks through set-up → rules → win conditions in nine one-sentence captions read word-for-word by a calm male VO, and ends on a static app end card.
**Format family:** 2D whiteboard / doodle rules explainer, top-down table diagram, caption = VO (1:1), cold-open on the best rule, series title card.

## 3. The hook (0–3 s)

- **First words spoken (0.00–2.34):** "The murderer kills people by winking at them."
- **First words on screen (0.0, already fully visible on frame 1):** "THE MURDERER / KILLS PEOPLE BY / WINKING AT THEM." — three centred lines, dark red #B82028, condensed bold caps (Oswald Bold / Bebas Neue style), top 10–27 % of frame.
- **First image:** pure off-white background (#F8F8F8), a big black-outline circle (round table) seen from above, 8 doodle people seated around it (heads + shoulders + tiny hands on the table edge, hair types differ: curly, ponytail, long hair, beard), a face-down playing card in front of each of 7 players and a **magnifying-glass icon** in front of the bottom player (the detective).
- **Motion in the first second:** almost none — the diagram is static for 0.0–1.0 s; the text is there from frame 1. At **1.5 s** a speech bubble with a **winking yellow emoji 😉** pops above the top player; at **2.0 s** a red dashed arc draws from the top player to the upper-left player (the "wink" line of sight).
- **First sound:** the narrator's voice immediately at 0.00 (no music, no SFX before the word).
- **Tension opened:** "killing people by winking" is absurd and dark at once — a cold viewer immediately pictures their own friends doing it. The second line (3.0 s) adds a comic instruction ("count to three, then die dramatically!") that is a performance prompt — you imagine your most dramatic friend.
- **Why a thumb stops:** (1) the sentence is a complete, surprising rule with a murder word in it; (2) the frame is extremely clean and readable on a small screen — one circle, one sentence; (3) it looks like a "how to play" diagram, which is save/share bait for people planning a party; (4) the mid-video rule used as a cold open means the very first 3 s contain the most entertaining mechanic, not the set-up.

| t | Frame (top-down table, white bg) |
|---|---|
| 0.0 | Text "THE MURDERER KILLS PEOPLE BY WINKING AT THEM." on top; table with 8 players, 7 face-down cards, magnifier at bottom. Static. |
| 0.5 | Identical. |
| 1.0 | Identical. |
| 1.5 | Speech bubble with 😉 emoji pops in above-right of the top player (pop/scale-in). |
| 2.0 | Red dashed arc starts from top player towards upper-left player. |
| 2.5 | Arc complete (top → upper-left player); 😉 bubble stays. |
| 3.0 | Caption swaps (hard cut of text only) to "GET WINKED AT? / COUNT TO THREE, THEN / DIE DRAMATICALLY!"; arc + 😉 remain. |

## 4. Full script / voice-over

Narrator: male, mid-low pitch (f0 median 127 Hz, p10–p90 92–174 Hz), neutral/British-leaning delivery (est.; the company runs games nights in London NW6), calm, slightly amused, clear diction. Human vs TTS: undetermined from data — the even pacing and identical delivery of the repeated lines (0–5.8 s vs 28.7–35.2 s are the **same audio**, re-used) are consistent with either a TTS read or one human take re-used (est.).

| Time (s) | On-screen caption (same words) | VO verbatim |
|---|---|---|
| 0.00–2.34 | THE MURDERER KILLS PEOPLE BY WINKING AT THEM. | The murderer kills people by winking at them. |
| 2.90–5.80 | GET WINKED AT? COUNT TO THREE, THEN DIE DRAMATICALLY! | Get winked at, count to three, then die dramatically. |
| 5.8–7.5 | (same caption, death animation) | — (death SFX, est.) |
| 7.54–9.58 | handwritten "New Games To play With FRIENDS!!!" | New games to play with friends. |
| 10.00–11.76 | handwritten "Part 19" → "Wink Murder" | Part 19. Wink Murder. |
| 12.08–14.22 | YOUR MISSION IS TO CATCH THE KILLER! | Your mission is to catch the killer. |
| 14.56–16.40 | PICK ONE PLAYER TO BE THE DETECTIVE. | Pick one player to be the detective. |
| 17.04–20.44 | SET ASIDE ONE CARD FOR EACH PLAYER, EXCEPT THE DETECTIVE. | Set aside one card for each player except the detective. |
| 21.04–23.38 | EXACTLY ONE OF THOSE CARDS MUST BE AN ACE. | Exactly one of those cards must be an ace. |
| 23.90–26.36 | SHUFFLE THEM, AND EVERYONE SECRETLY PICKS ONE. | Shuffle them, and everyone secretly picks one. |
| 26.64–28.74 | WHOEVER GETS THE ACE IS THE MURDERER! | Whoever gets the ace is the murderer. |
| 28.74–31.76 | THE MURDERER KILLS PEOPLE BY WINKING AT THEM. | The murderer kills people by winking at them. (repeat of hook audio) |
| 32.32–35.20 | GET WINKED AT? COUNT TO THREE, THEN DIE DRAMATICALLY! | Get winked at, count to three, then die dramatically. (repeat) |
| 35.2–37.1 | (same, death animation) | — (death SFX, est.) |
| 37.14–39.36 | WATCH CLOSELY, AND GUESS WHO'S WINKING! | Watch closely, and guess who's winking. |
| 39.72–42.08 | GUESS WRONG, AND THE KILLING CARRIES ON! | Guess wrong, and the killing carries on. |
| 42.1–44.0 | (same, second death) | — (death SFX, est.) |
| 44.04–46.60 | IF EVERYONE DIES, THE MURDERER WINS! | If everyone dies, the murderer wins. |
| 47.06–49.76 | CATCH THEM FIRST, AND YOU'RE CROWNED THE WINNER! + "THE WINNER!" (gold) | Catch them first, and you're crowned the winner. |
| 50.72–52.94 | end card (no caption) | Find this game and more in our app. |

**Word-timed first 5 s (Whisper word starts):** The@0.00 murderer@0.18 kills@0.48 people@0.90 by@1.24 winking@1.50 at@1.86 them@2.10 · (pause 0.56 s) · Get@2.90 winked@3.06 at@3.42 count@3.80 to@4.02 three@4.18 (pause ≈0.5 s) then@4.82 die@4.92 dramatically@5.22.
Note the **"winking" lands at 1.50 s exactly when the 😉 bubble pops (1.5 s)** — the visual is cut to the word.

**Rate:** 126 words over 52.9 s = 2.38 words/s overall; 3.05 words/s while speaking. Pauses > 0.6 s after each "beat" sentence: 5.8 s (1.7 s, death), 35.2 s (1.9 s, death), 42.1 s (2.0 s, second death), 49.8 s (1.0 s, before CTA). Emphasis (est.): "dramatically", "ace", "murderer", "winner". One sentence per caption; the VO never says anything the caption does not show.

## 5. Second-by-second storyboard

All shots: locked top-down 2D diagram, no camera move, no zoom; "cuts" are caption swaps or full-screen card swaps.

| Time | On screen | Camera | Cut / transition | On-screen text | Audio |
|---|---|---|---|---|---|
| 0.0–1.4 | Table, 8 players, 7 face-down cards, magnifier at bottom player | static top-down, full table centred at y≈40–80 % | opens on full frame | THE MURDERER KILLS PEOPLE BY WINKING AT THEM. | VO line 1 |
| 1.5 | 😉 speech bubble pops above top player | static | pop-in | same | "winking" |
| 2.0–2.9 | Red dashed arc draws top player → upper-left player | static | stroke draw-on | same | "…at them." |
| 3.0–3.9 | Arc + 😉 stay | static | text hard swap | GET WINKED AT? COUNT TO THREE, THEN DIE DRAMATICALLY! | "Get winked at, count to three" |
| 4.0–4.9 | Speech bubble "1… 2…" then "1… 2… 3…" appears above the victim (upper-left) | static | bubble pop, text updates per count | same | "then die" |
| 5.0 | Bubbles shrink/fade (😉 small, victim bubble tiny) | static | scale-out | same | "dramatically" |
| 5.5–6.0 | Bubbles gone, clean table | static | — | same | pause |
| 6.5–7.5 | Victim replaced by a faded grey ghost/skull body + red rubber-stamp "DEAD!" label tilted | static | stamp slam | same | death SFX (est.) |
| 8.0 | **White screen**, handwritten text writes on: "New" / "Games" | static | hard cut to blank card | handwritten black marker | "New games…" |
| 8.5–9.5 | Handwriting continues "To / play / With / FRIENDS!!!" (staggered, slanted lines) | static | write-on | same | "…to play with friends." |
| 10.0–10.5 | "Part / 19" handwritten | static | hard swap | Part 19 | "Part 19." |
| 11.0–12.0 | "Wink / Murder" handwritten | static | hard swap | Wink Murder | "Wink Murder." |
| 12.5–13.0 | Empty table (no cards, no magnifier) | static | hard cut back to diagram | YOUR MISSION IS TO CATCH THE KILLER! | VO |
| 13.5 | Thought bubble "?" appears below the bottom player | static | pop | same | "…the killer." |
| 14.0–14.5 | Red rubber stamp "WHO?" slams in the table centre | static | stamp | same → PICK ONE PLAYER TO BE THE DETECTIVE. | VO |
| 15.0–16.0 | "WHO?" and "?" gone; tiny magnifier appears at bottom player, grows; red circle drawn around it (16.5) | static | scale-up + circle draw | PICK ONE PLAYER TO BE THE DETECTIVE. | "…the detective." |
| 17.0–17.5 | One face-down card in table centre | static | pop | SET ASIDE ONE CARD FOR EACH PLAYER, EXCEPT THE DETECTIVE. | VO |
| 18.0–19.5 | Cards fan out face-up in a row (2, 7, A♠, 6, 5, 4, J…); red circles drawn around each non-detective player one by one | static | slide + circle draws | same | "…each player except the detective." |
| 20.0–20.5 | Row of 7 face-up cards | static | — | same | |
| 21.0–23.0 | Same row | static | text swap | EXACTLY ONE OF THOSE CARDS MUST BE AN ACE. | VO |
| 23.5 | Red rectangle highlights the A♠ in the row | static | box draw | same | "ace" |
| 24.0 | Cards flip to edge-on lines (flip animation) | static | 3D-ish flip | SHUFFLE THEM, AND EVERYONE SECRETLY PICKS ONE. | VO |
| 24.5–25.0 | Face-down cards shuffle in a row | static | jiggle | same | "shuffle them" |
| 25.5 | Cards fly out to each player position | static | scatter | same | "everyone secretly picks one" |
| 26.0–26.5 | Every player has a face-down card | static | settle | same | |
| 27.0–27.5 | Same | static | text swap | WHOEVER GETS THE ACE IS THE MURDERER! | VO |
| 28.0 | Top player's card flips face-up: A♠ in a red frame | static | flip | same | "ace" |
| 28.5–29.0 | Top player's face becomes a 🤔/😏 yellow emoji face (thinking/sly), card flips back | static | face swap | same | "murderer" |
| 29.5–31.0 | Back to normal table (repeat of hook layout) | static | text swap | THE MURDERER KILLS PEOPLE BY WINKING AT THEM. | VO (repeat) |
| 31.0–31.5 | 😉 bubble pops, red dashed arc to upper-left player | static | pop + draw | same | "winking" |
| 32.0–35.5 | Count bubbles "1… 2…", "1… 2… 3…", victim greys out | static | as at 3–7 s | GET WINKED AT? COUNT TO THREE, THEN DIE DRAMATICALLY! | VO (repeat) |
| 36.0–37.0 | Victim = ghost + "DEAD!" stamp (stays to end) | static | stamp | same | death SFX (est.) |
| 37.5–38.5 | Magnifying glass moves around the table (to right player, then top) | static | slide | WATCH CLOSELY, AND GUESS WHO'S WINKING! | VO |
| 38.5–39.5 | "?" thought bubble below detective | static | pop | same | "…who's winking" |
| 40.0–40.5 | Red arrow from detective to lower-right player; red stamp "WRONG!" | static | arrow draw + stamp | GUESS WRONG, AND THE KILLING CARRIES ON! | "Guess wrong" |
| 41.0–42.0 | Murderer's 😉 bubble returns; dashed arc to the lower-right player | static | pop + draw | same | "…the killing carries on." |
| 42.5–44.0 | Lower-right player becomes ghost + "DEAD!" | static | stamp | same | death SFX (est.) |
| 44.5–46.5 | More players become ghosts with "DEAD!" stamps (4–6 dead); murderer shows thought bubble with a gold crown 👑 | static | stamps cascade | IF EVERYONE DIES, THE MURDERER WINS! | VO |
| 46.5 | Murderer's face becomes the yellow sly emoji | static | swap | same | |
| 47.0 | Dead players fade back to living (reset), crown bubble fades | static | crossfade | CATCH THEM FIRST, AND YOU'RE CROWNED THE WINNER! | VO |
| 47.5 | Red arrow from detective straight up to the murderer | static | arrow draw | same | "Catch them first" |
| 48.0–48.5 | Murderer's card flips to A♠, red stamp "CAUGHT!" above it | static | stamp | same | |
| 49.0–50.5 | Gold crown lands on the detective's head; gold "THE WINNER!" text pops in under the table (y≈88 %) | static | drop + pop | same + THE WINNER! | "…crowned the winner." |
| 50.5 | A purple wipe starts from the left edge | — | wipe transition | | |
| 51.0–53.2 | **End card** (static): phone mockup of the app (Trending tab, "President" card game card), logo die "What's That Game ?", "The app for learning and discovering *games*", App Store + Google Play badges, pill button "Follow us for *more games*" | static | wipe in | end card text | "Find this game and more in our app." |

## 6. On-screen text spec

Frame 720×1280 (source), percentages hold for 1080×1920.

| # | Text (verbatim) | In–out (s) | Position | Size | Font / case | Colour | FX |
|---|---|---|---|---|---|---|---|
| 1 | THE MURDERER / KILLS PEOPLE BY / WINKING AT THEM. | 0.0–3.0 and 29.5–32.0 | centred, lines centred at y 12.1 / 18.7 / 25.4 % ; widths 21–79 % of frame | cap height 49 px = **3.8 % of frame height**; line pitch 6.6 % | condensed grotesque bold all caps — best match **Oswald Bold** (or Bebas Neue Bold) | **#B82028** (sampled) | none: no stroke, no shadow, no box; appears/disappears as a hard swap (no animation) |
| 2 | GET WINKED AT? / COUNT TO THREE, THEN / DIE DRAMATICALLY! | 3.0–7.5, 32.0–37.0 | same block top 10–42 % | same | same | same | hard swap |
| 3 | New / Games / To / play / With / FRIENDS!!! | 8.0–9.9 | left-aligned staggered, x 5–60 %, y 20–55 % | ~5–7 % cap height, irregular | handwritten black marker (thin, uneven), mixed case | #000000-ish on #F8F8F8 | write-on stroke animation, word by word in sync with VO |
| 4 | Part / 19 | 10.0–10.9 | centre | ~7 % | handwritten | black | write-on |
| 5 | Wink / Murder | 11.0–12.0 | centre-left | ~5 % | handwritten | black | write-on |
| 6 | YOUR MISSION IS TO / CATCH THE KILLER! | 12.5–14.4 | top, 2 lines | 3.8 % | Oswald Bold caps | #B82028 | hard swap |
| 7 | WHO? (stamp) | 14.0–14.9 | table centre | ~3 % | condensed bold caps inside a red rounded rectangle outline, tilted −8° | #B82028 on white | rubber-stamp slam (scale 120→100 %) |
| 8 | PICK ONE PLAYER TO / BE THE DETECTIVE. | 14.5–16.9 | top | 3.8 % | same | #B82028 | hard swap |
| 9 | SET ASIDE ONE CARD / FOR EACH PLAYER, / EXCEPT THE DETECTIVE. | 17.0–20.9 | top 3 lines | 3.8 % | same | same | hard swap |
| 10 | EXACTLY ONE OF THOSE / CARDS MUST BE AN ACE. | 21.0–23.9 | top | same | same | same | |
| 11 | SHUFFLE THEM, AND / EVERYONE SECRETLY / PICKS ONE. | 24.0–26.9 | top | same | same | same | |
| 12 | WHOEVER GETS THE / ACE IS THE MURDERER! | 27.0–29.4 | top | same | same | same | |
| 13 | DEAD! (stamp, per victim) | 6.5→end; 36.0→; 42.5→; 44.5→ | beside each victim's head | ~1.5 % | condensed caps in red outlined tilted box | #B82028 | stamp slam |
| 14 | WATCH CLOSELY, AND / GUESS WHO'S WINKING! | 37.5–39.9 | top 2 lines (y≈6–11 %, block slightly higher) | same | same | same | |
| 15 | WRONG! (stamp) | 40.5–41 | by lower-right player | ~1.5 % | same stamp style | #B82028 | stamp |
| 16 | GUESS WRONG, AND THE / KILLING CARRIES ON! | 40.0–44.4 | top | same | same | same | |
| 17 | IF EVERYONE DIES, / THE MURDERER WINS! | 44.5–46.9 | top | same | same | same | |
| 18 | CATCH THEM FIRST, / AND YOU'RE CROWNED / THE WINNER! | 47.0–50.9 | top | same | same | same | |
| 19 | CAUGHT! (stamp) | 48.0–50.9 | above murderer | ~1.5 % | stamp | #B82028 | stamp |
| 20 | THE WINNER! | 49.5–50.9 | centred at y 88.2 %, x 35–64 % | cap height 34 px = 2.7 % | heavy condensed caps with darker outline (Bebas/Anton style) | gold ≈ #E0A830 with darker ochre outline (est. from crop) | pop-in |
| 21 | End card: "What's That Game?" (app header), "The app for learning and discovering *games*", "Download on the App Store", "GET IT ON Google Play", "Follow us for *more games*" | 51.0–53.2 | right column x 56–92 %, pill at bottom y 85–89 % | headline ≈3 % | geometric sans (Plus Jakarta Sans / Poppins style), "games" bold italic purple | near-black #1A1A2E (est.), accent purple ≈ #5B2BD6 (est.) | static |

Max words on screen at once: 10 (caption 9 "SET ASIDE ONE CARD FOR EACH PLAYER, EXCEPT THE DETECTIVE."). Captions are always full sentences, never karaoke, never word-by-word; they change exactly with each VO sentence.

## 7. Design and art style

- **Style:** 2D doodle / whiteboard, black hand-drawn line art (uneven 2–3 px strokes at 720 px), **no fills** except the cards, emoji and the stamps — almost all-white frame.
- **Characters:** 8 identical "bean" stick people seen from above: a circle head with 2–3 dot eyes, hair as a scribble (curly, ponytail, long straight, short spiky, beard), a rounded-rectangle torso/chair shape behind the head, two tiny 3-finger hands resting on the table edge. Gender/diversity read only through hairstyles; no skin colour (white heads). Ageless, cute, neutral.
- **Environment:** none — just the round table (black circle, ~78 % of frame width, centred at x 50 %, y ≈ 59 %) on a flat off-white #F8F8F8 background.
- **Props:** playing cards drawn as dark grey cross-hatched backs (#3A3A3A-ish) and realistic white faces with red/black pips; a light-blue magnifying glass (lens #D8E8F8 fill, black handle) = detective token; Apple-style yellow emoji faces (😉, 🤔/😏); skull emoji 💀 + faded grey ghost body for the dead; gold crown with a red jewel.
- **Palette:** background #F8F8F8 · line black #000000/#080808 · caption + stamps dark red #B82028 · winner gold ≈ #E0A830 · emoji yellow #F8C830 (est.) · magnifier lens pale blue · end card lavender #F0F0F8 bg, deep purple #4A1FC8-ish swoosh (est.).
- **Lighting / texture:** flat; slight paper-white, no shadow, no grain.
- **App UI:** only on the end card: an iPhone mockup (black bezel, Dynamic Island, 20:30 status bar) showing the real app home screen (search bar, Trending / For You / Recents chips, "Card — President — A tense race to be the first out and become the president — 3–7 Players · 15–30 Minutes · Deck Of Cards" card, a yellow "Guessing" card below), bottom tab bar PLAY / FIND / ADD / YOU. Phone sits left, overlapping a purple circle; logo (purple die with "What's That Game" lettering) top-right.

## 8. Layers

| Scene | Foreground | Middle ground | Background | Function |
|---|---|---|---|---|
| Rules (0–7.5, 12–51) | Caption block (top 10–42 %); stamps (DEAD!/WHO?/WRONG!/CAUGHT!), emoji bubbles, dashed wink arc, arrows | Table circle + 8 players + cards + magnifier | flat #F8F8F8 | caption = information; bubbles/arcs = motion & cause→effect; stamps = punchline/emotion; table = stable map so the eye never re-orients |
| Title (7.5–12) | Handwritten words writing on | — | flat white | series branding, "pause" between cold open and tutorial |
| End card (51–53) | Store badges, "Follow us" pill | phone mockup + logo | lavender with purple circle swoosh, sparkle stars | conversion + brand |

## 9. Sound

- **Music:** none. Measured: RMS per 0.5 s drops to −92 dB at 12.0 s, −79 dB at 29.0 s, −70 dB at 50.0 s and −120 dB at the end — true silence between VO lines, which a music bed would fill. librosa's "99 bpm" tempo estimate is speech rhythm, not music.
- **VO:** male, ~127 Hz median pitch, calm, friendly, slightly playful "teacher" tone; ≈3.05 words/s while talking; neutral/British-leaning (est.). The cold-open audio (0–5.8 s) is reused verbatim at 28.7–35.2 s.
- **SFX (est., from non-speech loudness bumps and visuals):** 1.5 s pop (😉 bubble); ~4.0–4.5 s small pops for count bubbles; **6.0–7.0 s death sting / stamp thud** (RMS −16…−23 dB with no speech); 8.0–12.0 s marker-scribble sounds under the handwriting (est.); 14.0 s stamp ("WHO?"); 18–20 s card slides; 24–26 s card shuffle/flick; 28 s card flip; 35.5–37 s death sting (RMS −16/−24/−24/−20 dB, no speech); 40.5 s "WRONG!" buzzer-ish stamp (est.); 42.5–44 s death sting (−24/−20/−33 dB); 48 s "CAUGHT!" stamp; 49.5 s winner chime (est.).
- **Mix:** VO peaks around −13…−15 dBFS RMS per 0.5 s; SFX in gaps at −16…−26 dB, i.e. SFX sit at about VO level because they never overlap speech.

## 10. Emotional arc

| Time | Viewer should feel | Caused by |
|---|---|---|
| 0–3 s | Intrigue + dark amusement | "kills people by winking" + 😉 |
| 3–7.5 s | Laugh / imagining a friend dying dramatically | "die dramatically!", count bubbles, DEAD! stamp |
| 7.5–12 s | Recognition: "it's a series, there are more" + calm | handwritten title, "Part 19" |
| 12–17 s | Purpose: I'm the detective | "Your mission is to catch the killer", WHO? stamp |
| 17–29 s | Easy competence: "I have a deck of cards, I can do this" | step-by-step card setup, ace highlight |
| 29–37 s | Payoff of the hook (now understood in context) | repeat of the wink kill |
| 37–44 s | Suspense + stakes | magnifier searching, WRONG!, killing continues |
| 44–47 s | Dread / villain wins | DEAD! cascade, murderer's crown thought |
| 47–51 s | Triumph | CAUGHT!, crown on detective, "THE WINNER!" |
| 51–53 s | Mild call to action | end card |

## 11. How the game is described and taught

Order: **hook rule (kill mechanic) → title (series + game name) → goal ("Your mission is to catch the killer") → role setup (detective) → card setup (one card per non-detective, exactly one ace) → secret draw → role reveal (ace = murderer) → kill mechanic again (now in context) → detective action (watch, guess) → fail state (wrong guess, killing continues) → lose condition (everyone dies) → win condition (catch them first) → CTA.**
- Shown vs said: everything said is also written; everything written is also drawn (cards, ace box, arcs, stamps). Triple redundancy.
- A cold viewer understands the core loop by **5.8 s** (kill by wink + die after 3) and the full game by ~46.6 s.
- Left out (and the comments ask about it): the detective's guessing rules (how many guesses, what if he says every name — "How many times can u guess, can't u just say everyone's name"), why others don't just catch the wink ("Wouldn't you just see them winking" — 11,022 likes), whether non-detectives also hunt. These gaps generate comments.

## 12. Retention and loop devices

- **Cold open from the middle (0–7.5 s)** = the best, funniest rule first, then the title. The viewer is promised "how does this game work?" — an open loop closed at 28.7 s when the same lines return in context.
- **Re-hooks:** 7.5 s (pattern interrupt: full-screen handwriting on blank white), 14 s (WHO? stamp), 28 s (ace reveal/sly face), 35.5 s (death), 40 s (WRONG!), 44.5 s (death cascade), 48 s (CAUGHT!). Something stamps or dies roughly every 4–7 s.
- **Dramatic irony:** the viewer knows the top player is the murderer (28 s) while the detective searches.
- **Series device:** "Part 19" signals a backlog → profile visits / follows.
- **Ending:** static end card, no loop seam (last frame ≠ first frame), but the end card is short (2.2 s).
- **Density:** 15 rule sentences in 53 s; each caption holds 2–4.5 s — very readable.

## 13. CTA and end card

- **Spoken:** "Find this game and more in our app." (50.72–52.94)
- **Shown (51.0–53.2 s):** phone mockup with real app home, logo, "The app for learning and discovering games", App Store + Google Play badges, "Follow us for more games" pill. Purple wipe-in transition at 50.5 s.
- **Caption CTA:** "Download now - 🔗 in bio 💜".

## 14. Caption, hashtags, pinned comment

> New games to play with friends part 19!
>
> Download now - 🔗 in bio 💜

No hashtags. No pinned comment visible in the API top-45 (the account sometimes comments on its own posts, e.g. on Part 3).

## 15. What the comments reveal

Top comments (IG API, 45 loaded of 1,017, sorted by likes):
- 15,779 — "I played this, but everyone had a card, including the detective. The detective was the King and the killer was the Ace. That way, nobody knew who was who, making it more challenging and fun!"
- 11,022 — "Wouldn't you just see them winking"
- 1,242 — "See I couldn't play this because I would have forgot what the winking meant and wink back because I'd think they flirting with me😭"
- 322 — "We call that game "mafia""
- 219 — "What if you wink to the detective"
- 197 — "Our version requires 2 witnesses and if one is wrong, both "swim with the fishes". And yes.. it's way more fun if people are over dramatic for their death scene"
- 187 — "so what if i dont see the killer's wink? like if im innocent im just staring right into the ground, now i cannot be killed"
- 150 — "Me watching this reel knowing damn well I have one friend"
- 80 — "But this means that only 2 people of a large group are only interacting…"
- 64 — "Bro just describing theater games we play wink murder once a week"
- 58 — "In my country its called mafia…"
- 36 — "A - killer - winks to kill K - detective… Q - kissing queen - sends kisses to the victims to revive them"
- 18 — "This is literally my childhood game"; 9 — "New games? 😂 been playing this like 20 years"

**Themes:** (1) **house-rule one-upmanship** ("my version…", king/queen/nurse/"la puta" variants) — the #1 comment is a variant; (2) loophole questions ("wouldn't you see them", "what if I don't look", "what if you wink at the detective") — rules gaps drive replies; (3) nostalgia/"not new" ("childhood game", "we call it mafia"); (4) relatable self-deprecation ("I have one friend", winking tic); (5) almost **no "app name?"** comments — the end card + series name do that job, and the content is about the game, not the app.

## 16. Why it worked

- **Numbers:** 86.6× the account median, 96× followers, and an extraordinary **364.6K shares (4.0 % of plays)** — shares exceed likes. This is "send to the group chat for Saturday" content. The account's other winners have the same profile (Part 3: 209K shares on 7.8M; Part 13: 178K on 2.8M).
- **Game choice:** Wink Murder is universally known *somewhere* but under many names → the reel triggers "we call it Mafia"/"my version" comments (1,017, the account's highest) and nostalgia, while being new to many. It is also the most *performative* game of the series ("die dramatically") — imaginable with your friends.
- **Cold open on the funniest rule** (kill by winking) beats starting with set-up — the comparison is Part 18 (DhIfWjCzBtX, 1.42M, opens on set-up of "Sevens") and Part 12 (Df-MQ8RR1Lk, 219K).
- **Readable at a glance:** one diagram, one red sentence, one action at a time, no music, VO = caption. Works sound-off and sound-on.
- **Series trust:** by Part 19 the account had ~94K followers primed by several million-view parts; the algorithm had a proven template.
- **Low effort for the viewer:** only needs a deck of cards — friction-free to try tonight.

## 17. What it would take to reproduce it

- **Assets:** 8 doodle players (one SVG drawn once, hair variants), table circle, card backs/faces (free SVG decks), magnifier, emoji (use our own drawn emoji or Twemoji — CC-BY), stamp graphics (DEAD!/WRONG!/CAUGHT!), crown. All drawable in SVG; ChatGPT images could produce a doodle sheet, but vector-in-code is cleaner.
- **Animation:** Remotion 4 — static diagram + spring pop-ins, SVG stroke-dashoffset for arcs/handwriting (handwritten title can use a free handwriting font such as "Gochi Hand"/"Patrick Hand" with a mask write-on), card flip via scaleX. Zero camera work. Fully free.
- **Voice:** Kokoro TTS male voice (am_michael / bm_george for British) at ~3 words/s, one sentence per caption, 0.5–2 s gaps on death beats. Reuse the hook audio file in the middle.
- **Music:** none required (the account proves no music works). SFX from our library: pop, stamp thud, card shuffle/flip, marker scribble, sting, winner chime.
- **Text:** Oswald Bold caps #B82028 at 3.8 % cap height, top-centred, max 3 lines; swap per sentence.
- **Timing:** 7.5 s cold open → 4.5 s title → ~38 s rules → 2.5 s end card ≈ 53 s.
- **Nothing paid, no filming.** One evening of Remotion work for the first template; later episodes are a JSON script.

## 18. Underdog fit (first thoughts)

- **Mechanic map:** the format teaches a game round in a top-down diagram — Underdog's round is perfect for it: two players at the table "face off" (dashed line between them), every other player places a bet token in front of themselves (cards → bet chips/phones), a caption "ONLY 2 OF 8 BACKED HER… SHE'S THE UNDERDOG" stamps "UNDERDOG ×3" on the backers, the doubters' "DRINK 3 SIPS" stamps (Party mode) or "−points" (family). Final round "×2 → ×6" is a natural "Part N" climax stamp.
- **Cold open translation:** "If only a third of the room backs you… and you win… everyone who backed you gets TRIPLE." spoken over the stamp moment, then title "Party games to play with friends · Part 1 · Underdog".
- **Difference:** WTG teaches free, appless games; Underdog needs the app (one phone hosts, friends join from a browser). The diagram should show a phone in the table centre and the "join from browser" step as one sentence, never "no download".
- **Caveat:** WTG's virality leans on "classic game you half-remember" nostalgia + "we call it X" comments; Underdog is new, so the hook must come from the mechanic itself (the ×3 underdog swing) — the same "rule as cold open" device.
- **Scores:** replicability for a small new account **5/5** (pure code, no filming, free voice); game fit **4/5** (format fits Underdog's round structure perfectly; loses the "classic game" nostalgia and the deck-of-cards zero-friction promise).
