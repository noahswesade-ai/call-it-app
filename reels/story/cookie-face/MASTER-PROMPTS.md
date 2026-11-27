# Cookie Face: master video prompts (Film 1 and Film 2)

Written with the `animated-short-film` skill after inspecting the owner's plates in
`Underdog/Reels Characters/`. Paste each prompt into an image-to-video model that takes
**5 image references**, runs **15 s** and outputs **9:16**.

## Reference map (upload in exactly this order)

| # | File | Role | Checked |
|---|---|---|---|
| 1 | `living room.png` | Location only. **Not the first frame** (the film opens mid-game, with people in the room). | Plum sofa on the left, rug in the middle, coffee table with cookies and popcorn at front right, night window with string lights at back right, lamp back left. No TV, no text. |
| 2 | `maya.png` | Identity: Maya | Curly high bun, mustard sweater, light jeans, white socks and no shoes, thin red band on her **left** wrist. |
| 3 | `jonah.png` | Identity: Jonah | Black hair styled up, stubble, red varsity jacket with cream sleeves and no lettering, white tee, charcoal joggers, white high-tops. |
| 4 | `tess (cropped).png` | Identity: Tess | Cropped from `maya.jonah.tess.png` (not repainted). Copper bob, round gold glasses, teal hoodie, black leggings, chunky pink sneakers, phone in her **right** hand. |
| 5 | `marcus+yuna.png` | Identity: Marcus (left) and Yuna (right) | Marcus: short twists, small earring, green plaid flannel, cream tee, brown cords. Yuna: long black hair with bangs, lilac cardigan, long denim skirt, white socks. |

Don't upload `maya.jonah.tess.png`: its Maya and Jonah differ slightly from their own
sheets, and two versions of a face make the model drift.

