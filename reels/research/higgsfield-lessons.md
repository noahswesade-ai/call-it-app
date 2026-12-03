# Image and video generation lessons (Higgsfield / Kling 4.0 + ChatGPT), 2–3 Dec 2026

What went wrong while generating Film U, and the prompt changes that fixed it. The failures are as the owner described them in chat. The full prompts are in story/FILM-U.md.

## Photoreal round (2 Dec, Kling 4.0 References + Elements, now replaced)

| Failure (owner's words) | Fix that worked or helped |
|---|---|
| Separately generated stills drift: "the bookshelf in the background dissapears in some, people wear different colored and different types of clothing … where players are seated … get switched around" | A verbatim master block (room, lighting, clothing, seating) at the top of every text-to-image prompt, plus @Element tags for every character and location |
| "Sam throwing an entire handful of popcorn all over himself" | Say "exactly one single piece" more than once, and lock it in LOCKS |
| Priya's "hand tracks the piece then spazzes out" | "ONE quick upward flick … hand DROPS IMMEDIATELY back to her side and STAYS STILL … does NOT follow the popcorn" (this fixed it) |
| "the popcorn simply disappears when getting near his face" / "disappears once it reaches his chin level, you should watch it hit the floor" | Describe the whole path: it bounces off and lands on the floor, visibly |
| "Higgsfield is seeming to struggle on the second throw" | One throw per clip |
| "the characters in the background are clapping which makes it seem like Sam catches the piece" | State the reaction outright: laughing AT him, and Sam frustrated or disappointed |
| "The prompt is too long to type in" | Higgsfield has a character limit, so keep prompts tight |
| "the piece of popcorn is a massive white ball and NOT popcorn" (caused by "bright white kernel") | "small, fluffy, yellowish-white piece of popcorn … small, bumpy, irregular shape … not a ball" |
| Clip A "glitchy animations at the very start" | Trim the start in the edit |

## Cartoon round (3 Dec, the current approach)

- **Workflow.** Make the stills in ChatGPT, then animate each one in Higgsfield (image-to-video).
- **Prompt shape.**
  - The style anchor goes inline in every ChatGPT prompt. It's in story/FILM-U.md under "Style pivot (v2 — cartoon)".
  - All 4 ChatGPT stills came out consistent on the first try (the owner didn't report any drift).
- **No Elements in the cartoon cast.** Higgsfield can't know names, so describe people by clothing and position, e.g. "the guy in the green hoodie (standing, center)".
- **Every image-to-video prompt also includes:**
  - "Camera holds still."
  - one Audio line
  - "Duration: N seconds"
  - the duration next to the clip name
- **Output.** 720×1280, 24 fps, with AAC audio. Strip the audio, because the owner rated it "horrendous". Cover the frame to 1080×1920 in Remotion.
- **Mapping used.**
  - "Video (2).mp4" (6 s) became clip A (phones)
  - "Video (1).mp4" (6 s) became clip B (Sam's miss)
  - "Video.mp4" (7 s) became clip C (catch and celebration)
- **Known defect.** In clip B, the popcorn "flitches out and just appears and remains on his nose". Fix it in the edit (cut, freeze or cover), or regenerate only if credits allow.

## Rules of thumb

- **Simple scenes, few details.** Each extra detail is another thing to reprompt, and credits are tight.
- **One action per clip.** Spell out the start state, the motion path and the end state.
- **Spell out the reactions.** Emotions should read the way the story needs (laughing *at* someone, not clapping).
