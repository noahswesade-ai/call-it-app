# Avatar study: human-like characters in competitor reels

3 Dec 2026. Built from contact sheets, close-up crops (`avatars/compare/padconsole_sofa_closeup.jpg`) and OpenCV measurements (`meta/motion/`). We study these characters to learn from them, not to copy them. Underdog's own cast is in `CAST.md`.

## 1. The reels studied

| Reel | Views | Character type | What to learn |
|---|---|---|---|
| PadConsole "4 amigos, 1 sofá, cero planes" | 276K (~700× median), 11.5K shares | Illustrated human avatars, 4 on a sofa | **Main style reference** |
| PadConsole "¿Qué vemos?" | 411 | Simpler outlined avatars, 2 on a sofa | Same idea, failed |
| NextRound "At 3 AM" | 148K | Bean heads with eyes and name tags (Lena, Nico, Paul, Ben, Max) | Named, coloured, minimal |
| Insight coloured heads | 5.6M | Glowing round heads, dark bodies, armchairs | Faceless except the eyes |
| Night Claw "stop playing with villagers" | 251K | Cute hooded heads in a circle | Group shown as faces |
| Social Gamebox "LENA" | 2.1M | Flat blobs with eyes, a hand holding a phone | Named roles on phones |

## 2. PadConsole hit: character design

- **Proportions.** The head is about 40% of the visible body (seen from the waist up on a sofa). Faces are wide ovals. Necks are short and visible. Hands are simple rounded mitts holding a phone or controller. Everyone is clearly a young adult: adult brows, adult hairstyles, glasses, no baby faces.
- **Face.**
  - Eyes: large white sclera, dark iris, white catch-light. The eyes carry the acting.
  - Brows: thick and dark, the second-biggest emotion carrier (worried, raised, flat).
  - Mouth: small line, smile, "o" or frown.
  - Rosy blush circles on both cheeks. Simple ears and no nose detail.
- **Render.**
  - No outlines.
  - Flat colour with one soft highlight: a white ellipse shine on the hair, and slightly lighter skin on the forehead.
  - Clothes are one flat colour each, with a darker V-collar.
  - Nothing is drawn that would break when a part moves (no cast shadows, no texture).
- **Variety.** Four looks that read instantly at phone size:
  - long straight black hair, pink top
  - short brown hair, green top
  - curly black hair with glasses, yellow top
  - ginger hair in a bun, lilac top
  
  Skin ranges from light to medium-brown. **Each person has one signature colour**, so you can name them by colour.
- **Setting (it makes the reel relatable).** A night living room: a window with a city and the moon, a wall clock at about 10 pm, a floor lamp, a bookshelf and plant, a blue sofa, a coffee table with popcorn and drink cans. Everyone is on their phone. That is the most recognisable "Saturday night doing nothing" picture there is.
- **Lighting by story beat.** Faces are warm under the lamp in the boredom scene. They are darker and cooler (TV glow) during the horror game. This is a whole-scene colour overlay, not redrawn art, which is easy to do in code.

## 3. PadConsole hit: performance

- **Constant micro-acting from frame 1.** One friend yawns (eyes closed, mouth open, 0.75–1.5 s), one raises a brow, one sighs. The camera never moves (measured: total zoom 0.1%, pan 0). All the life comes from faces.
- **Expression swaps, not smooth morphs.** Eyes, brows and mouth change between frames. These are puppet part swaps, held for several frames.
- **Shared gaze.** In the game scene all four look up at the TV at once. In the scream all four go wide-eyed together. Moving as a group reads as "us".
- **Reactions are written as speech bubbles**, not voice. White bubbles hold normal lines ("¿Qué hacemos?", "¿Una peli?", "Ya las vimos todas", "Qué aburridooo."). A yellow bubble marks the turning point ("¡TENGO UNA IDEA!"). The pink scream bubble is the peak ("¡AAAAAA!").
- **No lip-sync.** There is no voiceover; Whisper found no speech. Bubbles plus a mouth-open swap are enough.
- **Measured timings** (30 fps):
  - bubble pop: about 200 ms, with about 22% overshoot and a springy settle over about 1 s
  - title lines: pop in about 200–233 ms with about 10% overshoot, 0.5 s apart
  - end-card elements: ease-out-cubic, about 266 ms

