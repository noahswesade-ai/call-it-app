# Underdog reel playbook

4 Dec 2026. Reverse-engineered from 34 competitor reels: 28 animated and 6 real-person, from PadConsole, Insight, NextRound, Night Claw, Social Gamebox and Picoboom. Everything was measured with free local tools.

**This playbook adds to the research in `research/RESEARCH_INDEX.md`. It doesn't replace any of it.** Where it differs from `story/STRATEGY.md`, see section C ("Conflicts"). Nothing in STRATEGY.md changes until the owner decides.

**Evidence lives in:**
- `breakdowns/<account>_<id>.md`: beat sheets, transcripts and on-screen text for each reel
- `breakdowns/_observations.md`: frame-level notes
- `contact-sheets/` and `motion-strips/`: visuals
- `meta/`: raw numbers
- `calibration/`: our motion tests

**Rule tags** (A1, B3, …) are used in shot lists so every beat says which rule it applies.

**Confidence scale**
- **High:** a controlled pair, or a pattern seen across 3+ accounts
- **Medium:** one account's pair, or a consistent pattern with confounds
- **Low:** suggestive only

**One honest caveat up front.** Insight posted the **same script and animation 6+ times** and got anywhere from 3.3K to 12.2M views. Posting luck and the algorithm add huge variance. That's why the rules below lean on patterns that repeat across accounts, and why we test variants (A16).

---

## PART A: Universal rules (every reel, however it's made)

Production methods: **[P]** = clips you generate on a paid platform, assembled by Claude; **[F]** = your own footage, edited by Claude; **[C]** = built entirely by Claude in code (now with ChatGPT-drawn avatars).

### A0. HOOK-FIRST: design the first 4 seconds before anything else (owner rule, 10 Dec 2026; overrides the old order)
- **Why.** More than half of viewers scroll away in the first 4 s, in every reel posted so far. The old process was: write an app pitch → add an "attention-grabbing" caption → tweak the category and emotions to fit. That's backwards.
- **What a hook is.** A REASON TO STAY, carried by everything at once: plot, emotion, visuals, sound and voice. It is not a caption. A caption only labels a hook that is already happening on screen.
- **Forms that work:**
  - a 4-second tension clip (a brim-full cup trembling to a heartbeat)
  - a question the viewer genuinely needs answered
  - an absurd or funny contrast ("Pregame… or grandma's eightieth?")
  - a blunt, confident opener ("In this party game…", "With drinks or without them…")
- **Process, in this order:**
  1. **Hook (0–4 s).** What does the viewer SEE, HEAR and FEEL? Why can't they leave? Write it as a shot, a sound and a line of voice.
  2. **Story.** It's derived from the hook and pays it off. Build tension with mini-climaxes (a twist, a near-miss, a freeze), each carried by plot, script, visuals and emotion, then a resolution at the end.
  3. **Then** the game explanation, the category and the end card. They serve the story, never the other way round.
- **Two hook directions** (styles to choose per concept; either can also be a test variable):
  - **(1) Not an ad.** Pure intrigue. Nothing says "app" until at least 5 s.
  - **(2) Direct.** Says it's a party game and makes them WANT to watch one.
- **Audience rotation, not an A/B (owner correction, 10 Dec).**
  - Each concept targets either **family viewers** or **party viewers**, alternating concept by concept.
  - Within a concept, the variations keep the established procedure: one specific caveat per test (perspective, hook style, opener, name tag, answer timing…).
- **Party mode.** Party-targeted concepts may name party mode before the end card, and often should. The research decides per concept. Never say it's premium.
- **Day process.** Build ONE base reel first. After the owner's OK, build the day's variations.
- **Readable text.** Every caption sits on a solid dark box (`Caption` in `CupScenes.tsx`). Never bare white or yellow text on busy art.
- **Voice acts the emotion.**
  - Whisper the tension, shout the climax, let disbelief land.
  - Engine: Chatterbox (`chatterbox:turbo` in `reel-research/tools/vo.py`, one narrator via `ref`). Kokoro sounded "like reading after a xanax" (owner).
  - Short lines, real pauses, per-line `exaggeration`.
