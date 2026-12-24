# Picoboom · TikTok · "how to play: COLOR HUNT" photo carousel (720K). Full analysis — PARTIAL (photo post: only the cover slide and the audio could be retrieved)

**Data limits:** this is a TikTok **photo-mode carousel**, not a video. yt-dlp returns only the soundtrack (164 s MP3) and the cover image; the other slides are not in the public HTML/embed responses, and the logged-in browser could not be used in this run (browser tab cap reached). Everything about slides 2–n below is marked (est.) and inferred from the caption, the cover's "how to play:" title + arrow, the comments, and Picoboom's Color Hunt mode as shown in the Instagram analyses (`ig_picoboom.app_Dc0H9fBRR9z.md`). Re-open https://www.tiktok.com/@picoboom.app/photo/7680506882070547714 in a logged-in browser to complete §4–§6.

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @picoboom.app (Picoboom \| Vanilla App), TikTok; median 1,011 views | selection.json |
| Platform | TikTok (photo carousel) | info.json (audio-only format, photomode cover URL) |
| URL | https://www.tiktok.com/@picoboom.app/video/7680506882070547714 | |
| App | Picoboom — mode **Color Hunt** | cover |
| Date | 1 Sep 2026 (timestamp 1788257367) — 1–2 days before the Angel Gang Color Hunt reels exploded on Instagram (2–7 Sep) | yt-dlp |
| Length | soundtrack 164.18 s (carousel; viewing time is user-controlled) | probe |
| Views | **720,000** | selection.json / yt-dlp |
| Likes | 10,100 | yt-dlp |
| Comments | 215 | yt-dlp |
| Shares | 1,736 | yt-dlp |
| Saves | **5,949** (0.83 % of views — the highest save rate in Picoboom's TikTok top 3; saves > half of likes) | yt-dlp |
| Views ÷ median | **712.2×** — Picoboom's #1 TikTok | selection.json |
| Engagement rate | (10,100 + 215 + 1,736) / 720,000 = **1.67 %**; with saves 2.5 % | computed |
| Music | "sonido original – electronico22": continuous electronic track, tempo est. 125 bpm, flat loudness (−16…−19 dB per 0.5 s for 164 s), no speech (Whisper output is only hallucinated "Thank you.") | yt-dlp, audio_stats |
| Language | English text | cover, caption |
| Caption | "Can you find the closest color match before time runs out? 🎨📸 #picoboom #colorhunt" | yt-dlp |

## 2. One-line summary + format family

A **"how to play:" instructional photo carousel** for Picoboom's Color Hunt mode: slide 1 (cover) is a bold black card with the white words "how to play:", the Color Hunt mascot (a yellow spiky flame-like character with a black bandit mask, holding a blue swatch card and a green lamp), the "COLOR HUNT" logo and the "PICO BOOM" wordmark, plus a thin white arrow → inviting a swipe; the following slides (est.) explain the rules step by step (a colour is drawn, everyone has limited time to find the closest real-world object, photograph it, the app scores the match, closest wins). The caption turns it into a challenge question.
**Format family:** TikTok photo carousel / "how to play" instructional slides (save-bait), brand mascot cover, no VO, background electronic track.

## 3. The hook (cover slide = the "first 3 s")

- **Text:** "how to play:" — white, lowercase, heavy geometric sans (Inter/SF Pro Display Bold style), top-left, x ≈ 10 %, y ≈ 12–20 % of the 1080×1440 slide, cap height ≈ 5 % of slide height. Colour #FEFEFE on pure black #000000 (sampled).
- **Image:** centre, the **Color Hunt mascot**: yellow (#FFEB00 est.) spiky blob with a black eye-mask and two white oval eyes, chunky yellow hands holding a **blue (#0065F6 sampled) swatch card** on the left and a **green (#00D006 sampled) table lamp** on the right — i.e. "find an object of this colour". Below: "COLOR" (white, heavy rounded display font with black outline) and "HUNT" (blue #0165F1) stacked, ≈ 9 % of slide height each.
- **Brand:** "PICO / BOOM" white chunky pixel-ish display wordmark bottom-left (y ≈ 82–91 %).
- **Swipe cue:** thin white long arrow "⟶" bottom-right (x ≈ 78–90 %, y ≈ 92 %).
- **Why a thumb stops:** high-contrast black card with a cute, game-like mascot (reads as a mobile game), a clear promise of *instructions* (save for later), and the caption's direct challenge ("Can you find the closest color match before time runs out?"). Photo carousels also get a separate distribution path on TikTok (photo-mode feed) and count every swipe as engagement.

## 4. Full script / voice-over

No VO; soundtrack only (164 s electronic loop). Slide texts 2–n: **not retrieved** (see data limits). Expected content (est., from the IG Color Hunt demos and caption): "1. Spin the wheel to pick a colour" → "2. You have 30 seconds" → "3. Find the closest object and snap it" → "4. The app scores every photo by colour match" → "5. Closest match wins" → "download Picoboom".

## 5. Second-by-second storyboard

Not applicable (carousel). Slide 1 = cover as in §3. Slides 2–n: not retrieved.

## 6. On-screen text spec

| Text | Position (1080×1440) | Size | Style |
|---|---|---|---|
| "how to play:" | x 10–77 %, y 12–20 % | cap ≈ 5 % | white #FEFEFE, lowercase, heavy geometric sans, no stroke |
| "COLOR" | centred, y 58–65 % | cap ≈ 7 % | white, heavy rounded display (Luckiest-Guy/"Lilita One"-like), black outline |
| "HUNT" | centred, y 67–74 % | cap ≈ 7 % | blue #0165F1, same font |
| "PICO / BOOM" | x 10–31 %, y 82–91 % | cap ≈ 4 % | white chunky bitmap-style display |
| "⟶" | x 78–90 %, y 92 % | — | white hairline arrow |

## 7. Design and art style

Flat 2D brand illustration (vector, thick outlines, saturated primaries) on pure black — like a game splash screen. Palette: black #000000, white, yellow #FFEB00 (est.), blue #0065F6, green #00D006. Mascot design: masked "colour thief" character — gives the mode a personality.

## 8. Layers

Cover: FG = text "how to play:" + arrow (instruction + swipe cue); MG = mascot + logo (brand, emotion: playful); BG = flat black (contrast). No depth.

## 9. Sound

"sonido original – electronico22": steady electronic/house loop, est. 125 bpm, no drops (RMS flat −16…−19 dB for 164 s), no voice, no SFX. Chosen for duration (long enough for any swipe speed), not for storytelling.

## 10. Emotional arc

Cover: curiosity/playfulness → slides: understanding (est.) → caption challenge: competitiveness ("can *you* find…?") → comment: share your match (the related TikToks 7683226099718950166 and 7685324147219565846 ask viewers to "find your closest match, share it in the comments").

## 11. How the game is described and taught

As an explicit **step-by-step tutorial** (est.) — the only Picoboom top post that teaches rules in text rather than showing real play. The cover names the mode and its core action visually (mascot holding a colour swatch and a matching object).

## 12. Retention and loop devices

Swipe arrow on the cover; numbered steps (est.) create completion pull; the caption challenge invites comments; carousels can be re-viewed slide by slide (saves 5,949).

## 13. CTA and end card

Not retrieved for the last slide (est.: download prompt). The cover carries the brand ("PICO BOOM") and mode logo.

## 14. Caption, hashtags, pinned comment

"Can you find the closest color match before time runs out? 🎨📸 #picoboom #colorhunt". Pinned: none seen.

## 15. What the comments reveal

TikTok API, top of ~92 fetched (215 total), by likes:
- 23 — "@Rista👾👾:harus bayar pas saya mau mainnya" (Indonesian: "you have to pay when I want to play it")
- 15 — "color hunt game" · 4 — "Color hunt is sooo fun!!" · 4 — "Picoboom" · 3 — "pico boom" · 3 — "pice boom" · 2 — "color hunt game"
- 2 — "Why do I have to pay to get in? How can I access it for free?" · 2 — "where😭😭" · 2 — "bayar ya k" ("it's paid, right?")
- 1 — "bisa Mabar" ("can we play together [online]?") · 1 — "itu suruh bayar 2juta per pemain" ("it asks you to pay 2 million per player" — exaggeration) · 1 — "aku mau coba itu tpi aku di suruh byr dulu😁 jadi aku ga jdi deh" ("I wanted to try it but it told me to pay first, so I didn't")
**Themes:** (1) many people **answer the name question for others** ("color hunt game", "Picoboom") — the mode name is memorable; (2) a strong **paywall backlash**, mostly from Indonesia — people downloaded and hit a paywall (the carousel converts, the pricing loses them); (3) positive play reports ("sooo fun").

## 16. Why it worked

- 712× median, the account's best TikTok; **saves 5,949** and shares 1,736 → utility content people keep for game night.
- Timing: posted at the start of the Color Hunt wave (the creator reels hit 3.8–9.0M on IG within days), so curiosity about "color hunt" was peaking and the carousel answered "how do you play it?".
- Format advantage: TikTok pushes photo carousels in a separate feed and counts swipes; a clean "how to play:" cover sets an instructional expectation.
- The mode itself (find a colour in your room in 30 s) is simple, physical and visual — easy to explain in a few slides.

## 17. What it would take to reproduce it

5–7 slides made in code (Remotion stills or Figma-like SVG export), our own mascot/logo art, a trending sound from TikTok's library. Free. Needs a game mode that can be taught in 5 steps — Underdog's core loop qualifies.

## 18. Underdog fit (first thoughts)

A "how to play: UNDERDOG" carousel is an easy, free test: cover (black, "how to play:", Underdog logo-wheel, arrow) → 1 "Two friends face off" → 2 "Everyone bets on who wins" → 3 "≤33 % of the bets? They're the UNDERDOG" → 4 "Underdog wins = ×3 for them and their backers" → 5 "Doubters drink the multiplier (party mode)" → 6 "Final round ×2 = ×6" → 7 "One phone hosts — friends join from a browser" + store badges. Caption challenge: "Who's the underdog in your group?" Must avoid the paywall backlash (state what's free).
- **Replicability: 5/5.**
- **Game fit: 4/5** (carousels teach, but don't show the emotion; pair with a video).
