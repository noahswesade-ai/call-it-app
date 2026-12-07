# Underdog desire playbook: from "I watched it" to "I want to play this"

4 Dec 2026. This file adds a **desire and conversion layer** on top of `REEL_PLAYBOOK.md`, which covers getting views. It does not repeat those rules. Everything here was gathered with free tools: the local files, `yt-dlp` (comments only, no videos downloaded) and free web pages.

**Why this file exists (owner, 4 Dec):** the betting beat "still doesn't feel FUN enough". The text arrives "all at once, with no animation", so there is no build-up and no reveal. "Bet on your friends" only "tells me what my role is". Something like "which one of your friends will win?… you decide who you back!" is better. And "views mean nothing if they don't actually get viewers to play the game."

**How to read the evidence labels**
- **Measured:** counted from real data (comment text, view, like and share counts).
- **Inferred:** our reading of a pattern. It's reasonable, but nothing has tested it yet.
- **Science:** published research. It's useful background, but it's about ads and people in general, not reels.

**Three honest warnings before you read**
1. **The Instagram comment data is thin.** For each Instagram reel, `meta/reels_meta.json` stores only the 1–15 *top* comments that loaded, not every comment. So the "comments" number is the sample size, not the real total. Top comments lean toward jokes, because jokes get likes, so the true share of "what's the app?" comments is probably higher than our sample shows. **Comments per 1,000 views can't be calculated honestly for Instagram.**
2. **TikTok comments couldn't be read without logging in.** `yt-dlp` returned the totals (for example 2,063 comments on the 6.6M Social Gamebox reel) but no comment text, so we skipped it.
3. **To get more comment text, we pulled up to 400 top comments from 6 public YouTube Shorts.** Five were already named in our customer research, and one is Social Gamebox's own YouTube upload of its wink-murder reel. That gave 1,248 comments in all; these 5 had comments (the sixth, an app promo, had none):
   - "The Friendship-Destroying Game": 251.6M views, a two-person face-off with friends watching
   - Social Gamebox's own YouTube upload, "Show this game your friends – Murder in our App!": 1.84M views
   - "Who Is The Imposter? – Party App": 1.09M views
   - "POV: Different friends during game night": 10.6M views
   - Scott Kress "most likely to": 60.6M views

   Only the YouTube files were saved, in the session scratchpad. Nothing was saved in the repo.

---

## 1. Summary: the 8 findings that matter most for downloads

| # | Finding | Evidence | Type |
|---|---|---|---|
| 1 | **Views and desire are different things.** The biggest friend-group videos get almost no "where do I get this?" comments, because their comments are about the *moment*, not the product. | 251.6M face-off: 0 of 300 top comments ask about an app; 151 of 300 (50%) react to the ending ("That kick was with no hesitation…", 40K likes). Scott Kress 60.6M: 1 of 300. "POV: Different friends" 10.6M: 1 of 300. | Measured |
| 2 | **When the reel teaches a game people can play without the app, the desire goes to the game, not the app.** | Social Gamebox's own YouTube upload (1.84M): **92 of 246 comments (37%)** say "we played this at school / we call it X". **20** say you don't need an app ("if u cant be bothered downloading the app then…", 44 likes). Only about **7 (≈3%)** ask for the app ("What is the app called", "I can't find the app 😢"). | Measured |
| 3 | **Viewers want to play along *while* watching.** Given the chance, they ask to guess or pick before the answer. | "I think it'd be cool if the viewers also had a couple of seconds to guess who's the imposter" and "We wanna play with yall dont tell us who is imposter PLEASE❤" (Imposter Party App, 1.09M). NextRound's hits pause for the viewer: "Think about it. Who would it be in your group?" (148K, `nextround_DgIgDTqjSPd`); "Think about it for a second. And now it gets exciting." (45.8K, `nextround_DgahbzIhVJU`). | Measured (quotes); inferred (that it raises desire) |
| 4 | **Viewers root for the overlooked friend without being asked.** That is exactly Underdog's ×3 emotion. | "POV: Different friends" (10.6M): the top 3 comments are about the ignored friend: "Jadon has every right to start his villain arc" (42K), "Another day Jaden goes unnoticed" (24K), "Jaden 'The forgotten one'" (5.9K), plus "Poor Jadon😭 I swear bro is bound to have his big moment anytime now". Scott Kress (60.6M): "The way they just threw Carter 🤣" (13K). Customer research: "Plenty being least voted made me so sad" (REPORT §10, #51). | Measured; Science (Vandello: about two-thirds root for underdogs, REPORT §6) |
| 5 | **Shown emotion earns engagement; claimed emotion doesn't.** | App promo titled "We can't play this party game without my friends getting way too competitive! 😂🔥": **2,009 views, 0 comments**. The face-off that *shows* the rivalry got 251.6M, and its comments describe what happened ("The end caught me off guard", 22K). Picoboom's "we can't stop playing" (104K) got 5.3 likes and 1.7 shares per 1K views, about 15× fewer likes than Social Gamebox's rule-teaching reels (78–95 likes/1K). | Measured (confounded: different accounts) |
| 6 | **Shares (the "we should play this" signal) are highest when the reel is about "our group" and teaches a game you can play tonight.** | Shares per 1K views: PadConsole sofa reel **≈42** (11.5K shares / 276K, `_observations.md`); Social Gamebox **17–18** (all three hits); Picoboom real-footage **1.7**. Tag comments that mean "let's play this" show up under rule-teaching reels: "@… lass machen" ("let's do it", `insight_DHGiKbAsUYY`), "@… boleh try ni HAHAHA" ("we can try this", `insight_DHdTahUo2IA`), "Absolute boys trip game". | Measured (shares, 3 accounts); inferred (why) |
| 7 | **Four doubts block downloads, and they repeat.** Is it free? Can I get it on my phone? What's it called? Do I have the people? | Instagram sample: **34 of 143 coded comments (24%) are objections**, the biggest single group. Paywall: "you can not play without paying" (54), "It's fake they give you a 3 day trial…". Availability: "Not available in App Store 😢" (86), "For Android?" (19). Name: "What's the game name?" even when the caption says "Game name at the end!!!". People: "Y si no tengo amigos?" (2,312), "Gracias ahora me falta tener amigos" (88). | Measured |
| 8 | **"This might ruin our friendship" gets views but also creates an objection.** Underdog's twist (backing your friend *pays*) is the answer. | Insight hook "POV: how to lose friends in 30 seconds?" got 874K vs 3.4K for the same animation without it (`_observations.md`). But its comments push back: "who tf plays a game just to lose his friends? 🙏🏿" (995), "I prefer to keep my friends, thanks" (90), "My friend group has enough problems already…not risking it", "High risk no reward overall 2/10" (42K). | Measured |