- **Images.** The owner's ChatGPT may be used for any scene the hook or story needs. It's free, and asking costs no money.
- **First build:** Test 15 (`src/reels/CupScenes.tsx`, `reel-research/tests/TEST15_hookfirst.md`).

### A0c. Pick the challenge for the persona (owner rule, 11 Dec 2026)
- **The prompt sells the app.** A well-known game (first to laugh loses) tells a party viewer "we can do this without an app". A prompt they have never tried ("text your ex 'hey', first reply wins") makes them think "the game could give us THAT".
- **Ask two questions of every prompt:** how exciting is it, and who would it excite? Familiar + PG + simple suits the **Family Organizer**. New + a bit risky or revealing + fun for the whole room to watch suits the **Pregame Crew**. Think as the persona: why would I play a party app at my next pregame, and what would I tell my friends to convince them?
- **Checked in `story/PROOF-CHECK.md` §1b.** Familiar party games are parked for family reels (e.g. the poker-face duel, `reel-research/IDEAS.md`).

### A0b. GAME STAKES AT EVERY KEY MOMENT (owner, 10 Dec 2026)
Reel viewers scroll on autopilot and retain nothing. After Underdog is introduced, every key moment (tension, stakes, emotion, resolution) spells out its game meaning in voice and caption: whose turn, who's the underdog, what's at stake (×3 points / sips for everyone who bet against them), and an open question that needs the ending ("Can he prove them all wrong?"). That ties the reel's peak emotions to the app. "Prove your friends wrong" is a core desire: use it in concepts, captions, tone and mini-climaxes. Give each stage a beat of tension and a micro-climax, and make each turn's start explicit.
- **Game framing:** never "tonight's party game" (sounds like the whole app). Say "Each round, two players go head to head". Show the in-game wheel spin (tick sound), the category landing and the real question card under that duller line as a visual mini-climax, without saying the wheel picks the category. Prefer in-game visuals (wheel, question card, real screenshots) everywhere: they're brand-authentic.

### A1. The hook names a situation your group has lived, or a risk to the friendship, on frame 0
- **Evidence.**
  - Insight's identical animation: 874K and 12.2M with "POV: how to lose friends in 30 seconds?"; 3.4K with no hook text; 3.3K with "The best game for summer???" (a generic superlative).
  - PadConsole: "4 AMIGOS. 1 SOFÁ. 0 PLANES." got 276K, vs "¿QUÉ VEMOS?" at 411.
  - NextRound: "It is three in the morning and you are all still sitting in a circle" got 148K.
- **Consistency:** 4 of 4 animated accounts. **Confidence: High.**
- **Rule:**
  - First words = the group plus a tension: boredom, a dare, a betrayal, a late-night state.
  - Never a product claim, never "best game", never a brand origin.
  - **[P][F][C]** The text is on screen from frame 0. The voiceover (if any) says the same line starting at 0.0 s.

### A2. Hook text: native caption bar OR big staccato title. Both are visible from frame 0
- **Evidence.**
  - The Insight pair (A1): a plain white bar, black system font, sentence case, held for the whole reel.
  - PadConsole: three bold lines landing at frames 0, 20 and 31, with the last line in an accent colour.
  - Every hit has readable text on its very first frame. Several flops open on a blank or fading frame.
- **Confidence:** High for "text on frame 0"; Medium for which of the two styles wins (untested for us).
- **Rule.**
  - Two hook styles:
    - **Native bar**: POV and question hooks. Looks like organic content, as the owner asked on 2 Dec.
    - **Staccato title**: situation hooks. Big and bold, as the owner asked on 3 Dec.
  - **[P][F]** Claude adds both in the edit.
  - **[C]** Use B5 type specs.

### A3. Put the viewer in the story ("you", "your group"). Never "we built an app"
- **Evidence.**
  - NextRound: "You are all sitting…" got 148K, 84K, 67K and 46K. "We always used to pre-game with Imposter… so we built our own app" got 560 in the same week.
  - PadConsole's host voice ("Tonight the gang comes to my place") got 58.7K.
