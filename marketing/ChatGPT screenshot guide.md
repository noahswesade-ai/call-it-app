# Underdog store screenshots: ChatGPT guide

Everything ChatGPT needs is in this folder (`App Store Screenshots`). You can share just this folder with ChatGPT instead of the whole Underdog folder. That folder also holds unrelated school PDFs.

- `Game screens/` has real captures from the app at iPhone Pro Max resolution, named by the frame they're for.
- `Brand/` has the logo, app icon and the two character sheets.
- `Finished/` is where your final images go.

The full research, with sources, is in `Underdog store screenshot research.md`.

## The plan in one minute

- **Make 9 frames (a 10th is optional).** App Store upload order: 1, 2, 3, 4, 5, 6, 7, 9, 8, then 10 if made. Google Play (8 slots): 1, 2, 3, 4, 5, 7, 9, 8 (frame 6 left out). The same order is in the Launch Plan tab. The first 3 do almost all the work: they're what shows in App Store search, and most people decide from them in a few seconds without scrolling.
- **Every frame is a real game screen**, shown big as a floating screen card with rounded corners, on Underdog's purple. A cartoon animal from the game breaks out of the card's edge, and a short bold caption sits at the top. Apple requires most screenshots to show the real app, and Google requires the actual experience. This keeps both happy and looks premium, not like a bare screenshot.
- **No phones, no hands, no people.** Apple only allows its own unmodified iPhone frames, so an AI-drawn iPhone breaks its rules. Google discourages devices and hands.
- **Hero idea:** nobody else in this category has betting with underdog odds. The gold ×3 is Underdog's hook and leads the set.

## Words you must not use in any image

These get listings rejected or are against the rules:
- Free, #1, Best, Top, New, Download, Play now
- prices ($4.99), awards, ratings or download counts
- drink, shots, chug, beer, or any glasses or bottles

Captions also take up no more than about 20% of the image. Spicy is only named, never shown.

## Order and captions

| # | Shows (attach) | Caption | Why |
|---|---|---|---|
| 1 | Bettor screen "Who wins? Call it!" (`F1`) | **Bet on your friends** / *Back the underdog. Win ×3.* | The whole promise in one frame |
| 2 | Upset payout: the underdog wins, everyone who backed them (and the underdog) gets ×3 (`F2`) | **Call the upset. Triple points.** / *The underdog and everyone who backed them score ×3* | The emotional payoff |
| 3 | Challenge wheel spinning (`F3`) | **Spin. Face off. Call it.** | How a round works |
| 4 | Two phones: "the room is betting on you" + "call it" (`F4a`, `F4b`) | **Everyone plays on their own phone** / *Join with a 4-letter code* | Answers "how does a group play?" |
| 5 | Know Your Friends question + writing your own question (`F5a`, `F5b`) | **How well do you know your friends?** / *Write your own questions too* | The content is the joke, and it's yours |
| 6 | A stunt + a trivia question (`F6a`, `F6b`) | **Trivia, stunts and everything in between** | Variety |
| 7 | Avatar customizer (`F7`) | **Pick your animal. Dress to win.** | Characters and identity |
| 8 | Final podium (`F8`) | **Crown tonight's champion** | Payoff and replay |

Optional App Store frames 9 and 10, later:
- **9:** Party & Spicy modes, a designed frame with tame example questions. Caption: *Turn up the night with Party & Spicy* / *18+ modes · unlock once for the whole room*. No price, no drinks, nothing suggestive.
- **10:** a group shot of the animals. Caption: *Your group's new game night.*

## How to run it in ChatGPT

1. Start a **new chat**. Paste the **Style prompt** below. It sets the look for the whole set. Even with folder access, attach the files each frame lists to that message: ChatGPT follows attached images much more reliably than files it has to go looking for.
2. Send the **frame 1 prompt**, attaching the files it lists. You get one image back.
3. **Check it** against the checklist at the bottom. If anything's off, reply with a fix ("keep everything the same, but make the caption bigger"). Two or three fixes is normal.
4. When frame 1 looks right, send: "Remember this as the Underdog style. Every next frame must match it: same background treatment, card style, caption font, gold accent and character style." Then do frame 2, then 3, one at a time. If an image starts drifting, start a fresh chat, paste the Style prompt, and attach your finished frame 1 as the style example.
5. Save each final image into `Finished/` as `1.png`, `2.png` and so on.
6. Tell me when they're in. I'll resize them to the exact store sizes (iPhone 1320×2868; Google Play needs taller-than-wide 9:16 versions), remove transparency (Apple rejects it), and check every rule above.

