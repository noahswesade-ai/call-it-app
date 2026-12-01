# Cookie Face on Higgsfield (Kling 4.0, References + Elements)

Settings checked against Higgsfield's Kling 4.0 page and changelog (Dec 2026). If the UI differs,
keep the same intent: 9:16, 15 s, 1080p, References mode, one Element per character.

## 1. Make the Elements (once)

Prompt box → **@ Elements** → **New element**. Upload the image, pick the category, and use exactly this name:

| Element name | Category | Image (from `Underdog/Reels Characters`) |
|---|---|---|
| `Maya` | Character | `maya.png` |
| `Jonah` | Character | `jonah.png` |
| `Tess` | Character | `tess (cropped).png` |
| `Marcus` | Character | `marcus.png` |
| `Yuna` | Character | `yuna.png` |
| `LivingRoom` | Location | `living room.png` |

Don't use `maya.jonah.tess.png` or `marcus+yuna.png`: two people in one picture blur identities.

## 2. Settings

| Setting | Value |
|---|---|
| Model | **Kling 4.0** (not Flash) |
| Mode | **References** |
| Aspect ratio | **9:16** |
| Duration | **15 s** |
| Resolution | **1080p** |
| References | the 6 Elements above, inserted by typing `@` in the prompt (picking from My Elements, not typing the name) |
| Outputs | 1 at a time |

Fallback if Elements aren't accepted: **Seedance 2.5**, mode **References**, upload the same 6 images under
Add references, 9:16, 15 s, 1080p, bitrate High, sound on, and replace each `@Name` with the name plus
"(see her/his reference image)".

## 3. Prompts (type each @ tag by picking the Element)

### Film 1: watching the group (reels A, B, D)

```text
Vertical 9:16 animated short, 15 seconds. Animate in the exact painted style of the references: a moving 2D digital painting with blocky palette-knife colour patches, visible rough brush marks, ragged edges and flat shadow shapes. Warm lamp light, violet night shadows, small pink and cyan glows. Keep every character exactly as in their reference: same face, hair, clothes and colours. Never photorealistic, never glossy 3D, never clean anime outlines.

Setting: @LivingRoom at night. Plum sofa on the left, patterned rug in the middle, coffee table at the front right with a plate of chocolate-chip cookies and a bowl of popcorn, string lights over the window. No TV.
Cast, exactly five people: @Maya (small, quiet, mustard sweater, red band on her left wrist), @Jonah (tall, cocky, red varsity jacket with cream sleeves), @Tess (copper bob, round gold glasses, teal hoodie, one phone in her right hand), @Marcus (green plaid flannel), @Yuna (lilac cardigan, long denim skirt). Each friend holds one plain dark phone with no logo; phone screens only glow with colour, never show text or an app.

Story: at game night quiet @Maya is pushed into a "cookie face" duel with cocky @Jonah: a cookie on the forehead must reach the mouth with no hands. Everyone secretly bets on @Jonah except @Tess.
Editing: motivated cuts; during the duel @Maya is always screen-left and @Jonah screen-right.

0-2s: already in motion. @Marcus and @Yuna on the sofa, @Tess on the near sofa arm, @Maya small in the middle cushion. @Jonah stands on the rug, grins and points at @Maya; she shrinks into her sweater and gulps.
2-4s: closer on the sofa. @Marcus and @Yuna tap their phones, faces lit cyan, smirking at @Jonah. @Tess glances at @Maya, taps once, her screen glows pink on her face, a tiny smile.
4-6s: wide. @Maya and @Jonah face each other on the rug in profile and tilt their heads back; @Marcus sets one cookie on each forehead; the sofa leans in.
6-9.5s: low two-shot of both upturned faces. @Jonah pulls big grimaces, @Maya makes small focused scrunches; both cookies creep slowly toward the nose. Neither falls before 9.5s. Brief cut at 7.5s: @Yuna covers her mouth, @Tess grips her phone.
9.5-10.5s: @Jonah's cookie slides off his cheek and bounces once on the rug. He freezes, mouth open. The room gasps.
10.5-12s: @Maya's cookie slides down her nose; she snaps it into her mouth and throws both arms up, chewing.
12-15s: wide from the coffee table. @Tess springs up holding her phone high, its screen glowing bright gold; @Maya runs to her; @Jonah sinks to his knees by his fallen cookie; @Marcus and @Yuna bury their faces in their hands, laughing. The camera settles and holds still for the last 1.5 seconds. Keep the top fifth of the frame calm.

Continuity: exactly five people, exactly two cookies in the duel, the fallen cookie stays on the rug, night lighting stays the same.
Sound: natural room sound only (chatter, gasps, crunch, cheering). No music. No captions, text, signs, logos or watermarks.
```

### Film 2: over Tess's shoulder (reel C)

```text
Vertical 9:16 animated short, 15 seconds. Animate in the exact painted style of the references: a moving 2D digital painting with blocky palette-knife colour patches, visible rough brush marks, ragged edges and flat shadow shapes. Warm lamp light, violet night shadows, small pink and cyan glows. Keep every character exactly as in their reference. Never photorealistic, never glossy 3D, never clean anime outlines.

Setting: @LivingRoom at night, seen from the plum sofa looking across the rug toward the window. No TV.
Point of view: over the shoulder of @Tess, who sits on the sofa in the foreground. We see the back of her copper bob and teal hoodie, and her phone; never her face. Handheld camera with a gentle sway. @Marcus sits on her left and @Yuna on her right, partly cropped by the frame edges.
@Maya (small, mustard sweater) and @Jonah (tall, red varsity jacket) are on the rug. Phone screens only glow with colour, never show text or an app.

0-2s: already in motion. @Marcus and @Yuna smirk at @Jonah, tapping their cyan-glowing phones. @Jonah flexes jokingly; @Maya stands alone at the edge of the rug, nervous.
2-4s: the camera tips down to @Tess's phone: its screen glows half pink, half cyan. Her thumb hovers over cyan, hesitates, then taps pink; the whole screen turns pink. The camera tips back up to @Maya.
4-6s: @Maya and @Jonah face each other in profile, @Maya screen-left, and tilt their heads back; @Marcus gets up, sets one cookie on each forehead and sits back down.
6-9.5s: the camera leans forward. Both cookies creep toward the nose while the faces wiggle. Neither falls before 9.5s. @Tess's free hand grips the sofa cushion.
9.5-10.5s: @Jonah's cookie drops and bounces on the rug; @Marcus and @Yuna gasp.
10.5-12s: @Maya snaps her cookie into her mouth, spins toward the camera and points straight at @Tess, grinning.
12-15s: @Tess jumps up and the view rises; she lifts her phone toward the lens, screen glowing bright gold. @Maya runs in and high-fives her. Behind them @Jonah sinks to his knees by his fallen cookie; @Marcus and @Yuna groan with their faces in their hands. Hold steady for the last 1.5 seconds, top fifth of the frame calm.

Sound: natural room sound only. No music. No captions, text, signs, logos or watermarks.
```

## 4. After it's made

Download the MP4s, name them `film1.mp4` and `film2.mp4`, and send them to Claude. They go in
`reels/public/story/cookie-face/`, `useFootage` is switched on, and the five reels re-render with the
real game layer on top.