- **Confidence: Medium-High.**
- **Rule.**
  - Second person, or a host speaking to friends. The brand is the tool, never the hero.
  - **[F]** Film from the host's point of view.

### A4. Teach the whole game loop in plain steps, fast, with voiceover plus word-by-word captions
- **Evidence.**
  - 18 of the 19 animated hits have voiceover. The exception (PadConsole sofa) carries every line in speech bubbles. The real-footage Picoboom hit "we can't stop playing" is music-only real chaos.
  - Every voiceover hit **starts talking at 0.0 s**.
  - Speech rate is 3.6–4.9 words/sec (median 3.8).
  - Rules come in short "then…" steps: "Then a question pops up. Everyone secretly picks… Then comes the reveal."
- **Consistency:** Insight, NextRound, Social Gamebox, Night Claw. **Confidence: High.**
- **Rule.**
  - Our loop in about 5 lines: two friends face off → the wheel picks the challenge → everyone else secretly bets → if a third or fewer back the winner, it's **UNDERDOG ×3** → reveal.
  - **[P]** Clips carry the action and the voiceover carries the rules.
  - **[F]** You record the voiceover (your own voice is free).
  - **[C]** Same, with captions synced to the voiceover word timestamps.

### A5. Name the characters on screen
- **Evidence:**
  - NextRound name pills (Lena, Nico…), Social Gamebox ("here the murderer is Lena / Nina"), Insight ("he answers Marcus").
  - Our own research: named characters get comments.
- **Confidence: Medium-High.**
- **Rule.**
  - Every character who matters gets a name pill on first appearance. Use the cast from `avatars/CAST.md`.

### A6. Use one juicy example about a friend "type", then ask the viewer to play along
- **Evidence.**
  - NextRound: "Who in your group sends the most embarrassing texts at 3 AM? … Think about it. Who would it be in your group?" The same line is the caption.
  - Insight: "Who is the ugliest person here?" in the first 6 s.
  - NextRound flop (666): a parent-perspective question ("…date your daughter?") that doesn't fit 18–30s.
- **Confidence: Medium-High.**
- **Rule.**
  - Show one real Underdog challenge or friend question that names a type everyone has in their group.
  - Then ask: "Who'd be the underdog in your group?"
  - Keep it Classic-safe and kind.

### A7. Friendship-risk humour drives comments
- **Evidence:** Insight's top comments are jokes about losing friends:
  - "Oh boy, and I thought playing Uno was risky for friendships" (59.6K likes)
  - "High risk no reward overall 2/10" (42K)
  - "'Do you want to be alone forever?' aah game" (18.8K)
  - "I actually played this once with my friends… it didn't go well" (244)
- **Confidence:** High (for comments).
- **Rule.**
  - Lean into playful betrayal: "This game might ruin our friendship" (our hook 1), "Nobody bet on her".
  - Never actually mean: Underdog's twist is that backing the friend nobody believed in **pays**.

### A8. A debatable take earns comments and saves
- **Evidence.**
  - Night Claw: "In Mafia, stop playing with villagers, it's boring" got 251K. Top comment: "The whole point is that it isn't balanced."
  - The same format with an insider lore line got 297.
- **Confidence:** Medium (one pair).
- **Rule.**
  - Organic posts can open with a mild, arguable take, e.g. "Betting on the favourite is boring." Then give something useful.

### A9. The whole group stays in frame, and reacts together
- **Evidence.**
  - PadConsole: a 4-friend sofa got 276K vs a 2-person couch at 411.
  - Night Claw: a group of villagers got 251K vs one detailed character at 297.
  - Every hit stages a line-up or circle.
- **Confidence: Medium.**
- **Rule.**
  - Default staging is everyone on the sofa or around the table. Use close-ups only for one reaction beat.
  - **[P]** Prompt for the group shot.
  - **[F]** Film wide from the TV's point of view.

