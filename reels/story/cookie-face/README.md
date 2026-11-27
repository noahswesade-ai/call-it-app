# Story reel: "Nobody bet on her" (Cookie Face)

> The cast now has names (Maya, Jonah, Tess, Marcus, Yuna) and there are four test variants.
> See **AB-TESTS.md** for the variants and the up-to-date `/animate` prompts.

A painterly animated mini-story of friends playing Underdog, made with the
`animated-short-film` skill. Vertical 9:16, about 18 s in total.

## How it is made (two parts)

1. **The story (15 s)** is generated in an image-to-video tool from the prompts below.
   It shows people, faces and emotion, which the brand-art reels can't.
2. **The Underdog layer** is added on top here in the Remotion studio: the real wheel
   landing on "Cookie face!", the real ×3 burst, captions and the 3 s end card with
   "Play free / Download on the App Store". AI video tools garble on-screen text and app
   screens, so the phones in the film only *glow* in brand colours. Our real UI goes on top.

## Why this sells the download

| Viewer thought | What the reel shows |
|---|---|
| "That looks like a fun night." | Friends crammed on a couch, loud, laughing: the feeling they want at their next hangout. |
| "Everyone just uses their phone?" | Every friend taps their own phone to bet. No console, no TV. |
| "Wait, what's the twist?" | The whole room bets against the quiet one. She wins. The one friend who backed her gets **×3**. |
| "I'd be the one who called it." | The backer's celebration is the hero moment, so viewers picture themselves as the person who backs the underdog. |
| "How do I get it?" | The end card: logo, "Play free", "Download on the App Store". |

Classic mode only (free, all ages): no drinks, no 18+ content. Snacks and cookies only.

## The story in one sentence

At a game night, the quiet friend gets drawn into a "Cookie face" showdown against the
cocky favourite. The whole room secretly bets against her, she wins against the odds,
and the one friend who backed her erupts with triple points.

## Beats (15 s generated + 3 s end card)

| Time | What we see | Underdog layer (added in Remotion) | Sound |
|---|---|---|---|
| 0–2 s | Already mid-game. On the couch, the cocky favourite points at the quiet friend and grins. She swallows. | Caption: "Nobody bet on her." | Room chatter, a laugh |
| 2–4 s | Everyone hunches over their own glowing phone and taps in secret. The backer glances at the quiet friend, then taps the other way with a tiny smile. | Mini wheel lands on "Cookie face!" | Phone taps, `tick` / `land` |
| 4–6 s | Both challengers tilt their heads back. A friend sets one cookie on each forehead. The room leans in. | — | Crowd "ooooh" |
| 6–10 s | Face wiggling, eyebrows working, cookies creeping. At about 8.5 s the favourite's cookie drops to the rug. Gasps. | — | `drumroll`, gasp |
| 10–12 s | The quiet friend's cookie slides off her nose and she snaps it into her mouth. Arms up, chewing in triumph. | — | Crunch, cheer |
| 12–15 s | The backer leaps up, holding her gold-glowing phone high. Others groan, faces in hands. Wide shot of the whole room celebrating. | Real **×3** burst on the backer's phone, plus "Backed her? Triple points." | `underdog`, `jackpot` |
| 15–18 s | — | End card: logo, "Bet on your friends. Back the underdog.", "Play free", "Download on the App Store" | `whoosh`, `ding` |

## Step 1: make the 5 reference images (plates)

Make these in any image tool (for example Nano Banana, GPT Image or Midjourney). Keep
the one you like best of each and name it as listed. **Bring them back to Claude.** The
final video prompt is written to match your actual images, so it comes after this step.

### Plate 1: `01-underdog.png` (the quiet friend, our hero)

```text
One original young woman, about 24, small and slight, warm brown skin, round face with
big expressive eyes, dark curly hair pulled up in a messy high bun with a few loose curls,
oversized mustard-yellow knit sweater with sleeves past her wrists, light-blue jeans,
white socks, no shoes, one thin red hair tie on her left wrist. Full-body front, side and
back views of the SAME person on a plain pale-grey ground, constant face, proportions,
colours and accessories. Chunky painterly concept art, broad flat colour planes, rough
ragged edges, flat shadow planes, visible brushwork. No labels or watermark.
```

