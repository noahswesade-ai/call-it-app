# ChatGPT asset guide: Underdog cast, backgrounds and props

You make the drawings in ChatGPT, and Claude turns them into animated puppets in code. This guide takes you from an empty chat to a folder of finished files. It needs no design experience: copy each prompt, paste it, check the result against the checklist, and save it with the exact file name given.

**Where files go:** `call-it-app/reels/reel-research/avatars/assets/`. Make the folder if it isn't there. Just drop the files in and tell Claude "assets are in". Claude checks every file, fixes alignment itself where it can, and tells you exactly which ones to redo and with which fix-up prompt.

---

## 0. What ChatGPT draws and what Claude builds in code

The test for each element: would a ChatGPT illustration look clearly better than code, **and** still animate well as layers?

| Element | Who makes it | Why |
|---|---|---|
| Cast (all characters, every expression) | **ChatGPT** | Relatable human faces are the whole point (AVATAR_STUDY §4–7). Code-drawn faces can't match the hit's warmth. |
| Character poses for planned actions (popcorn toss, jump, point, phone up) | **ChatGPT** | Bodies and hands drawn by hand look far better than code shapes, and each pose is one swap. |
| Night living-room set (sofa scene, also Ava's flat for the host reel) as 3 parallax layers | **ChatGPT** | A lived-in room makes it relatable (window, lamp, clock, plant). Flat layers parallax well in code. |
| Holiday living room (Film F) as 3 parallax layers | **ChatGPT** | Same reason, and it carries the holiday-window test |
| Hero props: popcorn bowl, a single popcorn piece | **ChatGPT** | The popcorn is the star of Film U. A drawn piece reads as popcorn; a code circle reads as a ball (a lesson from Higgsfield). |
| Phones in hands | **ChatGPT draws the phone with a blank dark screen; code draws the screen** | The screen must show the real app UI exactly |
| Real app UI: wheel, bet screen, face-off, challenge cards, ×3 burst, QR/lobby | **Code** | Must match the real app exactly. Never AI-generated, so nothing misrepresents the product. |
| All text, captions, speech bubbles, hook text, end card, Underdog logo | **Code** (real brand fonts and assets) | Readable, exact, on-brand; AI text is unreliable |
| Motion graphics, effects, confetti, transitions, meters, scene lighting changes | **Code** | Cheaper, exact, and timed to the motion tokens |
| Soda cans, small set dressing | Part of the ChatGPT background layers | No separate files needed |

---

## 1. Before you start

- **Use ONE ChatGPT conversation for everything**, from the first prompt to the last. ChatGPT keeps the characters consistent by looking back at earlier images in the same chat. If the chat gets slow or ChatGPT starts drifting, start a new chat and upload `style_lock.png`, `cast_lineup.png` and the character's `*_master.png` first, with the message: "These are the approved style and character. Match them exactly."
- **Download each approved image right away** (click the image, then the download icon) and rename it to the exact file name given here.
- **The image size ChatGPT gives you is fine** (usually 1024×1536 portrait). Never crop or resize; Claude handles that.
- **Expect redos.** Typically 1 in 4 images needs a second try. That's normal.

**Time estimate (rough):**
- Phase 1, Film U (4 characters + room + popcorn): about 45 images, **about 1.5–2 hours**
- Phase 2, Ava for the host reel: about 9 images, **about 20–30 min**
- Phase 3, Film F (Grandma, Jake, holiday room): about 22 images, **about 45–60 min**

If your ChatGPT plan has a daily image limit, just stop and continue the next day in the same chat.

---

## 2. Prompt 1: style lock (do this first and approve it)

Paste this:

```
I'm creating a recurring cast of illustrated characters for short animated social videos. They will be cut into separate parts and animated as puppets, so the style must be clean and consistent. First, create ONE style reference image that defines the art style, using a single sample character (a young adult woman, mid 20s, medium-brown skin, dark wavy shoulder-length hair, wearing a plain cyan sweater, sitting and holding a smartphone with a blank dark screen), front 3/4 view, from mid-thigh up.

STYLE RULES (follow exactly in every image I ask for from now on):
- Flat vector illustration, modern and friendly, like a premium app illustration.
- Clean, even outlines in a dark plum colour (#170530), about the same thickness everywhere.
- Flat colour fills only. At most ONE soft highlight shape on hair. No gradients on skin or clothes, no dramatic lighting, no cast shadows, no textures, no noise.
- Adult proportions: head about 35–40% of the visible upper body, clearly an adult face, not a child.
- Big expressive eyes (white with a dark iris and a small white highlight), thick clear eyebrows, simple small nose, simple mouth, a soft rosy blush circle on each cheek.
- Simple rounded hands with 4 fingers visible maximum, nothing extra.
- Faces must read clearly at phone size.
- Colour palette to use for clothes and accents: green #3DDC97, cyan #4CC9F0, pink-red #FF5C7A, gold #FFC23D, magenta #E04FB0, purple #7A4FD0, plum #8E3B8F, navy #2A3F8F. Night-time scenes use deep purples (#1d0740, #2A0B4E).
- Fully transparent background (PNG). No floor, no shadow under the character, no text, no logos.
- Portrait canvas 1024×1536, character centred, top of the head at about 8% from the top edge, cropped at mid-thigh at the bottom edge.
```

**A good result looks like:** a friendly flat character with even outlines, no shading on the skin, a clearly adult face, a transparent background (a grey-and-white checkerboard in the preview, or ChatGPT says it's transparent), and nothing else in the picture.
**Save as:** `style_lock.png`

If you don't like the look, say what to change ("thinner outlines", "less cute, more grown-up faces", "warmer skin tones") until it's right. **Everything after this copies this style, so take your time here.**

---

## 3. Prompt 2: cast line-up (approve before anything else)

```
Using exactly the approved style from the previous image, draw the full cast standing side by side in one line-up image, front 3/4 view, from mid-thigh up, all at the same scale, with plenty of space between them, on a transparent background, no text, no name labels:

1. SAM — man, late 20s, short dark-brown hair with a small quiff, light stubble, olive skin, athletic build, green hoodie (#3DDC97), confident grin.
2. PRIYA — woman, mid 20s, long straight black hair, brown skin, petite, cyan/blue knit sweater (#4CC9F0), calm half-smile.
3. LEO — man, mid 20s, curly auburn hair, fair skin with freckles, red t-shirt (#FF5C7A), excited wide eyes.
4. MAYA — woman, late 20s, black box braids, dark-brown skin, yellow top (#FFC23D), laughing.
5. AVA — woman, about 30, dark-brown hair in a messy bun, East Asian features, magenta cardigan (#E04FB0) over a white tee, warm smile.
6. GRANDMA ROSA — woman in her 70s, short silver curly hair, light-tan skin, round glasses on a thin chain, plum cardigan (#8E3B8F) with pearl buttons, small serene smile.
7. JAKE — man, about 22, messy blond hair, light skin, tall, navy holiday jumper (#2A3F8F) with one simple white snowflake, cocky smile.

Every character must be clearly an adult and clearly different at a glance (hair shape, skin tone, colour).
```

**A good result:** 7 distinct, recognisable adults in the same style, none child-like, each in their signature colour.
**Save as:** `cast_lineup.png`

- **Not right?** Fix one person at a time: "Keep everyone else identical. Change only LEO: make his hair curlier and more auburn."
- **Too many people for one image?** Ask for 4 first (Sam, Priya, Leo, Maya), then 3 (Ava, Grandma, Jake): "Same line-up style, now only…"

Jordan (in CAST.md) isn't needed for the planned reels yet, so skip him.

---

## 4. Character puppet kits

Do one character fully before starting the next, in this order: **Sam, Priya, Leo, Maya** (Phase 1, Film U), then **Ava** (Phase 2), then **Grandma, Jake** (Phase 3).

### 4a. Master image (one per character)

```
Using the approved style and the character [NAME] exactly as in the cast line-up, create [NAME]'s MASTER image: sitting (as if on a sofa, but draw NO sofa), front 3/4 view turned slightly to the viewer's right, from mid-thigh up, both hands holding a smartphone at chest height with a plain blank dark screen (#170530, no reflections, no UI), neutral relaxed face looking at the viewer. Transparent background, portrait 1024×1536, character centred horizontally, top of head at about 8% from the top, mid-thigh at the bottom edge. No text, no shadow, no props other than the phone.
```

For Grandma, replace the phone part with: "holding a small teacup in both hands at chest height".

**Save as:** `sam_master.png`, `priya_master.png`, `leo_master.png`, `maya_master.png`, `ava_master.png`, `grandma_master.png`, `jake_master.png`

**Check:** it matches the line-up face and clothes, it's centred, the phone screen is blank and dark, and the background is transparent.

### 4b. Expression variants (made FROM the master)

Paste once per expression. Change only the bracketed part:

```
Edit the last [NAME] master image. Keep EVERYTHING identical — same pose, same body, same clothes, same phone, same position and size in the frame, same transparent background — and change ONLY the face to: [EXPRESSION].
```

| File name | [EXPRESSION] text to paste |
|---|---|
| `<name>_happy.png` | "a happy open smile, eyes slightly curved" |
| `<name>_laughing.png` | "laughing hard, eyes squeezed into happy arcs, mouth wide open showing a little teeth" |
| `<name>_shocked.png` | "shocked: eyes wide open, eyebrows high, mouth a round open O" |
| `<name>_smug.png` | "smug: one eyebrow raised, half-lidded eyes, a one-sided smirk" |
| `<name>_sad.png` | "sad and defeated: eyebrows tilted up in the middle, eyes looking down, small frown" |
| `<name>_blink.png` | "the same neutral face but with both eyes fully closed (a blink), relaxed" |
| `<name>_talk.png` | "the same neutral face but with the mouth open mid-word, as if talking" |

That's 7 per character. Use the exact names, e.g. `priya_shocked.png`.

### 4c. Poses (only these; our planned reels need nothing else)

```
Edit the last [NAME] master image. Keep the same character, face, clothes, style, scale and transparent background, and keep the hips in the same place in the frame. Change the pose to: [POSE].
```

| File name | Character | [POSE] text | Used in |
|---|---|---|---|
| `sam_popcorn.png` | Sam | "head tilted back, mouth wide open looking up, one hand raised palm up as if he just tossed something up, phone in the other hand at his side" | Film U, Sam's miss |
| `priya_popcorn.png` | Priya | "head tilted back, mouth open looking up, both hands relaxed at her sides" | Film U, Priya's catch |
| `leo_jump.png` | Leo | "standing up and jumping, both arms thrown up in celebration, mouth wide open shouting, phone held high in one hand" | Film U, the ×3 win |
| `maya_point.png` | Maya | "pointing forward at someone with one arm, laughing, phone in the other hand" | Film U reactions |
| `ava_phone_up.png` | Ava | "holding her phone up towards the viewer with one arm, screen facing the viewer (blank dark screen #170530), proud smile" | Film H, the QR code |
| `jake_blink.png` | Jake | "eyes squeezed shut and watery, grimacing, losing a staring contest" | Film F |

Grandma needs no extra pose. Her unblinking stare is `grandma_smug.png` plus `grandma_master.png`.

**Check every pose:** same face and clothes as the master, same size, and the hips roughly where they were.

---

## 5. Backgrounds (empty scenes, 3 parallax layers each)

Make a layer set **after** the characters, in the same chat.

### Night living room (Film U and Film H; it's also Ava's flat)

**Layer 1, the back:**
```
Using the approved style (flat colours, even plum outlines, no gradients except a very soft one in the night sky, no cast shadows), draw an EMPTY cosy living room at night, BACK LAYER ONLY: the back wall in deep purple tones (#2A0B4E), a large window on the left with a night city skyline and a full moon, a round wall clock showing about 11 o'clock, a warm floor lamp on the right, a small bookshelf with a plant. NO furniture in the middle, NO people, NO text. Portrait 1024×1536. Keep the middle 60% of the image calm and simple (characters and app overlays will go there), with detail towards the edges.
```
**Save as:** `bg_night_back.png`

**Layer 2, the sofa:**
```
Same room and style. Draw ONLY a long, wide three-seat sofa in a muted blue-violet (#3a1466 with lighter cushions), seen from the front, sitting low in the frame so its backrest top is at about 55% of the image height and the seat cushions at about 70%. Transparent background everywhere else. No people, no text, no shadow.
```
**Save as:** `bg_night_sofa.png`

**Layer 3, the foreground:**
```
Same room and style. Draw ONLY a low wooden coffee table at the very bottom of the frame, slightly cut off by the bottom edge, with a bowl of popcorn and three soda cans in brand colours (green, cyan, pink) on it. Transparent background everywhere else. No people, no text, no alcohol.
```
**Save as:** `bg_night_front.png`

### Holiday living room (Film F)

Same three prompts, with these changes:
- **Back:** "a warm holiday living room in the evening, a decorated Christmas tree on the left with simple round lights, a window with gentle snow, a mantelpiece with stockings on the right, warm cream and plum walls".
- **Sofa:** "a big cosy armchair-and-sofa set in plum (#8E3B8F)".
- **Front:** "a low table with a teapot, cups and a plate of biscuits".

**Save as:** `bg_holiday_back.png`, `bg_holiday_sofa.png`, `bg_holiday_front.png`

## 6. Props

```
Same style. Draw ONE single piece of popcorn, large and centred, small fluffy irregular bumpy shape, yellowish-white with a few golden-brown husk bits, clearly popcorn and NOT a ball. Transparent background, square 1024×1024, nothing else.
```
**Save as:** `prop_popcorn_piece.png`

```
Same style. Draw a big red-and-white striped popcorn bowl full of popcorn, front view, centred. Transparent background, square 1024×1024, nothing else.
```
**Save as:** `prop_popcorn_bowl.png`

---

## 7. Fix-up prompts (paste when something's wrong)

| Problem | Paste this |
|---|---|
| **Face changed** (looks like a different person) | "The face drifted. Redo it so the face matches [NAME]'s master image exactly — same face shape, eyes, eyebrows, nose, hair and skin tone. Change only the expression." |
| **Proportions off** (child-like, big head, tiny body) | "Make [NAME] clearly an adult: head about 35–40% of the visible upper body, adult face, same as the cast line-up." |
| **Background not transparent** (white or coloured) | "Make the background fully transparent (PNG with alpha). Remove any floor, shadow or colour behind the character." |
| **Off-centre, or a different size** | "Place [NAME] exactly as in the master: centred horizontally, top of the head at about 8% from the top, mid-thigh at the bottom edge, same size." |
| **Style changed** (shading, gradients, thicker lines, 3D) | "Return to the approved style exactly: flat colours, even plum outlines, no gradients, no shading, no shadows." |
| **Extra fingers, odd hands** | "Fix the hands: simple rounded cartoon hands, four fingers maximum, holding the phone naturally." |
| **Text or logos appeared** | "Remove all text, letters, numbers and logos from the image." |
| **Phone screen shows something** | "Make the phone screen a plain blank dark colour (#170530) with no UI, no light, no reflection." |
| **The pose moved the whole body** | "Keep the hips in exactly the same place and size as the master; only the arms and head should change." |

## 8. File checklist (all go in `avatars/assets/`)

- **Style and cast:** `style_lock.png`, `cast_lineup.png`
- **Phase 1:**
  - Sam: `sam_master` + 7 expressions + `sam_popcorn`
  - Priya: `priya_master` + 7 + `priya_popcorn`
  - Leo: `leo_master` + 7 + `leo_jump`
  - Maya: `maya_master` + 7 + `maya_point`
  - Set: `bg_night_back`, `bg_night_sofa`, `bg_night_front`, `prop_popcorn_piece`, `prop_popcorn_bowl`
  - (39 files)
- **Phase 2:** `ava_master` + 7 + `ava_phone_up` (9 files)
- **Phase 3:**
  - `grandma_master` + 7
  - `jake_master` + 7 + `jake_blink`
  - `bg_holiday_back`, `bg_holiday_sofa`, `bg_holiday_front`
  - (19 files)

All are PNG with a transparent background, except the back layers, which fill the frame. When you drop a phase in, tell Claude. Claude checks each file (consistency with the master, alignment, clean transparency, anything missing), rigs the puppets and renders a 4–5 s test.