**What this means in one sentence:** a reel creates desire when the viewer **picks a side**, **feels the suspense**, sees **the friend nobody believed in win**, sees that **the app is what made it happen**, and is told plainly that it's **free and their friends can join from any phone**.

---

## 2. Comment-signal table (every reel with comment text)

**Codes**
- **I** = download intent ("what's the app", "remind me to download", "I downloaded it")
- **Q** = a question you ask before downloading ("is it free?", "for Android?", "how do I put it on my TV?")
- **S** = social intent (tags a friend, "let's play", "anyone wanna play with me")
- **R** = recognition ("me", "we did this on our school trip")
- **E** = an emotional reaction to the stakes or rivalry
- **O** = an objection or blocker (price, availability, no friends, "it's just X", confusion, spam complaints)
- **N** = neutral or other

The coding was done by hand (script in the session scratchpad). Brand self-replies are counted as N.

**Views** are the owner's numbers in `reels.tsv`. **"Sample"** is how many comment texts we have: for Instagram that's the top comments only, not the total (see warning 1).

### Instagram reels (34-reel set)

| Account | Reel id | Tag | Views | Sample | I | Q | S | R | E | O | Top desire / social quotes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| padconsole | DfPsBNLgruM | HIT | 276K | 13 | 0 | 4 (31%) | 1 | 0 | 0 | 5 (38%) | "es todo gratis?" (9); "Donde lo pongo es que tengo un smart Telefunken" (16); objection "Todo me recuerda a AirConsole" (458) |
| padconsole | Dgc7LcBuoIQ | HIT | 58.7K | 4 | 1 | 1 | **2 (50%)** | 0 | 0 | 0 | "Cómo se llama" (7); "Es gratis?"; two tag-only comments, right after the VO's "¿A quién invitas…? Etiquétalo" |
| padconsole | Dfr8cYmiKfS | HIT-mid | 14.9K | 2 | 0 | 0 | 0 | 0 | 0 | 2 | "airconsole" (comparison only) |
| insight | DHdTahUo2IA | HIT | 12.2M | 13 | **2** | 0 | **3** | 0 | 1 | 3 | "Remind me to download" (7); "Whats the app name?"; "Absolute boys trip game"; "@… boleh try ni HAHAHA" |
| insight | C-5F7f2tw7K | HIT | 11.5M | 14 | 1 | 3 | 1 | 0 | 1 | **6 (43%)** | "Anyone wanna play this game with me???🙌" (5); "What's the name of the game on insight?" (5); objections: "you have to pay…", "Pls make it free" |
| insight | DHGiKbAsUYY | HIT | 6.4M | 13 | 1 | 1 | 1 | 0 | 0 | 5 | "@… lass machen"; "I got that game"; objections: "No one is paying to play ts", "3 day trial and then you can only play if you pay" |
| insight | DbWAM-MMrri | HIT | 5.6M | 12 | 1 | 0 | 0 | 1 | 4 | 3 | "I downloaded it is very good trust me" (18); "High risk no reward overall 2/10" (42K); "Y si no tengo amigos?" (2,312) |
| insight | DaOnJO-M8mp | HIT | 874K | 14 | 0 | 0 | 1 | 2 | **6 (43%)** | 3 | "I actually played this once with my friends. To say the least it didnt go well" (244); "Bro where is the game part?😭" (303) |
| insight | Dfp3mNTOtdC | HIT | 643K | 15 | 0 | 3 | 2 | 1 | 5 | 2 | "For Android?" (19); "That's the kind of game that the friend group plays at the end iykyk" (16); "who tf plays a game just to lose his friends?" (995) |
| insight | DgaHtrbOIKq | HIT | 364K | 14 | 1 | 4 | 0 | 1 | 0 | 2 | "What's the game name?" (12); "Not available in App Store 😢" (86); "Is it on App Store and in Aus?"; "We did this at our scool trip" |
| insight | Daf-5zZMB3S | FLOP | 3.4K | 1 | 0 | 0 | 0 | 0 | 0 | 1 | "Doesn't work on iOS" |
| insight | DaR_rtKsEfs | FLOP | 3.3K | 1 | 0 | 0 | 0 | 0 | 0 | 0 | — |
| insight | DXgwlbwDFjM | FLOP | 5.4K | 1 | 0 | 0 | 0 | 0 | 0 | 1 | Complaint about solo mode being removed |
| nextround | DgIgDTqjSPd | HIT | 148K | 2 | 0 | 0 | 0 | 1 | 0 | 0 | "Me cuz I drink most" (9): the viewer answered the question about themselves |
| nextround | DgNpbsvhyiT | HIT | 84.1K | 3 | 0 | 0 | 0 | 1 | 0 | 0 | "Me🥲" (4) |
| nextround | DgKbY5IBSU5 | HIT | 66.9K | 3 | 0 | 0 | 0 | 2 | 0 | 0 | "Idk my first ex prob" (5): the viewer answered the would-you-rather |
| nextround | DgahbzIhVJU | HIT | 45.8K | 1 | 0 | 0 | 0 | 0 | 0 | 0 | Brand comment only |
| nextround | DgLEof7u7Iy / DgfrJqasWdy | FLOP | 560 / 666 | 1 / 1 | 0 | 0 | 0 | 0 | 0 | 0 | Brand comment only |
| nightclaw | DgKtCHRMLEC | HIT | 251K | 15 | 0 | 3 | 1 | 0 | 3 | 1 | "I wanna play it with my friends when it gets boring in class. They love mafia... And what's the rule" (2); "Can you explain each role?"; "Please… bring it out for germans" (6) |
| all others (9 reels) | — | FLOP / HIT-mid | 175–14.9K | 0 | — | — | — | — | — | — | No comments recorded |

