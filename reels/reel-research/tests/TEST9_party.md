# Test 9: Does drinking make the reel hit harder? ("The bottle flip king")

Started 4 Dec 2026. Reel: **PartyFlip** (`src/reels/PartyFlip.tsx`), 37.1 s, built free in code (art, music and sound effects synthesised; spending rule).
Renders: `out/T9A-Points.mp4`, `out/T9B-Sips.mp4`, `out/T9C-SipsFirst.mp4` (1080×1920, 30 fps, −13.5 to −13.7 LUFS). Proof-check: `TEST9_proofcheck.md`.
Challenge: the real bank prompt physical-15to512, "Bottle flip — first to land one wins!". It's in both Classic and Party mode, which is what makes a clean points-vs-sips test possible.

## The owner's hypothesis (4 Dec)

> Points aren't as high stakes as having to drink, and young adults are much more likely to download a drinking/pregame app than a family-friendly party game.

So this test is built to answer exactly that, and nothing else.

## The story (shared by all three)

A warm night kitchen at a pregame, with six friends at a counter and pendant lamps, string lights and a city window behind them. The challengers, Leo and Maya, stand big in front; the four bettors stand behind. Its own look: no sofa and no purple room. The flips cut to a big tabletop close-up.

| Time | What happens |
|---|---|
| 0–3 s | **Hook (C differs)**. Leo, holding a water bottle: "watch and learn." |
| 3–6.3 s | "the app picks *Leo* vs *Maya*". Maya: "…how do you hold it?" |
| 6.3–11 s | The app's challenge card: PHYSICAL, "Bottle flip — first to land one wins!" **+ mode tag (differs)** |
| 11–14.7 s | "everyone else *bets* on who wins": Sam, Ava, Jordan → Leo (75%); Priya → Maya (25%) |
| 14.7–18.2 s | "33% of the vote or less = UNDERDOG ×3": Maya's column turns gold, UNDERDOG stamp |
| 18.2–21 s | **The stakes line (differs)** |
| 21–26.7 s | Tabletop close-up: Leo try 1 ✗, try 2 ✗; Maya's first try in slow-mo… LANDED IT! |
| 26.7–28.3 s | UNDERDOG WINS ×3 |
| 28.3–32 s | **The payoff (differs)** |
| 32–37 s | End card: "Who talks the biggest game in your group?" + the standard card **(+ an 18+ line on B and C)** |

The payoff uses the app's real scoring (`src/game/scoring.ts`): when the underdog wins in Party mode, the losing challenger and every wrong bettor drink 3 sips. Maya and her believer score ×3.

## The three variants: exactly what differs

| | **A: Points** (`T9A-Points`) | **B: Sips** (`T9B-Sips`) | **C: Sips first** (`T9C-SipsFirst`) |
|---|---|---|---|
| Hook (0–3 s) | "he called himself / the bottle flip king." | **same as A** | "bet wrong? / **drink 3 sips. 🍺**" |
| Mode tag on the card and board | 🏆 CLASSIC · points | 🍺 PARTY MODE · 18+ | same as B |
| What's on the counter | Snack bowls | Everyone holds a cup | same as B |
| Stakes line (18 s) | "if she wins, her backers score *×3* 🏆" | "if she wins, doubters *drink ×3* 🍺" | same as B |
| Payoff | "Maya *and* Priya both score ×3", **+3 POINTS EACH**, doubters get "0" and look sad | "Leo *and* everyone who doubted her…", **🍺 DRINK 3 SIPS** (app wording), Leo, Sam, Ava and Jordan each sip 1/3 → 3/3, Maya and Priya ×3 | same as B |
| End card | Standard | Standard + "Party Mode is 18+, one unlock for the whole room. Any drink counts, non-alcoholic too." | same as B |

## What each comparison answers

| Compare | Only difference | The question it answers |
|---|---|---|
| **A vs B** | The stakes (points → sips), with the same hook | **Your hypothesis: do sips make people care more?** Compare watch time past the stakes line (18 s) and the payoff (28 s), plus shares, comments and follows. |
| **B vs C** | The hook: a situation hook vs leading with drinking | **The research's warning: does leading with drinking flop?** (playbook A15, Goal 8). Compare % past 3 s and views. |
| **A vs C** | The two extremes | How far apart "no drinking at all" and "drinking from second one" are. |

## Evidence for and against (why I built it this way)

**For your hypothesis:**
- The highest stakes win attention: a forfeit you *do*, live, in front of your friends, beats a number on a scoreboard. It also gives the payoff a visible action (four people drinking) instead of a static score.
- The category's best-known party apps are drinking games, and the customer research quotes people searching for "a drinking game" by name (STRATEGY §1, the Picolo review). Young adults who pregame are a real, separate segment.

