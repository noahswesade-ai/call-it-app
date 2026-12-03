# Film U — The Upset

Production package for Reels R1, R2, R3 (Test 1), plus later R4, R7 and R11.

**Scene:** four friends on a sofa at night. The wheel lands on Physical: "Who can throw a piece of popcorn in the air and catch it in their mouth first?" Confident Sam faces quiet Priya. Leo and Maya bet — only Leo backs Priya. Sam misses, Priya catches it first try, Leo jumps up.

**Duration:** ~26 seconds rendered (780 frames at 30 fps). Paced as a story, not a billboard — every beat has time to land.

**What Remotion adds (not generated):** wheel overlay, bet screen "3 on Sam · 1 on Priya", challenge card, "UNDERDOG ×3" burst, text hooks, captions, game sounds, end card.

---

## Style pivot (v2 — cartoon)

**Why:** photorealistic gave Higgsfield too many details to get wrong (popcorn became a white ball, hands spazzed, faces drifted). Cartoon style is simpler to generate, viewers already know it's AI so we lean in, and exaggerated expressions sell the emotions better.

**Visual style:** Cartoon illustration, bold black outlines, flat soft colours, warm lighting. Characters are stylised young adults with exaggerated expressions — animated-series look, not 3D Pixar. Simple cozy living room: one large couch, warm lamp glow, a few cushions. Minimal background detail.

**Cast reduced to 4** (fewer faces = more consistent generation):

| Character | Role | Look (cartoon) | Key trait |
|---|---|---|---|
| **Sam** | Dueller, favourite | Guy, dark hair, green hoodie | Confident smirk |
| **Priya** | Dueller, underdog | Girl, long dark hair, blue sweater | Quiet determination |
| **Leo** | Bettor (believer) | Guy, curly hair, red tee | Reacts big, jumps up |
| **Maya** | Bettor (backs Sam) | Girl, braids, yellow top | Fun, amused energy |

**Seating (L→R):** Maya — Sam — Priya — Leo

**Generation workflow:** Opening frames in ChatGPT (DALL-E), then animate in Higgsfield (image-to-video).

### Style anchor (paste at top of every ChatGPT prompt)

> Cartoon illustration, bold black outlines, flat soft colors, warm lighting. Characters are stylized young adults (early 20s, diverse) with exaggerated expressions — think animated series, not Pixar 3D. Simple cozy living room: one large couch, warm lamp glow, a few cushions. Minimal background detail. Vertical 9:16 format, 1080×1920.

### ChatGPT text-to-image prompts

**Still 0 (opening freeze frame):**
> [style anchor]
> Four friends sit side by side on a big couch, each holding a glowing phone. They're mid-laugh — big open smiles, eyes crinkled. Left to right: Maya (girl, braids, yellow top), Sam (confident guy, dark hair, green hoodie), Priya (thoughtful girl, long dark hair, blue sweater), Leo (animated guy, curly hair, red tee). Warm golden lamp light from the left. A bowl of popcorn sits on the couch between them. Cozy game night energy.

**Clip A frame (reaching for phones):**
> [style anchor]
> Same four friends on the couch, now leaning forward with wide excited eyes, staring at their phones. Sam has a cocky smirk — he looks confident. Priya is focused, brow slightly furrowed, determined. Leo bounces with excitement. Maya watches with an amused grin. Their phones glow.

**Clip B frame (the toss attempt):**
> [style anchor]
> Sam stands up from the couch, head tilted back, mouth wide open. A single piece of popcorn floats in the air just above his face — he's about to miss it. His eyes are crossed looking up. Leo cringes with one eye closed, Maya covers her mouth laughing, Priya watches calmly with a slight smile. Comedic energy.

**Clip C frame (catch + celebration):**
> [style anchor]
> Priya stands, eyes closed, triumphant smile — she just caught the popcorn in her mouth. Leo is mid-leap off the couch, arms thrown up, mouth wide open in shock, pure hype energy. Sam sits back stunned, jaw dropped. Maya points at Priya, laughing. Joyful chaos.

### Higgsfield image-to-video prompts

**Clip A (from Clip A frame → 6 seconds):**
> The four friends lean forward on the couch, looking at their phones. Sam smirks and nods slowly, confident. Priya squints at her phone with quiet focus. Leo bounces in his seat with excitement. Maya grins. Gentle, warm movement. Camera holds still. 6 seconds.

**Clip B (from Clip B frame → 6 seconds):**
> Sam tilts his head back further, mouth wide open. The piece of popcorn drops and bounces off his nose. He flinches and grabs his face in surprise. The others react: Leo winces, Maya covers her mouth laughing, Priya watches calmly with a slight knowing smile. Hold on the reactions. Camera holds still. 6 seconds.

**Clip C (from Clip C frame → 7 seconds):**
> Priya opens her eyes slowly, surprised grin spreading across her face. A beat of stillness. Then Leo explodes off the couch, arms thrown up, celebrating wildly. Sam slumps back, jaw dropped, shaking his head. Maya points and laughs. The energy builds from quiet triumph to loud celebration. Camera holds still. 7 seconds.

---

> **Note:** Sections 1–6 below are from the original photorealistic v1. They are kept for reference but the cartoon prompts above supersede them for R1–R3 production.

---

## 1. Cast

Six friends, all early 20s, visually distinct so viewers can tell them apart in fast cuts. Names appear on screen (Remotion overlay).

| Character | Role | Look | Key trait |
|---|---|---|---|
| **Sam** | Dueller, the favourite | Male, athletic build, short dark-brown hair, light stubble, olive skin. Navy crew-neck tee, jeans, white trainers. | Confident — leans back, easy grin |
| **Priya** | Dueller, the underdog | Female, petite, long straight black hair past her shoulders, brown skin. Oversized sage-green sweater, black leggings, bare feet on the sofa. | Quiet — small smile, calm eyes |
| **Leo** | Bettor (the believer) | Male, medium build, curly auburn hair, fair skin, freckles. Burgundy hoodie, grey joggers, socks. | Expressive — reacts big, jumps up |
| **Maya** | Bettor (backs Sam) | Female, medium build, shoulder-length wavy blonde hair, light skin. White cropped tee, high-waisted jeans, bracelets. | Fun energy — nudges Jordan |
| **Jordan** | Bettor (backs Sam) | Male, tall and lean, short black hair in a fade, dark-brown skin. Grey graphic tee, olive cargo pants, black sneakers. | Relaxed — leans on the armrest |
| **Ava** | Bettor (backs Sam) | Female, medium build, dark-brown hair in a messy bun, East Asian features. Coral-pink cardigan over a black tank top, blue jeans. | Warm — laughs easily |