### Plate 2: `02-favourite.png` (the cocky favourite)

```text
One original young man, about 26, tall and broad-shouldered, light olive skin, square jaw,
confident lopsided grin, short black hair styled up at the front, short trimmed stubble,
bright red varsity-style jacket with cream sleeves and no lettering over a plain white
T-shirt, dark grey joggers, white high-top sneakers. Full-body front, side and back views
of the SAME person on a plain pale-grey ground, constant face, proportions, colours and
clothing. Chunky painterly concept art, broad flat colour planes, rough ragged edges, flat
shadow planes, visible brushwork. No labels, logos or watermark.
```

### Plate 3: `03-backer.png` (the friend who backs the underdog)

```text
One original young woman, about 25, medium height, pale skin with freckles, sharp
mischievous eyes, straight copper-red hair in a chin-length bob, round gold-rimmed
glasses, teal oversized hoodie with no print, black leggings, chunky pink sneakers, holding
one plain dark smartphone with no logo in her right hand. Full-body front, side and back
views of the SAME person on a plain pale-grey ground, constant face, proportions, colours
and accessories. Chunky painterly concept art, broad flat colour planes, rough ragged
edges, flat shadow planes, visible brushwork. No labels, logos or watermark.
```

### Plate 4: `04-friends.png` (two supporting friends)

```text
Two original supporting characters standing side by side on a plain pale-grey ground,
full body, front view only. Left: a lanky young man, about 27, deep brown skin, short
twists, green flannel shirt open over a cream T-shirt, brown corduroy trousers. Right: a
young woman, about 23, East Asian, long straight black hair with blunt bangs, lilac
cardigan over a white top, wide denim skirt, white sneakers. Each holds one plain dark
smartphone with no logo. Clearly different silhouettes from each other. Chunky painterly
concept art, broad flat colour planes, rough ragged edges, flat shadow planes, visible
brushwork. No labels, logos or watermark.
```

### Plate 5: `05-living-room.png` (the place)

```text
A single tall vertical 9:16 location plate of a cosy small-apartment living room at
night. Foreground: a worn plum-purple sofa with mismatched cushions and a low wooden
coffee table holding a plate of round chocolate-chip cookies, a bowl of popcorn and a few
plain dark phones lying face down. Midground: an open rug with space to stand. Background:
a window with a deep-blue night city and warm string lights draped above it, a tall
bookshelf, a leafy plant. Lighting: warm golden lamp light from the left, cool violet
shadows, small pink and cyan accents. No TV and no screen anywhere in the room. Bold
irregular painted shapes, graphic shadows, loose atmospheric background. No people. No
text or signs.
```

### Settings for every plate

| Setting | Value |
|---|---|
| Model | Your image tool of choice (Nano Banana, GPT Image, Midjourney, Firefly) |
| Type | Image |
| Aspect | Plates 1–4: 3:2 landscape (room for three views). Plate 5: 9:16 vertical. |
| References | Plates 1–4: none. Once you have Plate 1, attach it as a **style reference** to plates 2–5 so all five look painted by the same hand. |

Check before you accept each one: one person per turnaround (not three different
people), no logos on phones or clothes, the same face in every view.

## Step 2: the video prompt (comes next)

Once the plates exist, Claude looks at them and writes the master image-to-video prompt.
It will be timestamped to the beats above, with style locks and a settings table for a
video model that takes several references (for example Kling or Seedance) at 9:16 and
15 s. Run one test generation first before making variations.

## Step 3: put it together (in this studio)

Drop the finished clip in `reels/public/story/` and Claude adds a `CookieFaceStory`
reel that lays the real wheel, the ×3 burst, captions, the game's own sounds and the end
card over it, then renders `out/CookieFaceStory.mp4`.
