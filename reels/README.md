# Underdog Reels Studio

This folder makes short vertical videos (TikTok, Instagram Reels, YouTube Shorts) for Underdog.
Every video is built from the game's real art: the logo, the animal avatars, the accessories,
the category icons, the sound effects and the brand fonts. Nothing is redrawn.

- Size: 1080 × 1920 (vertical 9:16), 30 frames per second
- Output: MP4 files (H.264 video + AAC sound) that upload straight to TikTok, Instagram and YouTube
- Tool: [Remotion](https://www.remotion.dev), which turns code into video on your own Mac

---

## First time only: install

1. Open the **Terminal** app.
2. Go to this folder. Type `cd ` (with a space), drag the `reels` folder into the Terminal window, and press Return.
3. Run:

   ```bash
   npm install
   ```

   This takes a minute or two. The first time you preview or render, Remotion also downloads its own
   small copy of Chrome (about 140 MB). That only happens once.

You need Node.js 18 or newer (`node -v` shows the version).

## Watch a reel before rendering it (preview)

```bash
npm start
```

A page opens in your browser (Remotion Studio). Pick a reel on the left (for example **DemoReel**)
and press the space bar to play it. You can scrub through it like a video editor.

Tip: in the right-hand panel, switch **showSafeZones** on. Red shading marks the edges that TikTok and
Instagram cover with their own buttons and captions. Text should stay out of the red.

Each scene of a reel is also listed on its own (for example the **DemoReel-Scenes** folder has
`Demo-1-Hook`, `Demo-2-Wheel` and so on), so you can look at one part without scrubbing the whole video.

Press `Ctrl + C` in the Terminal to stop the preview.

## Make the MP4 (render)

```bash
npm run render
```

That renders every full reel (the single-scene previews are skipped). To render just one, add its name:

```bash
npm run render -- DemoReel
```

## Where the videos land

In `reels/out/`. For example: `reels/out/DemoReel.mp4`.
These files are never saved to git (they're too big), so keep the ones you post somewhere safe,
like your Google Drive.

Need a cover image or thumbnail? Save one frame as a PNG (frame 330 is 11 seconds in, because 30 frames = 1 second):

```bash
npm run still -- DemoReel 330
```

---

## How to ask Claude for a new reel

Open a Claude Code session in the `call-it-app` folder and describe the video in plain words.
The more of these you include, the better the first version:

- **The hook** (the first second): the line that stops the scroll, e.g. "POV: you bet on the wrong friend".
- **The beats**, in order: what happens on screen, roughly how long each part lasts.
- **Who's in it**: which animals (fox, panda, frog, cat, bear, owl, dragon, koala, axolotl, pig and more),
  happy, neutral or sad, and any accessories (crown, party hat, heart glasses…).
- **The mode**: Classic (free), Party (18+) or Spicy (18+).
- **Length**: 7–15 seconds works best.
- **The ending**: usually the end card (logo, "Play free", "Download on the App Store").
- **Music**: if you want music, drop the file into `reels/public/music/` and say its name.
  Only use music you own or have a licence for. Otherwise the reel uses the game's own sound effects.

Example request:

> Make a 10-second reel. Hook: "Who's the worst at geography in your group?" The wheel lands on Geography.
> Frog vs Cat, the room bets 80% on Cat. Frog wins, UNDERDOG ×3, confetti. End card.

Claude adds the new reel to `src/reels/`, shows you stills, renders the MP4 and tells you where it is.
If you want changes, just say what to change ("make the hook bigger", "slower wheel", "use the koala").

### Rules every reel follows

- No fake reviews, ratings, download numbers or awards.
- Party and Spicy reels are clearly marked 18+, and drinking is never the point: any drink works.
- No Apple or Google logos. Plain text "App Store" is fine.
- Only the game's own sound effects, or music you supply.

---

## What's inside (for Claude, or a curious human)

```
reels/
  src/
    Root.tsx            list of reels (each <Composition> is one video)
    reels/DemoReel.tsx  the demo reel: hook → wheel → face-off + bets → underdog ×3 → end card
    brand/              colours, fonts, safe zones, links to the real art, animation helpers
    components/         reusable building blocks (below)
  scripts/
    sync-assets.mjs     copies the real art/sounds/fonts from ../assets and ../website into public/
    render.mjs          renders reels to out/*.mp4
    still.mjs           saves single frames as PNGs
  public/music/         put licensed music here
  out/                  rendered videos (not in git)
```

The art in `public/` is copied in fresh from the app's `assets/` folder before every preview and render,
so if the app's art changes, the reels pick it up automatically.

Building blocks in `src/components/`:

| Component | What it does |
|---|---|
| `Background` | Deep-purple stage with a spotlight and drifting sparkles |
| `Avatar` | Any of the 22 animals, happy / neutral / sad, with accessories placed exactly like the app; bobs and sways |
| `Wheel` | The category wheel, spins and lands on any category, with tick sounds (`wheelTickFrames`) |
| `FaceOff` | Two challengers slide in, "VS" slams down (pink = player A, cyan = player B) |
| `BetBar` | "The room bets" bar filling from 50/50 to the final split |
| `UnderdogBurst` / `Rays` | "UNDERDOG WINS ×3" payoff with spinning gold rays |
| `Confetti` | Brand-coloured confetti, burst or rain |
| `Captions` | Word-by-word pop-in captions inside the safe zone; wrap a word in `*stars*` to colour it |
| `Chip` | Small tilted label, like the website's "Underdog pays ×3" chips |
| `ChunkyButton` | Gold button with the darker bottom lip |
| `PhoneFrame` | The phone from the website hero, put anything on its screen |
| `EndCard` | Logo, tagline, "Play free", "Download on the App Store" |
| `Scene` | Quick punch-in cut between scenes |
| `Sfx` / `Music` | Play a game sound effect (or supplied music) at a given frame |
| `SafeZones` | Preview-only overlay of the areas social apps cover |

Skills: if the owner adds Claude skills for video or motion design, read them before making a reel and follow them.

Licence note: Remotion is free for individuals and companies of up to 3 people. If Underdog grows past that,
a Remotion company licence is needed (see remotion.dev/license).

## Story reels (Cookie Face)

The Cookie Face reels mix a painted film made in a video tool with the real game layer from this
studio. The plan, the test variants and the video prompts are in `story/cookie-face/`.

1. Save the finished films as `public/story/cookie-face/film1.mp4` and `film2.mp4`
   (Claude can do this for you; these big files are never saved to git).
2. In the preview, open the **CookieFace** folder and switch on **useFootage** to see the film
   under the captions. With it off, you see the living-room picture as a stand-in.
3. Render the test versions:

```bash
npm run render -- CookieFace-A CookieFace-B CookieFace-C CookieFace-D1 CookieFace-D2
```