### A10. Escalate visibly in the first 7 s, and end on the joke every friend group knows
- **Evidence.**
  - PadConsole hit:
    - A boredom meter climbs 38% → 100% while the friends sigh.
    - Then "¡TENGO UNA IDEA!".
    - It ends on "03:12 — 'Just one game,' we said…".
    - 11.5K shares on 16.5K likes, the highest share rate in the set.
  - The flop held the same frame for about 15 s.
- **Confidence:** Medium (the share mechanism is a strong pattern, one account).
- **Rule.**
  - Every 3–5 s something visibly rises: a meter, the bets piling up, the time on a clock.
  - The last beat is a shared-truth joke ("3 am. 'One more round.'") followed by the end card.

### A11. Familiar beats novel
- **Evidence.**
  - Social Gamebox's Wink Murder hits: 6.6M, 2.1M and 725K. Their newer, unfamiliar game got 7K (but that one is only 1–2 days old).
  - PadConsole's flop with an elderly neighbour: 277.
  - The owner's "SIIIKE" observation.
- **Confidence: Low-Medium** (a recency confound).
- **Rule.**
  - Anchor each reel in a familiar situation (sofa, group chat, holiday table) or a familiar sound.
  - The new thing (×3) arrives once the viewer already feels at home.

### A12. Length follows the story: 25–45 s is fine if every second teaches or escalates
- **Evidence.**
  - Hits run 25–66 s (median 46 s); flops 26–130 s (median 41 s), so length alone doesn't separate them.
  - The flops die from slow or static stretches: 15 s of indecision, an 84 s phone call, a 130 s camping story.
- **Confidence: Medium.**
- **Rule.**
  - Plan 25–35 s for story reels and 8–15 s for single-question reels (R9).
  - Cut any second that neither teaches nor escalates.

### A13. Audio: voice from 0.0 s, music about 10 dB under the voice, upbeat tempo, sound effects on every motion
- **Evidence.**
  - Measured: the music bed sits 10.0–10.2 dB under the voice peaks on 3 hits.
  - Hit tempos are 90–135 bpm (median 117).
  - Music-only hits carry every line in a bubble with sound effects.
  - Owner direction: no silence, meme sounds, the real "yaaay".
- **Confidence:** High (measured).
- **Rule.**
  - **[P][F][C]** Claude does the mix: voice -14 dB peak, music -24 under the voice (-16 without it), sound effects -12. See B10.

### A14. Callback ending plus a share line
- **Evidence.**
  - PadConsole's end card echoes the hook ("4 AMIGOS. 1 SOFÁ. 20+ JUEGOS.").
  - NextRound ends "Send this to someone you want to play with" / "Tag the…".
- **Confidence: Medium.**
- **Rule.**
  - The end card repeats the hook's words with the twist resolved, then the standard Underdog end card, then the question.

