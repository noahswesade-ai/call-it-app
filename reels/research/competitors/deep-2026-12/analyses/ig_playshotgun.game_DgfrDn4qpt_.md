# Shotgun · Instagram · "No drinks tonight? Still the best party game." (68.8K) — full analysis

## 1. Header

| Field | Value | Source |
|---|---|---|
| Account | @playshotgun.game (Shotgun), 5,489 followers | ig_all.txt |
| Platform | Instagram Reels | |
| URL | https://www.instagram.com/reel/DgfrDn4qpt_/ | selection.json |
| App | Shotgun (playshotgun.com) | end card |
| Date | 3 Dec 2026 | meta.json, post page |
| Length | 28.3 s, 720×1280 | probe.txt |
| Views | 68,800 | grid scrape |
| Likes | 968 | meta.json, post page |
| Comments | 1 ("Wrong", 1 like) | post page, meta.json |
| Reposts | 11 | post page |
| Shares (sends) | 1,934 | post page |
| Saves | not public | |
| Views ÷ median (4,022) | **17.1×** (#3 on the account) | selection.json |
| Views ÷ followers | **12.5×** | computed |
| Engagement rate | (968 + 1 + 1,934) / 68,800 = **4.2 %** | computed |
| Sends ÷ views | **2.8 %**; sends ÷ likes 2.0 | computed |
| Music | "Original audio" (VO + 117 bpm bed est.) | post page, audio_stats |
| Language | English | Whisper |
| Cross-post | **TikTok twin 7715132475487358230** (3 Dec): 9,688 views, 169 likes, 0 comments, 58 shares, 120 saves (TT median 1,058 → 9.2×). Stubbed as `tt_playshotgun.game_7715132475487358230` inside `competitor_tt_playshotgun.game.md`. Same file (28 s). | selection.json, TikTok API (0 comments) |

## 2. One-line summary + format family

A 28-second flat-2D explainer for Shotgun's **sober / drinks-off mode**: a toggle flips "DRINKS ON → DRINKS OFF" over four named bean-people (Sam, Maya, Chris, Alex) on a purple sofa holding juice boxes; full-bleed background colour changes on every sentence (yellow → magenta → teal → orange → purple → green → blue → red → yellow); one party code K7QX, "0→30 GAMES" counter, "+1" points, a podium (11/12/9 pts, Maya crowned), "NO DRINKS. NO MERCY.", "SEND THIS TO THE HOST."
**Format family:** objection-handling feature explainer (2D flat vector, karaoke subtitles + headline, calm male VO), one-set "sofa" stage with background-colour cuts.

## 3. The hook (0–3 s)

- **First words spoken:** "No drinks tonight?" (0.00–0.74) → "Still the best party game." (1.10–2.90).
- **On screen:** headline "DRINKS / ON." (white + lime) with a lime **toggle switch** ON; at 0.5 s the toggle flips to grey/OFF and the headline becomes "DRINKS / OFF." (teal-green "OFF."); the cyan character (Alex) is still sliding onto the sofa at 0.0 s.
- **First image:** mustard-yellow wall (`#d0a601`), purple sofa with 4 bean-people holding orange juice boxes with straws, floor lamp, brown wooden floor (`#704325`), red oval rug; name tags Sam/Maya/Chris/Alex under each.
- **Motion first second:** Alex slides in; toggle flips with a click (0.5 s); headline swaps.
- **First sound:** VO from frame 0 + toggle click (est.), RMS jumps to −10 dB at 0.5–1.5 s (bed hit).
- **Tension:** answers an objection before it's raised ("not everyone drinks / someone's driving") — speaks to the sober friend, the designated driver, the host with mixed guests. The toggle is a universally understood UI metaphor.
- **Why stop:** a big, saturated colour field + a UI toggle flipping is instantly legible; the question "No drinks tonight?" targets a specific situation.

| t | Frame |
|---|---|
| 0.0 | Yellow, "DRINKS ON." + lime toggle ON, Alex sliding in, subtitle "No drinks". |
| 0.5 | Toggle OFF (grey), "DRINKS OFF." ("OFF." teal), "tonight?". |
| 1.0 | Same. |
| 1.5 | Hard cut to magenta (`#d0276e`): "STILL THE / BEST PARTY / GAME." (white/yellow/white), characters bounce; "Still the". |
| 2.0 | Same; "Still the best". |
| 2.5 | Same; "party". |
| 3.0 | Same; "party game."; 3.5 cut to teal. |

## 4. Full script / voice-over

| Time | Verbatim |
|---|---|
| 0.00–0.74 | No drinks tonight? |
| 1.10–2.90 | Still the best party game. |
| 3.34–5.64 | Shotgun is a party game you play on your phones. |
| 5.96–7.06 | One party code… |
| 7.22–8.98 | everyone joins from their own phone. |
| 9.44–12.06 | Then 30 quick mini-games, one after another. |
| 12.50–13.38 | Turn drinks off… |
| 13.58–16.06 | and every round you win scores you points. |
| 16.26–18.08 | Most points at the end wins. |
| 18.46–19.40 | No drinks… |
| 19.70–20.96 | still no mercy. |
| 21.42–23.48 | Send this to whoever's hosting game night. |
| 24.5–28.3 | (no VO, end card) |

**Word-timed first 5 s:** No@0.00 drinks@0.22 tonight?@0.50 · (0.36 s) · Still@1.10 the@1.70 best@1.92 party@2.30 game.@2.64 · (0.44 s) · Shotgun@3.34 is@3.94 a@4.10 party@4.20 game@4.48 you@4.70.
**Rate:** 62 words in 23.5 s = **2.6 w/s**; very short sentences with ~0.4 s gaps. Emphasis: "No drinks", "best", "One party code", "off", "points", "no mercy", "host".

## 5. Second-by-second storyboard

The set never changes (sofa + lamp + floor + rug); the **wall colour and headline change on every sentence** — the whole video is 9 colour "slides".

| Time | Wall colour | On screen | Headline | Karaoke | Audio |
|---|---|---|---|---|---|
| 0.0–1.4 | yellow `#d0a601` | 4 characters w/ juice boxes; toggle ON→OFF | DRINKS ON. → DRINKS OFF. | No drinks tonight? | VO, click, bed hit |
| 1.4–3.4 | magenta `#d0276e` | characters bounce once | STILL THE / BEST PARTY / GAME. | Still the best party game. | VO |
| 3.4–6.3 | teal `#10b0be` | juice boxes swap for phones on chests (outlined rectangles light up) | ON YOUR / PHONES. (white/yellow) | Shotgun is a party game you play on your phones. | VO |
| 6.3–9.3 | orange `#d05701` | white rounded tag "PARTY CODE / K7QX" swings in top; "✓ in" tags pop above each character in turn (7.5–8.5) | (tag) | One party code… everyone joins from their own phone. | VO, 4 pops |
| 9.3–12.4 | purple `#6d31af` | a grid of app-icon tiles fills in row by row; counter "0 GAMES → 8 → 16 → 24 → 30 GAMES" | n GAMES | Then thirty quick mini-games, one after another. | VO, tick SFX per row |
| 12.4–16.4 | green `#0fc57a` | juice boxes return; "+1" lime tags pop above each head (15.0) | DRINKS OFF. → + POINTS ON. (yellow) | Turn drinks off… and every round you win scores you points. | VO, +1 dings |
| 16.4–18.9 | blue `#3061be` | sofa replaced by a 3-step podium: magenta 11 pts, yellow 12 pts (centre, tallest), cyan 9 pts; "🏆 Maya" crown tag drops (17.0) | MOST POINTS / WINS. | Most points at the end wins. | VO, fanfare (est.) |
| 18.9–21.4 | red `#d11833` | same podium | NO DRINKS. → + NO MERCY. (yellow) | No drinks… still no mercy. | VO |
| 21.4–24.4 | yellow (back to the opening colour) | only magenta character on an empty sofa, a gold crown drops onto its head (22.0) = "the host" | SEND THIS / TO THE HOST. ("HOST." magenta) | Send this to whoever's hosting game night. | VO |
| 24.4–28.3 | black/purple vignette | SHOT (lime) / GUN (magenta) neon logo, "Everyone plays. / Drinks optional.", lime pill "playshotgun.com", "18+ · PLEASE DRINK RESPONSIBLY" | | | music swell −6/−7 dB |

## 6. On-screen text spec

| Text | In–out (s) | Position | Size | Font | Colour | Effect |
|---|---|---|---|---|---|---|
| DRINKS / ON. → OFF. | 0.0–1.4 | centre, y ≈ 8–14 % (top) | cap ≈ 3.3 % | ultra-heavy **wide** geometric caps (Unbounded Black / Archivo Expanded class), tight leading | white + lime `#c5fc03` (ON) / teal-green (OFF) | 3 px black outline + hard drop shadow; line 2 swaps |
| toggle | 0.0–1.4 | x 45–60 %, y 18 % | ≈ 4 % tall | UI pill | lime ON / dark grey OFF, white knob | knob slides 0.5 s |
| STILL THE / BEST PARTY / GAME. | 1.4–3.4 | y ≈ 8–17 % | ≈ 3 % | same | white / yellow `#f5e10a`-ish / white | pop |
| ON YOUR / PHONES. | 3.4–6.3 | y ≈ 9–14 % | ≈ 3.3 % | same | white / yellow | pop |
| PARTY CODE / K7QX | 6.3–9.3 | white tag x 23–80 %, y 9–15 %, rotated ≈ −3° | label ≈ 0.6 %, code ≈ 4 % | ultra-heavy | black on white, thick black outline, offset shadow | swing-in |
| ✓ in | 7.5–9.3 | small white tags above each head | ≈ 0.8 % | heavy | black on white | pop in sequence |
| 0 / 8 / 16 / 24 / 30 GAMES | 9.3–12.4 | y ≈ 9 % | ≈ 3 % | same | white with yellow number | number counts up |
| DRINKS OFF. / POINTS ON. | 12.4–16.4 | y ≈ 9–14 % | ≈ 3 % | same | white / yellow | line 2 pops at 14.5 |
| +1 | 15.0–16.4 | lime tags over heads | ≈ 1 % | heavy | dark on lime | pop |
| 11 pts / 12 pts / 9 pts; 🏆 Maya | 16.4–21.4 | podium blocks / yellow tag | ≈ 1.2 % | heavy | black on white / black on yellow | podium rises, tag drops |
| MOST POINTS / WINS. | 16.4–18.9 | y ≈ 9–14 % | ≈ 3 % | same | white / yellow | pop |
| NO DRINKS. / NO MERCY. | 18.9–21.4 | y ≈ 9–14 % | ≈ 3 % | same | white / yellow | line 2 at 20.5 |
| SEND THIS / TO THE HOST. | 21.4–24.4 | y ≈ 9–14 % | ≈ 3 % | same | white / "HOST." magenta `#e0218a` | pop |
| Karaoke | 0.0–24.0 | centre, y ≈ 77–79 % (over the floor) | ≈ 2.2 % | heavy wide geometric lower-case | white, active word lime | 1–3 words |
| End card | 24.4–28.3 | as other Shotgun videos | | | | |

Max words at once ≈ 8.

## 7. Design and art style

2D flat vector, thick black outlines, same four bean-people (magenta, yellow, lime, cyan) **now with name tags** and juice boxes. Static living-room stage (purple sofa `#4a2f6e`-ish, cream lamp, brown plank floor `#704325`, red oval rug). The design idea is **colour-blocking**: nine full-saturation wall colours, one per sentence — yellow `#d0a601`, magenta `#d0276e`, teal `#10b0be`, orange `#d05701`, purple `#6d31af`, green `#0fc57a`, blue `#3061be`, red `#d11833`, yellow again — each with a radial lighter centre. App UI shown: stylised party code tag, a grid of mini-game icon tiles (looks like the real game icons, small), points tags, podium. No screenshots.

## 8. Layers

FG: headline (top) + karaoke (bottom) = information. MG: characters on sofa / podium, props (juice, phones, crown, +1 tags) = state changes of the story. BG: colour wall (changes every sentence = rhythm and pattern interrupt), lamp and floor (constant = continuity, viewer never has to re-orient).

## 9. Sound

117 bpm (est.) bed, same family as other Shotgun reels; RMS −10 dB at 0.5–1.5 s (opening hit), VO −15 to −20 dB, gaps −24 to −38 dB (very quiet bed under VO, ~10 dB below), swell −6/−7 dB at the logo (24.5–25.5 s). SFX (est.): toggle click 0.5, whoosh on each colour cut (1.4, 3.4, 6.3, 9.3, 12.4, 16.4, 18.9, 21.4), pops for ✓ in tags, ticks for game rows, dings for +1, fanfare/crowd for podium, crown "ding" 22.0. VO: same low US male narrator (est. TTS).

## 10. Emotional arc

| Time | Feeling | Cause |
|---|---|---|
| 0–3 | relief / "finally, for us" | objection answered (no drinks still fun) |
| 3–12 | ease, abundance | phones, one code, 30 games counter |
| 12–18 | competitive itch | points, podium, Maya crowned |
| 18–21 | playful threat | "No drinks. No mercy." |
| 21–24 | social nudge | send to the host (crown) |

## 11. How the game is described and taught

Objection (no drinks) → reassurance → what it is (party game on phones) → join (one code) → content (30 games) → mode (drinks off = points) → win condition (most points) → attitude line → share CTA. Clear by 18 s. Left out: what any mini-game actually is (no example!), secret missions, price, browser join (implied by "code").

## 12. Retention and loop devices

Colour change every 2.5–3 s is the main device (9 slides). Counter "0→30 GAMES" (9.3–12.4) is a mini progress animation. The story returns to the opening yellow at 21.4 s for the CTA (visual bookend). No open-loop question beyond the opening; weaker curiosity than the secret-missions videos, which matches the lower send rate (2.8 % vs 8.7 %).

## 13. CTA and end card

Spoken: "Send this to whoever's hosting game night." Headline "SEND THIS TO THE HOST." with a crowned character. End card 24.4–28.3 s identical to the Secret Santa one ("Everyone plays. Drinks optional." + playshotgun.com + 18+ line).

## 14. Caption, hashtags, pinned comment

> No drinks tonight? Still the best party game. 🧃
>
> Flip drinks OFF and Shotgun turns into a points battle. Perfect for game nights, sober friends, or when someone's driving.
>
> Send this to the host 👑
> Free to play 👉 link in bio
>
> #partygames #gamenight #partyideas #friendsnight #shotgungame

No pinned comment.

## 15. What the comments reveal

IG: 1 comment, "Wrong" (1 like) — unclear (possibly reacting to "best party game"). TikTok twin: 0 comments, but 120 saves and 58 shares on 9.7K views (saves ÷ views 1.2 %, high for this account) — the sober-mode message is a "save for later / send to host" utility. On the 950K TikTok video the 2nd-top comment is "what if I want to drink" (2,197 likes), i.e. viewers care strongly about the drinking toggle in both directions.

## 16. Why it worked

1. Inclusive positioning: it answers the "not everyone drinks" objection that blocks hosts from choosing a drinking game; caption names the personas (sober friends, the driver).
2. Share CTA to a role ("the host"), a person who decides the night's games.
3. Relentless colour changes keep a feature-list video watchable.
4. It is the weakest of the three IG winners on sends (2.8 %) and has no example of play; the two secret-mission videos that followed (5 Dec, 8 Dec) did 1.4–1.9× more views with a stronger "secret/prank" hook.

## 17. What it would take to reproduce it

Trivial in Remotion: one static SVG set, 9 background colours, headline + karaoke components, toggle, podium, counters. Kokoro TTS male voice, library bed + SFX. Half a day. Free.

## 18. Underdog fit (first thoughts)

Very direct: Underdog's Party mode vs points mode is the same toggle. "Not drinking tonight? Underdog still slaps." Toggle SIPS → POINTS, then show the bet: 3 friends back Maya, 1 backs Sam → Sam is the UNDERDOG → Sam wins → "×3 points", podium. CTA "Send this to whoever's hosting." Great evergreen inclusivity reel for our family/sober persona (fits our family-reel alternation), and it de-risks the 18+ image.
- **Replicability: 5/5.** **Game fit: 4/5** (needs one concrete bet example — the missing example is this video's main weakness).