### If the image comes out the wrong shape

The store needs 9:19.5. If ChatGPT returns something taller or wider, reply:

> Keep everything the same, but output it at exactly 9:19.5 portrait. Shrink the card slightly so everything fits. Don't stretch anything or add height.

A small difference is fine: I'll trim and resize every final image to the exact store size anyway.

### If ChatGPT messes up the game screen

ChatGPT redraws rather than pastes, so small text in the game screen can come out garbled or changed. The store won't accept a screen that doesn't match the real app, so compare it with the original. If the text inside the card is wrong after two tries, use this backup:

> Same image, but replace the whole screen card with a plain solid bright green (#00FF00) rounded rectangle of the same size and position. Keep everything else exactly the same.

Then send me that image and the original screen. I'll drop the real screenshot into the green area, pixel-perfect.

---

## Style prompt (paste once at the start)

```
I'm making App Store / Google Play screenshots for my party game "Underdog". I'll ask for one image at a time. Apply this style to every image unless I say otherwise.

FORMAT (most important rule)
- The whole image MUST be portrait 9:19.5, about 1 wide to 2.17 tall (like 1320×2868). Never taller. If something doesn't fit, make the card smaller; never extend the canvas or stretch anything.
- One image per request.
- Professional, polished mobile-game store art, like top App Store games (Trivia Crack, Gartic Phone, UNO!).

LAYOUT (top to bottom)
- Top 22%: the caption I give you. Big, bold, rounded heavy sans-serif (like "Bricolage Grotesque ExtraBold" or "Lilita One"), white, centered, max 2 lines, with ONE key word in gold. Optional smaller subline in soft lavender underneath. Spell every word exactly as given; no other text anywhere.
- Middle/bottom: the attached game screen shown as a large floating screen card (about 76% of the image width), rounded corners (~6% of card width), a thin soft gold edge glow and a soft drop shadow. Keep the screen's own proportions (it's about 1 wide to 1.9 tall) and leave a little purple space below the card. It may tilt at most 3°. NO phone, NO device frame, NO hands, NO people.
- One cartoon animal from my attached character sheet "breaks out" of the card: overlapping the card's edge, as if popping out of the game. Same art style as the character sheet: chunky, round, glossy cartoon, thick dark outline. Never redesign or invent new animals.

THE GAME SCREEN INSIDE THE CARD
- Reproduce the attached game screenshot faithfully: same layout, colors, avatars, buttons and EXACT text. Do not invent, add, translate or rewrite any UI text. Leave out the small triangle warning icon in the bottom-right corner.

BRAND
- Background: deep purple (#2A0B4E) to violet (#4A1C7C) gradient with soft depth, gentle light rays from the top, subtle sparkles and a few floating gold coins and confetti. Rich but not busy; the card and caption must stand out.
- Accent: gold #FFC23D (key words, glows). Other brand colors used sparingly: pink #FF5C7A, cyan #4CC9F0, green #3DDC97.
- Mood: fun, energetic, competitive, friends' game night. Bright, high contrast, crisp, readable at thumbnail size.

NEVER
- No text other than my caption and subline. No logos except when I ask. No app-store badges, ratings, prices, "free", "#1", "best", "new".
- No alcohol, drinks, glasses, bottles, cups. Nothing suggestive. Everything must be suitable for all ages to look at.
- No phones/devices, hands, real people, watermarks.

Reply "Ready" and wait for my first frame.
```

---

## Frame prompts (one at a time)

### Frame 1: Bet on your friends
Attach: `Game screens/F1 - bet on your friends.png`, `Brand/Character1-Happy.png`, `Brand/UndergodLogoTrans.png`

```
Frame 1 of 8, the hero image (most important).
Caption (2 lines): "Bet on your" / "FRIENDS" — make "FRIENDS" gold and largest.
Subline: "Back the underdog. Win ×3."
Card: the attached screen "F1 - bet on your friends" (two players face off, everyone calls who wins).
Breakout character: the happy fox from the character sheet, popping out of the card's upper-right edge, grinning and pointing at the cards.
Extra: a glowing gold "×3" starburst badge (just "×3", nothing else) overlapping the card's lower-left corner. Place the Underdog logo small (about 25% width) just above the caption.
```

### Frame 2: The upset
Attach: `Game screens/F2 - the upset.png`, `Brand/Character1-Happy.png`

```
Frame 2 of 8. Match frame 1's style exactly (background, card style, caption font, gold accent, character style).
Caption: "Call the upset." / "TRIPLE points." — "TRIPLE" in gold.
Subline: "The underdog and everyone who backed them score ×3"
Card: the attached screen "F2 - the upset". The underdog (the frog "Pickles") just won: my correct call scored +3 with the Underdog bonus, the gold "The underdog won! ×3 Points tripled" banner, the "Called it!" box, and the Standings where Pickles and Maya are tied at the top with +3 each. Show the whole screen faithfully, every name and number exactly as in the attachment. Leave out the small triangle icon in the bottom-right corner.
Breakout character: the happy frog from the character sheet (Pickles, the underdog who won) bursting out of the top of the card with arms up, celebrating, gold coins and confetti exploding around it.
Extra: more gold coins and confetti than frame 1, and a small glowing gold "×3" starburst (just "×3", nothing else) near the frog. This is the celebration frame.
```

### Frame 3: The wheel
Attach: `Game screens/F3 - the wheel.png`, `Brand/Character1-Happy.png`

```
Frame 3 of 8. Match frames 1–2 exactly (background, card style, caption font, gold accent, character style).
Caption: "Spin. Face off." / "CALL IT." — "CALL IT." in gold.
Card: the attached screen "F3 - the wheel". It shows the challenge wheel that has just landed on "Know Your Friends", the category card under it, and the two players who will face off (the cat "Mittens" vs the dog "Pickles", both cheering). Reproduce it faithfully, including the category card and both player names. Leave out the small triangle icon in the bottom-right corner.
Breakout characters: the happy cat and the happy dog from the character sheet (the same two players as on the screen), one popping out of each side of the card around the middle, facing each other like rivals with competitive grins.
Extra: a soft gold glow behind the wheel's winning slice and a few sparkles around the category card. The wheel has stopped, so no motion blur.
```

### Frame 4: Everyone plays on their own phone
Attach: `Game screens/F4a - betting on you.png`, `Game screens/F4b - call it.png`, `Brand/Characters2-Happy.png`

```
Frame 4 of 8. Match the previous frames.
Caption: "Everyone plays on" / "their OWN PHONE" — "OWN PHONE" in gold.
Subline: "Join with a 4-letter code"
Cards: TWO screen cards side by side, slightly overlapping and fanned (left one tilted -4°, right one +4°), each about 52% of the image width: left = "F4a - betting on you" (the player being bet on), right = "F4b - call it" (a friend calling who wins). Still no phones or devices, just the floating screen cards.
Breakout characters: two small animals from the second character sheet (the bunny and the pig) peeking from behind the cards, one on each side.
```

### Frame 5: Know your friends + your own questions
Attach: `Game screens/F5a - know your friends.png`, `Game screens/F5b - your own questions.png`, `Brand/Characters2-Happy.png`

```
Frame 5 of 8. Match the previous frames.
Caption: "How well do you" / "KNOW YOUR FRIENDS?" — "KNOW YOUR FRIENDS?" in gold.
Subline: "Write your own questions too"
Cards: TWO screen cards, fanned like playing cards and overlapping a little (each about 55% of the image width):
- back-left, tilted -4°: "F5a - know your friends", a question about a friend in the group ("What was the last thing Mittens bought online?").
- front-right, tilted +3°, slightly lower and in front: "F5b - your own questions", the screen where you write your own question ("Who in our group would survive the longest on a desert island?").
Reproduce both faithfully, every word exactly as in the attachments. Leave out the small triangle icon in any bottom-right corner.
Breakout character: the koala from the second character sheet leaning out between the two cards with a sly, knowing grin, holding a small pencil as if it just wrote the question.
Extra: two or three small floating "?" shapes in gold around the cards (shapes only, no other text).
```

### Frame 6: Variety
Attach: `Game screens/F6a - stunt.png`, `Game screens/F6b - trivia.png`, `Brand/Character1-Happy.png`

```
Frame 6 of 8. Match the previous frames.
Caption: "Trivia, stunts and" / "EVERYTHING in between" — "EVERYTHING" in gold.
Cards: TWO screen cards fanned like playing cards, the left one slightly behind: front = "F6a - stunt" (a physical challenge), back = "F6b - trivia" (a trivia question).
Breakout character: the happy panda from the character sheet doing an energetic pose (one arm flexing) beside the cards.
Extra: small floating category icons around the cards (a lightbulb, a globe, a stopwatch, a dumbbell, a music note), flat and simple, no text.
```

### Frame 7: Avatars
Attach: `Game screens/F7 - avatars.png`, `Brand/Character1-Happy.png`, `Brand/Characters2-Happy.png`

```
Frame 7 of 8. Match the previous frames.
Caption: "Pick your animal." / "DRESS TO WIN." — "DRESS TO WIN." in gold.
Card: the attached screen "F7 - avatars" (the avatar customizer).
Breakout characters: three animals from the character sheets around the card, each wearing a fun accessory: the fox in a gold crown, the cat in star sunglasses, the dog in a red beanie. Same art style as the sheets.
```

### Frame 8: Champion
Attach: `Game screens/F8 - champion.png`, `Brand/Character1-Happy.png`

```
Frame 8 of 8, the closing image. Match the previous frames.
Caption: "Crown tonight's" / "CHAMPION" — "CHAMPION" in gold and largest.
Card: the attached screen "F8 - champion" (the end-of-game podium with awards). Show it from the top down to the "Awards" list; it's fine for the card to fade out below the awards. Leave out the small grey note at the very bottom about practice games.
Breakout character: the winner, the fox in the gold crown and star sunglasses (exactly as on the podium), holding a gold trophy, standing on top of the card's upper edge. Spotlight from above, confetti falling.
```

### Frame 9: Party & Spicy modes (marketing frame)
Attach: `Game screens/F6a - stunt.png` (only as the style reference for the question cards), `Brand/Character1-Happy.png`, `Brand/Characters2-Happy.png`

This one is designed marketing art, not a game screen. That's allowed because all 8 other frames show the real app. Use it as frame 9 on the App Store. On Google Play it can replace frame 6 or 7 if you'd rather show it there.

```
Frame 9. Match the style of the set (background, caption font, gold accent, character style) — but this frame has no game screen card. Instead, show the two premium game modes as big glossy "mode cards" with example questions.
Caption: "Turn up the night with" / "PARTY & SPICY" — "PARTY & SPICY" in gold.
Subline: "18+ modes · unlock once for the whole room"

Layout under the caption, top to bottom:
1. PARTY mode card (pink-to-purple gradient, rounded corners, gold edge glow). Header: a party-popper icon and the word "PARTY". Inside, one white question card styled like the question card in the attached F6a screen (white rounded card, dark bold rounded text):
   "Keep a straight face while the room tells terrible jokes — first to laugh loses."
2. SPICY mode card (red-to-hot-pink gradient, same style), slightly overlapping the party card and tilted +3°. Header: a chili-pepper icon, the word "SPICY" and a small "18+" pill. Inside, two white question cards:
   "Most creative excuse for ghosting someone — the room votes."
   "Make the other person blush first — compliments only."
Spell every question exactly as written; no other text in the cards.

Characters: the purple dragon from the first character sheet with a mischievous grin peeking over the top of the Spicy card, and the pig from the second character sheet laughing hard at the side of the Party card. Confetti and a few small chili-pepper and party-popper shapes floating around.

Keep it playful and cheeky, never sexual: no drinks, glasses, bottles, kissing, lips, hearts-on-fire, or anything suggestive. Everything must be fine for a parent glancing at it.
```

### Optional App Store frame 10: Game night (marketing art)
Attach: `Brand/Character1-Happy.png`, `Brand/Characters2-Happy.png`, `Brand/UndergodLogoTrans.png`

```
Frame 10, a marketing image (no game screen this time). Match the style of the set.
Caption: "Your group's new" / "GAME NIGHT" — "GAME NIGHT" in gold.
Scene: 8–10 animals from both character sheets crowded together like friends at a game night, cheering, laughing and pointing at each other; the bear lifted on others' shoulders as the champion. The Underdog logo above them under the caption. Same chunky glossy cartoon style; do not invent new animals.
```

---

## Checklist for every image

- [ ] Caption spelled exactly right. No other text added anywhere.
- [ ] The game screen matches the real one: same words, same avatars, nothing invented.
- [ ] No phones, hands, people, logos (except frames 1 and 10), drinks, prices, or "free / #1 / best / new / download".
- [ ] Caption readable when you shrink the image to thumbnail size (zoom out to 25%).
- [ ] Same purple, same font, same card style as frame 1.
- [ ] The animal looks like the one on the character sheet, with no extra fingers or odd details.
