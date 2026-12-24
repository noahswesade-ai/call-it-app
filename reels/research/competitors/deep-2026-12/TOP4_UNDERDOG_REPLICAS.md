# TOP 4 competitor winners → Underdog replicas (production specs)

Deep competitor study, Dec 2026. Source data: `competitors.md`, `winners.md`, `selection.json`, `analyses/`, `PATTERNS.md`. Every number below is measured (yt-dlp / IG API / TikTok API) unless marked est.

## How the four were chosen

Each of the 91 analysed videos was scored on the four criteria in the brief. Only videos that score 5/5 on replicability (buildable free in code, no filming) and ≥4/5 on Underdog fit stay in the final round:

| # | Video | Views | × account median | × followers | ER (likes+comments+shares ÷ views) | Shares ÷ views | Saves ÷ views | Proven more than once? | Replicability | Underdog fit |
|---|---|---|---|---|---|---|---|---|---|---|
| **1** | [TT @insight.game 7343980588098981152](https://www.tiktok.com/@insight.game/video/7343980588098981152) "everyone sits in a circle, secret question, coin flip" | **29.3M** | **2,950×** | 490× | 6.7 % | 0.51 % | 1.7 % (500K) | **Yes, five times:** IG re-post 12.2M ([DHdTahUo2IA](https://www.instagram.com/reel/DHdTahUo2IA/), 691×), 3D remake 8.6M ([7564068570724896022](https://www.tiktok.com/@insight.game/video/7564068570724896022), 856×, owner-saved), Polish re-voice 8.5M, 2.6M follow-up | 5/5 | 4/5 |
| **2** | [TT @socialgamebox 7684341951096720673](https://www.tiktok.com/@socialgamebox/video/7684341951096720673) "Nina" Wink Murder, flat 2D | **6.6M** | **1,304×** | 103× | **11.3 %** | 1.77 % | 2.9 % (191K) | **Yes, three times:** live version 8.5M (1,679×), IG "Lena" remake 12.8M ([DeUk1Z5j2Ak](https://www.instagram.com/reel/DeUk1Z5j2Ak/), 2,007×) | 5/5 | 5/5 |
| **3** | [TT @playshotgun.game 7707725597862120726](https://www.tiktok.com/@playshotgun.game/video/7707725597862120726) "In this party game, everyone gets a secret mission" | **950.6K** | **899×** | est. >100× | **15.8 %** | **4.6 %** | **4.4 %** | Seasonal remake ([Dgs0Uc5KQIk](https://www.instagram.com/reel/Dgs0Uc5KQIk/), 132K on IG, the account's #1 there) | 5/5 | 5/5 |
| **4** | [IG @double_it.app Dg70ruIM-dD](https://www.instagram.com/reel/Dg70ruIM-dD/) "Do it or double it", 1-2-4-8 escalation | **983K** | **309×** | **898×** (1.1K followers) | 11.0 % | **6.5 %** (63.8K shares, highest in the study) | n/a (IG) | 3D remake next day 161K ([Dg-K_ZxMs6I](https://www.instagram.com/reel/Dg-K_ZxMs6I/)) | 5/5 | 5/5 |

**Why not the others (closest misses, now #1–#4 of `RANKED_BACKLOG.md`):**
- **NextRound TT 7708823357357329666** (1.0M, 2,020×, ER 11.8 %): a bigger multiple than #3 and #4, but the account's own Instagram twin of every hit underperformed, and its "Who in your group…?" play-along is close to what our type-A reels already test. It is backlog #1.
- **WhoLiked TT 7665833899150380319** (3.7M, 2,382×, ER 19.7 %): needs a real phone filmed in hand plus a trending sound, and its hook is that app's own mechanic (reposts). Fit 2/5 to 3/5.
- **Pocket Party** (11.8M–22.5M): needs 4–6 adults filmed; the account has 492K followers, so its multiples (≤345×) are lower than the four above.
- **headsorhush DfnUBlnMwAq** (307K, 898×) and **padconsole DfPsBNLgruM** (360K, 710×): strong multiples on tiny accounts but lower absolute reach and weaker game fit.

**Why these four work as a set:** two are the biggest outliers in the study (#1, #2) and share one format (narrated circle explainer), but they teach different things: #1 = the secret + the "this will ruin friendships" consequence, #2 = dramatic irony with a named character. #3 is the highest engagement and share rate among big winners and is exactly our "In this party game…" type B. #4 is the closest mechanic to Underdog's (escalating multipliers) and the highest share rate. Together they are four different reels, not four versions of one.

## Rules every spec follows (and the conflicts, stated openly)

- Format, structure, pacing and style copied as closely as possible. **No** competitor footage, characters, logos, brand names, art or music. Competitors are never named in our content. Our cast and props are drawn from scratch in code.
- All characters are adults (18+). Sips only in party content, with plain cups; every reel says it can be **points or sips**. On screen it is always written "×3" / "×6".
- Never "no download". Friends can join from a browser (optional line only).
- One language per reel (these are English; Spanish twins come later as separate reels). VO on every reel.
- Captions inside y 250–1500 of 1920 and off faces. End card keeps both the App Store and Google Play badges (`EndCard` in `src/reels/kit.tsx`).
- Bank challenges are quoted word for word from `call-it-app/src/content/bank.generated.ts` (read only). The ones used here are listed per spec.
- Game facts as briefed: two friends face off, everyone else bets; a player backed by ≤33 % of the votes is the UNDERDOG; an underdog win scores ×3 for them and their believers; in Party mode (18+) the doubters drink the multiplier in sips (or everyone plays for points); the final round is ×2, so an underdog win there is ×6.

**Conflicts between a rule and the winning element (with the closest compliant option):**

| Winning element | Rule it conflicts with | What the specs do |
|---|---|---|
| #1, #2, #3, #4 were all **flat 2D** in their winning versions | Owner rule (23 Dec, Test 35): type-B "In this party game" reels must be a **3D animation** | Build all four in 3D with three.js via @remotion/three (extend `src/reels/Party3D.tsx`), keeping each original's layout, colours, timing and props. Evidence that this costs little: the same Insight script did 29.3M in 2D and 8.6M in 3D (856× median), and Shotgun's same-art flops show the premise, not the art, drove the win. A flat-2D twin of #2 or #4 is an **owner decision** (cheap; same code with an orthographic camera). |
| #4's crescendo ends on **"CHUG!"** | Apple guideline 1.4.3 (PLAN.md): no speed-drinking or "chug" prompts; sips only | The crescendo ends on **"×6!"** instead (final-round underdog). Same rhythm, same slam. |
| #4's twist is "another phone records the dare" | Its top comment (3,790 likes) says the recording "killed it"; also not an Underdog feature | Dropped. Our twist is the final round ×2 → ×6. |
| #1's example lines are insults ("Who is the ugliest person here?") | Underdog has no insult questions; challenges must be real bank prompts | The shock line becomes the boldest real bank prompt ("Text your last ex "hey"…"), which has the same "oh no" effect. |
| Insight/SGB use Montserrat ExtraBold for subtitles | Not in the repo (fonts: Bricolage, Plus Jakarta Sans); adding a font is a download | Use **Plus Jakarta Sans 800** (`public/fonts/jakarta-800.woff2`), the closest heavy geometric sans already on brand. Montserrat (free, OFL) is an owner decision. |
| The originals show only the App Store page | Our rule: both store badges on the end card; real app screens | End card shows both badges; real screens from `public/app-screens/` are fitted to the phone (rule: never drawn). |

**Shared build notes (all four):**
- Remotion 4, 1080×1920, 30 fps. New compositions in `src/reels/` registered in `src/Root.tsx`, reusing `Party3D.tsx` (cast colours, circle seats, camera rig, `AppPhone`, `EndCard`, `Fx`).
- Cast (same colour code as T35B so the series looks consistent): **Leo = orange #FF6B2C** (the cocky favourite), **Maya = green #5FD38A** (the underdog), **Sam = lavender #B58CFF** (the lone believer), doubters **Jordan = yellow #FFC93C**, **Ava = pink #FF4FA3**, **Priya = mint #46D9C8**. Faceless rounded bodies, glowing spherical heads with two white almond eyes (no mouth), like the owner-saved 3D reference, but our own shapes and colours.
- VO: local Kokoro TTS, deep calm male voice (`am_michael`, as used before), target 3.0–3.5 words/s, pauses only at the seams marked "‖". Word timings from local Whisper (mlx_whisper, word timestamps) into a `*_timeline.json` like `t35B3_timeline.json`.
- Subtitles: one word at a time, ALL CAPS, Jakarta 800, white #FFFFFF, soft shadow (0 2px 6px rgba(0,0,0,.45)), no box, no stroke, cap height ≈ 2 % of frame (~38 px), centred at y ≈ 960 unless stated. Hard cut per word on the word onset.
- Prop labels (cards, bubbles, stamps): Bricolage 800, white with a 4 px dark outline (#170530), on rounded cards in brand colours.
- SFX: `public/sounds` (pop, whoosh, coin, reveal, underdog, riser, tick, ding, lose, jackpot, drumroll, fanfare, land) and `public/reelsfx` (crack, boom, buzzer, gulp, swoosh2, thunk, tick2, rimshot, scratch, boing, slosh, splash, clatter, beep_hi/lo). Music: a quiet bed from `public/music` (`party_bed.wav` or `straight_bed.wav`) at −22 to −26 dB, ≈ 12–15 dB under VO; the Insight-style specs can run almost without music.
- Before showing any of these to the owner: run `story/PROOF-CHECK.md` (13 sections) and the reel skill's pre-show QA.
- Nothing in the four specs needs a paid tool or real footage. ChatGPT images are not needed (everything is primitives in three.js).

---

# SPEC 1 — "U1 · Circle of Doubters" (copy of Insight's 29.3M "everyone sits in a circle")

## 1A. What is being copied, and why it won

- **Source:** TT @insight.game 7343980588098981152 (8 Mar 2024, 49.0 s): 29.3M views, 1.8M likes, 10.8K comments, 149.1K shares, 500.4K saves; 2,950× the account median (9,934); the same script did 12.2M on IG a year later and 8.6M as a 3D remake (Oct 2025, 45.8 s), which is the visual we copy (owner-saved; satisfies the 3D rule).
- **Why it won:** the game itself is the hook (a secret, a name said out loud, a coin deciding whether everyone finds out); one shocking example line at ~10 s written in full on a card; total clarity (every rule shown with one prop); a "this will create problems between your friends" close that became the top comment (109,908 likes); a re-hook every ~4 s with cheap transitions; "free on App Store and Play Store" last.
- **How the Underdog copy maps it:** the secret question → the secret bets; "the person named has no idea why" → the underdog has no idea who backed her; the coin flip → the bet reveal (the bar); "he must reveal the question" → "the underdog wins: ×3"; "10 rounds… create problems between your friends" → "the final round is double… ×6… create some drama among friends". Same line count, same order, same seams.

## 1B. Format

- 3D, one continuous scene in a dark void (#1d0740 → #120328 radial, our brand purple instead of the original's grey #242424), no hard cuts except the whip into the phone. Camera: slightly high, behind the circle, ~35° down (as the original).
- Length target **46 s** (original 3D 45.8 s; 2D 49.0 s). 1,380 frames.

## 1C. Voice-over script with timings (target; final timings come from the Kokoro render + Whisper)

"‖" = a 0.3–0.45 s pause, placed at the same seams as the original. **Bold** = emphasis (Kokoro: slow the word slightly; add a 0.1 s pre-pause).

| Time (s) | VO | Mirrors original line |
|---|---|---|
| 0.00–3.80 | In this game, everyone sits in a circle… and **bets** on their friends. | "In this game, everyone sits in a circle, and one player is randomly picked to start." |
| 4.00–6.60 | Two players are randomly picked to face off. | "He receives a question…" |
| 6.80–8.90 | The challenge could be easy… or **brutal**. ‖ | "The question could be nice or nasty." |
| 9.30–14.20 | For example: "Text your last ex 'hey' — whoever gets a reply first wins. Refusing equals loss." | "For example, who is the ugliest person here?" (the shock line) |
| 14.40–16.40 | Or: "Who can hold their breath the longest?" ‖ | "Or who is the funniest person here?" |
| 16.90–20.20 | Then everyone **secretly** bets on their phone: Leo… or Maya. ‖ | "Then he calls out the name of someone in the group." |
| 20.70–25.60 | Almost everyone backs Leo. Maya has no idea who, if anyone, believes in her. | "The person named… has no idea… left wondering why he was chosen." |
| 25.90–27.20 | Then the bets are revealed. ‖ | "A coin is then flipped." |
| 27.60–34.40 | Only one in six backed Maya. That makes her the **underdog**. If she wins, she and her believer score **triple**… and everyone who doubted her drinks it. Three sips — or play for points. **Be prepared.** ‖ | "If the person who called the name loses the toss, he has to reveal the question… dangerous situations, be prepared." |
| 34.80–37.40 | If the favourite wins, nothing special happens, and the game moves on. | "If he wins the toss, the question stays hidden, and the game moves on." |
| 37.70–41.60 | And the final round counts **double**: an upset there is times **six**. This game is sure to create some drama among friends. ‖ | "With 10 rounds, this game is sure to create some drama among friends." |
| 42.00–46.00 | This game is called **Underdog**, and you can download it for free on the App Store and Google Play. | CTA |

≈ 165 words / 46 s ≈ 3.6 words/s (the original's 3.58). If the render runs long, cut "if anyone," and "nothing special happens," first.

Bank prompts used (word for word, `bank.generated.ts`): spicy "Text your last ex \"hey\" — whoever gets a reply first wins. Refusing = loss." and physical "Who can hold their breath the longest?" (The VO reads "=" as "equals".)

## 1D. Second-by-second storyboard

| Time | On screen (3D) | Camera | Transition | Subtitle word(s) / prop text | SFX / audio |
|---|---|---|---|---|---|
| 0.0–0.2 | Empty brand-purple void, the word "IN" | Wide, high (0, 9, 11.5) looking at circle centre | — | IN | VO starts frame 0; `whoosh` |
| 0.2–0.9 | Eight mismatched armchairs fly in from the vanishing point carrying the six named cast members plus two extra friends (sky-blue #4CC9F0 and coral #FF5D5D heads), spinning ~90°, motion-blurred, staggered 0.08 s (orange, green, lavender first), and land in a circle (radius 3.8) with a small bounce | Static | Fly-in + overshoot (POP_SPRING) | THIS · GAME, · EVERYONE | 6× `pop` + `land` on touchdown |
| 0.9–2.2 | All seated; glowing heads bloom on; eyes blink and dart around the circle | Static | — | SITS · CIRCLE… | — |
| 2.2–3.8 | A small gold phone pops into every pair of hands at once; each phone screen glows (a tiny copy of `f1_bet-on-your-friends.png` as texture) | Static | Pop | AND · BETS · FRIENDS. | 6× `tick` (staggered 0.05 s) |
| 3.8–4.6 | A white cursor arrow hops seat to seat (random pick) and lands twice: on Leo, then on Maya | Static | Hops | TWO · PLAYERS | `tick2` per hop |
| 4.6–6.6 | **Leo and Maya jump forward** and scale ×1.6 into the centre facing each other (duel positions from Party3D `DUEL`); pink "A" and cyan "B" rims glow under their chairs; others stay behind, slightly dimmed | Slow push-in to (0, 4.3, 7.4) | Scale pop | RANDOMLY · PICKED · FACE · OFF. | `whoosh` + `boom` (low) |
| 6.6–7.6 | A royal-blue **"CHALLENGE"** 3D card (#3C48FC-like but our cyan #4CC9F0 border) spins in above the duel, settles at y ≈ 18 % (≈ 345 px) | Static | Spin-in, tilt −8° → 0° | CHALLENGE (card) · COULD | `swoosh2` |
| 7.6–8.3 | Mint **"EASY"** card (green #3DDC97) flies in tilted at y ≈ 70 % | Static | Fly-in | BE · EASY… | `pop` |
| 8.3–9.0 | Orange-red **"BRUTAL"** card (#FF5D5D, a faint 😬 ghosted behind) spins in from top at y ≈ 26 % | Static | Spin-in | OR · BRUTAL. | `pop` + `thunk` |
| 9.0–9.4 | Both cards whip off left (motion smear) | Static | Whip-out | FOR | `whoosh` |
| 9.4–14.2 | **The shock card** slides in at y ≈ 33 % (two to three lines, 80 % width): **"Text your last ex "hey" — whoever gets a reply first wins. Refusing = loss."**, white Bricolage 800 on red #FF5D5D, dark outline. Leo leans back smugly; Maya's eyes go wide | Static, tiny 2 % push | Slide-in + settle | EXAMPLE: · TEXT · EX · "HEY" · REPLY · FIRST · WINS. · REFUSING · LOSS. (subtitles move to y ≈ 1200 while the card is up, so they never overlap it) | `scratch` (record-scratch accent on "ex") |
| 14.2–16.4 | Second card slides in under it at y ≈ 52 %: **"Who can hold their breath the longest?"** on mint #3DDC97; then at 16.2 both whip out right | Static | Slide-in → whip-out | OR: · HOLD · BREATH · LONGEST? | `pop`, `whoosh` |
| 16.4–18.0 | The six bettors (Sam, Jordan, Ava, Priya + the two extra friends) raise their phones; each phone shows a "?" | Pull back to (0, 8.8, 11.2) | — | THEN · EVERYONE · SECRETLY · BETS | `tick` ×4 |
| 18.0–20.2 | White comic speech bubbles pop above the duel: **"LEO?"** over Leo (orange text) and **"MAYA?"** over Maya (green text), alternate on the VO | Static | Pops | ON · PHONE: · LEO… · OR · MAYA. | `pop` ×2 |
| 20.2–23.2 | Thin dashed gold lines draw from each bettor's phone to who they back: Jordan, Ava, Priya and the two extra friends → Leo; **Sam's line stays hidden** (his phone faces away). Leo puffs up (scale 1.05) | Static | Line draw | ALMOST · EVERYONE · BACKS · LEO. | `tick2` per line |
| 23.2–25.6 | **White 3D "?.?" marks bob beside Maya's head**; her eyes look left and right (she has no idea who believes in her) | Static, slow 3 % push to Maya | Pop | MAYA · HAS · IDEA · WHO, · BELIEVES · HER. | `boing` (soft) |
| 25.6–26.0 | A gold **lightning crack** flashes diagonally across the frame (same beat as the original's coin) | Frame flash | Flash | THEN | `crack` |
| 26.0–27.4 | A **bet bar** (BetBar component, 3D-floating card at y ≈ 22 %) fills: pink "LEO 83 %" | cyan "MAYA 17 %" (8 seats = 2 duellists + 6 bettors; 5 → Leo, Sam → Maya = 1 of 6 = 17 %) | Static | Bar fill | BETS · REVEALED. | `drumroll` (short, 1.2 s) |
| 27.4–29.6 | **"UNDERDOG"** stamp slams onto Maya (gold #FFC23D card, Bricolage 800, tilted −6°), UnderdogBurst rays behind her; Sam turns his phone round: it shows MAYA | Push to (2.4, 3.4, 5.6) on Maya | Stamp + burst | ONLY · ONE · SIX · BACKED · MAYA. · UNDERDOG. | `underdog` |
| 29.6–31.0 | Maya wins (a quick abstract win beat: a green "WIN" ring pulses under her chair, Leo's head glow dims) — then a huge gold **"×3"** pops between Maya and Sam, both glow gold | Static | Pop | IF · SHE · WINS · BELIEVER · TRIPLE… | `jackpot` |
| 31.0–33.0 | The doubters (Jordan, Ava, Priya + the two back-row friends) each get a plain white cup; a small **"3 SIPS"** tag (white card, dark text) pops above each; their eyes narrow. A second tag line under the ×3: "or play for points" (small, Jakarta 700, y ≈ 1120) | Pull back | Pops | DOUBTED · DRINKS · IT. · THREE · SIPS · POINTS. | `gulp` ×3 staggered |
| 33.0–34.4 | White jagged comic burst **"@!#?"** pops between the doubters; then the **whole frame blur-shakes** vertically and every doubter's eyes narrow to slits ("be prepared" sting) | Shake 0.3 s | Pop + blur hit | BE · PREPARED. | `pop` + `boom` |
| 34.4–37.4 | Calm wide again; a ghost replay: Leo glows, a grey "×1" floats up and fades, the cards fly away | Wide | Fly-through | IF · FAVOURITE · WINS, · NOTHING · SPECIAL · MOVES · ON. | `whoosh` |
| 37.4–38.6 | **3D extruded text "ROUND 5 → FINAL ROUND"** rolls like a slot counter at centre, arched, then **"×2"** clicks in beside it | Static | Counter roll | FINAL · ROUND · DOUBLE: | `wheelticks` (0.8 s) + `ding` |
| 38.6–39.8 | "×2" and "×3" collide and merge into a huge gold **"×6"** with the burst | Static | Merge + slam | UPSET · TIMES · SIX. | `riser` → `boom` |
| 39.8–41.6 | Wide circle; all eight heads flicker suspiciously at each other (eyes dart) | Static | — | GAME · DRAMA · AMONG · FRIENDS. | — |
| 41.6–42.1 | Whip blur into a phone | Whip | Blur | FRIENDS. | `whoosh` |
| 42.1–44.6 | A real-screen phone (`AppPhone` with **`f2_the-upset.png`**, then at 43.4 crossfade to **`f1_bet-on-your-friends.png`**) floats on the purple void, ~70 % frame height, centred | Static | — | GAME · CALLED · UNDERDOG, · DOWNLOAD · FREE | `pop` |
| 44.6–46.0 | `EndCard`: Underdog logo, "Back the underdog. Win ×3.", App Store + Google Play badges | Static | Crossfade 6 frames | APP · STORE · GOOGLE · PLAY. | `fanfare` (soft tail) |

## 1E. On-screen text inventory

| Text | In–out (s) | Position (px on 1080×1920) | Font / size | Colour | Animation |
|---|---|---|---|---|---|
| One-word subtitles (every spoken content word) | 0.0–46.0 | centred x, y 960 (moves to y 1200 while a card is at y 30–55 %) | Jakarta 800, ALL CAPS, cap ≈ 38 px | #FFFFFF, soft shadow | hard cut per word |
| CHALLENGE | 6.6–9.0 | y 345, 70 % width | Bricolage 800, 64 px | white on #2A8FB3 card, #4CC9F0 3 px border | spin-in |
| EASY | 7.6–9.0 | y 1345 | Bricolage 800, 72 px | white on #3DDC97 | fly-in |
| BRUTAL | 8.3–9.0 | y 500 | Bricolage 800, 72 px | white on #FF5D5D | spin-in |
| Text your last ex "hey" — whoever gets a reply first wins. Refusing = loss. | 9.4–16.2 | y 520–760, 80 % width | Bricolage 800, 54 px, sentence case | white on #FF5D5D, #170530 4 px outline | slide-in |
| Who can hold their breath the longest? | 14.2–16.2 | y 900–1040 | Bricolage 800, 54 px | white on #3DDC97 | slide-in |
| LEO? / MAYA? | 18.0–20.2 | above each duellist's head (y ≈ 600) | Bricolage 800, 60 px | #FF6B2C / #5FD38A on white bubble, black outline | pop |
| ?.? | 23.2–25.6 | beside Maya's head | 3D extruded | white, black outline | bob |
| LEO 83 % · MAYA 17 % | 26.0–29.6 | bet bar at y 420 | Jakarta 800, 48 px | pink #FF5C7A / cyan #4CC9F0 halves | fill |
| UNDERDOG | 27.4–31.0 | on Maya, y ≈ 760 | Bricolage 800, 96 px | #170530 on gold #FFC23D, tilted −6° | stamp |
| ×3 | 29.6–33.0 | between Maya and Sam, y ≈ 640 | Bricolage 800, 200 px | gold #FFC23D, #C98A12 lip | pop |
| 3 SIPS (×5) | 31.0–33.0 | above each doubter | Jakarta 800, 34 px | #170530 on white tag | pop |
| or play for points | 31.0–33.0 | y 1120 | Jakarta 700, 40 px | #cbb8ea | fade |
| @!#? | 33.0–34.4 | y ≈ 1050 | 3D extruded | white burst, black outline | pop |
| FINAL ROUND · ×2 | 37.4–38.6 | centre, arched, y 860 | 3D extruded Bricolage | white / gold | counter roll |
| ×6 | 38.6–41.6 | centre y 860 | Bricolage 800, 260 px | gold with burst | merge + slam |
| End card | 44.6–46.0 | per `EndCard` | brand | brand | crossfade |

Max on screen at once: 1 subtitle word + 1 card (never 2 subtitle lines).

## 1F. Art direction per element

- **Background:** radial gradient #2A0B4E centre → #120328 edges, faint floor shadow ellipses under each chair only (no floor texture), like the reference's void.
- **Characters:** pear-shaped near-black bodies (#0d0618, slight purple tint), spherical glowing heads (emissive in the cast colour, bloom radius ≈ 0.4 × head), two white almond eyes with black pupils; eyes animate (dart, narrow, widen). No mouths, no arms visible.
- **Chairs:** one mismatched cartoon armchair per person (teal, mustard, sky blue, mint, coral, orange), soft ambient occlusion. A "friend's living room" without a room.
- **Lighting:** soft top key, emissive heads as the main light, gentle bloom (three.js UnrealBloom or a cheap additive halo sprite if bloom is too slow to render).
- **Layers:** FG = subtitle word + cards/bubbles/stamps (information and emotion); MG = cast in chairs (story); BG = void (contrast).

## 1G. Sound

- Music: none or `straight_bed.wav` at −28 dB (the reference is almost dry).
- VO: Kokoro `am_michael`, speed ≈ 0.95, gain so VO RMS ≈ −16 dB; SFX −6 to −10 dB under VO.
- SFX cue list as in 1D (frame-exact via `Fx` in kit.tsx).

## 1H. Emotional arc

Curiosity (seats fly in) → "oh no" (the ex card) → complicity (secret bets, Maya doesn't know) → suspense (crack, bar) → thrill (UNDERDOG, ×3) → schadenfreude (doubters' sips, @!#?) → escalation (×2 → ×6) → mischief ("drama among friends") → want (real app, free).

## 1I. Caption, hashtags, pinned comment

- **Caption:** "The game that turns your friends against you… or not 😈 Underdog, free on iPhone and Android ✅"
- **Hashtags:** #partygame #gamenight #friends #pregame #underdog
- **Pinned comment (ours):** "Would you back the favourite… or the underdog? 👀 (Points or sips — your call. Friends can join from a browser.)"

## 1J. Real app screens

`f1_bet-on-your-friends.png` (as tiny phone textures at 2.2 s and in the end phone), `f2_the-upset.png` (end phone). Optional: `f8_champion.png` instead of f1 if the proof-check finds f1 too small to read.

## 1K. How to build it free

1. Write the VO text above into the Kokoro script → `public/vo/u1.wav`; run mlx_whisper with word timestamps → `src/reels/u1_timeline.json` (same shape as `t35B3_timeline.json`).
2. Copy `Party3D.tsx` to `CircleOfDoubters3D.tsx`; widen the circle to 8 seats; add the fly-in (scale 0 → 1 + rotation, blur via a stretched duplicate mesh or a 2-frame trail), the cards (planes with a canvas texture), bubbles, bet bar, stamps; drive everything from the timeline's word onsets.
3. Render with `scripts/render.mjs`; make a contact sheet; run the proof-check.
Paid tools or footage needed: **none**.

---

# SPEC 2 — "U2 · Here, it's Sam" (copy of Social Gamebox's 6.6M "Nina" Wink Murder)

## 2A. What is being copied, and why it won

- **Source:** TT @socialgamebox 7684341951096720673 (11 Sep 2026, 33.95 s): 6.6M views, 625.2K likes, 2,064 comments, 117K shares, 191.3K saves; 1,304× median (5,062); ER 11.3 %. The same game script won live (8.5M, 1,679×) and as a longer cartoon on IG (12.8M, 2,007×).
- **Why it won:** a calm, silent-circle setup; three short suspense beats ("Most are innocent. ‖ One is the murderer. ‖ Here, it's Nina."); **dramatic irony with a named character**; rules in second person ("if she winks at **you**… **you're** dead"); the win shown in 3 s and the funny **wrong-accusation** case with WTF?!, skulls and a swearing bubble; 34 s with an event every ~0.5 s; the gaze-line web between two icons produced the top comment ("Im definitely shipping them", 93,183 likes).
- **How the Underdog copy maps it:** "Everyone sits in a circle, in total silence." → same; "Each player secretly sees a role" → "each player secretly bets on their phone"; "Most are innocent. One is the murderer. Here, it's Nina." → "Most back the favourite. One backs the underdog. Here, it's Sam."; the eye-contact rule → the bank challenge is an eye-contact stare-down; the wink kill → the first laugh loses; "raise your arm… same person and it's the murderer? The innocents win" → "Maya holds… under a third backed her? She's the UNDERDOG: ×3"; "Wrong person, both of you are out" → "Everyone who doubted her drinks it (or loses the points)".

## 2B. Format

3D (owner rule) built to look like the original's flat layout: a high, almost top-down camera on a ring of 8 seats + a sofa, our purple void instead of peach, pictogram-simple characters. Length **34 s** (1,020 frames). Calmest pacing of the four.

## 2C. Voice-over script with timings

| Time (s) | VO |
|---|---|
| 0.00–2.50 | Everyone sits in a circle, in total silence. |
| 2.80–5.40 | Each player secretly bets on their phone… on their friends. |
| 5.80–6.80 | Most back the favourite. ‖ |
| 7.20–8.40 | One backs the underdog. ‖ |
| 8.80–9.80 | Here, it's **Sam**. ‖ |
| 10.20–13.80 | The challenge: "Hold eye contact with the other challenger as seductively as possible — first to laugh loses." |
| 14.00–15.00 | Leo against Maya. |
| 15.20–18.40 | If **you** backed Leo… and Maya cracks first… you're safe. |
| 18.60–19.20 | But Maya doesn't crack. |
| 19.50–22.00 | Leo laughs. ‖ Maya wins. |
| 22.20–25.20 | Only one in six backed her. Under a third. She's the **underdog**. |
| 25.50–27.30 | Maya and Sam score **triple**. |
| 27.50–31.00 | Everyone else? ‖ They drink it. Three sips each — or lose the points. |
| 31.20–34.00 | Play Underdog, free on the App Store and Google Play. |

≈ 100 words / 34 s ≈ 3.0 words/s (original 3.04). Bank prompt used word for word: spicy "Hold eye contact with the other challenger as seductively as possible — first to laugh loses."

## 2D. Second-by-second storyboard

| Time | On screen | Camera | Transition | Subtitle / prop | SFX |
|---|---|---|---|---|---|
| 0.0–0.5 | Empty ring: 7 armchairs + a sofa at top left, line-art-simple low-poly furniture, white outlines (toon edge shader) on the purple void | High, near top-down (0, 19, 1.5) → (0, 12, 6) over the whole video | — | EVERYONE | VO frame 0 |
| 0.5–1.0 | Eight cast members fly in from above with motion blur, slight overshoot, land in seats (two on the sofa) | Static | Drop-in | SITS · CIRCLE, | `whoosh` + 8× `pop` |
| 1.0–2.5 | Seated; a 🤫 3D emoji-style prop (a finger-to-lips glyph drawn by us, not an Apple emoji) pops above the top seat at 1.9 s | Static | Pop | TOTAL · SILENCE. | `pop` |
| 2.5–3.4 | 🤫 stays; heads glow on | Static | — | EACH · PLAYER | — |
| 3.4–4.0 | Small phones pop into every pair of hands at once (8) | Static | Pop | SECRETLY · BETS | 8× `tick` (fast) |
| 4.0–5.6 | Phones glow (texture: `f1_bet-on-your-friends.png`) | Static | — | PHONE… · FRIENDS. | — |
| 5.6–7.0 | Purple rounded label **"FAVOURITE"** (#3a1466 card, white Bricolage 800) pops above the ring at y ≈ 460 | Static | Label pop | MOST · BACK · FAVOURITE. | `pop` |
| 7.0–8.6 | Label text swaps to **"UNDERDOG"** (gold card) | Static | Text flip | ONE · BACKS · UNDERDOG. | `thunk` |
| 8.6–9.0 | **Zoom to Sam (lavender) from behind**; others fade to 40 %; a gold arrow flies in from top-left pointing at him | Fast push-in | Zoom + arrow | HERE, | `whoosh` |
| 9.0–10.2 | Sam's phone screen, readable: a real crop of `f1_bet-on-your-friends.png` with **MAYA** selected; a lavender speech bubble **"SAM !!"** swings in | Static | Bubble pop | IT'S · SAM. | `reveal` (sting) |
| 10.2–10.6 | Pull back out to the ring; a tiny "SAM" name tag stays under him | Pull-out | Zoom | THE | `whoosh` |
| 10.6–13.8 | Leo and Maya slide to two chairs facing each other in the middle of the ring. The bank card **"Hold eye contact with the other challenger as seductively as possible — first to laugh loses."** rises at y ≈ 330–560 (pink #FF5C7A card). A dashed white gaze line draws between Leo's and Maya's eyes and stays | Static | Slide + card rise + line draw | CHALLENGE: · HOLD · EYE · CONTACT · SEDUCTIVELY · FIRST · LAUGH · LOSES. (subtitles at y 1200 while the card is up) | `swoosh2`, `tick2` |
| 13.8–15.0 | Card drops away; pink "A" ring under Leo, cyan "B" ring under Maya; name tags LEO / MAYA | Static | — | LEO · AGAINST · MAYA. | `pop` ×2 |
| 15.0–16.6 | Gold arrows draw from the five doubters (Jordan, Ava, Priya and the two extra friends) to Leo — **you** are one of them (the camera dips slightly to a doubter's eye line) | Small move | Arrow draw | IF · YOU · BACKED · LEO… | `tick2` ×5 |
| 16.6–18.4 | Maya's eyes wobble (she might crack); a "2s" pill pulses beside her | Static | Pulse | MAYA · CRACKS · FIRST… · YOU'RE · SAFE. | `tick` ×2 |
| 18.4–19.4 | Maya's eyes go steady (narrow, confident); the "2s" pill pops away | Static | — | BUT · MAYA · DOESN'T · CRACK. | `freeze` |
| 19.4–20.6 | Leo's head shakes; a 😂-style laugh glyph (ours) bursts above him; his glow dims to grey | Static | Pop + colour swap | LEO · LAUGHS. | `rimshot` |
| 20.6–22.0 | Green tilted **"MAYA WINS"** title (Bricolage 800, #3DDC97 with dark outline) pops lower right at y ≈ 1300 | Static | Title pop | MAYA · WINS. | `ding` |
| 22.0–23.2 | The bet bar pops at y ≈ 430: LEO 83 % | MAYA 17 % | Static | Bar fill | ONLY · ONE · SIX · BACKED | `drumroll` (1 s) |
| 23.2–25.2 | A cyan **"≤ 33 %"** tag clicks next to Maya's 17 %, then the gold **"UNDERDOG"** stamp slams on Maya with burst rays | Push to Maya | Stamp | UNDER · THIRD. · SHE'S · UNDERDOG. | `underdog` |
| 25.2–27.3 | Gold **"×3"** pops; Maya and Sam both glow gold; Sam's "SAM" tag turns gold; confetti (Confetti component) | Static | Pop | MAYA · SAM · SCORE · TRIPLE. | `jackpot` |
| 27.3–28.4 | The 5 doubters' arrows turn red; a white speech bubble **"WTF?!"** over Leo; a "#!&%" swearing thought bubble at Sam (he's smug) | Static | Colour swap + pops | EVERYONE · ELSE? | `buzzer` |
| 28.4–31.0 | Each doubter gets a plain white cup and a "3 SIPS" tag; their heads tint grey; a small line under the ring: "or lose the points" | Pull back | Pops | THEY · DRINK · IT. · THREE · SIPS · LOSE · POINTS. | `gulp` ×3 |
| 31.0–31.5 | A ⏩-style "next round" glyph (ours) at the bottom; one chair spins | Static | — | PLAY | — |
| 31.5–32.0 | Phone with **`f2_the-upset.png`** flips in (3D card flip, rotateY) | — | Flip-in | UNDERDOG, | `whoosh` |
| 32.0–34.0 | `EndCard` with both badges (phone shrinks into it) | Static | Crossfade | FREE · APP · STORE · GOOGLE · PLAY. | soft `fanfare` |

## 2E. On-screen text inventory

| Text | In–out (s) | Position | Font / size | Colour | Animation |
|---|---|---|---|---|---|
| One-word subtitles | 0–34 | inside the ring, y 960 (y 1200 during the challenge card) | Jakarta 800 caps, cap 38 px | white, soft shadow | hard cut |
| 🤫-style glyph | 1.9–3.5 | above top seat | our vector | — | pop |
| FAVOURITE → UNDERDOG | 5.6–8.6 | y 460 | Bricolage 800, 64 px | white on #3a1466 / #170530 on gold | pop / flip |
| SAM !! | 9.0–10.6 | over Sam | Bricolage 800, 72 px | white on lavender #B58CFF bubble | swing-in |
| Hold eye contact with the other challenger as seductively as possible — first to laugh loses. | 10.6–13.8 | y 330–560, 82 % width | Bricolage 800, 50 px | white on #FF5C7A, #170530 outline | rise |
| LEO / MAYA / SAM tags | 13.8–31 | under each character | Jakarta 800, 30 px | cast colours | pop |
| 2s | 16.6–18.4 | beside Maya | Jakarta 800, 34 px | white in black-outlined pill | pulse |
| MAYA WINS | 20.6–22.0 | y 1300 | Bricolage 800, 90 px | #3DDC97, dark outline, tilt −5° | pop |
| LEO 83 % · MAYA 17 % · ≤ 33 % | 22.0–25.2 | y 430 | Jakarta 800, 48 px | pink / cyan | fill / click |
| UNDERDOG | 23.2–27.3 | on Maya | Bricolage 800, 96 px | gold | stamp |
| ×3 | 25.2–28.4 | y 640 | Bricolage 800, 200 px | gold | pop |
| WTF?! · #!&% | 27.3–28.4 | over Leo / at Sam | Bricolage 800, 56 px | black on white bubbles | pop |
| 3 SIPS (×5) · or lose the points | 28.4–31.0 | above doubters / y 1250 | Jakarta 800 34 px / Jakarta 700 40 px | dark on white / #cbb8ea | pop / fade |
| End card | 32.0–34.0 | `EndCard` | brand | brand | — |

## 2F. Art direction

- **Look:** the most "flat" of the four: toon-shaded low-poly furniture with white outline edges, flat-shaded cast (no bloom except on the gold ×3 moments), high camera, so it reads like the original's clean diagram but in our brand purple. Characters are pictogram-simple (round head + shoulder blob), cast-coloured, with eyes only when they matter (Sam at 9 s, the stare-down, the laugh).
- **Gaze line** between Leo and Maya: the element that produced the original's top comment ("shipping them"). Keep it, dashed white, gently pulsing; it is a deliberate "ship" invitation for the comments.
- **Layers:** FG = subtitle, labels, bubbles, stamps; MG = ring of characters; BG = void.

## 2G. Sound

Soft, slow bed (`straight_bed.wav` or `stare_bed_M.wav`, ~80 bpm feel) at −24 dB; VO calm and soft (Kokoro `am_michael`, speed 0.92); SFX list per 2D. The 0.4 s pauses after "favourite.", "underdog.", "Sam." are the suspense build: keep them.

## 2H. Emotional arc

Calm curiosity → suspense (three short beats) → insider thrill ("Here, it's Sam") → tension (stare-down, gaze line) → relief/complicity ("you're safe") → twist (Maya doesn't crack) → satisfaction (UNDERDOG ×3) → comedy (WTF?!, #!&%, doubters' sips) → intent.

## 2I. Caption, hashtags, pinned comment

- **Caption:** "Best party game 👀 Who are you backing?"
- **Hashtags:** #partygame #gamenight #friends #pregame #underdog
- **Pinned comment:** "What if NOBODY backs Maya? 🤔 (Points or sips, free on iPhone and Android)" (a planted rule edge-case question; the original's #3 comment was a rule question with 15,889 likes).

## 2J. Real app screens

`f1_bet-on-your-friends.png` (phones at 3.4 s, Sam's phone crop at 9.0 s), `f2_the-upset.png` (flip-in at 31.5 s). Optional `f4a_betting-on-you.png` for Sam's close-up if it shows a single selected player more clearly.

## 2K. How to build it free

Same pipeline as Spec 1 (Kokoro → Whisper timeline → new `HereItsSam3D.tsx` from `Party3D.tsx`). Toon look: `MeshToonMaterial` + an inverted-hull outline mesh. Paid tools or footage needed: **none**.

---

# SPEC 3 — "U3 · In this party game, everyone bets on their friends" (copy of Shotgun's 950.6K secret-missions explainer)

## 3A. What is being copied, and why it won

- **Source:** TT @playshotgun.game 7707725597862120726 (13 Nov 2026, 34.4 s): 950.6K views, 106.4K likes, 139 comments, 43.9K shares (4.6 %), 41.6K saves (4.4 %); 899× median (1,058); ER 15.8 %. The same team's feature-list videos in identical art did 7.6K–97K.
- **Why it won:** a category-naming opener ("In this party game…") that recruits exactly the right viewer; **one concrete, absurd, repeatable example** ("get Alex to say pineapple" → the top comment is just "pineapple", 4,178 likes); the twist line "But here's the thing: everyone has a mission → every compliment, every question, every high-five… is suspicious → NOBODY TRUSTS ANYBODY."; full-bleed colour punch cards every 2–5 s; a **share CTA to a specific person**: "Send this to whoever's hosting this weekend."
- **How the Underdog copy maps it:** secret mission → secret bet; "get Alex to say pineapple" → "who can say 'Toy boat' five times fast after a sip" (a bank prompt that people can repeat in the comments the same way); "tap I DID IT, Alex confirms, Alex drinks" → "back the underdog, she wins, ×3, the doubters drink"; "everyone has a mission… nobody trusts anybody" → "everyone bets… against you… every 'I believe in you'… is suspicious. Nobody believes in anybody."; same share CTA.

## 3B. Format

3D (owner rule) version of the original's set: a night living room (indigo walls, a window with a moon and skyline, a string of multicolour fairy lights, a long sofa, a low table with plain white cups and a bowl), five bean-shaped cast members on the sofa. Full-bleed punch cards are flat colour planes in front of the camera. Length **34 s** (1,020 frames).

## 3C. Voice-over script with timings

| Time (s) | VO | Original line |
|---|---|---|
| 0.00–3.40 | In this party game, everyone **bets** on which friend will win. | "In this party game, everyone gets a secret mission on their phone." |
| 3.70–6.60 | Like: who can say "**Toy boat**" five times fast after a sip of their drink. | "Like, get Alex to say 'pineapple.'" |
| 6.90–10.60 | You bet on your phone like normal, but if only a third of the room backs someone… | "You play the mini-games like normal, but the whole time you're working on it." |
| 10.80–11.70 | they're the **underdog**. | — |
| 11.90–15.40 | Underdog wins? Triple points for them and everyone who believed… | "Pull it off, tap 'I did it,' and Alex has to confirm it on their phone…" |
| 15.60–16.90 | …and everyone who doubted **drinks**. Or loses the points. | "…and drink." |
| 17.10–18.20 | But here's the thing: | "But here's the thing:" |
| 18.40–19.90 | everyone bets. Every round. | "everyone has a mission." |
| 20.10–24.60 | So every "you got this", every "I believe in you", every high-five… is **suspicious**. | "So every compliment, every question, every high-five… is suspicious." |
| 25.00–26.60 | Nobody believes in anybody. | "Nobody trusts anybody." |
| 26.90–29.20 | Send this to whoever's hosting this weekend. | same |
| 30.0–34.0 | (end card; music swell; short VO tag at 31.0–33.4: "Underdog. Free on the App Store and Google Play.") | (music only) |

≈ 100 words / 33 s ≈ 3.0 words/s (original 2.8). Bank prompt used word for word: party "Who can say \"Toy boat\" 5 times fast after a sip of their drink?"

Note: the original's end card was music only. Our rule is VO on every reel and the name said, so a 2.4 s VO tag is added on the end card (the closest compliant option).

## 3D. Second-by-second storyboard

| Time | On screen | Camera | Transition | Subtitle (karaoke) | SFX |
|---|---|---|---|---|---|
| 0.0–2.4 | Night living room wide: fairy lights twinkle; five beans on the sofa (Leo orange, Maya green, Sam lavender, Ava pink, Jordan yellow); plain white cups on the table | Static wide, slight 1 % drift | — | in · in this party · game, · everyone (active word lime #C1F704-like → we use brand gold #FFC23D) | VO; bed starts at −22 dB |
| 2.4–3.4 | Small gold **coin/chip** props pop above each head one by one (stagger 0.15 s): the bet | Static | Pops | bets · on which friend · will win. | `coin` ×5 |
| 3.4–5.0 | **Big phone** centre on a stand in a dark room silhouette, showing the real **`f6b_trivia.png`** or **`f4b_call-it.png`** (a challenge screen) with our caption card above it: the bank prompt "Who can say "Toy boat" 5 times fast after a sip of their drink?" | Push-in feel | Cut | like: · who can say | `whoosh` |
| 5.0–6.6 | Full-bleed **gold #FFC23D** punch card: a toy-boat icon (our vector) + headline **TOY BOAT!** slamming in at the top, black, heavy, rotated −3° | Stamp | Hard cut | toy boat · five times fast · after a sip. | `thunk` + `boing` |
| 6.6–8.8 | The phone cycles real app screens on hard cuts every 0.55 s: `f1_bet-on-your-friends.png` → `f3_the-wheel.png` → `f5a_know-your-friends.png` → `f6a_stunt.png` | Hard cuts | Cuts | you bet · on your phone · like normal, | `tick` per cut |
| 8.8–10.6 | Two beans side by side on a dark stage with name tags **LEO** (orange) and **MAYA** (green); a bet bar above them fills to LEO 80 % · MAYA 20 % | Static | Cut | but if only · a third · of the room · backs someone… | `drumroll` (short) |
| 10.6–11.8 | Full-bleed **cyan #4CC9F0** punch card: **UNDERDOG** stamp (white, dark outline, tilted) + Maya's bean | Stamp | Hard cut | they're the underdog. | `underdog` |
| 11.8–13.4 | Phone: the real **`f2_the-upset.png`** (the upset screen) | Card flips in | Flip | underdog wins? | `reveal` |
| 13.4–15.4 | Full-bleed **gold** card: a huge **×3** + Maya and Sam (the believer) beans glowing | Stamp | Hard cut | triple points · for them · and everyone · who believed… | `jackpot` |
| 15.4–16.9 | Full-bleed **red #FF5D5D** card: **DRINK.** (white, heavy caps, black outline, tilted) + Leo's bean holding a plain white cup; small line under it: "or lose the points" | Stamp | Hard cut | and everyone · who doubted · drinks. · or loses the points. | `gulp` |
| 16.9–20.0 | Back to the sofa wide; coin props reappear over all five heads | Pops | Cut | but here's the thing: · everyone bets. · every round. | `coin` ×5 |
| 20.0–21.4 | Full-bleed **pink #FF5C7A**: Ava + Jordan; Ava's speech bubble "You got this!" while her phone (tiny, readable) shows she bet on the other player | Pop | Hard cut | so every "you got this", | `pop` |
| 21.4–22.6 | Full-bleed **green #3DDC97**: Sam + Leo; bubble "I believe in you!"; Sam's phone shows MAYA | Pop | Hard cut | every "I believe in you", | `pop` |
| 22.6–23.8 | Full-bleed **lavender #B58CFF**: Leo + Maya high-fiving (overlapping beans) | — | Hard cut | every high-five… | `clatter` (light slap) |
| 23.8–25.0 | Sofa: red-and-white tilted stamp **SUSPICIOUS** above the beans; red "!" over every head; white flash-fade | Stamp + flash | Cut | is suspicious. | `boom` (short) |
| 25.0–26.8 | Full-bleed **magenta #E04FB0**: headline builds word by word **NOBODY / BELIEVES / IN ANYBODY.** (white / gold / white), five beans with "!" | Word stamps | Hard cut | nobody believes in anybody. | `thunk` ×3 |
| 26.8–29.6 | Sofa: a white paper plane flies across (send), then a gold crown lands on Jordan's bean (the host) | Fly-through | Cut | send this to whoever's · hosting · this weekend. | `swoosh2` + `ding` |
| 29.6–34.0 | `EndCard` on #120328 with a magenta vignette: Underdog logo glows in; "Back the underdog. Win ×3." (white / gold); App Store + Google Play badges; tiny "18+ party mode · points or sips · drink responsibly" | Glow build | Cut | (VO tag 31.0–33.4; subtitle: underdog. · free on the app store · and google play.) | music swell to −12 dB |

## 3E. On-screen text inventory

| Text | In–out (s) | Position | Font / size | Colour | Animation |
|---|---|---|---|---|---|
| Karaoke subtitles, 1–3 words, lower-case | 0–33.4 | centre, y ≈ 1400 on the rug ellipse in sofa scenes (inside the 1500 safe line), y ≈ 1350 elsewhere | Jakarta 800 lower-case (closest to the original's heavy rounded sans), cap ≈ 42 px | white; active word gold #FFC23D; 2 px dark outline + soft shadow | per word |
| Bank prompt on the phone card | 3.4–5.0 | above the phone, y 330–520 | Bricolage 800, 46 px | white on #3a1466 | pop |
| TOY BOAT! | 5.0–6.6 | y 330–520 | Bricolage 800, 150 px | #170530 on gold | slam, −3° |
| LEO / MAYA tags + bet bar | 8.8–10.6 | under beans / y 520 | Jakarta 800 | cast colours / pink-cyan bar | pop / fill |
| UNDERDOG | 10.6–11.8 | y 420 | Bricolage 800, 140 px | white, #170530 outline | stamp |
| ×3 | 13.4–15.4 | y 420 | Bricolage 800, 260 px | #170530 on gold card | stamp |
| DRINK. + "or lose the points" | 15.4–16.9 | y 420 / y 1180 | Bricolage 800 150 px / Jakarta 700 44 px | white with black outline on red / white | stamp / fade |
| You got this! · I believe in you! | 20.0–22.6 | bubbles beside beans | Jakarta 800, 44 px | dark on white bubbles | pop |
| SUSPICIOUS | 23.8–25.0 | y 380 | Bricolage 800, 110 px | red #FF5D5D on white tilted label | stamp |
| NOBODY / BELIEVES / IN ANYBODY. | 25.0–26.8 | y 330–700 | Bricolage 800, 130 px | white / gold / white | word stamps |
| End card text | 29.6–34.0 | per `EndCard` | brand | brand | glow |

## 3F. Art direction

- **Set (3D):** indigo walls (#2A0B4E), floor #120328, a window (emissive navy plane with a white moon disc and dark skyline boxes), a fairy-light garland (12 emissive spheres in gold, pink, cyan, green, lavender, twinkling with `random()` per frame), a long purple sofa (#3a1466, rounded boxes), a low wooden table with **plain white cups** and an orange bowl, an oval dark rug (where the subtitles sit).
- **Characters:** faceless bean avatars (capsule body + dome head in one solid cast colour, 4 px-equivalent dark outline via inverted hull), named. Same five every time.
- **Punch cards:** full-bleed flat colour planes in brand colours, each with one headline and one icon; hard cuts, no transitions.
- **Phone:** `AppPhone` with real screenshots, centred, ~60 % height, on a simple stand.
- **Layers:** FG = subtitle + headlines/bubbles; MG = beans + coins/"!" (game state); BG = room, lights, moon (party night mood).

## 3G. Sound

Upbeat bed ~117 bpm feel: `party_bed.wav` at −20 dB (≈ 10–12 dB under VO), swelling to −12 dB on the end card. SFX per 3D. VO: Kokoro `am_michael` (or `bm_` British male if available locally, matching the original's British/Irish-leaning read, est.), calm and slightly amused.

## 3H. Emotional arc

Curiosity (coins over heads) → amusement (TOY BOAT!) → understanding (real app screens) → thrill (UNDERDOG, ×3) → schadenfreude (DRINK.) → fun paranoia (everyone bets against you; SUSPICIOUS) → thrill (NOBODY BELIEVES IN ANYBODY) → social urge (send to the host) → want.

## 3I. Caption, hashtags, pinned comment

- **Caption:** "Everyone bets. Nobody believes in anybody. 🚤🍻 Underdog, free on iPhone and Android"
- **Hashtags:** #partygames #pregame #drinkinggames #gamenight #underdog
- **Pinned comment:** "Say "toy boat" 5 times fast. Go. 🚤 (Points or sips. Friends can join from a browser.)" (invites the same comment meme as "pineapple").

## 3J. Real app screens

`f6b_trivia.png` or `f4b_call-it.png` (challenge, 3.4 s), `f1_bet-on-your-friends.png`, `f3_the-wheel.png`, `f5a_know-your-friends.png`, `f6a_stunt.png` (cycle, 6.6 s), `f2_the-upset.png` (11.8 s).

## 3K. How to build it free

Kokoro → Whisper timeline → new `InThisPartyGame3D.tsx`. The room is primitives; punch cards are `AbsoluteFill` layers over the `ThreeCanvas` (no 3D needed for them, which also keeps render time down). Paid tools or footage needed: **none**.

---

# SPEC 4 — "U4 · Back it or doubt it" (copy of Double it's 983K escalation explainer)

## 4A. What is being copied, and why it won

- **Source:** IG @double_it.app Dg70ruIM-dD (14 Dec 2026, 60.2 s): 982,791 plays, 43,865 likes, 39 comments, **63,812 shares (6.5 %)**; 309× median (3,183) and 898× followers (1,095). Caption "Name at the end!!!!".
- **Why it won:** a doubling escalation the eye can see (1 → 2 → 4 → 8 glasses → "CHUG!" banner); a dare-intensity ladder (nice → spicy → hardcore) with relatable examples that make you picture your own group; a named-character worked example (Paul → Anna → Max) showing both branches; **"Name at the end"** withheld reveal (forces completion); a scene-type change every 4–6 s; 6.5 % shares (people send it to the group chat).
- **What hurt it (dropped in the copy):** the phone-recording twist (top comment: "Recording it killed it ngl", 3,790 likes) and "Only for iPhone" while saying Play Store (Android complaints, 689 + 69 likes).
- **How the Underdog copy maps it:** "do it or double it" → "back the favourite or back the underdog"; "give 1 sip / risk 2" → "safe ×1 / risky ×3"; Paul → Anna → Max chain → Leo vs Maya, five doubters and one believer; "1, 2, 4, 8, then chug!" → "One… three… double… **SIX!**"; "Five rounds, one question. Do it or double it?" → "Six friends, one question. Back it… or doubt it?"; "The app is called Double It" → "The app is called Underdog".

## 4B. Format

3D (owner rule), toy-like and bright like the account's own next-day 3D remake (161K): peach-warm lighting on our purple (a warm key light gives the "cosy" party feel of the peach original without copying its background), cast in cream wooden chairs with **plain white cups** beside them. Length **52 s** (the original's 60 s minus the dropped recording twist; 1,560 frames).

## 4C. Voice-over script with timings

| Time (s) | VO | Original |
|---|---|---|
| 0.00–4.30 | All the players sit in a circle, drinks ready, phones out — and the game begins! | "All the players sit in a circle, drinks ready in front of them, and the game begins!" |
| 4.70–8.40 | Two players face off. Let's call them Leo… and Maya. | "A player, let's call him Paul, receives a dare on his phone." |
| 8.70–11.60 | The challenge could be easy, for example: "Staring contest — first to blink loses!" | "It could be nice, for example, point to the funniest person here." |
| 11.90–14.40 | Spicy: "Make the other person blush first — compliments only." | "Spicy, kiss the person to your left." |
| 14.60–18.60 | Or even brutal: "Who has kissed more people? Both reveal — higher number wins." | "Or even hardcore, show everyone your last text with your ex." |
| 18.90–20.20 | Everyone else has two options. | "Paul has two options." |
| 20.40–22.30 | Back the favourite… and win one. | "Do the dare and give out one sip." |
| 22.50–25.40 | Or back the underdog… and risk it for **three**. | "Or double it and pass the dare to another player." |
| 25.70–27.90 | Five friends back Leo. Only Sam backs Maya. | "Paul doubles it. Now it's Anna's turn." |
| 28.10–30.40 | If Leo wins, the five score one point each. | "If she does the dare, Paul takes two sips." |
| 30.60–35.20 | But if Maya wins, she's the underdog: Sam scores triple, and the five doubters drink three sips each — or lose the points. | "If she doubles it, someone else gets the dare, and Anna risks taking four." |
| 35.50–37.20 | And it keeps climbing. | "Whoever doubled it last has to drink." |
| 37.50–41.60 | One… three… final round, double… **six!** | "One, two, four, eight, then chug!" |
| 41.80–43.10 | No more favourites. | "No more doubling." |
| 43.30–46.10 | An upset in the final round is worth times six. | "The player has to do the dare, and the previous one finishes their drink." |
| 46.30–48.60 | Six friends, one question: back it… or doubt it? | "Five rounds, one question. Do it or double it?" |
| 48.80–52.00 | The app is called **Underdog**. Free on the App Store and Google Play. | "The app is called Double It. Available for free on App Store and Play Store." |

≈ 175 words / 52 s ≈ 3.4 words/s (original 3.3 while speaking), continuous, no pause over 0.6 s. Bank prompts used word for word: physical "Staring contest — first to blink loses!", spicy "Make the other person blush first — compliments only.", spicy "Who has kissed more people? Both reveal — higher number wins."

## 4D. Second-by-second storyboard

| Time | On screen | Camera | Transition | Caption chunk (1–3 words) | SFX |
|---|---|---|---|---|---|
| 0.0–0.5 | Seven cream chairs + a sofa in a loose circle under a warm key light; chairs fill with cast members popping in | Wide, 3/4 high | Pops | ALL THE · PLAYERS | `pop` ×8 |
| 0.5–2.0 | **Plain white cups** pop beside each player; phones pop into hands | Static | Pops | CIRCLE · DRINKS READY | `pop` ×8, `tick` |
| 2.0–4.3 | Sparkles on "game begins"; a "LET'S GO!" speech bubble over Jordan | Static | Pop | PHONES OUT · AND THE · GAME BEGINS! | `ding` |
| 4.3–5.2 | Gold arrow points at Leo, then at Maya | Static | Arrow pops | TWO PLAYERS · FACE OFF | `tick2` ×2 |
| 5.2–5.8 | Everything scales toward the centre (push into the duel) | Scale-zoom | Zoom | LET'S CALL THEM | `whoosh` |
| 5.8–8.4 | Leo (pink "A" tag, orange body) and Maya (cyan "B" tag, green body) big and centred facing each other, name tags LEO / MAYA; a ⚡ buzz over both phones | Static | — | LEO… · AND MAYA. | `pop` ×2 + `beep_hi` |
| 8.4–11.6 | Blue **EASY** card slams in (y 600–860, 62 % width): tag "EASY", body "Staring contest — first to blink loses!", 😳-style glyph (ours) | Card pop with overshoot | Slam | THE CHALLENGE · COULD BE EASY | `thunk` |
| 11.6–14.4 | Card flies off; **pink SPICY** card: "Make the other person blush first — compliments only." with a gold heart | Fly-off / pop | Whip | SPICY | `whoosh`, `thunk` |
| 14.4–18.6 | **Purple BRUTAL** card (#3a1466 with gold border): "Who has kissed more people? Both reveal — higher number wins." with a red "!" badge; tilts and flies off at 18.4 | Pop + tilt-out | — | OR EVEN · BRUTAL | `thunk` + `scratch` |
| 18.6–20.4 | Duel smaller at top; two buttons slide up below: pink **BACK THE FAVOURITE** and gold **BACK THE UNDERDOG**, a white "OR" disc between | Slide-up | — | EVERYONE ELSE · TWO OPTIONS | `swoosh2` |
| 20.4–22.4 | FAVOURITE button pulses with rays; tag below "WIN ×1 · SAFE" | Pulse | — | BACK THE FAVOURITE · WIN ONE | `beep_lo` |
| 22.4–25.4 | UNDERDOG button pulses; tag "WIN ×3 · RISKY" | Pulse | — | OR BACK · THE UNDERDOG · RISK IT FOR THREE | `beep_hi` |
| 25.4–27.9 | New scene: the circle from above; gold arrows from five friends to Leo, one lavender arrow from Sam to Maya; the bet bar pops: **LEO 83 % · MAYA 17 %** | Cut to high | Slide | FIVE FRIENDS · BACK LEO · ONLY SAM · BACKS MAYA | `tick2` ×6 |
| 27.9–30.4 | Ghost branch A: Leo glows; "+1" tags pop over the five | Static | Pops | IF LEO WINS · ONE POINT EACH (key words yellow-gold) | `ding` |
| 30.4–31.4 | Branch A rewinds (a quick reverse scrub, 6 frames) | Rewind | Scrub | BUT IF | `scratch` |
| 31.4–33.0 | Maya wins: **UNDERDOG** stamp, burst rays; Sam's tag "×3" gold | Push to Maya | Stamp | MAYA WINS · SHE'S THE UNDERDOG | `underdog` |
| 33.0–35.2 | The five doubters' tags flip to gold "3 SIPS" and each tilts a plain white cup (drinking pose); a small line "or lose the points" | Pull back | Swaps + tilts | SAM SCORES TRIPLE · DOUBTERS DRINK · 3 SIPS (gold) · OR LOSE THE POINTS | `gulp` ×3 staggered |
| 35.2–37.4 | Wide party scene again; "?!" bubbles over several players | Whip back | Whip | AND IT KEEPS · CLIMBING | `whoosh` |
| 37.4–38.2 | Giant white numeral **"1"** with one cup below, burst lines | Static | Slam | (numeral) | `beep_lo` on "one" |
| 38.2–39.0 | **"3"** + three cups (gold "UNDERDOG" mini tag) | Swap | Slam | | `beep_hi` on "three" |
| 39.0–40.4 | **"×2"** with a "FINAL ROUND" label | Swap | Slam | FINAL ROUND · DOUBLE | `riser` (1.4 s) |
| 40.4–41.6 | Big tilted gold banner **"×6!"** with six plain cups in two rows + sparkles | Slam | Slam | SIX! | `boom` + `jackpot` |
| 41.6–43.1 | Red prohibition sign over a small "FAVOURITE" button | Pop | — | NO MORE FAVOURITES | `buzzer` |
| 43.1–46.1 | The final-round scene: the bet bar at 17 %, Maya stamped UNDERDOG, a gold "×6" over Sam and Maya | Static | Pops | AN UPSET · IN THE FINAL ROUND · TIMES SIX (gold) | `fanfare` (short) |
| 46.1–47.4 | Wide party, giant "6" (six friends) then "???" | Whip | Swap | SIX FRIENDS · ONE QUESTION | `pop` |
| 47.4–48.6 | Big tilted buttons **BACK IT** (gold) · OR · **DOUBT IT** (pink) slam over the party, rays on BACK IT | Slam | — | BACK IT… · OR DOUBT IT? | `thunk` ×2 |
| 48.6–49.2 | Whole scene shrinks to a small tilted thumbnail (zoom-out spin) | Spin-out | — | | `swoosh2` |
| 49.2–52.0 | Real-screen phone in a tilted white card (`f1_bet-on-your-friends.png`), then `EndCard` with both badges and a gold tilted **"FREE"** sticker slapped on at 50.6 | Card pop + sticker | — | THE APP · IS CALLED · UNDERDOG · FREE · APP STORE · AND · GOOGLE PLAY | `pop`, `thunk` (sticker) |

## 4E. On-screen text inventory

| Text | In–out (s) | Position | Font / size | Colour | FX |
|---|---|---|---|---|---|
| Caption chunks (1–3 words, 2 lines max) | 0–52 | centred; y ≈ 980 in wide scenes, y ≈ 1340 in duel scenes | Jakarta 800 caps, cap ≈ 52 px | white with 4 px #170530 outline + offset shadow; key word on line 2 in gold #FFC23D | chunk swaps 0.5–1 s |
| EASY / SPICY / BRUTAL cards | 8.4–18.6 | y 600–860, 62 % width | tag Bricolage 800 32 px on white pill; body Bricolage 800 44 px sentence case | cyan #2A8FB3 / pink #FF5C7A / purple #3a1466 cards, 3 px dark outline | slam, tilt-out |
| LEO / MAYA / SAM name tags | 5.8–46 | above each | Jakarta 800, 34 px | cast colours | pop |
| BACK THE FAVOURITE / BACK THE UNDERDOG + tags | 18.6–25.4 | y 1100–1300 | Bricolage 800, 48 px | white on pink / #170530 on gold | slide-up, pulse |
| LEO 83 % · MAYA 17 % | 25.4–35.2 | y 420 | Jakarta 800, 48 px | pink / cyan | fill |
| +1 / ×3 / 3 SIPS tags | 27.9–35.2 | above players | Jakarta 800, 34 px | white / gold | pop / flip |
| 1 · 3 · ×2 · ×6! | 37.4–41.6 | centre y 860 | Bricolage 800, 300 px (×6 banner 220 px on gold) | white with outline / #170530 on gold | slam + burst |
| FINAL ROUND | 39.0–40.4 | y 640 | Bricolage 800, 64 px | gold | pop |
| BACK IT · OR · DOUBT IT | 47.4–48.6 | y 900–1100 | Bricolage 800, 90 px | #170530 on gold / white on pink | slam |
| FREE sticker | 50.6–52.0 | top-right of the card, tilted | Bricolage 800, 60 px | #170530 on gold | slap |

## 4F. Art direction

- **Look:** bright, toy-like 3D (rounded cast bodies with glowing heads like the other specs but under a warm key light #FFD9B8 at 0.6 intensity so the scene feels cosy, like the original's peach), cream wooden chairs (#F8E0C8), **plain white cups** (no logos, no beer foam).
- **Duel scenes:** two big characters, status tags above them, buttons below; nothing else on screen.
- **Numeral crescendo:** pure white numerals over the wide scene with burst lines and the right number of cups, ending on the gold ×6 banner.
- **Layers:** FG = captions, numerals, cards, tags, buttons; MG = characters + cups + phones; BG = warm-lit purple void.

## 4G. Sound

Continuous light bouncy bed (~94 bpm): `snack_bed.wav` or `party_bed.wav` at −22 dB; VO Kokoro `am_michael` deep and upbeat (speed 1.0), no pause over 0.6 s; SFX per 4D, with the riser into the ×6 impact as the one big audio moment.

## 4H. Emotional arc

Cosy anticipation (seats, cups) → giggle (easy → spicy → brutal ladder) → decision tension (two buttons) → glee/schadenfreude (doubters drink) → escalating thrill → explosion (×6!) → summary/desire (back it or doubt it?) → payoff of the withheld name.

## 4I. Caption, hashtags, pinned comment

- **Caption:** "Name at the end!!!! 🍻 #game #partygame #friendsnight"
- **Hashtags (in caption, as the original):** #game #partygame #friendsnight #pregame #underdog
- **Pinned comment:** "Free on iPhone AND Android 📱 Friends can join from a browser. Points or sips, your call."

## 4J. Real app screens

`f1_bet-on-your-friends.png` (end card phone), `f2_the-upset.png` (optional, behind the UNDERDOG stamp at 31.4 s as a phone inset), `f8_champion.png` (optional, final-round scene).

## 4K. How to build it free

Kokoro → Whisper timeline → new `BackItOrDoubtIt3D.tsx`. Duel scenes reuse `Party3D` duel positions; buttons and cards are 2D layers over the canvas. Paid tools or footage needed: **none**.

---

## Open decisions for the owner

1. **3D vs flat 2D** (all four originals won in flat 2D; the specs follow the 3D rule). Optional cheap test: a flat-2D twin of Spec 2 or Spec 4 to measure whether style matters for us.
2. **Font:** Plus Jakarta Sans 800 (in repo) vs Montserrat ExtraBold (free, needs a download).
3. **Spicy prompts in public reels:** Specs 1 and 4 use the "Text your last ex"/"Who has kissed more people?" cards (bold, as the owner asked on 23 Dec); Spec 2 uses the seductive stare-down. All are real bank prompts and non-explicit. Confirm.
4. **Posting order suggestion:** Spec 3 first (it is our type B "In this party game"), then Spec 1, Spec 2, Spec 4. Post on Instagram as trial reels first per the trial plan; only winners go permanent.
5. Nothing needs a paid tool or real footage.
