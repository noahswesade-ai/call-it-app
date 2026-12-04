# Underdog cast

Our own recurring characters, used in every reel that has people in it. They are drawn by ChatGPT from `handoff/chatgpt-assets.md` and rigged and animated by Claude in code. They aren't based on any competitor's characters.

**How the cast was designed**
- **Names.** They come from the Reel Strategy and Film U: Sam, Priya, Leo, Maya, Jordan, Ava, Grandma, Jake.
- **Looks.** The cartoon Film U stills the owner already approved fixed Sam's green hoodie, Priya's blue sweater, Leo's curly hair and red tee, and Maya's braids and yellow top. We keep those so R1–R3 and future reels match.
- **Audience** (Customer Research §2.1–2.2).
  - The Host and their friends, aged 18–30, US and UK, sharing a flat or someone's living room.
  - The Family Organizer's holiday table, ages 15–75.
  - Everyone on screen is clearly an adult.
- **Lessons from AVATAR_STUDY.md**
  - One signature colour per character, so you can name them by colour.
  - Big, expressive eyes and brows.
  - Adult proportions, with the head at about 35–40% of the visible upper body.
  - Variety you can read at phone size: hair shape, skin tone, glasses, colour.
  - The group is always shown together.
  - Roles mapped to our mechanic: favourite, underdog, believer, host.
- **Colours.** Signature colours come from the Underdog brand palette (`src/brand/theme.ts`), so the cast sits naturally next to the real app UI.

## The friend group (six adults, 20s–early 30s)

| Character | Role in stories | Personality (one line) | Look | Signature colour | Props | Typical expressions |
|---|---|---|---|---|---|---|
| **Sam** | **The favourite.** Everyone bets on him. | Confident, a bit cocky, lovable when he loses | Guy, late 20s, short dark-brown hair with a quiff, light stubble, olive skin, athletic | Green hoodie `#3DDC97` | Phone; flexes, points at himself | Smug grin, cocky wink, stunned jaw-drop when he loses |
| **Priya** | **The underdog.** Nobody bets on her, and she wins. | Quiet, dry humour, secretly competitive | Woman, mid 20s, long straight black hair, brown skin, petite | Cyan/blue sweater `#4CC9F0` | Phone; catches popcorn | Calm half-smile, focused squint, small proud smile, eyes-closed triumph |
| **Leo** | **The believer.** The only one who backs the underdog, and he cashes ×3. | Loud, loyal, all-in, the hype man | Guy, mid 20s, curly auburn hair, fair skin, freckles | Red tee `#FF5C7A` | Phone held up like a trophy | Wide-eyed hope, jump-up scream, fist pump |
| **Maya** | Bettor who backs the favourite; the group's commentator | Playful, teasing, laughs at everyone | Woman, late 20s, black box braids, dark-brown skin | Yellow top `#FFC23D` | Popcorn bowl | Laughing, pointing, hand over mouth |
| **Jordan** | Bettor who backs the favourite; the sceptic | Chill, deadpan, "this is rigged" | Guy, about 30, short black fade, dark-brown skin, tall, round glasses | Purple overshirt `#7A4FD0` (darker shade of the brand bg) | Can of soda (never alcohol in Classic) | Deadpan, eye-roll, slow-blink disbelief |
| **Ava** | **The host.** She sends the link and runs the night. | Organised, warm, slightly stressed, proud when it works | Woman, about 30, dark-brown hair in a messy bun, East Asian features | Magenta cardigan `#E04FB0` | Phone showing the QR code; snacks tray | Hopeful, relieved, proud grin, "told you" smile |

**Default seating (left to right):** Jordan, Maya, Sam, Priya, Leo, Ava.
- Sam and Priya sit in the middle, so the face-off reads instantly.
- Leo sits next to Priya, so his jump-up is close to her win.
- Ava sits at the end, nearest the "TV/phone" side, ready to host.

For 4-person scenes (as in the approved Film U stills), use Maya, Sam, Priya and Leo.

## Family (Film F, R8)

