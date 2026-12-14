# Test 22 · "Popcorn catch" · What happens at second 4? (PROPOSAL, waiting for the owner's OK)

Status: **ideas approved by the owner 14 Dec ("Generate the first one")**. Step 2: building version A only. Tracker columns AT–AV (% at 5 s, % at 10 s, GA website clicks) added 14 Dec.

## 1. The problem (owner, 14 Dec)

- About **80% of viewers are gone by 4 s** on most reels. That is the moment the wheel pops up and it becomes clear the reel is promoting a party app.
- The hook itself is working: most people watch most of it, then leave when the story switches to the app.

### What we think is happening

There are four possible causes. They aren't exclusive, and each predicts a different fix.

| # | Explanation | Evidence for it | What it predicts |
|---|---|---|---|
| H1 | **The story stops.** The hook opens a question ("will she catch it?"). At 4 s we pause it to show a wheel. The viewer's reason to stay is put on hold, and nothing new replaces it. | Our structure since Test 15: hook → app explainer → back to the story. Hit reels in our breakdowns (`breakdowns/_observations.md`) keep the people on screen and the question open; the app appears *inside* the scene. | Keeping the story running through second 4 holds more people, even if the app is still shown. |
| H2 | **The ad moment.** A clean full-screen app UI plus the logo reads as "this is an ad", and people skip ads by reflex. REEL_PLAYBOOK C2 ("app UI by ~5 s") put it exactly at the cliff. | The drop happens exactly when the app becomes obvious, whatever the hook was. | Hiding the app as a full screen (showing it only on phones inside the scene) holds more people. |
| H3 | **The 4 s screen is simply duller than the hook.** The hook is busy (faces, motion, stamps, voice). The wheel is one object spinning for 2–3 s, with less sound and no faces. | Your own note; the drop is sharpest on reels whose hook was busiest (T21). | Same timing, same app reveal, but a faster and busier 4 s beat with a new question holds more people. |
| H4 | **Wrong audience.** The hook pulls in people who like a story but don't download apps from their feed. Instagram tests a new account's trial reels on broad non-follower groups, so it doesn't yet know who to show them to. | Plausible for a young account. It is also partly *fine*: losing people who would never download costs nothing by itself. | If H1–H3 are wrong, no 4 s redesign helps much. The fix would be an "honest" hook (the game visible from frame 0) that keeps fewer people at 2 s but more at 10 s. |

**My view:** H1 and H3 together explain most of it, with H2 adding to it. We cut from a moving story with people into a static UI exactly when the viewer is most curious. H4 is real, but organic reels can't target an audience directly. Instagram learns who to show us to from *who keeps watching*, so a cliff at 4 s also stops us reaching the right people. Fixing the cliff comes first.

The test below separates the explanations, so we know which one to act on.

## 2. What we're testing

**Question:** with the hook (0–4 s) identical, does the reel keep more viewers past 4 s if:
- **(A)** the story never stops and the app only appears inside the scene, or
- **(B)** the app reveal stays at 4 s but is rebuilt as a fast "second hook" with a new question every ~1.5 s?

The baseline is every reel we've posted (roughly 20% left at 4 s). Both variants are compared with that and with each other.

| Result | What it means | What we change from tomorrow |
|---|---|---|
| A ≫ baseline, B ≈ baseline | The pause and the ad moment are the problem (H1/H2) | Story-first structure: the app lives on phones in the scene, and the full-screen UI and logo come late. Check that profile visits and link taps don't fall. |
| B ≫ baseline, A ≈ baseline | The screen was just dull (H3) | Keep the early reveal, but make every transition a "second hook" (motion, faces, a new question). |
| Both ≫ baseline | Both matter | Combine: the story keeps running *and* app beats are fast. |
| Neither moves | It's the audience (H4) | Next test: an "honest hook" with the game visible from frame 0, judged on viewers at 10 s and profile visits, not % past 3 s. |

- **Gap that counts:** about 20% relative (STRATEGY §5).
- **Read-out:** 72 h after posting.
- **Prediction:** A beats B on viewers at 10 s and on average watch time. B gets slightly more profile visits per 1K, because people who stay know it's an app.