**Fix before generating (recommended):** Marcus's sneakers have a swoosh-like mark that reads
as a real brand logo. In your image tool, edit **only the shoes** ("make the sneakers plain
white with no logo or side marks") and keep everything else identical. The prompts also ask
for plain sneakers, but fixing the reference is more reliable.

**If your tool takes only 4 references:** use `living room.png`, `maya.jonah.tess.png` and
`marcus+yuna.png` (3 files), and change the reference lines to match.

## Film 1: watching the group (used by variants A, B and D)

```text
CRITICAL STYLE LOCK: animate the supplied images' painted visual language throughout. A moving 2D digital painting: broad blocky palette-knife colour patches, visible rough brush marks, ragged painted edges, simplified flat shadow shapes, loose background detail. Skin, knitwear and denim keep their painted patchy texture. Warm golden lamp light against violet night shadows, with small pink and cyan glows. Never convert to photorealism, glossy CGI, smooth plastic surfaces or clean vector or anime outlines. Do not restyle.

Reference 1: the location, a cosy apartment living room at night (plum sofa on the left, patterned rug in the middle, wooden coffee table at front right holding a plate of chocolate-chip cookies and a bowl of popcorn, night-city window with string lights at back right, floor lamp at back left). Use it as the set, not as the first frame.
Reference 2: MAYA's identity. Reference 3: JONAH's identity. Reference 4: TESS's identity. Reference 5: MARCUS (left figure) and YUNA (right figure).

Cast, exactly five people, constant all film:
MAYA, small and quiet, curly dark high bun, oversized mustard-yellow sweater, light-blue jeans, white socks with no shoes, one thin red band on her left wrist.
JONAH, tall and broad, black hair styled up, stubble, red varsity jacket with cream sleeves and no lettering, white T-shirt, charcoal joggers, plain white high-tops.
TESS, copper-red bob, round gold glasses that stay on, teal hoodie, black leggings, chunky pink sneakers, her one phone always in her right hand.
MARCUS, lanky, short twists, green plaid flannel over a cream T-shirt, brown corduroys, plain white sneakers.
YUNA, long straight black hair with blunt bangs, lilac cardigan, long denim skirt, white socks and plain white sneakers.
Phones: each friend holds exactly one plain dark phone with no logo. The table keeps only the cookies and popcorn. Phone screens show only a soft glow of colour, never text, icons or an app.

Story: at game night, quiet Maya is pushed into a "cookie face" duel with cocky Jonah (a cookie on the forehead must reach the mouth with no hands). Everyone secretly bets on Jonah except Tess. Jonah's cookie falls; Maya's lands in her mouth; Tess, the only one who backed her, wins big.
Editing: motivated cuts with consistent screen direction. During the duel, Maya is always screen-left and Jonah screen-right.

0.0–2.0s: medium-wide from behind the coffee table, the scene already in motion. Marcus and Yuna on the sofa, Tess perched on the near sofa arm, Maya tucked small in the middle cushion. Jonah stands on the rug at screen-right, grins and points straight at Maya; Maya shrinks into her sweater and gulps. Sound: lively room chatter, Jonah's laugh.
2.0–4.0s: closer shot along the sofa. Marcus and Yuna hunch over their phones, thumbs tapping, faces lit cyan by their screens, smirking toward Jonah. Tess glances at Maya, taps once, and her screen glows pink on her face; a tiny private smile. Sound: soft phone taps.
4.0–6.0s: wide shot. Maya and Jonah now stand facing each other on the rug in profile, Maya screen-left, Jonah screen-right. Marcus takes two cookies from the plate and sets one on each forehead as they tilt their heads back. Tess and Yuna lean forward on the sofa in the left foreground. Sound: a rising "ooooh" from the friends.
6.0–9.5s: low-angle two-shot of both upturned faces. Jonah pulls big exaggerated grimaces; Maya makes small focused scrunches. Both cookies creep slowly down toward the bridge of the nose. Neither cookie falls before 9.5s. One brief cut at about 7.5s: Yuna covers her mouth and Tess grips her phone, then back to the duel. Sound: held breath, giggles, a nervous hum.
9.5–10.5s: Jonah's cookie slides off his cheek, drops and bounces once on the rug. Jonah freezes with his mouth open. Sound: the room gasps.
10.5–12.0s: medium on Maya. Her cookie slides down her nose and she snaps it into her mouth, then throws both arms up, chewing, sweater sleeves flapping. Sound: crunch, a burst of cheering.
12.0–15.0s: wide shot from the coffee-table side. Tess springs up from the sofa arm and raises her phone high in her right hand, its screen glowing bright gold. Maya runs to Tess. Jonah sinks to his knees beside his fallen cookie while Marcus and Yuna bury their faces in their hands, laughing and groaning. The camera settles and holds steady for the last 1.5 seconds. The top fifth of the frame (string lights and window) stays calm and uncluttered. Sound: cheering and laughter.

Continuity: exactly five people and no extras. Exactly two cookies in the duel; the others stay on the plate. Jonah's fallen cookie stays on the rug where it landed. Maya's red band stays on her left wrist. Tess's glasses stay on. Night lighting stays constant. No TV appears.
Motion: real weight and contact. Heads tilt back before the cookies are placed, the cookies slide with friction, the dropped cookie falls and bounces, Tess pushes off from the sofa arm, Maya's feet stay planted during the duel.
Audio: native in-room sound only (voices, gasps, crunch, cheering) with no music and no speech captions. A custom mix is added afterwards.

From first frame to last, the same painted world, character designs and rough edges remain visible. No captions, text, signs, logos or watermarks. No shift to realism or glossy 3D.
```

## Film 2: Tess's point of view (used by variant C)

Upload the same 5 references in the same order.

```text
CRITICAL STYLE LOCK: animate the supplied images' painted visual language throughout. A moving 2D digital painting: broad blocky palette-knife colour patches, visible rough brush marks, ragged painted edges, simplified flat shadow shapes, loose background detail. Skin, knitwear and denim keep their painted patchy texture. Warm golden lamp light against violet night shadows, with small pink and cyan glows. Never convert to photorealism, glossy CGI, smooth plastic surfaces or clean vector or anime outlines. Do not restyle.

Reference 1: the location, a cosy apartment living room at night (plum sofa, patterned rug, coffee table with a plate of chocolate-chip cookies and popcorn, night-city window with string lights, floor lamp). Use it as the set, not as the first frame.
Reference 2: MAYA's identity. Reference 3: JONAH's identity. Reference 4: TESS's identity; she is the camera, so we see only her hands, teal hoodie sleeves and her phone, never her face. Reference 5: MARCUS (left figure) and YUNA (right figure).

First-person point of view of TESS, sitting on the plum sofa, looking across the rug toward the window wall. Handheld camera at her eye height with gentle natural sway. Her right hand holds one plain dark phone with no logo low in the frame; her teal hoodie cuffs are visible.
Cast, exactly four people visible plus Tess's hands, constant all film:
MAYA, small and quiet, curly dark high bun, oversized mustard-yellow sweater, light-blue jeans, white socks with no shoes, one thin red band on her left wrist.
JONAH, tall and broad, black hair styled up, stubble, red varsity jacket with cream sleeves and no lettering, white T-shirt, charcoal joggers, plain white high-tops.
MARCUS, lanky, short twists, green plaid flannel, cream T-shirt, brown corduroys, plain white sneakers.
YUNA, long straight black hair with blunt bangs, lilac cardigan, long denim skirt.
Phone screens show only a soft glow of colour, never text, icons or an app.

Story: Tess is the only friend who bets on quiet Maya in a "cookie face" duel against cocky Jonah, and she wins big.
Editing: one continuous handheld point-of-view take, with Tess's head turns motivating every change of view.

0.0–2.0s: already in motion. Marcus and Yuna sit beside Tess on the sofa, smirking and tapping their own cyan-glowing phones while looking at Jonah. Jonah stands on the rug and flexes jokingly at the sofa. Maya stands alone at the edge of the rug, small and nervous. Sound: chatter, Jonah's laugh.
2.0–4.0s: Tess looks down at her phone. Its screen glows half pink, half cyan. Her thumb hovers over the cyan half, hesitates, then taps the pink half; the whole screen turns pink. She looks back up at Maya. Sound: one soft tap.
4.0–6.0s: Maya and Jonah face each other on the rug in profile, Maya screen-left and Jonah screen-right, and tilt their heads back; Marcus gets up and sets one cookie on each forehead, then sits back down. Sound: friends' "ooooh".
6.0–9.5s: the view leans forward. Both cookies creep slowly toward the bridge of the nose while the faces wiggle; Jonah grimaces wildly, Maya makes small focused scrunches. Tess's free left hand grips the sofa cushion at the bottom of the frame. Neither cookie falls before 9.5s. Sound: held breath, giggles.
9.5–10.5s: Jonah's cookie drops and bounces once on the rug; Marcus and Yuna gasp. Sound: gasp.
10.5–12.0s: Maya snaps her cookie into her mouth, spins toward the camera and points straight at Tess, chewing and grinning. Sound: crunch, cheer.
12.0–15.0s: the view rises quickly as Tess jumps up. Her right hand lifts the phone toward the lens, its screen glowing bright gold. Maya runs in and slaps a high five with Tess's free left hand. Behind them Jonah sinks to his knees beside his fallen cookie, while Marcus and Yuna groan with their faces in their hands. The view settles and holds steady for the last 1.5 seconds, the top fifth of the frame calm. Sound: cheering and laughter.

Continuity: we never see Tess's face. Exactly one phone, always in Tess's right hand. Exactly two cookies in the duel; the fallen one stays on the rug. Maya's red band stays on her left wrist. Night lighting stays constant. No TV.
Motion: credible handheld sway, a real push up from the sofa when Tess stands, cookies that slide with friction, a high five with real contact.
Audio: native in-room sound only (voices, gasps, crunch, cheering) with no music and no speech captions. A custom mix is added afterwards.

From first frame to last, the same painted world, character designs and rough edges remain visible. No captions, text, signs, logos or watermarks. No shift to realism or glossy 3D.
```

## Settings (both films)

| Setting | Value |
|---|---|
| Model | A video model that accepts 5 image references and 15 s (for example Seedance 2.0). Kling and others work if they take enough references. |
| Type | Reference-to-video (image-to-video with multiple references) |
| Aspect | 9:16 vertical |
| Duration | 15 s |
| Resolution | The highest native setting offered (1080p if available). Don't upscale afterwards. |
| Audio | On (native room sound), no music |
| References | 1 `living room.png`, 2 `maya.png`, 3 `jonah.png`, 4 `tess (cropped).png`, 5 `marcus+yuna.png` |

**If your tool stops at 10 s:** generate Film 1 as two clips, 0–9.5 s and 9.5–15 s (keep the
same timestamps but renumber the second clip from 0). That split is exactly the cut variant D needs.

**Run one test first.** Generate Film 1 once, then send it to Claude before making more. Check:
same faces, five people, one phone each, no logos, and the cookie falls where it should.
Keep every finished generation; don't regenerate one that's already good.

## After the films come back

Save them as `film1.mp4` and `film2.mp4` and send them to Claude. They go in
`reels/public/story/cookie-face/`, and the reels `CookieFace-A`, `-B`, `-C`, `-D1` and `-D2`
render with the real captions, challenge card, ×3, game sounds and end card on top.