**Seating order (left to right, facing camera):** Jordan — Maya — Sam — Priya — Leo — Ava. Sam and Priya are in the centre so the face-off reads instantly.

---

## 2. Character sheet image prompts

Create one Higgsfield Element (type: Character) per person. Generate each sheet as a single image with **front view, three-quarter view, and back view** on a **plain mid-grey (#808080) background**, full body, studio lighting, no props, no text. Use the same visual style across all six sheets so the cast looks like they belong together.

**Style lock for all sheets:** Photorealistic, 35 mm film grain, warm skin tones, soft studio fill light, no visible logos, no text, no watermarks, plain mid-grey background (#808080).

### Sam — Character Sheet

```
GLOBAL STYLE: Photorealistic character sheet, 35 mm film grain, soft studio fill light, warm skin tones, plain mid-grey background.

CHARACTERS: One young man, early 20s, athletic build, 5'11", short dark-brown hair neatly tousled, light stubble, olive skin, brown eyes. Wearing a plain navy blue crew-neck t-shirt, medium-wash straight-leg jeans, white low-top trainers. Confident relaxed posture, slight smile, hands at sides.

LAYOUT: Three full-body views side by side — front view (facing camera), three-quarter view (turned 45° right), back view (facing away). Same person, same outfit, same lighting in all three.

LOCKS: No logos, no text, no other people, no props, no patterned background. Plain mid-grey (#808080) background only.
```

### Priya — Character Sheet

```
GLOBAL STYLE: Photorealistic character sheet, 35 mm film grain, soft studio fill light, warm skin tones, plain mid-grey background.

CHARACTERS: One young woman, early 20s, petite build, 5'3", long straight black hair past her shoulders, brown skin, dark-brown eyes, small silver stud earrings. Wearing an oversized sage-green crewneck sweater (sleeves cover half her hands), black leggings, bare feet. Calm neutral expression, slight closed-mouth smile, hands clasped in front.

LAYOUT: Three full-body views side by side — front view (facing camera), three-quarter view (turned 45° right), back view (facing away). Same person, same outfit, same lighting in all three.

LOCKS: No logos, no text, no other people, no props, no patterned background. Plain mid-grey (#808080) background only.
```

### Leo — Character Sheet

```
GLOBAL STYLE: Photorealistic character sheet, 35 mm film grain, soft studio fill light, warm skin tones, plain mid-grey background.

CHARACTERS: One young man, early 20s, medium build, 5'9", curly auburn-red hair (medium length, slightly messy), fair skin with freckles across nose and cheeks, green-hazel eyes. Wearing a burgundy zip-up hoodie (half-zipped over a white tee), grey joggers, grey socks. Animated expression, open grin, hands at sides with energy.

LAYOUT: Three full-body views side by side — front view (facing camera), three-quarter view (turned 45° right), back view (facing away). Same person, same outfit, same lighting in all three.

LOCKS: No logos, no text, no other people, no props, no patterned background. Plain mid-grey (#808080) background only.
```

### Maya — Character Sheet

```
GLOBAL STYLE: Photorealistic character sheet, 35 mm film grain, soft studio fill light, warm skin tones, plain mid-grey background.

CHARACTERS: One young woman, early 20s, medium build, 5'6", shoulder-length wavy blonde hair (natural, not platinum), light skin, blue-grey eyes, thin gold hoop earrings. Wearing a white cropped crewneck tee, high-waisted medium-wash jeans, stacked thin bracelets on left wrist. Playful expression, one-sided smile, hands at hips.

LAYOUT: Three full-body views side by side — front view (facing camera), three-quarter view (turned 45° right), back view (facing away). Same person, same outfit, same lighting in all three.

LOCKS: No logos, no text, no other people, no props, no patterned background. Plain mid-grey (#808080) background only.
```

### Jordan — Character Sheet

```
GLOBAL STYLE: Photorealistic character sheet, 35 mm film grain, soft studio fill light, warm skin tones, plain mid-grey background.

CHARACTERS: One young man, early 20s, tall lean build, 6'1", short black hair in a medium fade, dark-brown skin, brown eyes. Wearing a heather-grey crewneck graphic tee (abstract geometric print, no text), olive cargo pants, black low-top sneakers. Relaxed posture, slight easy smile, one hand in pocket.

LAYOUT: Three full-body views side by side — front view (facing camera), three-quarter view (turned 45° right), back view (facing away). Same person, same outfit, same lighting in all three.

LOCKS: No logos, no text on clothing, no other people, no props, no patterned background. Plain mid-grey (#808080) background only.
```

### Ava — Character Sheet

```
GLOBAL STYLE: Photorealistic character sheet, 35 mm film grain, soft studio fill light, warm skin tones, plain mid-grey background.

CHARACTERS: One young woman, early 20s, medium build, 5'5", dark-brown hair pulled up in a messy bun with loose strands framing face, East Asian features, warm brown eyes, small gold necklace. Wearing a coral-pink open cardigan over a black scoop-neck tank top, medium-blue jeans, white ankle socks. Warm expression, mid-laugh, hands relaxed at sides.

LAYOUT: Three full-body views side by side — front view (facing camera), three-quarter view (turned 45° right), back view (facing away). Same person, same outfit, same lighting in all three.

LOCKS: No logos, no text, no other people, no props, no patterned background. Plain mid-grey (#808080) background only.
```

---

## 3. Location plate

One Higgsfield Element (type: Location) for the living room.

### Living Room — Location Plate

```
GLOBAL STYLE: Photorealistic interior, 35 mm film grain, warm golden-hour lighting from a floor lamp and string lights, cosy night-time atmosphere.

LOCATION (@LivingRoom): A small modern apartment living room at night. A wide L-shaped sofa in charcoal grey with mismatched throw pillows (mustard yellow, cream, dusty pink). A low wooden coffee table in front with a half-empty bowl of popcorn, a few drinks in glasses, and phones scattered. Behind the sofa: a bookshelf with books and small plants, warm string lights draped across the top. A floor lamp with a warm-white bulb in the corner. The room is slightly messy — lived in, not staged. Hardwood floor, a woven rug under the coffee table.

FRAMING: Wide shot from directly in front of the sofa, eye level, showing the full seating area and the coffee table. No people.

LOCKS: No people, no visible screens or TV, no logos, no text, no windows showing daylight. Night-time only.
```

---

## 4. Storyboard — Film U (R1/R2/R3 version, 11 s)

The first 1.5 s is the payoff frozen; the actual footage starts at the rewind. The hook text, bet screen, ×3 burst and end card are Remotion overlays. Three generated clips (A, B, C) plus one still frame (Still 0).

| Shot | Time | What we see (generated clip) | Camera | Remotion overlay | Sound |
|---|---|---|---|---|---|
| 1 | 0–1.5 s | **Still 0 FREEZE:** Priya, eyes wide, popcorn just caught. Leo beside her starting to rise, mouth open. The others look stunned. | Static, medium close-up on Priya and Leo | **Hook text** (varies by reel: R1/R2/R3). Slight zoom-in in post. | Silence, then a low bass hit |
| 2 | 1.5–4 s | **Clip A (first half) — REWIND:** the group on the sofa, Sam holds up a phone, they pick up their own phones and bet. Sam and Priya don't bet (they're the duellers). Leo grins privately. | Wide shot → medium, eye level, static with micro-drift | **Wheel overlay** (VHS rewind transition) → **Bet screen** "3 on Sam · 1 on Priya" | Wheel spin → Bet lock-in (game assets) |
| 3 | 4–7 s | **Clip B:** Sam stands, grabs popcorn, throws it up — misses. Laughs. Grabs another, throws — misses again. The group cracks up. | Medium shot, slight low angle on Sam | **Challenge card** fading in/out | Room laughter, popcorn bouncing |
| 4 | 7–9.5 s | **Clip C:** Priya catches it first try. Eyes widen with surprise. Leo LEAPS off the sofa, fists in the air. The others groan and laugh. | Medium shot → widens as Leo leaps | **"UNDERDOG ×3" burst** + Leo's name | Catch silence → gasps → celebration (game asset) |
| 5 | 9.5–11 s | — (no generated clip) | — | **End card:** "Bet on your friends. Back the underdog." / "Free to play" / "Friends join from their browser, no download" / "App Store" | End card jingle (game asset) |

---

## 5. Clip prompts (still frame → video workflow)

**How it works:** for each clip you generate a **still opening frame** (text-to-image), then animate it into a **video clip** (image-to-video on Higgsfield Canvas).

**Default model:** Kling 4.0 — References mode, 9:16, 1080p.
**Fallback:** Seedance 2.5 — 9:16, 1080p, matching reference images attached.
**Elements to attach to every prompt:** @Sam, @Priya, @Leo, @Maya, @Jordan, @Ava (Character), @LivingRoom (Location).

### MASTER DESCRIPTION — copy this block word-for-word into every prompt

The master block locks the room, the lighting, the clothing, and the seating so nothing drifts between separately generated frames. Paste it at the top of every text-to-image and image-to-video prompt, then add only the action and camera lines that change per clip.

```
GLOBAL STYLE: Photorealistic, 35 mm film grain, shallow depth of field. No text anywhere in the image, no logos on any clothing, no watermarks, no extra people beyond the six named below.

LOCATION (@LivingRoom): A small modern apartment living room at night. A charcoal-grey L-shaped sofa with mismatched throw pillows — one mustard-yellow, one cream, one dusty-pink. A low oval wooden coffee table in front of the sofa with a half-full glass bowl of popcorn, two short drinking glasses, and several smartphones. Behind the sofa: a tall wooden bookshelf filled with colourful books and small potted plants, with warm-white string lights (small round bulbs) draped across the top shelf. A brass floor lamp with a warm-white Edison bulb stands in the right corner. Hardwood floor, a woven jute rug under the coffee table. No television, no monitors, no windows showing daylight.

LIGHTING: Warm 3200K throughout. The brass floor lamp (camera-right corner) is the key light. The string lights along the top of the bookshelf are the fill. No cool-white light, no overhead fluorescent, no blue tones.

CHARACTERS AND SEATING (left to right, as the camera sees them):
1. @Jordan — far left, on the armrest of the L-shape. Tall, lean, early 20s, short black hair in a medium fade, dark-brown skin. Wearing a heather-grey crewneck t-shirt with an abstract geometric print (no text, no brand), olive cargo pants, black low-top canvas sneakers. One arm draped over the back of the sofa.
2. @Maya — to @Jordan's right. Medium build, early 20s, shoulder-length wavy blonde hair (natural, not platinum), light skin, thin gold hoop earrings. Wearing a white cropped crewneck tee, high-waisted medium-wash jeans, stacked thin gold bracelets on her left wrist.
3. @Sam — centre-left. Athletic build, early 20s, short dark-brown hair neatly tousled, light stubble, olive skin. Wearing a plain navy-blue crewneck t-shirt, medium-wash straight-leg jeans, white low-top trainers.
4. @Priya — centre-right, next to @Sam. Petite, early 20s, long straight black hair past her shoulders, brown skin, small silver stud earrings. Wearing an oversized sage-green crewneck sweater (sleeves cover half her hands), black leggings, bare feet tucked under her on the sofa.
5. @Leo — to @Priya's right. Medium build, early 20s, curly auburn-red hair (medium length, slightly messy), fair skin with freckles across nose and cheeks, green-hazel eyes. Wearing a burgundy zip-up hoodie half-zipped over a white crewneck tee, grey joggers, grey socks.
6. @Ava — far right, on the L-section of the sofa. Medium build, early 20s, dark-brown hair in a messy bun with loose strands framing her face, East Asian features, small gold pendant necklace. Wearing a coral-pink button-front cardigan over a black scoop-neck tank top, medium-blue jeans, white ankle socks.

ACTIVE REFERENCES: @Sam @Priya @Leo @Maya @Jordan @Ava @LivingRoom
```

### How the prompts are structured

The master block is already included in full at the top of every text-to-image prompt below — just copy the whole code block and paste it into Higgsfield. Each prompt is structured as:
1. **The master block** (room, lighting, clothing, seating — identical in every prompt)
2. **SCENE ACTION:** what is different in this specific moment
3. **CAMERA:** the framing for this clip
4. **LOCKS:** any additional restrictions for this clip

Every image-to-video prompt starts with:
1. A reminder line about the opening frame
2. The specific motion and timing

---

### Still 0 — The Payoff Freeze (for Shot 1, 0–1.5 s)

A **still image only** — no video. It opens the reel frozen, with the hook text over it.

**Text-to-image prompt:**

```
GLOBAL STYLE: Photorealistic, 35 mm film grain, shallow depth of field. No text anywhere in the image, no logos on any clothing, no watermarks, no extra people beyond the six named below.

LOCATION (@LivingRoom): A small modern apartment living room at night. A charcoal-grey L-shaped sofa with mismatched throw pillows — one mustard-yellow, one cream, one dusty-pink. A low oval wooden coffee table in front of the sofa with a half-full glass bowl of popcorn, two short drinking glasses, and several smartphones. Behind the sofa: a tall wooden bookshelf filled with colourful books and small potted plants, with warm-white string lights (small round bulbs) draped across the top shelf. A brass floor lamp with a warm-white Edison bulb stands in the right corner. Hardwood floor, a woven jute rug under the coffee table. No television, no monitors, no windows showing daylight.

LIGHTING: Warm 3200K throughout. The brass floor lamp (camera-right corner) is the key light. The string lights along the top of the bookshelf are the fill. No cool-white light, no overhead fluorescent, no blue tones.

CHARACTERS AND SEATING (left to right, as the camera sees them):
1. @Jordan — far left, on the armrest of the L-shape. Tall, lean, early 20s, short black hair in a medium fade, dark-brown skin. Wearing a heather-grey crewneck t-shirt with an abstract geometric print (no text, no brand), olive cargo pants, black low-top canvas sneakers. One arm draped over the back of the sofa.
2. @Maya — to @Jordan's right. Medium build, early 20s, shoulder-length wavy blonde hair (natural, not platinum), light skin, thin gold hoop earrings. Wearing a white cropped crewneck tee, high-waisted medium-wash jeans, stacked thin gold bracelets on her left wrist.
3. @Sam — centre-left. Athletic build, early 20s, short dark-brown hair neatly tousled, light stubble, olive skin. Wearing a plain navy-blue crewneck t-shirt, medium-wash straight-leg jeans, white low-top trainers.
4. @Priya — centre-right, next to @Sam. Petite, early 20s, long straight black hair past her shoulders, brown skin, small silver stud earrings. Wearing an oversized sage-green crewneck sweater (sleeves cover half her hands), black leggings, bare feet tucked under her on the sofa.
5. @Leo — to @Priya's right. Medium build, early 20s, curly auburn-red hair (medium length, slightly messy), fair skin with freckles across nose and cheeks, green-hazel eyes. Wearing a burgundy zip-up hoodie half-zipped over a white crewneck tee, grey joggers, grey socks.
6. @Ava — far right, on the L-section of the sofa. Medium build, early 20s, dark-brown hair in a messy bun with loose strands framing her face, East Asian features, small gold pendant necklace. Wearing a coral-pink button-front cardigan over a black scoop-neck tank top, medium-blue jeans, white ankle socks.

ACTIVE REFERENCES: @Sam @Priya @Leo @Maya @Jordan @Ava @LivingRoom

SCENE ACTION: @Priya is standing in front of the sofa (between seats 3 and 5), having just caught a piece of popcorn in her mouth. Her eyes are wide with delighted surprise, mouth closed around the popcorn, a grin breaking through. @Leo (seat 5) is half-rising off the sofa beside her, mouth open in shock and joy, one fist starting to pump upward. @Sam (seat 3) is still seated, jaw dropped, staring at @Priya. @Maya (seat 2) has both hands on the sides of her face in disbelief. @Jordan (seat 1) is leaning forward, mouth open. @Ava (seat 6) has her hand clapped over her mouth. The popcorn bowl on the coffee table is visibly less full than before.

CAMERA: Medium close-up on @Priya and @Leo, the others softer in the background but all visible. Eye level, completely static — this is a frozen moment.

LOCKS: This is a freeze frame. All motion is implied, not happening. No blur, no motion trails. @Priya's catch must be unambiguous — her mouth is closed around the popcorn, not mid-toss.
```

**Audio:** None (Remotion adds silence then a bass hit).
**R11 voiceover:** None — voiceover hasn't started yet.
**Acceptance checks:** Priya's catch is clear (mouth closed, not mid-air). Leo is visibly rising, not seated. All six present and recognisable. The bookshelf, string lights, floor lamp, coffee table with popcorn bowl are all visible. Warm 3200K lighting, no cool tones.
**If it fails:** If faces distort with six people, crop to Priya and Leo only (medium close-up, shoulders up), with the others as blurred shapes behind.

---

### Clip A — The Setup: Sofa to Betting (Shots 2–3, ~5 s)

Combines the old Clips 1 and 2. Everyone is seated the entire time — first looking at Sam's phone, then picking up their own phones to bet. One continuous clip, one generation, zero risk of the room or clothing changing between the two moments.

**Text-to-image prompt (opening frame):**

```
GLOBAL STYLE: Photorealistic, 35 mm film grain, shallow depth of field. No text anywhere in the image, no logos on any clothing, no watermarks, no extra people beyond the six named below.

LOCATION (@LivingRoom): A small modern apartment living room at night. A charcoal-grey L-shaped sofa with mismatched throw pillows — one mustard-yellow, one cream, one dusty-pink. A low oval wooden coffee table in front of the sofa with a half-full glass bowl of popcorn, two short drinking glasses, and several smartphones. Behind the sofa: a tall wooden bookshelf filled with colourful books and small potted plants, with warm-white string lights (small round bulbs) draped across the top shelf. A brass floor lamp with a warm-white Edison bulb stands in the right corner. Hardwood floor, a woven jute rug under the coffee table. No television, no monitors, no windows showing daylight.

LIGHTING: Warm 3200K throughout. The brass floor lamp (camera-right corner) is the key light. The string lights along the top of the bookshelf are the fill. No cool-white light, no overhead fluorescent, no blue tones.

CHARACTERS AND SEATING (left to right, as the camera sees them):
1. @Jordan — far left, on the armrest of the L-shape. Tall, lean, early 20s, short black hair in a medium fade, dark-brown skin. Wearing a heather-grey crewneck t-shirt with an abstract geometric print (no text, no brand), olive cargo pants, black low-top canvas sneakers. One arm draped over the back of the sofa.
2. @Maya — to @Jordan's right. Medium build, early 20s, shoulder-length wavy blonde hair (natural, not platinum), light skin, thin gold hoop earrings. Wearing a white cropped crewneck tee, high-waisted medium-wash jeans, stacked thin gold bracelets on her left wrist.
3. @Sam — centre-left. Athletic build, early 20s, short dark-brown hair neatly tousled, light stubble, olive skin. Wearing a plain navy-blue crewneck t-shirt, medium-wash straight-leg jeans, white low-top trainers.
4. @Priya — centre-right, next to @Sam. Petite, early 20s, long straight black hair past her shoulders, brown skin, small silver stud earrings. Wearing an oversized sage-green crewneck sweater (sleeves cover half her hands), black leggings, bare feet tucked under her on the sofa.
5. @Leo — to @Priya's right. Medium build, early 20s, curly auburn-red hair (medium length, slightly messy), fair skin with freckles across nose and cheeks, green-hazel eyes. Wearing a burgundy zip-up hoodie half-zipped over a white crewneck tee, grey joggers, grey socks.
6. @Ava — far right, on the L-section of the sofa. Medium build, early 20s, dark-brown hair in a messy bun with loose strands framing her face, East Asian features, small gold pendant necklace. Wearing a coral-pink button-front cardigan over a black scoop-neck tank top, medium-blue jeans, white ankle socks.

ACTIVE REFERENCES: @Sam @Priya @Leo @Maya @Jordan @Ava @LivingRoom

SCENE ACTION: All six friends are seated in their positions on the charcoal L-shaped sofa. @Sam (seat 3) holds up his smartphone toward the group with his right hand, showing them the screen — his expression is a confident grin. @Priya (seat 4) has a calm small smile, looking at @Sam's phone. @Leo (seat 5) leans forward with his hands on his knees, eager grin. @Maya (seat 2) is mid-nudge, her left elbow touching @Jordan's arm. @Jordan (seat 1) leans on the armrest, relaxed, one arm draped over the back. @Ava (seat 6) is laughing warmly, one hand on her knee. The popcorn bowl on the coffee table is about three-quarters full. Several phones lie face-down on the coffee table and in laps.

CAMERA: Wide shot at eye level, all six faces clearly visible, the full bookshelf and string lights in the background. Static.

LOCKS: @Sam's phone screen faces the group, NOT the camera. All other phones are face-down on the table or in laps, not in hands yet.
```

**Image-to-video prompt:**

```
The room, lighting, clothing, and seating are exactly as shown in the opening frame. Nothing about the location, the bookshelf, the string lights, the floor lamp, the coffee table, or any character's outfit changes at any point.

Animate over 5 seconds:
0–1 s: @Sam lowers his phone and sets it on the coffee table. The group reacts with excited energy — @Leo rubs his hands together, @Maya nudges @Jordan.
1–2 s: One by one, everyone picks up their own phones from the coffee table and their laps. @Sam does not pick up a phone — he crosses his arms and leans back with a confident smirk. @Priya does not pick up a phone either — she sits calmly, hands in her sweater sleeves.
2–4 s: The four bettors (@Leo, @Maya, @Jordan, @Ava) look down at their phones and tap. Quick glances toward @Sam and @Priya. @Leo grins privately to himself while tapping.
4–5 s: One by one the bettors finish and look up. @Leo is last — he raises his eyes with a slow, knowing grin.

Camera holds static with only subtle handheld micro-drift. No zoom, no pan. All six faces stay visible throughout. No text appears. No clothing changes. No background changes. The bookshelf, string lights, and floor lamp remain visible the entire time.

AUDIO: Room ambience — quiet laughter, sofa fabric rustling, a glass clinks, then soft phone-screen taps. No music, no dialogue.
```

**Audio:** Room ambience → phone taps. No music.
**R11 voiceover:** *"Two friends get picked to face off. Tonight: Sam and Priya."*
**Acceptance checks:** All six in correct seats the entire time. Clothing unchanged from opening frame. Sam and Priya never hold phones (they're the duellers, not the bettors). The bookshelf, string lights, floor lamp, and coffee table all remain visible and unchanged. Leo's knowing grin at the end contrasts with Sam's confidence.
**Remotion trim note:** The generated Clip A video has glitchy animations at the very start. In Remotion, trim the beginning to exactly the moment @Sam and @Maya's hands touch as they reach for their phones. Everything after that point is good.
**If it fails:** If six people cause face drift, generate a 3-s version (just the phone-pickup moment) and handle the rest in Remotion with a longer bet-screen overlay.

---

### Clip B — Sam Misses (Shot 4, ~4 s)

Sam stands up to try the challenge. He throws one piece and misses — it bounces off his chin and falls to the floor. The group laughs at him. He looks frustrated and defeated. One throw, one miss, keeping it simple for Higgsfield.

**Text-to-image prompt (opening frame):**

```
GLOBAL STYLE: Photorealistic, 35 mm film grain, shallow depth of field. No text anywhere in the image, no logos on any clothing, no watermarks, no extra people beyond the six named below.

LOCATION (@LivingRoom): A small modern apartment living room at night. A charcoal-grey L-shaped sofa with mismatched throw pillows — one mustard-yellow, one cream, one dusty-pink. A low oval wooden coffee table in front of the sofa with a half-full glass bowl of popcorn, two short drinking glasses, and several smartphones. Behind the sofa: a tall wooden bookshelf filled with colourful books and small potted plants, with warm-white string lights (small round bulbs) draped across the top shelf. A brass floor lamp with a warm-white Edison bulb stands in the right corner. Hardwood floor, a woven jute rug under the coffee table. No television, no monitors, no windows showing daylight.

LIGHTING: Warm 3200K throughout. The brass floor lamp (camera-right corner) is the key light. The string lights along the top of the bookshelf are the fill. No cool-white light, no overhead fluorescent, no blue tones.

CHARACTERS AND SEATING (left to right, as the camera sees them):
1. @Jordan — far left, on the armrest of the L-shape. Tall, lean, early 20s, short black hair in a medium fade, dark-brown skin. Wearing a heather-grey crewneck t-shirt with an abstract geometric print (no text, no brand), olive cargo pants, black low-top canvas sneakers. One arm draped over the back of the sofa.
2. @Maya — to @Jordan's right. Medium build, early 20s, shoulder-length wavy blonde hair (natural, not platinum), light skin, thin gold hoop earrings. Wearing a white cropped crewneck tee, high-waisted medium-wash jeans, stacked thin gold bracelets on her left wrist.
3. @Sam — centre-left. Athletic build, early 20s, short dark-brown hair neatly tousled, light stubble, olive skin. Wearing a plain navy-blue crewneck t-shirt, medium-wash straight-leg jeans, white low-top trainers.
4. @Priya — centre-right, next to @Sam. Petite, early 20s, long straight black hair past her shoulders, brown skin, small silver stud earrings. Wearing an oversized sage-green crewneck sweater (sleeves cover half her hands), black leggings, bare feet tucked under her on the sofa.
5. @Leo — to @Priya's right. Medium build, early 20s, curly auburn-red hair (medium length, slightly messy), fair skin with freckles across nose and cheeks, green-hazel eyes. Wearing a burgundy zip-up hoodie half-zipped over a white crewneck tee, grey joggers, grey socks.
6. @Ava — far right, on the L-section of the sofa. Medium build, early 20s, dark-brown hair in a messy bun with loose strands framing her face, East Asian features, small gold pendant necklace. Wearing a coral-pink button-front cardigan over a black scoop-neck tank top, medium-blue jeans, white ankle socks.

ACTIVE REFERENCES: @Sam @Priya @Leo @Maya @Jordan @Ava @LivingRoom

SCENE ACTION: @Sam is standing upright in front of the sofa, between the coffee table and the sofa. He faces the camera with a confident, cocky grin. His right hand is raised to chest height, and he holds ONE SINGLE small white popcorn kernel pinched between his thumb and forefinger — clearly visible, one tiny piece. His left hand hangs relaxed at his side. He is about to toss it up and try to catch it in his mouth. Behind him on the sofa, in their same seats: @Priya (seat 4) watches with a slight amused smile, hands in her sweater sleeves. @Leo (seat 5) leans forward with an eager grin, hands on his knees. @Maya (seat 2) watches with excitement, biting her lower lip. @Jordan (seat 1) leans on the armrest, smiling. @Ava (seat 6) watches with an amused half-smile. The bookshelf with string lights is fully visible behind the sofa. The floor lamp glows in the right corner. The popcorn bowl sits on the coffee table — @Sam has already taken a piece from it.

CAMERA: Medium shot, slight low angle looking up at @Sam. @Sam is the focal point in the foreground. The five seated friends are visible in the mid-ground behind him, slightly softer in focus but all recognisable. The bookshelf and string lights are in the background. Static.

LOCKS: @Sam is the only person standing. He holds exactly ONE piece of popcorn — a single small white kernel between his thumb and forefinger. His hand is NOT inside the bowl. The other five are seated in their exact positions.
```

**Image-to-video prompt:**

```
Everything in the opening frame stays exactly the same — room, lighting, clothing, seating. The five seated characters stay in their seats.

Animate over 4 seconds. @Sam flicks the small piece of popcorn upward, then his hand DROPS to his side and STAYS STILL — it does not follow the popcorn. Only his head tilts back.

0–1 s: @Sam flicks the popcorn straight up. Hand drops to his side immediately. He tilts his head back, mouth open. The small, fluffy, yellowish-white piece of popcorn rises about 30 cm.
1–2.5 s: The popcorn falls and BOUNCES off his chin, ricochets left, and falls to the hardwood floor. It is a normal-sized piece of popcorn — small, bumpy, irregular shape. @Sam looks down at it, disappointed. His shoulders slump.
2.5–4 s: The group LAUGHS AT him — @Maya points at @Sam laughing, @Leo doubles over, @Jordan shakes his head grinning, @Ava covers her mouth. Nobody claps. @Sam shakes his head, defeated, hands at his sides.

No clapping. No slow motion. No text. The popcorn is a normal small piece of popped corn, not a ball.
```

**Audio:** Popcorn tossing, bouncing off skin, hitting floor, group laughter. No clapping. No music.
**R11 voiceover:** *"First to catch popcorn in their mouth wins. Everyone else secretly bets. Three on Sam. One on Priya."*
**Acceptance checks:** Popcorn clearly misses Sam's mouth — bounces off his chin and lands on the floor, visible the whole way. The group is laughing at him, not clapping or cheering. Sam looks frustrated/defeated, not amused. All five seated characters remain in the same seats with the same clothing. The bookshelf, string lights, and floor lamp are still visible.
**If it fails:** If the popcorn still disappears mid-air, try Seedance 2.5 instead — it may handle small-object physics better. If Sam still looks happy, add "his smile drops, he frowns, he looks annoyed at himself" to the prompt.

---

### Clip C — Priya Catches It and Leo Erupts (Shots 5–6, ~6 s)

Combines the old Clips 4 and 5. Priya catches the popcorn, then Leo leaps up. One continuous clip so the room, lighting, and everyone's position flow naturally from the catch to the celebration with no generation boundary in between.

**Text-to-image prompt (opening frame):**

```
GLOBAL STYLE: Photorealistic, 35 mm film grain, shallow depth of field. No text anywhere in the image, no logos on any clothing, no watermarks, no extra people beyond the six named below.

LOCATION (@LivingRoom): A small modern apartment living room at night. A charcoal-grey L-shaped sofa with mismatched throw pillows — one mustard-yellow, one cream, one dusty-pink. A low oval wooden coffee table in front of the sofa with a half-full glass bowl of popcorn, two short drinking glasses, and several smartphones. Behind the sofa: a tall wooden bookshelf filled with colourful books and small potted plants, with warm-white string lights (small round bulbs) draped across the top shelf. A brass floor lamp with a warm-white Edison bulb stands in the right corner. Hardwood floor, a woven jute rug under the coffee table. No television, no monitors, no windows showing daylight.

LIGHTING: Warm 3200K throughout. The brass floor lamp (camera-right corner) is the key light. The string lights along the top of the bookshelf are the fill. No cool-white light, no overhead fluorescent, no blue tones.

CHARACTERS AND SEATING (left to right, as the camera sees them):
1. @Jordan — far left, on the armrest of the L-shape. Tall, lean, early 20s, short black hair in a medium fade, dark-brown skin. Wearing a heather-grey crewneck t-shirt with an abstract geometric print (no text, no brand), olive cargo pants, black low-top canvas sneakers. One arm draped over the back of the sofa.
2. @Maya — to @Jordan's right. Medium build, early 20s, shoulder-length wavy blonde hair (natural, not platinum), light skin, thin gold hoop earrings. Wearing a white cropped crewneck tee, high-waisted medium-wash jeans, stacked thin gold bracelets on her left wrist.
3. @Sam — centre-left. Athletic build, early 20s, short dark-brown hair neatly tousled, light stubble, olive skin. Wearing a plain navy-blue crewneck t-shirt, medium-wash straight-leg jeans, white low-top trainers.
4. @Priya — centre-right, next to @Sam. Petite, early 20s, long straight black hair past her shoulders, brown skin, small silver stud earrings. Wearing an oversized sage-green crewneck sweater (sleeves cover half her hands), black leggings, bare feet tucked under her on the sofa.
5. @Leo — to @Priya's right. Medium build, early 20s, curly auburn-red hair (medium length, slightly messy), fair skin with freckles across nose and cheeks, green-hazel eyes. Wearing a burgundy zip-up hoodie half-zipped over a white crewneck tee, grey joggers, grey socks.
6. @Ava — far right, on the L-section of the sofa. Medium build, early 20s, dark-brown hair in a messy bun with loose strands framing her face, East Asian features, small gold pendant necklace. Wearing a coral-pink button-front cardigan over a black scoop-neck tank top, medium-blue jeans, white ankle socks.

ACTIVE REFERENCES: @Sam @Priya @Leo @Maya @Jordan @Ava @LivingRoom

SCENE ACTION: @Priya has just stood up from seat 4 and is now standing in front of the sofa, in the same spot where @Sam was standing. She holds a single piece of white popcorn between her right thumb and forefinger at chest height, looking at it with quiet focus, a trace of a calm smile. @Sam is now seated back in seat 3, watching her with an amused, skeptical expression — arms crossed, slight smirk, he doesn't think she'll catch it. @Leo (seat 5) is on the edge of his seat, eyes locked on @Priya, hands gripping his knees. @Maya (seat 2) watches with raised eyebrows. @Jordan (seat 1) leans forward slightly. @Ava (seat 6) has her hands clasped together in anticipation. The bookshelf with string lights is fully visible behind the sofa. The floor lamp glows in the right corner. The popcorn bowl on the coffee table is less full than before (@Sam took pieces earlier).

CAMERA: Medium shot, slight low angle (matching Clip B's angle). @Priya is the focal point in the foreground. The five seated friends are visible behind her, slightly softer in focus. The bookshelf and string lights are in the background. Static.

LOCKS: @Priya is the only person standing. @Sam is seated back in seat 3 with arms crossed. The other four are in their exact seats. @Priya holds exactly one piece of popcorn.
```

**Image-to-video prompt:**

```
The room, lighting, clothing, and seating are exactly as shown in the opening frame. Nothing about the location, the bookshelf, the string lights, the floor lamp, the coffee table, or any character's outfit changes at any point.

CRITICAL — @Priya's hand motion: she tosses the popcorn with ONE quick upward flick of her right hand, then her hand DROPS IMMEDIATELY back to her side and STAYS STILL. Her hand does NOT follow the popcorn, does NOT track it through the air, does NOT reach up toward her mouth. The toss is a single quick motion, then the hand is done and hangs relaxed at her side. Only her head tilts back to catch it.

Animate over 6 seconds:
0–0.5 s: @Priya flicks the single popcorn kernel upward with one quick motion of her right hand. Her hand immediately drops back to her side and stays there. She tilts her head back slightly and opens her mouth.
0.5–1.5 s: The popcorn arcs up about 25 cm and drops cleanly into her open mouth. She closes her mouth. Her hands are both at her sides. A beat of complete silence from the group.
1.5–2.5 s: @Priya's eyes widen with genuine surprise — eyebrows shoot up, an involuntary open-mouthed grin. She didn't expect to catch it. Behind her, @Sam's jaw drops, his arms uncross. @Leo's eyes go huge.
2.5–3.5 s: @Leo LAUNCHES off the sofa (seat 5), both fists pumping above his head, mouth wide open in a triumphant yell. He is instantly the most energetic person in the frame.
3.5–5 s: @Maya shoves @Jordan's shoulder in disbelief. @Jordan throws his head back groaning. @Ava claps her hand over her mouth, eyes wide. @Sam sinks back into the sofa, shaking his head with a rueful but genuine grin.
5–6 s: @Leo lands on his feet and turns toward @Priya with arms spread wide — a "I believed in you!" gesture. @Priya covers her mouth with both hands, grinning behind them, eyes crinkled with joy.

Camera holds at the same angle through the catch (0–2.5 s), then widens slightly as @Leo leaps (2.5–6 s) to keep everyone in frame. Subtle handheld shake from @Leo's landing impact. One popcorn kernel, natural gravity, no slow motion. No text appears. No background changes. The bookshelf, string lights, and floor lamp remain visible. @Priya's right hand stays at her side from the moment she releases the popcorn until after the catch.

AUDIO: The soft flick of the toss, a tiny pop of the catch, dead silence for one beat, then gasps turning into @Leo's triumphant yell, overlapping groans, laughter, the thud of @Leo's feet landing, sofa springs. No music.
```

**Audio:** Catch → silence → gasps → Leo's yell → group chaos. No music.
**R11 voiceover:** *"Here's the twist: if a third of the room or fewer backed the winner, those bets pay triple. Sam misses. Priya… catches it. Leo was the only one who believed. Triple points."*
**Acceptance checks:** The catch is unambiguous — popcorn enters Priya's mouth. Priya's expression shifts from calm to surprised. Leo's celebration is the biggest reaction in the frame. All six present, all clothing unchanged. The room (bookshelf, string lights, floor lamp, coffee table) is consistent with Clips A and B throughout. Sam's navy tee, Priya's sage sweater, Leo's burgundy hoodie — all match.
**If it fails:** If too much happens in 6 s, split at the 2.5 s mark — one clip for the catch (opening frame = Priya holding popcorn), one for Leo's celebration (opening frame = Leo mid-leap). Use the catch clip's last frame as the celebration clip's reference image to lock the room.

---

## 6. How to generate

1. **Character sheets first** (section 2). Generate each one as a text-to-image. Send them back — I'll check that the face is consistent across the three views, the outfit is right, and all six share a cohesive look.
2. **Location plate** (section 3). Generate as text-to-image. Send it back for a check.
3. **Set up Elements** on Higgsfield: upload each approved character sheet as a Character Element (@Sam, @Priya, @Leo, @Maya, @Jordan, @Ava) and the location as a Location Element (@LivingRoom).
4. **Still 0 (the freeze frame).** Generate as text-to-image. No video — this opens the reel frozen. Send it back for a check.
5. **Clips A, B, C, in order.** For each one:
   - Copy the entire **text-to-image code block** from section 5 and paste it into Higgsfield (the master block is already included — no extra steps).
   - Generate the **opening frame** and send it. I'll check composition and character consistency.
   - Once approved, copy the **image-to-video code block** and animate it. Send the video.
   - I'll check motion, continuity, and expression. If accepted, move to the next clip.
6. Once everything is approved, I'll assemble R1, R2 and R3 in Remotion with the game overlays.

**Consistency between clips:** the master block is already included in every prompt — just copy and paste the whole code block each time, don't edit anything inside it. Attach all six character Elements and the location Element to every prompt. If a character still drifts between clips, also attach the previous clip's approved opening frame as an extra reference image.

---

## 7. What Remotion adds per reel (v2 pacing)

Composited in post, **not** in the generated clips. Total ~26 s. Every beat has time to land — this is a story, not a billboard.

| Shot | Time | Dur | Generated asset | Remotion overlay | Pacing note |
|---|---|---|---|---|---|
| 1 | 0–4.5 s | 4.5 s | Still 0 (frozen) | **Hook text** (varies per reel) + very slow zoom | Text fades in at 0.4 s, holds through scene. Reader has 4 full seconds. |
| 2 | 4.5–10.5 s | 6 s | Clip A (0.9×) | **Wheel** spins 0.3–2.3 s, lands at 2.3 s, fades at 3 s. **Bet chips** pop in at 3.7 s, hold 2.3 s. | Beat between wheel landing and bets. Chips hold long enough to read. |
| 3 | 10.5–16.5 s | 6 s | Clip B (0.9×) | **Challenge card** pops in at 0.3 s, **holds until 4 s** (3.7 s reading time), fades out. | Card stays while Sam attempts. Miss plays after card fades. |
| 4 | 16.5–22.5 s | 6 s | Clip C (0.9×) | **"UNDERDOG ×3" burst** at 3.3 s — well after the catch (~1.5 s). Confetti. | Catch plays. Reactions build. Beat. THEN burst. Rising action → payoff. |
| 5 | 22.5–26 s | 3.5 s | None | **End card** with CTA | Tagline + "Play free" + store line. Longer hold. |

**Hook text per reel (Shot 1):**
- **R1:** "This game might ruin our friendship."
- **R2:** "Nobody bet on her."
- **R3:** "Everyone backs the favourite. Whoever backs the underdog wins ×3."

---

## 8. R11 Voiceover script (Test 7)

R11 uses the same Film U footage but with a spoken voiceover instead of text. The voiceover is recorded by you or a friend — your own voice, natural, conversational, like explaining the game to someone at a party. Not a podcast voice, not a hype voice. Just a friend telling you about a game.

| Clip | Time | Voiceover line | What's on screen |
|---|---|---|---|
| A (first half) | 0–3 s | "Two friends get picked to face off. Tonight: Sam and Priya." | The group on the sofa, wheel overlay |
| A (second half) | 3–5 s | "First to catch popcorn in their mouth wins. Everyone else secretly bets." | Betting on phones, bet screen overlay |
| B | 5–8 s | "Three on Sam. One on Priya." | Sam misses twice, challenge card |
| C (catch) | 8–10 s | "Here's the twist: if a third of the room or fewer backed the winner, those bets pay triple." | Priya catches it |
| Still 0 | 10–12 s | "Sam misses. Priya… catches it." | Payoff freeze frame (brief hold) |
| C (celebration) | 12–14 s | "Leo was the only one who believed. Triple points." | Leo's celebration, ×3 burst |
| End card | 14–15 s | "Back the underdog." | End card |

**Recording tips:** speak at a walking pace, not fast. Pause before "catches it" for a beat — that's where the drama is. "Back the underdog" is the last line, said with quiet conviction, not shouting. Record in a quiet room, phone voice memo is fine, we can clean it up. Total: about 15 seconds of speech.