| Character | Role | Personality | Look | Signature colour | Props | Expressions |
|---|---|---|---|---|---|---|
| **Grandma (Rosa)** | **The underdog** in the staring contest | Sweet, unflappable, quietly ruthless | Woman, 70s, short silver curly hair, light-tan skin, round glasses on a chain, small smile lines | Plum cardigan `#8E3B8F` with pearl buttons | Teacup; reading glasses | Serene unblinking stare, tiny smug smile, polite wave |
| **Jake** | **The favourite**: the adult grandson everyone bets on | Sporty, overconfident, early 20s | Guy, about 22, messy blond hair, light skin, tall | Navy holiday jumper `#2A3F8F` with a simple snowflake | Phone | Cocky stare, watery-eyed blink, mock outrage |

Family extras (the other bettors at the holiday table) reuse the friend group in festive jumpers, or appear only as phones with names on the bet screen. That keeps the asset count low.

## In-app identity

In the real app, players pick animal avatars (`public/avatars/` + `public/accessories/`). When a reel shows the app UI (bet screen, face-off, ×3 burst), each character appears with the **same in-app avatar every time**, plus their name. These are code-drawn from the real assets, never AI-generated.

| Character | In-app avatar (choose once, then keep) |
|---|---|
| Sam | **bear** (picked 4 Dec: the big, confident favourite) |
| Priya | **fox** (picked 4 Dec: quiet, sly, the one who wins) |
| Leo | **dog** (picked 4 Dec: loud, loyal hype man) |
| Maya | **flamingo** (picked 4 Dec: playful show-off) |
| Jordan | **owl** (picked 4 Dec: deadpan sceptic; bets from his phone in Film U) |
| Ava | **panda** (picked 4 Dec: warm host; bets from her phone in Film U) |
| Grandma | ditto |
| Jake | ditto |

## Rig (code puppet, 4 Dec)

Code: `src/components/Puppet.tsx` (playbook B9, timings only from `CHARACTER` in `src/brand/motionTokens.ts`). Test: composition `Calib-CastRig` (`src/reels/CastTest.tsx`), render `out/Calib-CastRig.mp4`, frames in `avatars/compare/phase1_rig_*.jpg`.

- **Alignment:** every expression file is pixel-aligned with its master (torso cross-correlation: 0 px offset on all 28 variants). No fix-ups needed.
- **Head swap, not whole-image swap:** the body is always the master; only the head comes from the expression file, cut at a neck line with a 36 px feathered blend. About 2% of body pixels differ between ChatGPT variants, so whole-image swaps would make bodies shimmer. Neck lines (art px): Sam 570, Priya 620, Leo 620, Maya 620.
- **Blinks** only on the neutral face (the blink file has a neutral mouth). Seeded per character, so blinks never line up.
- **Pose files** replace the whole puppet. `leo_jump` is drawn smaller (full body), so it is scaled 1.35× with its neck mapped onto the master's neck. The other poses match the master scale.
- **Scene scale:** 0.5 at 1080×1920, four across the sofa (x 150 / 410 / 670 / 930), art bottom at y 1760 behind the coffee-table layer. Room plates at 1.25× (1280 wide, 100 px cropped each side).
- **New characters:** add their neck line to `NECK`/`HEAD_X` in `Puppet.tsx`, measure any pose drawn at a different scale (`POSE_FIT`), and log it here.

## Rules

- **Grandma Rosa stays out of party reels** (owner, 4 Dec). Party/friend-group reels (Film U, Film H, R1–R7, R9, R11) show only the friend group. Grandma appears only in the family reel (Film F, R8) or where her presence is the deliberate point of the reel (e.g. a planned "even Grandma beat him" upset). An older character dropped into a party scene looks out of place and doesn't speak to the 18–30 party audience.

- Everyone is an adult. Jake is clearly 20+.
- No alcohol in any Classic or paid scene. Soda cans, tea and popcorn only.
- The ×3 rule is worded exactly as the app words it: "33% of the vote or less = UNDERDOG ×3".
- Keep looks fixed. Any change (new outfit, holiday jumper) is an extra ChatGPT asset made from the same master, and it gets logged here.