**Instagram totals (143 coded comments, 20 reels with text):**

| Code | Comments | Share |
|---|---|---|
| I (download intent) | 7 | 5% |
| Q (pre-download questions) | 19 | 13% |
| S (social, tags) | 12 | 8% |
| R (recognition) | 9 | 6% |
| E (emotion) | 20 | 14% |
| O (objections) | 34 | **24%** |
| N (neutral) | 42 | 29% |

**Desire signals (I + Q + S) = 38 comments, 27%.**

### TikTok reels (counts only, no comment text available)

| Account | Reel id | Views | Comments per 1K views | Shares per 1K views | Likes per 1K views | What the reel is |
|---|---|---|---|---|---|---|
| socialgamebox | 7684341951096720673 | 6.6M | 0.31 | **17.7** | 94.6 | Rule-teaching VO, a familiar folk game, named player |
| socialgamebox | 7695085714182016288 | 2.1M | 0.31 | **18.1** | 79.5 | Same |
| socialgamebox | 7690942803307679009 | 725K | 0.23 | **17.1** | 77.7 | Same |
| socialgamebox | 7714765416664501537 | 7K | 0.57 | 11.6 | 51.2 | New game, named-character story caption |
| picoboom | 7635963367647169814 | 447K | 0.06 | 1.7 | 8.0 | Real people, "pov you're playing the best imposter game" |
| picoboom | 7697175592231374102 | 104K | 0.10 | 1.7 | 5.3 | Real people, "we can't stop playing", music only |

Sources: `reels_meta.json` and `yt-dlp` metadata.

### YouTube supplement (top comments by likes, fetched 4 Dec with `yt-dlp --write-comments`)