**Metrics** (Insights → the reel → retention graph; please also note the two retention points):
- % still watching at **5 s** and **10 s**
- average watch time and % watched to end
- % past 3 s, as a sanity check: it should be the same for A and B, because the hook is identical
- profile visits, follows and link taps per 1K views, and **website clicks in Google Analytics** in the first 72 h (the stores aren't live yet, so this is the intent signal)

## 3. The idea

- **Persona:** family / game night (Classic, points only, no drinks).
  - **Why family today:** Test 21 yesterday was party, so the rotation says family. It's mid-December, the holiday game-night window.
  - Because this test is about structure, the result applies to party reels too.
- **Prompt:** the real bank prompt, word for word (Physical · Easy, HOST_JUDGED): **"Who can throw a piece of popcorn (or paper) in the air and catch it in their mouth first?"** A familiar game, which is fine for family reels (persona rule).
- **Setting:** the cast's living room at a holiday game night, with code-drawn fairy lights and a garland.
- **Cast:**
  - **Sam**, "never misses", the favourite. Uses `sam_popcorn`.
  - **Priya**, "has never caught one in her life", the underdog. Uses `priya_popcorn`.
  - **Leo, Jordan and Ava** bet on Sam. **Maya** alone backs Priya: 1 of 5 = 20%, under 33%, so UNDERDOG ×3. Maya is the lone backer because the real payoff screenshot shows Maya on top.
- **Story:**
  - Sam's first throw bounces off his forehead.
  - Priya's first try misses.
  - Sam's second throw goes too high and lands in Leo's hair.
  - Priya's last throw, in slow motion… **caught**. Maya wins ×3 points.
- **Voice:** Kokoro af_heart (our default), with acted pacing per the voice-over rules.
- **Length:** about 50 s for each variant (the reading-time rule sets it). The two variants stay within ±1 s of each other.

## 4. Storyboards

### 0.0–4.0 s · THE HOOK (identical in A and B)

| t | Picture | On screen | Voice | Sound |
|---|---|---|---|---|
| 0.0 | Frame 0 already moving: extreme close-up, a popcorn piece drifting in slow motion above Priya's wide-open mouth. The camera pushes in. The four friends' big faces lean in from the edges, frozen mid-gasp. | White native bar: **"POV: she's never caught one in her life 🍿"** | (0.1) "She has never caught one. **Not once.**" | heartbeat, held-breath hush |
| 1.8 | The popcorn hangs. Friends' bet chips slam on one by one with **"→ SAM"** stamps (the motion you liked in T21). A live meter fills: SAM 4 · PRIYA 0. | stamps + meter | (1.8) "And every friend… **bet against her.**" | stamp hits, chip clinks |
| 3.3 | Maya's chip arcs the other way and lands on Priya: **"→ PRIYA 🤞"**. The meter reads 20%. | Maya's stamp | (3.3) "Except one." | a single bright "ding" |

### 4.0–14.0 s · THE BRIDGE (the only part that differs)

**Variant A: "the story never stops"**

No cut away, no full-screen app and no logo before the payoff.

| t | Picture | On screen | Voice | Sound |
|---|---|---|---|---|
| 4.0 | The camera pulls back from the popcorn to the whole room, still in the moment. Maya grips her phone. Its screen faces us and shows the **real bet screen**, small, as part of the scene. | small floating label by Maya: "1 of 5 backed Priya" | "Maya's the only one who backed her." | room murmur keeps going (no music drop) |
| 6.5 | A gold **UNDERDOG ×3** stamp slams onto Priya like a game overlay. Maya's eyes go wide. | pill: "under 33% of the votes = UNDERDOG ×3 points" | "Under a third of the votes? She's the underdog. **If she catches it… Maya wins triple points.**" | stamp hit, crowd "ooh" |
| 10.0 | Ava (the host) holds up her phone in the scene. The **logo wheel** on its screen lands on 🍿 PHYSICAL, and the challenge card flips up on the phone. | small card on Ava's phone: the bank prompt | "The app picked tonight's challenge: **first to catch one wins.**" | quick wheel ticks *from the phone*, under the room noise |
| 12.5 | Sam cracks his knuckles, smug (`sam_smug`). | "SAM · never misses 😎" | "And Sam… never misses." | swagger sting |

**Variant B: "second hook at 4 s"**

The app reveal stays at 4 s, rebuilt as a fast event with a new question every ~1.5 s.

| t | Picture | On screen | Voice | Sound |
|---|---|---|---|---|
| 4.0 | Whip-pan into Ava's phone, full screen. The **logo wheel** spins *fast* (0.8 s, not 3 s), with the five friends' faces orbiting its rim and reacting. It slams onto 🍿 PHYSICAL and confetti bursts. | "🎡 tonight's challenge…" | "Tonight's challenge…" | whoosh, fast ticks, slam |
| 5.3 | The challenge card flips up big, with a popcorn piece bouncing across it. | **"First to catch popcorn in their mouth wins 🍿"** | "…first to catch one **wins.**" | pop |
| 6.8 | The live bet board fills in fast: four avatars slide to SAM, one to PRIYA. The meter races to **80 / 20**. | "WHO WOULD **YOU** BET ON?" with two pulsing buttons, SAM / PRIYA; a finger taps PRIYA | "Who would *you* bet on?" | tap, rising whoosh |
| 8.6 | A gold **UNDERDOG ×3** slams across the board. Maya's face pops in, cheering. | "under 33% = UNDERDOG ×3 points" | "Under a third of the votes? **If Priya catches it… Maya wins triple points.**" | stamp hit, crowd "ooh" |
| 12.0 | Whip-pan back into the room. Sam cracks his knuckles, smug. | "SAM · never misses 😎" | "And Sam… never misses." | swagger sting |

**What is the same and what differs:**
- **Same in both:** every fact the viewer learns (challenge, bets, 20%, UNDERDOG ×3, Maya's triple points) and its rough timing.
- **Only difference:** *where* it is shown. A keeps it in the room on phones; B shows it full screen as fast app beats.
- **Not used:** a "wait, rewind" device, because it would add a second variable.

### 14.0 s → end (identical in A and B)

| t | Picture | On screen | Voice | Sound |
|---|---|---|---|---|
| 14.0 | Sam's throw. Slow motion: the popcorn bounces off his forehead. The room gasps; Leo's hands go to his head. | "❌ SAM" | "…or does he?" | boing, gasp |
| 18.0 | Priya's first try falls past her chin. Maya covers her eyes. | "❌ PRIYA" | "Priya. Miss." | sad trombone (short) |
| 22.0 | Sam's second throw goes *way* too high and lands in Leo's curls. The room explodes laughing. | "❌❌ SAM" | "Sam… that's Leo's hair." | laugh burst |
| 27.0 | Priya's last throw. Everything goes quiet, slow motion, the popcorn turns in the air. Maya grips her phone. | "1 throw. 3× points on the line." | "Last throw. Everything on Priya." | heartbeat, silence |
| 31.0 | **CAUGHT.** Freeze frame, flash. Maya jumps up and the room erupts. | "🍿 CAUGHT!" | "**She caught it!**" | big hit, cheer |
| 33.5 | The real payoff screen (`f2_the-upset`) fitted to a phone: Maya on top, ×3. | "MAYA ×3 POINTS 🏆" | "Priya wins. And Maya? **Triple points.**" | coin cascade |
| 38.0 | Sam sulks, then laughs. Warm ending: everyone points at Priya. | — | "Never bet against the underdog." | music lift |
| 41.0 | AppReveal (the 33% rule), then the standard EndCard (family). | "Back the underdog. Win ×3 points." + "Who in your family would you NEVER bet on? 👇" | "Underdog. Free on the App Store and Google Play. Who in your family would *you* never bet on?" | outro |

## 5. Captions (draft, the same on both cuts)

```
who in your family would you NEVER bet on? 👇🍿
🐶 Underdog: the free party game on the App Store & Google Play
for game night, the holidays… even grandma's 80th 🎂

You bet on which friend wins the challenge. Back the one 33% or less believe in and win ×3 points. One phone hosts, and friends can join with the app or from their browser.

#gamenight #familygamenight #partygames #christmasgames #friendgroup
```

**Cover:** frame 0 (the popcorn over Priya's mouth with the POV bar).

## 6. Assets and cost

- **Everything exists:** the cast poses (including `sam_popcorn` and `priya_popcorn`), the popcorn props, the living room, the real bet and payoff screenshots, the logo wheel, the end card and AppReveal.
- **Drawn in code:** the popcorn flight, the bounce, the fairy lights, the chips and the meter.
- **Cost: free.** Kokoro voice, Remotion, local Whisper. No paid tools and no new ChatGPT images.

## 7. Rule check

| Rule | How this proposal meets it |
|---|---|
| Persona fit | Familiar game → family reel ✅ |
| Drinks | No drinks (Classic) ✅ |
| Adults only | Everyone is an adult ✅ |
| Wording | "×3 points" ✅; browser-join wording ✅; no competitor names ✅ |
| Full game taught to a cold viewer | Wheel → challenge → bets → underdog ×3 → payoff ✅ |
| Stakes | Spelled out at every key moment ✅ |
| Language | English only ✅ |
| Layout | Safe zone and captions off faces get checked in the build ✅ |

## 8. Schedule (Madrid time, today Mon 14 Dec)

- **Today's slots:** these depend on the two approvals. If both come quickly, the reels go out at **17:00** (EN-A), **19:00** (ES, see `SPANISH_SERIES.md`) and **21:30** (EN-B). If the first-reel approval comes late, EN-B moves to tomorrow at 14:30.
- **Bumped reels:** Test 19 (poker face, built for today) and Test 20 (search history, built for tomorrow) move back a day each. They are finished and waiting.

## 9. Open questions for the owner

- Tracker: could you add **"% at 5 s"** and **"% at 10 s"** from each reel's retention graph? Without them we can't read this test properly. I can add the two columns.
- Were yesterday's reels (T21A, T21A-ES, T21B) posted? The Spanish pair for today depends on T21A-ES being live.

## 10. Today's Spanish reel: T21A-LA (Spanish series S1, accent and wording)

- **What it is:** yesterday's T21A-ES (cup tower, "todos contra ti"), with the **same picture, voice timbre, music and 19:00 slot**. Only the Spanish changes, to neutral Latin-American:
  - "ustedes" instead of "vosotros" (e.g. "tú y Ava ganan el triple")
  - the voice re-phonemized as es-419 (seseo)
  - the same words otherwise
  - Latin-American-leaning hashtags are held back for S6, so only the accent and wording change.
- **Why this variable first:** your Spanish viewers are spread across Spain and Latin America, and this is the cheapest way to find out who we are really talking to.
  - **If T21A-LA wins on views and top countries shift to Latin America:** Spanish reels go neutral Latin-American. The next tests are S2 (a later posting time for Latin-American evenings), then S3 (same-day twins).
  - **If Spain Spanish wins or they tie:** keep Spain Spanish and test the time slot next.
- **Fair comparison:** this needs T21A-ES to have been posted yesterday at 19:00. If it wasn't, post T21A-ES today at 19:00 and T21A-LA tomorrow at 19:00.
- **Why not Spanish of Test 22 today:** Test 22 isn't approved or built yet, and building three new reels plus a translation in one day through two approval rounds is not realistic. S3 (same-day twin) will do that later.
- The full series and the reasons: `reel-research/tests/SPANISH_SERIES.md`.

## 11. Build log

- **14 Dec, T22A-StoryNeverStops (version A), first reel for the owner's OK:**
  - 48.2 s; −14.0 LUFS; peak −1.5 dBFS; no black frames.
  - Whisper transcript matches the script; the only extra words are its usual hallucination over the end-card music.
  - Bettors: Leo, Jordan and Ava back Sam; Maya backs Priya (1 of 4 = 25%).
  - The bet stamps start at frame 4, so the hook moves from frame 0, as in T21.
  - The hook runs 0–5.9 s. A has no cut at second 4 by design: the camera pulls back into the room.
  - The phones show real screenshots (bet screen, wheel screen, payoff). The logo wheel pops out of Ava's phone.
  - Drive: day folder `1KiuAp_930vtszgf8-5uDlMxRBr8msN9p`, file `1FK5Qi6XN18sHhPAgBWsmwa91OhWyEzPr`.

- **14 Dec, after the owner OKed reel A:** posting guide sent first (owner rule). Then built T22B-SecondHook (45.9 s; bridge = fast logo wheel with orbiting faces → bank card → "WHO WOULD YOU BET ON?" board + tap on Priya → real bet screen with the UNDERDOG takeover; b1 reworded to "Here's tonight's challenge." because Kokoro clipped "challenge") and T21A-LA (75.3 s). Both −14 LUFS, no black frames, transcripts match the script.
- **14 Dec 20:10:** T21A-LA refused by Instagram (too similar to T21A-ES). Replaced by **T22A-LA** (reel A in Latin-American Spanish, 50.3 s, −14 LUFS, no black frames; "Priya" pronounced the Spanish way, "Pri-ya/Prilla"). New schedule: T22B 21:30, T22A-LA 23:00.