## 4. Why the hit worked and the "same style" flop didn't

The owner's key question: "what did the hit have beyond the avatars?" Side-by-side contact sheets (`contact-sheets/padconsole_DfPsBNLgruM_*` vs `padconsole_Df7c2vQAQen_*`) show the flop isn't really the same style. It is a simpler outlined look with smaller, less expressive faces. And the story differs at every level:

| | HIT 276K | FLOP 411 |
|---|---|---|
| Group | **4 friends**: a group you can tag | **2 people**: a couple, so fewer people to tag |
| Hook | "4 AMIGOS. 1 SOFÁ. 0 PLANES.": 3 staccato beats, a situation everyone has lived | "¿QUÉ VEMOS?": a question with no stakes |
| First 7 s | A "boredom meter" climbs 38% → 100% while the friends sigh: **visible escalation** | The same frame for about 15 s ("Mmm… no sé. Elige tú.") with no escalation |
| Turning point | "¡TENGO UNA IDEA!" at 8 s | Time jump to 22:05, someone asleep |
| How it works | Shown inside the story: TV, QR code, "Jugadores 0/8 → 4/8", "Tu celular = control" | Mostly long 3D gameplay montage from 36 s |
| Peak | Horror game, all four scream: **shared emotion** | Score counter "¡OTRA RONDA!" ×1–×4 |
| Payoff | "03:12 — 'Solo una partida', dijimos…": **the joke every friend group knows** | "Esta vez, se durmió Diego." |
| End | Callback "4 AMIGOS. 1 SOFÁ. 20+ JUEGOS." + 4 avatar heads | Logo |

**Conclusion (confidence: medium-high).**
- Avatars make a reel relatable, but they don't make it shareable.
- Shares come from a **group situation the viewer has lived**: bored on the sofa, "just one more round" at 3 am. That's a reel you send to your own group chat.
- The story has to escalate visibly, and it needs a payoff that lands as a joke about friends.

## 5. Other avatar lessons

- **Faceless or minimal characters work when the eyes act.** Insight's glowing heads (5.6M) and NextRound's bean heads (148K) have no mouth detail. Their side-glances and squints sell suspicion. Colour plus eyes is enough identity.
- **Names on screen.** NextRound labels every character with a tiny pill (Lena, Nico…). Social Gamebox names roles on the phone ("Max", "Lena — Murderer"). This matches our research: named characters get comments.
- **The group is the composition.** Every hit shows the whole group at once (a sofa line-up, a circle around a table, a seating ring). Close-ups are rare, and they're reactions.
- **Emotion is literal.** Night Claw draws boredom as sleeping villagers with "z z", and PadConsole uses a meter. When a feeling can be drawn, it is.

## 6. Who the viewer sees in which character

- PadConsole's four map to familiar friend-group roles:
  - the one who asks "what do we do?"
  - the one who already saw every film
  - the dramatic one ("Qué aburridooo")
  - the one with the idea, who is also the host
- Viewers recognise themselves or one friend, which drives the **send/tag** behaviour (11.5K shares, 16.5K likes, so the share-to-like ratio is high).
- For Underdog, map the roles to our mechanic instead: the favourite, the underdog, the believer (the one who backs the underdog) and the host.

## 7. Production method and what it means for us

- **Likely method (PadConsole).** Vector illustration with a puppet rig, i.e. separate eyes, brows, mouths and arms swapped over time (After Effects / Character Animator style). No AI video. The parts stay pixel-identical across frames, which AI video can't guarantee.
- **What we do (owner decision, 3 Dec).**
  - ChatGPT draws the detailed illustration: the master pose plus expression variants per character, and optionally background layers.
  - Claude rigs and animates it in code: part swaps, blinks, head tilt, bounce, idle motion, parallax.
  - This is the same method as the hit, with ChatGPT doing the drawing.
  - Risk: ChatGPT drifts between images. The guide in `handoff/chatgpt-assets.md` controls this by doing everything in one conversation from one master per character, and by checking every file against its master.
- **Code-only fallback.** A simple code-drawn face can carry the eyes and brows (as Insight and NextRound show), but it won't reach PadConsole's level of relatable humans. That's why the owner chose ChatGPT illustration for the avatars.