| Video | Views | Comments read | App intent (hand-checked) | What the comments are about |
|---|---|---|---|---|
| [The Friendship-Destroying Game](https://www.youtube.com/shorts/eZM5q_LdyFg) (no app) | 251.6M | 300 | 0 | **The ending:** 151/300 react to the twist ("That whole last play… majestically diabolical", 38K) |
| [Show this game your friends – Murder in our App!](https://www.youtube.com/shorts/eZ3DcHtQXnk) (Social Gamebox) | 1.84M | 246 | ≈7 (3%) | **"We played this / we call it X":** 92 (37%). **"No app needed":** 20 (8%). **Imagine:** "Imagine playing this game w your crush…" (2.5K) |
| [Who Is The Imposter? – Party App](https://www.youtube.com/shorts/iJd2n06uyd0) (a family plays an app) | 1.09M | 67 | 5 (7%), all **blocked** | "The link is broken", "Can't find it", "Its not for android", "Doesn't work 😢 and too expensive 😢". **Belonging:** "I think i want to join this family they seem like real laughs" (386). **Play-along:** "viewers also had a couple of seconds to guess" |
| [POV: Different friends during game night](https://www.youtube.com/shorts/Aswtnm7AK4I) | 10.6M | 300 | 1 | **Friend "types" and the overlooked friend** (Jadon, quotes above); 62/300 place themselves in a role ("Im actually MR rulebook", "I literally know every one of these people") |
| [Who in the friend group is most likely too…](https://www.youtube.com/shorts/EzwPncpaoac) | 60.6M | 300 | 1 | **The people:** "The way they just threw Carter 🤣" (13K) |
| [We can't play this party game without my friends getting way too competitive!](https://www.youtube.com/shorts/kSi6DSjCdRA) (app promo) | 2,009 | 0 | — | A claimed emotion, nothing shown |

**Which reels had the most download intent?**
- **By share of comments:** Insight `DHdTahUo2IA` (2 I + 3 S of 13, 38%) and PadConsole `Dgc7LcBuoIQ` (1 I + 1 Q + 2 S of 4, 100% of a tiny sample).
- **What they have in common:** both explain the full game in a voiceover, put the viewer in the group, and name the app. Dgc7 also ends on a direct tag ask.
- **Reels with lots of views but no intent:** all three no-app YouTube giants, and Picoboom's chaos clips (low likes and shares per view).
- **Limits:** with samples this small, treat this as direction, not proof.

---

## 3. Desire rules (D1–D9)

Each rule builds on `REEL_PLAYBOOK.md` (A1–A16) and doesn't replace it.

### D1. Make the viewer pick a side *before* anyone in the reel does
- **Rule:**
  - Ask the viewer directly ("Which friend wins this?") and give them a real pause: 1.5–2.5 s with nothing new happening except a pulse or countdown.
  - Only then show who the room backed.
  - The viewer should hold an opinion before the reveal, so the reveal is about *their* call.
- **Evidence for:**
  - Viewers asked for this: "viewers also had a couple of seconds to guess" and "dont tell us who is imposter PLEASE" (Imposter Party App).
  - NextRound's 4 hits all pause for the viewer ("Think about it. Who would it be in your group?"), and the viewers answered about themselves ("Me cuz I drink most", "Idk my first ex prob").
  - Science: people who *chose* their lottery ticket asked about 4× more money to sell it than people who were handed one (Langer 1975: $8.67 vs $1.96; [Wikipedia summary](https://en.wikipedia.org/wiki/Illusion_of_control)). Choosing makes you care about the outcome.
- **Evidence against and limits:**
  - Langer's explanation is disputed ([Klusowski, Small & Simmons 2021](https://faculty.wharton.upenn.edu/wp-content/uploads/2020/11/Klusowski-Small-Simmons.pdf)).
  - No reel in our set measured a pause against no pause. Test 11 C ("your bet? Sam or Priya 👇") is the first real test.
  - A pause risks a drop-off. Keep it short and give it motion and sound.
- **For Underdog:**
  - DO: "Which friend wins this?" → "You decide who you back. 👇" → a 3·2·1 pulse → then the bets fly in.
  - DON'T: "bet on your friends 📣" with all the bets already on screen.

### D2. Write to "you" and "your group", and keep it believable
- **Rule:**
  - On-screen lines and voiceover speak to the viewer ("you", "your group", "your best mate").
  - Use real, ordinary friend types, not a fantasy party.
- **Evidence for:**
  - NextRound "You are all sitting…" hits (148K, 84K, 67K, 46K) vs the "we built an app" flop (560) (REEL_PLAYBOOK A3).
  - PadConsole's hit caption ends "¿Qué juego elegiría tu grupo primero?" ("Which game would your group pick first?").
  - Science: "you" wording increases self-referencing, which helps persuasion when the message is strong ([Burnkrant & Unnava 1995](https://ideas.repec.org/a/oup/jconrs/v22y1995i1p17-26.html)). But extreme self-reference can backfire ([Meyers-Levy & Peracchio 1996](https://ideas.repec.org/a/oup/jconrs/v22y1996i4p408-23.html)). Imagining yourself inside a story ("narrative transportation") persuades, but weakens in viewers who are skeptical of ads ([Escalas 2007](https://academic.oup.com/jcr/article-abstract/33/4/421/1790292)).
- **Evidence against and limits:**
  - The NextRound pair also differs in topic.
  - "You" in every line feels like a hard sell. One or two "you" lines per beat is enough.
- **For Underdog:**
  - DO: "Which one of your friends would win?"
  - DON'T: "Players bet on the contestants."

### D3. Give the viewer someone to root for: the friend nobody believes in
- **Rule:** make the underdog a person first and a mechanic second.
  - Give them a name, one line of character ("the quiet one"), and a visible moment of being written off (bets piling on the other side).
  - The ×3 then becomes "she proved them wrong", not "a multiplier".
- **Evidence for:**
  - "Jadon has every right to start his villain arc" (42K) and "Poor Jadon… bound to have his big moment anytime now".
  - "Plenty being least voted made me so sad".
  - "The way they just threw Carter" (13K).
  - Science: about two-thirds root for the underdog (Vandello, REPORT §6). Support disappears if the "underdog" looks advantaged (REPORT §6, Vandello 2007).
- **Evidence against and limits:**
  - These are no-app sketch channels. The emotion is clearly there; whether it converts to downloads is unproven.
  - Kim 2008: people abandon the underdog when the stakes feel real. That's why "heart or head?" is tense (see sequence C).
- **For Underdog:**
  - DO: "Everyone backs Sam." → "…except Leo." → Priya gulps.
  - DON'T: "33% of the vote or less = UNDERDOG ×3" before we've met or felt for Priya. The rule line comes *after* the pile-on.

### D4. Build up, then reveal: one idea per beat, and never all the text at once
- **Rule:**
  - Each line gets its own moment: line in, a reaction on a face, then the next line.
  - Bets arrive **one at a time** (about 0.4–0.6 s apart, a rising "ding" each). The lone backer comes **last**, after a short hover.
  - The outcome comes after a brief freeze, and the ×3 only after the win (owner, 3 Dec).
- **Evidence for:**
  - The 251M face-off's comments are almost all about the last-second twist: "The end caught me off guard, amazing! 😂" (22K), "Damn, never saw that last one coming" (3.2K).
  - NextRound reveals as a count: "Then comes the reveal. Four out of five votes for Nico!"
  - Social Gamebox narrates step by step ("Three, two, one").
  - PadConsole's hook lands line by line (0.0 / 0.75 / 1.25 s) and its boredom meter climbs (`_observations.md`).
  - The owner's own note: "present all the textual information at once, with no animation".
  - Science: reward-anticipation activity in the brain is strongest when the outcome is most uncertain (around 50/50; [Fiorillo, Tobler & Schultz 2003](https://pubmed.ncbi.nlm.nih.gov/12649484/)). Monkey data, so it's background only.
- **Evidence against and limits:** pacing too slowly loses people. Use the reading-time rule (1 s + 0.3 s per word) as the *minimum* hold, and add at most about 0.5 s of suspense.
- **For Underdog:**
  - DO: Maya → Sam (ding), Jordan → Sam (ding), Ava → Sam (ding), Leo… hovers… → Priya (record scratch).
  - DON'T: a board showing "3 on Sam · 1 on Priya · 25% · UNDERDOG ×3" in one frame.

### D5. Show feelings on faces; don't claim them in text
- **Rule:**
  - Every line is answered by a face (smug, gulp, nervous, a fist pump).
  - Words set up the moment; faces deliver the emotion.
  - Never write "so competitive!" or "so fun!".
- **Evidence for:**
  - The "…getting way too competitive! 😂🔥" app promo: 2,009 views, 0 comments.
  - Picoboom's "we can't stop playing" (104K) got 5.3 likes/1K vs 78–95/1K for Social Gamebox's show-don't-tell reels.
  - The 251M face-off is pure shown emotion.
- **Evidence against and limits:** different accounts and formats, so this is a direction, not a controlled result.
- **For Underdog:**
  - DO: Leo alone on Priya → Leo's nervous grin, Sam's smirk.
  - DON'T: "the tension is REAL 😳".

### D6. Show what only the app does, or people will play it without you
- **Rule:** the reel's best moments must happen *on the app*:
  - avatars piling onto a player
  - the live percentage
  - the automatic "UNDERDOG" stamp at a third or less
  - the ×3 scoreboard jump

  A viewer should feel "we can't do that with paper".
- **Evidence for:**
  - Social Gamebox YouTube: 37% "we played this already", 8% "you don't need the app", about 3% asking for the app.
  - Customer research: "I could just Google prompts" is a Strong objection (REPORT §5).
- **Evidence against and limits:**
  - Social Gamebox still got huge reach and shares, so familiar games are great for *views* (REEL_PLAYBOOK A11).
  - This rule is about converting those views into downloads.
- **For Underdog:**
  - DO: the bet screen fills with friends' avatars; the percentage ticks to 25%; the UNDERDOG stamp slams on.
  - DON'T: show only the real-world challenge (popcorn) with the app as a logo at the end.

### D7. Answer the four doubts inside the reel: what's it called, is it free, does it work on my phone, do I need everyone to download it
- **Rule:**
  - Say "free" and "friends can join with the app or a browser" on screen in the last 5 s, plus the app name.
  - Consider a small persistent name tag earlier (test it, see section 6).
  - Put the name and "free" in the first line of the caption.
- **Evidence for:**
  - 24% of coded Instagram comments are objections or blockers.
  - "es todo gratis?" (9), "Es gratis?", "Is it free :)??" (Party Duels, `instagram_comments.md`)
  - "What's the game name?" (12), "Whats the app name?", "Cómo se llama" (7). Note that Insight's caption literally says "Game name at the end!!!" and people still ask. Viewers who leave early never hear it.
  - "Not available in App Store 😢" (86), "For Android?" (19), "Its not for android", "The link is broken", "Can't find it".
  - Setup confusion: "Donde lo pongo es que tengo un smart Telefunken" (16), "Cómo le pongo en roku".
- **Evidence against and limits:**
  - REEL_PLAYBOOK C2 keeps the brand name for the end. An early name tag is untested and may look like an ad. That's why it's a test, not a rule.
  - **Never claim Android works unless the owner confirms that Android friends can join from the browser.** The host needs iOS.
- **For Underdog:**
  - DO (end card): "Free · friends can join with the app or a browser · App Store". (Owner, 7 Dec: the browser is an option, never framed as a reason not to download.)
  - DON'T: end on a logo with no price or join information.

### D8. Show belonging and a happy ending, not just "this will ruin friendships"
- **Rule:**
  - Keep the friendly-rivalry hook if it wins Test 1, but end on warmth: the lone backer and the underdog celebrate together, and the favourite's backers laugh it off.
  - Make the group look like a group the viewer would want to be in, and small enough to be "my 4 friends".
- **Evidence for:**
  - "I think i want to join this family they seem like real laughs and alot of fun" (386).
  - The friendship-risk pushback: "who tf plays a game just to lose his friends?" (995), "I prefer to keep my friends, thanks" (90).
  - The no-friends blocker: "Y si no tengo amigos?" (2,312), "Nice game but where to find friends bro💔".
  - Customer research: "You know if you can get this kind of interaction with a friend, you're a friend for life" (160K).
- **Evidence against and limits:**
  - Risk hooks clearly win *views* (874K vs 3.4K). Don't drop them; balance them at the end.
  - Underdog's minimum player count isn't verified, so don't claim "works with 3".
- **For Underdog:**
  - DO: "Nobody believed in Priya. Except Leo." → a hug and a ×3.
  - DON'T: end on the favourite's backers sulking, or "friendships were destroyed".

### D9. Ask for one specific social action, aimed at a person
- **Rule:**
  - End with a question the viewer answers *with a friend's name*, or a send instruction: "Send this to who you'd back", "Tag your underdog".
  - One ask only.
- **Evidence for:**
  - PadConsole `Dgc7LcBuoIQ` ends "¿A quién invitas a jugar esta noche? Etiquétalo en los comentarios" ("Who are you inviting to play tonight? Tag them"): 2 of its 4 comments are tags.
  - NextRound's hits end "Send this to someone you want to play this with" (66.9K, 45.8K).
  - PadConsole sofa reel: about 42 shares per 1K views, the highest in the set.
  - Customer research: "the share unit is a person, not the app" (REPORT §8).
- **Evidence against and limits:**
  - NextRound's "Tag the friend you would never let near her" flopped (666), but that was off-target (a parent's view).
  - Comment counts are tiny, so this is direction only.
- **For Underdog:**
  - DO: "Who would YOU back in your group? 👇"
  - DON'T: "Download now!" plus "Comment!" plus "Share!" stacked together.

### Strong vs weak wording (from the real reels and our current drafts)

| Weak: explains | Why weak | Strong: invites | Source of the strong line |
|---|---|---|---|
| "bet on your friends 📣" (Tests 10–12) | Tells you your role; nothing to feel | "Which one of your friends will win?… You decide who you back!" | Owner, 4 Dec |
| "Everyone else secretly bets." | A mechanic, said flat | "Think about it. Who would it be in your group?" | NextRound VO, 148K |
| "33% of the vote or less = UNDERDOG ×3" shown alone | A rule with no person attached | "Only Leo believed in her." → then the rule line | Built on "Plenty being least voted made me so sad" |
| "Game is called Insight!" | Name with no hook | "POV: how to lose friends in 30 seconds?" | Insight, 874K vs 3.4K |
| "We can't play without getting way too competitive!" | Claimed emotion | "Then comes the reveal. Four out of five votes for Nico!" | NextRound VO |
| "How one night outside the club turned into our own app" | "We", a brand story | "It is three in the morning and you are all still sitting in a circle." | NextRound, 560 vs 148K |
| "The best game for summer???" | Generic superlative | "4 AMIGOS. 1 SOFÁ. 0 PLANES." | PadConsole, 276K |
| "Play now" | No person, no reason | "Send this to someone you want to play this with." | NextRound hits |
| "Every phone is a controller" (alone) | A feature | "Every wink could be the last thing you see." (a stakes line before the plug) | Social Gamebox 2.1M |

---

## 4. The betting / backing-a-friend beat

### 4.1 Recommended structure (about 12–15 s inside a 30–35 s reel)

It comes straight after the wheel and challenge card ("First to catch popcorn in their mouth wins"). Times are counted from the start of the beat.

| Step | Time | Job | What the viewer should feel |
|---|---|---|---|
| 1. **Face-off** | 0–2.2 s | Two named friends, VS stamp, one character line each | "I know these two." |
| 2. **The question to YOU** | 2.2–4.5 s | "Which friend wins this?" | "Hmm… I think Sam." |
| 3. **Your pick** | 4.5–7.5 s | "You decide who you back. 👇" + a 3·2·1 pulse on two bet buttons | Commitment (D1) |
| 4. **The pile-on** | 7.5–10 s | Avatars fly onto the favourite one by one, rising dings, the % climbs | "Everyone thinks the same…" |
| 5. **The lone believer** | 10–12.5 s | The last avatar hovers… lands on the other side alone. Silence plus one sound | Surprise, sympathy (D3) |
| 6. **The stakes** | 12.5–15 s | "UNDERDOG" stamps on the lonely side. The exact rule line, as a **promise**: "If she wins, Leo gets ×3" | Anticipation: "now I want her to win" |
| → challenge | — | Rising tension (REEL_PLAYBOOK A10) | |
| 7. **Payoff** | after the win only | Freeze 0.4 s → win → ×3 burst + "YAAAY" → "Leo called it." → the favourite's backers' faces drop → hug | The thrill of being right, bragging rights |

**Rules for this beat**
- **Line timing:** every on-screen line is at most 8 words and held at least 1 s + 0.3 s per word.
- **The ×3 burst never appears before the win.** In step 6, ×3 appears only as an outlined or greyed "possible ×3" (owner rule, 3 Dec).
- **The rule line is worded exactly as the app words it,** "33% of the vote or less = UNDERDOG ×3" (STRATEGY §7). Show it in step 6 or in the payoff, at least once per reel.
- **The bet UI in steps 3–6 must look like the real Underdog bet screen** (D6).
- **Motion:** use the existing tokens (REEL_PLAYBOOK B1):
  - `pop` for avatars
  - `slam` for stamps
  - `bubble` for the question line
  - punch-in ×1.08 on the lone-believer landing; shake on the ×3

### 4.2 Five copy sequences (line by line)

Each "hold" is at least the reading-time minimum. Sound cues are suggestions using our own SFX.

**A. "You decide" (the owner's line, the full version, about 15 s)**

| Time | On-screen line | Words → min hold | What animates | Sound |
|---|---|---|---|---|
| 0.0–2.2 | **Sam vs Priya.** | 3 → 1.9 s | Faces slide in from both sides; VS `slam` at 0.3 s; name pills pop | whoosh, stamp |
| 2.2–4.5 | **Which friend wins this?** | 4 → 2.2 s | Slow push-in between them; Sam smirks, Priya gulps (4 f after the line lands) | heartbeat starts |
| 4.5–7.0 | **You decide who you back. 👇** | 5 → 2.5 s | Two bet buttons (SAM / PRIYA) bob; a glowing "YOUR BET?" chip pulses | music dips 6 dB, clock tick |
| 7.0–7.6 | *(3 · 2 · 1)* | 0 words | The digits snap in the centre | 3 ticks |
| 7.6–10.0 | **The room picks…** | 3 → 1.9 s | Maya → Sam, Jordan → Sam, Ava → Sam: avatars fly in 0.5 s apart; Sam's bar 25 → 50 → 75% | 3 rising dings |
| 10.0–12.4 | **…and Leo?** | 2 → 1.6 s (+0.8 s suspense) | Leo's avatar hovers and wiggles between the sides… lands on **Priya alone** at 11.6 s; punch-in | drumroll → record scratch |
| 12.4–15.2 | **Only Leo backs Priya.** | 4 → 2.2 s (+0.6) | UNDERDOG stamp slams on Priya's side; 25% flashes gold; Leo's nervous grin | stamp + "uh-oh" |
| 15.2–18.6 | **33% of the vote or less = UNDERDOG ×3** | 8 → 3.4 s | Rule line in the app's style; an outlined "×3?" hovers over Leo | low riser |
| → | challenge plays | | | |
| payoff | **Priya wins. Leo called it. ×3** | 6 → 2.8 s | Freeze 0.4 s → ×3 burst, confetti, Leo's fist pump, Sam's backers' jaws drop | "YAAAY" |

Use it for the full 35 s cut (Test 10 C-style).

**B. "Pile-on" (the short version, about 9 s, for 22–25 s reels)**

| Time | Line | Words → hold | Animation |
|---|---|---|---|
| 0.0–2.2 | **Who you got? 👇** | 3 → 1.9 s (+0.3 pause) | Sam and Priya faces alternate-pulse |
| 2.2–4.4 | **Everyone backs Sam.** | 3 → 1.9 s | 3 avatars pile on Sam in 1.2 s; rising dings |
| 4.4–6.6 | **Except Leo.** | 2 → 1.6 s (+0.6 hover) | Leo hovers… lands alone on Priya; record scratch |
| 6.6–9.4 | **If she wins, Leo wins ×3.** | 6 → 2.8 s | UNDERDOG stamp; outlined ×3 next to Leo |

The exact rule line then goes in the payoff ("33% of the vote or less = UNDERDOG ×3", held 3.4 s while ×3 bursts).

**C. "Heart or head" (loyalty and rivalry, about 13 s; best for the best-friend stories)**

| Time | Line | Words → hold | Animation |
|---|---|---|---|
| 0.0–2.5 | **Your best mate vs the favourite.** | 5 → 2.5 s | Priya with a "best mate" heart pill; Sam with a gold "favourite" crown |
| 2.5–4.2 | **Heart… or head?** | 3 → 1.9 s | Split screen: a heart icon pulses on Priya, a brain icon on Sam; heartbeat |
| 4.2–6.4 | **Everyone goes with their head.** | 5 → 2.5 s | Avatars pile onto Sam one by one |
| 6.4–8.6 | **Leo goes with his heart.** | 5 → 2.5 s | Leo's avatar arcs over to Priya with a little heart trail |
| 8.6–11.4 | **Nobody else believes in her.** | 5 → 2.5 s (+0.3) | 1 vs 3 board; Priya's 25% glows; UNDERDOG stamp |
| 11.4–13.0 | **So if she wins…** | 4 → 2.2 s | The outlined ×3 grows slightly; the music holds a note (cliffhanger into the challenge) |

The payoff line is "Heart wins. ×3 for Leo." (5 words → 2.5 s).

**D. "POV: you're the lone believer" (the viewer *is* the backer, about 12 s; pairs with Test 12's backer-POV cell)**

| Time | Line | Words → hold | Animation |
|---|---|---|---|
| 0.0–2.2 | **POV: you back the quiet one.** | 6 → 2.8 s | Native-style bar; a phone in the foreground shows the bet screen; a thumb taps PRIYA |
| 2.2–5.0 | **Everyone else backs Sam.** | 4 → 2.2 s (+0.6) | Friends' avatars stack on Sam; real friends on the sofa glance at "you" and smirk |
| 5.0–7.2 | **"You're throwing your points away."** | 5 → 2.5 s | A speech bubble from Maya (white `bubble` spring) |
| 7.2–9.6 | **You're the only one on Priya.** | 6 → 2.8 s | Board 3 vs 1; UNDERDOG stamp on Priya |
| 9.6–12.0 | **If she wins, you win ×3.** | 6 → 2.8 s | An outlined ×3 floats near "your" phone |

The payoff: "She won. You called it. ×3 😌" (6 words → 2.8 s), then the friends' faces.

**E. "Bragging rights" (the thrill of being right, about 11 s; best as the Test 11 C-style invite)**

| Time | Line | Words → hold | Animation |
|---|---|---|---|
| 0.0–2.2 | **Imagine being the only one right.** | 6 → 2.8 s | The group on the sofa; one empty "?" avatar slot |
| 2.2–4.4 | **3 friends back Sam.** | 4 → 2.2 s | Avatars pop onto Sam |
| 4.4–6.6 | **Leo backs Priya. Alone.** | 4 → 2.2 s | Leo's avatar lands alone; punch-in on Leo's smug face |
| 6.6–9.0 | **Who would YOU back? 👇** | 4 → 2.2 s (+0.4) | Bet buttons pulse; a 3·2·1 under them |
| 9.0–11.0 | *(challenge begins)* | — | Hard cut into the challenge |

The payoff: "Leo: told you. ×3" (4 words → 2.2 s).

**Which one first?** Use **A** for the main story reel (it carries the owner's line and the most build-up), **B** for short cuts, and **D** to test whether POV beats narrator (it slots into Test 12).

---

## 5. End card and CTA rewrites

**The current standard** (STRATEGY §5) is "Bet on your friends. Back the underdog." / "Free to play" / "Friends join from their browser, no download" / "App Store", plus a question. Its first line has the same weakness as "bet on your friends" (D2, owner).

**Recommended end card (3 layers, about 4–5 s)**
1. **Question, big and in the brand voice** (pick one per reel and match it to the hook):
   - "Who would YOU back in your group? 👇" (6 words → 2.8 s)
   - "Who's the underdog in your group? 👇" (6 words → 2.8 s; already the Test 1 caption)
   - "Send this to who you'd back. 👀" (6 words → 2.8 s; NextRound-style send ask)
   - "Would you back your best mate?" (6 words → 2.8 s; matches sequence C)
   - "Who's your Leo? Tag them 👇" (5 words → 2.5 s; the loyal-friend version)
2. **The promise, in one line:** "Back the underdog. Win ×3." (5 words, 2.5 s). This replaces "Bet on your friends."
3. **The doubt-killers (small, always the same):** "Underdog · Free · Friends can join with the app or a browser · App Store" (D7; owner, 7 Dec: never "no download"). Only say "any phone" or "Android" if the owner confirms that an Android browser join works.

**Captions: first line**
- Name the game and say it's free before the hashtags, for example: "Underdog is free on the App Store & Google Play, and friends can join with the app or a browser. Who would you back? 👇"
- Reason: "Game name at the end!!!" did not stop "What's the game name?" comments (D7).

**Pinned comment** (Party Duels tactic, `instagram_comments.md`):
- "Who are you backing? 👇 friends can join with the app or from their browser 📲" (owner, 7 Dec: replaced "your friends don't need the app")
- Reply to every "what's it called / is it free" comment in the first 48 h.

**Avoid:** "Download now!", "best party game", stacking several asks, and any price claim except "Free" or "$4.99 once, whole room" (Test 4).

---

## 6. Open questions for real posting tests (add to `tests/LEARNINGS.md`)

| # | Question | Variants (change one thing) | Main metric | What this file predicts |
|---|---|---|---|---|
| D-T1 | Does a "pick a side" pause make people care more? | Sequence A with vs without "You decide who you back. 👇" + 3·2·1 | Comments per 1K that name a player; retention through the beat | With the pause: more comments, about the same retention (Low–Medium) |
| D-T2 | All-at-once bets vs one-by-one pile-on with the lone believer last | Same reel; only the bet animation changes | Retention-graph dip across the bet beat; shares | One by one wins on retention (Medium, owner feedback + D4) |
| D-T3 | Viewer as the backer (POV) vs a narrator | Sequence D vs A | Profile visits and link taps per 1K | POV wins on intent, narrator on clarity (Low) |
| D-T4 | Name and "Free" tag visible from about 5 s vs at the end only | Small persistent tag vs none | Link taps per 1K; share of "what's it called?" comments | Early tag: fewer name questions, maybe a small reach cost (Low) |
| D-T5 | Which end question drives action? | "Who would YOU back?" vs "Who's the underdog in your group?" vs "Send this to who you'd back" | Comments and sends/shares per 1K | "Send this to…" wins shares; "Who would you back?" wins comments (Low) |
| D-T6 | Does a warm ending cut the "I'd lose my friends" objection? | Same risk hook; end on a hug + "Leo called it" vs on sulking | Share of objection comments; follows | Warm ending: fewer objections, the same views (Low) |

**For every test from now on**
- Copy the **top 20 comments** after 72 h.
- Code them with this file's letters (I / Q / S / R / E / O / N).
- Log a **"desire rate"** = (I + Q + S) / comments, next to link taps per 1K. That turns comments into a number we can compare across tests.

**Extra evidence that would help (asks for the owner)**
1. **Party Duels comments** (screenshots, or links): the direct betting-on-friends competitor. What its viewers say about *betting on friends* is the closest evidence we can get.
2. **TikTok comments on Social Gamebox's 6.6M reel** (2,063 comments; we can't read them without logging in). A few screenshots of the top comments would do.
3. **Instagram insights for our test reels:** sends (shares), profile visits and link taps, not just views.
4. **Two product facts:**
   - Can Android friends join from the browser?
   - What's the minimum number of players?

   Both are needed before any "works on any phone" or "just 3 friends" line.
5. **Real playtest lines:** what friends actually *said* when they backed the underdog and won (verbatim). These would be the strongest copy we could have, and free to collect.
6. **A 10-second phone clip of a real room at the ×3 moment.** It would let us test shown vs drawn emotion (D5) cheaply.

**Where the evidence is thin or confounded**
- Instagram comment samples are tiny (1–15 per reel) and lean toward liked jokes.
- Insight posted the same reel 6+ times, so its numbers are noisy (REEL_PLAYBOOK A16).
- The YouTube comparisons are across different channels and formats.
- The psychology studies are about lottery tickets, ads and monkeys, not reels.
- **Nothing here measures downloads directly.** Only our own campaign links can (STRATEGY §5).