### A15. What the flops did (avoid all of these)
- Brand origin stories ("we built our own app")
- Insider lore
- Off-target heroes (a neighbour, a parent's view)
- A couple instead of a group
- Naming a competitor
- Static openings (more than 3 s with nothing new)
- Drinking-first framing
- Low resolution (576×1024)
- A wrong-language UI
- Generic superlatives ("best game for summer")

### A16. Expect variance: test hook variants, and repost the winner with a new hook
- **Evidence:** the same Insight reel got 3.3K–12.2M depending on the hook and the posting.
- **Confidence: High.**
- **Rule.**
  - This is exactly Strategy Test 1. Keep it, and add a native-bar variant (see C1). Reposting a winner with a new hook is legitimate.

### A17. Phone screens show the REAL app (owner rule, 9 Dec 2026)

Whenever a phone screen is on camera, it shows a **real screenshot of the Underdog app**, fitted to that phone's screen. Never a drawn or code-built imitation of the app.
- **Why (owner):** it makes the reel feel immersive, genuine and realistic. It connects the viewer to the actual app, and people who already play recognise their own screens.
- **Files:** `public/app-screens/` (copied from `~/Downloads/Underdog/App Store Screenshots/Game screens`): the wheel, call it, betting on you, the upset, trivia, stunt, know your friends, your own questions, avatars, champion.
- **Fit:** fill the screen (cover), top-aligned, never stretched, clipped to the phone's rounded corners. Use `AppPhone` in `src/reels/kit.tsx` with the phone-in-hand prop.
- **A screen you don't have** (other names, another question)? Capture it from the real running app; don't draw it. Small overlays on a real screen (a tap ripple, a highlight ring) are fine.
- Full-frame app graphics outside a phone (a big wheel or card as a title moment) are a separate thing and still allowed.

### Relatability rules for characters (any method)
- **R1. Roles from our mechanic:** the favourite (Sam), the underdog (Priya), the believer (Leo), the host (Ava), the commentator (Maya).
- **R2. One signature colour per character, always the same** (CAST.md).
- **R3. Eyes and brows do the acting.** Someone is always reacting (B9).
- **R4. Adults, varied, in places 18–30s actually spend nights:** a flat's sofa, a friend's kitchen, the holiday living room.
- **R5. Name pills on first appearance** (A5).

---

## PART B: Claude-built reels only (code)

All values are in `src/brand/motionTokens.ts` (imported by code) and mirrored in `motion-tokens.json`. Use the tokens; never invent new values in a reel.

### B1. Motion language: springs at 30 fps

| Token | Remotion config | Reach / overshoot / settle | Use | Measured from |
|---|---|---|---|---|
| `snap` | stiffness 720, damping 31 | 3 f / +10% / 7 f | Hook and title lines | PadConsole lines (frame-by-frame) |
| `pop` | 220 / 16 | 5 f / +13% / 12 f | Characters, icons, labels, chips | NextRound pops (12–20%, ~150 ms) |
| `bubble` | 100 / 9 | 7 f / +20% / 24 f | Speech bubbles, big callouts | PadConsole "¡TENGO UNA IDEA!" (+22%) |
| `land` | 120 / 11 | 7 f / +16% / 16 f | Things that fly or fall in | Social Gamebox landings (14–20%, settle ~16 f) |
| `soft` | 120 / 16 | 9 f / +3% / 14 f | Panels, end-card blocks | PadConsole end card |

**Beziers:**
- `slam` (0.16, 1, 0.3, 1), 7 f: no-bounce stamps (Night Claw "IT'S BORING")
- `out` (0.33, 1, 0.68, 1), 8 f: panels
- `exit` (0.32, 0, 0.67, 0), 6 f

**Animated on 1s:** every hit measured moves on every frame (no 2s), so we do too.

**Anticipation:** none on UI pops (none was measured). Characters only: 4 f squash before a jump.

### B2. Standard durations (frames at 30 fps)
- Group assembly:
  - first pop at f2
  - 3 f stagger
  - the whole group readable by f16
- Hook lines land at f0, f20, f31.
- Text hold: 12 f per word, 30 f minimum. The owner's "text disappeared before you could read it" problem is solved by this rule.
- Crossfade 6 f; whip 8 f. Hard cuts are the default.

### B3. Camera
- During explanation, a continuous linear push-in of +4.5%/s (Insight 11.5M: +13.5% over 3 s) or a pull-out of -2%/s (Social Gamebox).
- Punch-in ×1.08 over 4 f on a reveal; shake 14 px for 8 f on an impact (the ×3).
- Otherwise the camera is static. PadConsole never moves; the faces do the work.

### B4. Transition library
- **Hard cut:** the default, on a voiceover sentence boundary.
- **Whip:** 8 f, `exit` then `out` easing, 40 px blur. Use for time jumps.
- **Crossfade:** 6 f, for lighting or mood changes (lamp → TV glow, as in PadConsole).
- **Time-skip card:** a big clock time (e.g. "03:12") with `snap` and a tick SFX (PadConsole payoff).

### B5. Kinetic typography
- **Hook title:** Bricolage 800, 108 px, white, last line in brand pink. It sits inside SAFE (top 250, left 70, right 160, bottom 420).
- **Native bar:** a white bar at the top with ink text, Jakarta 700, 56 px, sentence case. Held for the whole reel.
- **Voiceover captions:**
  - Jakarta 800, 68 px, at most 4 words on screen.
  - Swap instantly on the Whisper word timestamps.
  - Active word in gold `#FFC23D`.
  - 6 px drop shadow, lower-middle of the frame. Never over a face (owner, 3 Dec).
- **Speech bubbles:**
  - White (normal), gold (turning point), pink (scream or peak).
  - Jakarta 800, 46 px.
  - `bubble` spring, with the tail pointing at the speaker.

### B6. Characters and shapes
- **Characters:** ChatGPT-drawn cast (`handoff/chatgpt-assets.md`), rigged in code (B9). Never code-drawn faces for the main cast.
- **Code shapes** (UI, icons, effects): rounded, chunky, with a 10 px darker "lip" under buttons and cards, as in the app.

### B7. Palette and background
- **Background:** the brand deep-purple gradient (`#2A0B4E` → `#1d0740` → `#120328`), or ChatGPT room plates tinted to it.
- **Accents:** gold `#FFC23D` (attention), pink `#FF5C7A` (challenger A, peaks), cyan `#4CC9F0` (challenger B), green `#3DDC97` (win).
- No grain or texture, so everything is flat and crisp, like the hits.
- **Scene lighting by beat:** warm (+8% gold overlay) for chatting; cool (TV-blue multiply) for game moments.

### B8. Layout and safe areas
- All text and faces stay inside SAFE.
- Faces never sit under captions or UI.
- App UI goes in the upper-middle band (y 300–900); captions in the lower-middle (y 1150–1350).

### B9. Character rig (code-animated ChatGPT puppets)
- **Layers per character:** body (master), face swap (one of 7 expressions; head region composited from the variant onto the master), arm or pose swap (pose files), name pill.
- **Blink:** every 75–150 f, randomised per character, never all together. 3 f closed (the `_blink` file).
- **Idle:**
  - breathing: scaleY ±1.2% over a 3.2 s period
  - sway: ±1.5° over 4.2 s
  - a micro-action somewhere in the group every 21–45 f (glance, brow, yawn)
- **Expression swap:** instant, plus a 4 f head squash (0.94 / 1.04).
- **Reactions:** 4 f after their cause, so the viewer sees the cause and then the effect.
- **Talk:** mouth open/neutral alternating every 3 f during that character's line.
- **Head tilt:** 6° for "thinking" or "smug".
- **Jump:** 4 f anticipation squash, 10 f airborne, 120 px high, land with `land`.
- **Parallax:** back layer 0.3×, sofa 0.6×, foreground 1.15× of the camera move.

### B10. Sound design
- **SFX on motion events, on the frame the motion starts:**
  - pop → characters and chips
  - whoosh → whips
  - tick → clock or meter
  - drumroll + riser → the reveal
  - jackpot + underdog → ×3
  - land → arrivals
  - Meme sounds for organic posts only (see PROOF-CHECK Decisions).
- **Music:** 95–130 bpm, a bright bed. It sits at -24 dB under the voice and -16 dB without it, dips 6 dB under the reveal, and hits on the ×3.
- **Voice:** -14 dB peak.
  - Free options: the owner's own voice, or local free TTS (macOS `say` or Piper).
  - Paid TTS needs the owner's explicit yes (spending rule).

### B11. Calibration report (what changed)

| Version | Change | Why (strip evidence) |
|---|---|---|
| v1 | Initial tokens from OpenCV fits | `calibration/v1_*.jpg` |
| v2 | Added `snap` (720/31) for titles. Group's first pop at f2 (was f4). `groupReadyBy` 24 → 16 | PadConsole lines reach full size in about 3 f, our `pop` took 5. NextRound's group was complete by about f16, ours at f21. `calibration/v2_*.jpg` |
| v2 | The first hook line is visible on frame 0 | PadConsole and every hit show text on frame 0; v1 started blank |
| v3 | Hook lines land at f0 / f20 / f31 (speeding up) instead of every 15 f | PadConsole frame-by-frame rhythm |

**Result:**
- v2/v3 match the hits within about 2 frames for group assembly and title snaps (`calibration/v2_grouppop_vs_nextround.jpg`, `calibration/v2_staccato_vs_padconsole.jpg`).
- The push-in matches Insight by construction (+13.5% over 3 s). OpenCV couldn't verify it because the falling shapes confuse the flow measurement.
- What's still missing vs the hits is the characters' constant micro-acting. That comes with the ChatGPT puppets (B9).

---

## C. Underdog translation, and conflicts with existing research

### How the mechanisms map to Underdog
- **×3 is the payoff beat (A10).** The escalation is the bets piling onto Sam (avatars and names stacking up, per owner direction). The reveal: "Only 1 of 4 backed Priya. 25% → UNDERDOG ×3", worded as the app words it ("33% of the vote or less = UNDERDOG ×3").
- **Hook bank fit (A1/A7):**
  - Hooks 1 ("This game might ruin our friendship"), 6 ("Nobody bet on her") and 13 ("Tag the friend you'd never bet on") fit A1/A7 best.
  - New wordings in the same family, *(ours)*:
    - "POV: you backed the friend nobody believed in."
    - "It's 1 am and you're all still on the sofa."
- **End question (A6/A14):** "Who's the underdog in your group?" It's already the Test 1 caption, so it's consistent.
- **Free first.** Films U, H and F can now be made **fully in code (free)** with the ChatGPT cast and room plates, instead of Higgsfield, without losing what made the hits work. The hits are illustrated puppets, not AI video.
  - **Recommendation:** rebuild Film U as a 25–35 s code-built story reel with the cast. Keep Higgsfield only if the owner prefers the generated-video look.
- **Which reels use the cast:**
  - R1–R4, R7 and R11 (Film U: Sam, Priya, Leo, Maya)
  - R5 and R6 (Film H: Ava plus the friends)
  - R8 (Film F: Grandma Rosa and Jake)
  - R9 can show small cast reaction faces next to the question
  - R10 (history) doesn't need the cast
- **Test 7 (voiceover vs text):** the research favours voiceover (18 of 19 animated hits). Keep the test; R11 becomes the main candidate.

### Conflicts (decided 4 Dec: the owner told Claude to always pick what the research shows is best; STRATEGY.md §5 updated)

| # | Existing research says | New evidence says | Decision (4 Dec, adopted) |
|---|---|---|---|
| C1 | STRATEGY §5: R1–R3 are **11 s**; beats 0–1.5 s "Priya catching the popcorn, frozen (payoff first)" | Hits are 25–66 s and teach the full loop (A4, A12). They open on the **situation and stakes**, not a frozen payoff. The owner already asked for the full game to be taught (3 Dec). | Make story reels **25–35 s**, opening on situation + stakes text on frame 0. The payoff stays for the end (A10). An optional 0.5 s flash-forward is allowed. |
| C2 | STRATEGY §5: "show the app by 3–8 s" | Hits show the mechanic through characters and phones by 3–10 s, and say the product name late (end of the voiceover or the end card) | Compatible: show the **app UI** (wheel, bet screen) by about 5 s, and keep the **brand name** for the end card. |
| C3 | Hook style: native-looking (2 Dec) vs big and bold (3 Dec) | Both win in different accounts (A2) | Not a real conflict. Use the native bar for POV and question hooks and the staccato title for situation hooks. Add a native-bar variant to Test 1. |
| C4 | Test 7 treats voiceover as an experiment, recorded by the owner | Voiceover is the default in 18 of 19 animated hits | Keep the test, but default story reels to voiceover. Voice: the owner's (free), or free local TTS. Paid TTS only with an explicit yes. |
| C5 | STRATEGY content rules: "game sounds only" | Already replaced on 3 Dec (meme sounds for organic) | No new conflict; the decision log already covers it. |

### Rules every reel keeps (from STRATEGY and PROOF-CHECK)
- Classic only in paid ads, and no drinks in paid ads.
- No competitor names.
- No unverifiable claims, fake reviews or "best" claims.
- Plain-text "App Store", no logos.
- The ×3 rule worded exactly as the app words it.
- The standard end card.
- Everyone on screen is an adult.
- Every reel passes `story/PROOF-CHECK.md` before it's shown to the owner.