**Against (what the research warns):**
- **REEL_PLAYBOOK A15 lists "drinking-first framing" among the flop traits.** But when I went back to the source, it comes from **one** flop (NextRound's club reel), and that reel also had a brand-backstory script, "we" instead of "you", and tiny characters. It's weak evidence, which is exactly why a test is the right answer, not a ban.
- **Reach risk (the big one):** Meta's published recommendation guidelines list "content which promotes the use of certain regulated products (e.g. alcohol…)" as something it tries not to recommend to non-followers. Instagram's own page doesn't name alcohol in what I found, but both apps run on Meta's systems. **Trial reels only reach non-followers**, so a drinking cut can be quietly throttled. TikTok doesn't recommend "excessive drinking by adults" in the For You feed. Sources: [Meta recommendation guidelines](https://about.fb.com/news/2020/08/recommendation-guidelines/amp/), [Instagram recommendations](https://creators.instagram.com/blog/instagram-recommendations-eligibility-tips-creators), [BevNET on TikTok](https://www.bevnet.com/news/2024/tiktok-opens-ad-platform-to-beverage-alcohol-brands-in-the-us).
- **What I did about it:** plain coloured cups only (no bottles, brands, cans or amounts), 3 sips (the app's own cap, no chugging or speed), the app's "any drink counts, non-alcoholic too" line, 18+ on screen, adults only, and nobody pressured.

**Verdict:** test it as organic trial reels, exactly as you asked. It's the cheap test-and-drop: one build, three cuts. Paid ads stay Classic-only (platform alcohol rules), so **A is the paid-ready version** whatever happens.

## My predictions

| Question | Prediction | Confidence |
|---|---|---|
| A vs B on watch time and shares | **B wins.** The drinking payoff is a visible, funny consequence | Medium |
| A vs B on **views** | **A gets more**, if Meta throttles alcohol content for non-followers | Low–Medium |
| B vs C on % past 3 s | **B wins.** A character hook beats a rules hook (Test 1 logic) | Medium |
| C on comments | C gets the most "what app is this" and tagging comments from the pregame crowd | Low |

**How to read a split result:** if B beats A on *watch time per viewer* but loses on *views*, the drinking framing works on people who see it, and the platform is limiting reach. Then the next move is organic posts on accounts that already have followers (followers still see it), not a ban on drinking content.

## Posting protocol

1. Post each as an **Instagram trial reel**, the same weekday, about an hour apart (a different order from Tests 1 and 8).
2. Use the **same caption, hashtags and cover**, and no Instagram music. Put **18+ in the caption of B and C** (a platform and app-store safety habit; it doesn't change the test).
3. After **72 hours**, send screenshots of each reel's insights: the **retention graph**, views, average watch time, % past 3 s, likes, comments, shares, saves, follows and profile visits.

**Caption (all three):**
> he said "watch and learn" 💀 who in your group talks the biggest game?
>
> #pregame #gamenight #partygames #friendgroup #bottleflip

(B and C add: "18+ · any drink counts")

## How we'll decide

| Metric | Main question |
|---|---|
| **Avg watch time, retention after 18 s and 28 s** | A vs B: do the sips stakes keep people? |
| **Shares, comments, follows per 1,000 views** | A vs B: do sips make people *act*? |
| **% past 3 s, views** | B vs C: does leading with drinking stop the scroll or kill reach? |
| **Views, A vs B** | Is the platform throttling the drinking cut? (They share the same hook, so a big gap in views with a similar % past 3 s points to throttling) |

- A winner needs to be **about 20% ahead** on its main metric (STRATEGY §5).
- **If B beats A clearly:** your hypothesis wins. Party-framed organic reels go into the regular rotation (organic only, same safety rules), and Goal 8's "no reel leads with drinking" becomes "test-gated" for organic.
- **If C beats B:** leading with drinking is fine for organic, and A15 gets downgraded in the playbook.
- **If A wins:** keep drinking as a secondary beat (mention Party mode at the end), not the frame.

## Known limits

- **No voiceover, no real meme sounds** (same as Tests 1 and 8).
- **The characters are code-drawn**, a simple flat style, not the ChatGPT cast. New cast poses would need a spending yes.
- **One posting = one sample.** Platform throttling can look like "the content is worse". The views vs % past 3 s check above is how we'll tell them apart.

## Scoreboard (fill in after 72 h)

| | A Points | B Sips | C Sips first |
|---|---|---|---|
| Posted (day, time) | | | |
| Views | | | |
| % past 3 s | | | |
| Retention at 18 s / 28 s | | | |
| Avg watch time | | | |
| % watched to the end | | | |
| Likes / 1K | | | |
| Comments / 1K | | | |
| Shares / 1K | | | |
| Saves / 1K | | | |
| Follows / 1K | | | |
| Profile visits / 1K | | | |
| Top comment | | | |
