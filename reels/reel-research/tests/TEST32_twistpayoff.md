# Test 32: "the ×3 is the twist" (no rulebook in seconds 4–10) (EN ×2) + a male Spanish voice (Spanish S5) · PROPOSAL, waiting for the owner's OK

Written by the nightly agent on Mon 21 Dec 2026, ~14:30 Madrid. This is step 1 of `DAILY_PROCEDURE.md` only: no voice, no renders, no uploads. Proposed posting day: **Tue 22 Dec**.

**Run notes:**
- **This run started late.** It was scheduled for 03:00 and ran at 14:00, so the proposal was **not** ready by 06:30.
- **`git pull` failed once** (GitHub disconnect). The retry went through ("Already up to date").
- **The tracker has no new numbers.** It was read at 14:10. The last metric check is still 16 Dec. Every reel from 16 Dec on (T25B, T24, T23B-LA, T28, T29, T25B-LA, T30A/B, T28-LA) shows "Ready to post" with no posted time and no views. The "% at 5 s" and "% at 10 s" columns are empty for every reel. **Test 30's read-out (due today) can't be done.**
- **Test 31 (lock-in, proposed for Sat 19) has no build commit.** As far as the repo shows, it is still waiting for your OK. See question 1.

---

## 0. Where we stand

**Owner focus:** keeping viewers after second 4. About 80% are gone by 4 s, and only ~15–20% are left between 4 and 10 s (RETENTION_DIAGNOSIS §0).

**What the diagnosis ranks as cause #1 (medium-strong):** at second 4, the reel starts explaining the rules: who is betting on whom, "under a third of the votes", "×3 points", and the app. Hits sell one idea a stranger gets at once. Flops make the viewer learn a rulebook first.

**What the guess-along reels still do in 4–10 s.** The same teaching block is still there, just shorter (T23A storyboard):

| Time | What happens |
|---|---|
| 4.0–5.5 | Second guess |
| 5.5–8.0 | Everyone's chips slide to the favourite, except you |
| 8.0–10.5 | The app's UNDERDOG takeover and "if she's right… you get triple points" |

**What each open test changes:**

| Test | What it changes | Rule block at 5.5–10.5 s? |
|---|---|---|
| 22 | The app at 4 s | Kept |
| 24 | The viewer does a task (try-along) | Kept |
| 30 | The answer moves to the end | Kept |
| 31 | The viewer locks a pick | Kept |

**No test has taken the rule block out of 4–10 s.** That is the next gap.

## 1. The idea

**The new order:**
1. Keep the guess-along question and the two guesses.
2. Keep the bet as one quick beat: "Everyone backed Grandpa… except you."
3. Then go **straight into the answer**: one clue, the counter, the answer.
4. **Only after the answer** does the reel reveal the ×3, as a twist: "And you? You were the only one who backed him. Under a third of the votes makes him the underdog… so you win triple points." The real app's UNDERDOG takeover plays here.

In seconds 4–10 the viewer only has to follow the question. The rule arrives as a reward, at the moment it pays out.

**Format:** guess-along, the same family of reels as T23A/B, T25B and T24. Only the place of the ×3 explanation (and the app beat) changes.

### T32A-Dice (EN · family / game night · Classic, points only)
- **Real bank question, word for word** (basic-0ai6f78, SPOKEN_CLOSEST): *"How many dots are on a standard pair of dice?"* Answer: *"42"*.
- **Cast (roles, adults only):**
  - **Favourite:** Grandpa, "sixty years of board games". He says "36".
  - **Underdog:** the son-in-law who has never won a board game. He says "…42?".
  - The family laughing.
  - **You**, the lone backer.
- **Why it works:**
  - It is game night itself, with dice on the table, so it fits the persona exactly (PROOF-CHECK §1b).
  - Everyone has held dice, so every viewer can work it out.
  - The clue ("opposite sides add up to 7") lets them solve it before the answer: a loop they can close themselves.

### T32B-Hairs (EN · friends before going out · Classic, points only)
- **Real bank question, word for word** (basic-1bqq0ni, SPOKEN_CLOSEST): *"How many hairs are on the average human head?"* Answer: *"About 100,000"*.
- **Cast:**
  - **Favourite:** the friend who has been doing her hair in the mirror for 40 minutes. She says "A million, easily."
  - **Underdog:** the friend with a buzz cut. He says "…100,000?" and is exactly right.
  - The group.
  - **You.**
- **Why it works:** the person with the least hair knows the number. It is a relatable getting-ready moment, and the gap between the guesses (a million vs 100,000) makes the bet feel real.

### T32-LA-Elefanta (ES · family · Latin-American Spanish)
See §8.

## 2. What we're testing

**If the reel never explains the rule in seconds 4–10, and reveals the ×3 only after the answer as a twist, do more viewers stay to 10 s and watch a larger share of the reel?**

**Secondary question:** does the twist after the answer keep people watching past the answer? In the controls, viewers leave when the answer lands (T23A: 16 s average watch, answer at ~16 s).

## 3. Why it matters

### The owner's numbers and our data
- The 4–10 s cliff is where the rules start (RETENTION_DIAGNOSIS §0, §1.1).
- In guess-along reels, the average watch time is about the time the answer lands (TEST28 §0). Anything after the answer is mostly unwatched.

### The research
- **RETENTION_DIAGNOSIS §1.1:** hits sell one idea a stranger gets at once, with no rulebook. This test removes the rulebook from the window where we lose people, without dropping the teaching.
- **Open and close loops** (`research/sources/open-close-loops_transcript.txt`): the answer closes the main loop. Opening a new one right at that moment ("And you?…") gives the viewer a reason to stay past it.
- **DESIRE_PLAYBOOK D1:** betting on a friend is what makes people want to download. The ×3 is still shown, with the real app screen. It is shown as a win that has just happened ("you win triple points"), not as a condition ("if she's right…"). A win you see happen may land harder than a promise.

### Hypotheses
- **H1:** % at 10 s is **≥ 20% higher** (relative) than the control average (T23A, T23B, T25B, T24).
- **H2:** average watch % is ≥ 55%, the best control (T23A). The reels are shorter (~24 s), and the twist keeps some viewers after the answer.
- **H3 (counter-risk):** the "if she's right… triple points" promise is what keeps people watching. If it is, removing it **lowers** % at 10 s. This is a real two-sided test.
- **H4:** fewer viewers reach the app beat. Profile visits and website clicks per 1K may drop. We'll watch this as the cost.

## 4. The variations

TEST23 rule 7 applies: every reel looks different from frame 0. So we compare **structures across reels**, not A/B cuts of one picture.

| Group | Reels | Order |
|---|---|---|
| **Twist payoff (new)** | T32A-Dice (family), T32B-Hairs (friends) | Question → guess 1 → guess 2 → quick bet ("everyone → X · except you") → clue → counter → **answer (~13–14 s)** → **twist: "only YOU backed him" → app UNDERDOG + "×3 points"** → +3 POINTS → end card. ~24 s |
| **Rule-before-answer (control, posted)** | T23A-SharkBones, T23B-NewbornBones, T25B-MammothLoops, T24-ShortestWar | Question → guesses → bets → **app UNDERDOG + "if right… ×3" at ~8–10.5 s** → counter → answer → payoff → end card |
| (Answer last, Test 30; lock-in, Test 31) | T30A/B; T31A/B if built | Read separately. They are not controls here |

**Held the same as the controls:**
- the guess-along format
- the real bank question, word for word, at 0 s, with the timer bar
- roles, not names
- the ChatGPT cast style
- Kokoro af_heart from 0.0 s
- one real-app UNDERDOG beat
- the wording "×3 points"
- a clue line before the counter (as in T25B and T28)
- the end card with both store badges
- the end ask "What did YOU guess? 👇"
- the caption and hashtag shape
- the 13:00 and 17:00 slots

**What differs:** where the ×3 explanation and the app beat sit (before vs after the answer), and whether it is said as a promise or as a win.

## 5. What we're trying to see

| Reel | Deciding metric | Gap that counts | Read-out | Prediction |
|---|---|---|---|---|
| T32A-Dice | **% at 10 s** (retention graph), then avg watch %, then % still watching 2 s after the answer | ≥ 20% relative vs the control average | **Fri 25 Dec, 13:00** (72 h; Christmas Day, so it may be read on Sat 26) | ~30% at 10 s, avg watch ~58%; comments that do the maths ("6 faces = 21") |
| T32B-Hairs | Same | Same | **Fri 25 Dec, 17:00** | ~28% at 10 s; "no way it's that few" comments |

- At ~150 viewers, the margin is about ±7 points. Only a clear gap on **both** reels changes the rule.
- **Without "% at 5 s / 10 s" filled in for the controls, H1 can't be read.** We then fall back on avg watch %. That is the same ask as in Tests 28, 30 and 31.

## 6. Implications

- **Twist wins on % at 10 s (both reels):** take the rule out of 4–10 s in every guess-along reel and teach the ×3 at the payoff. Try the same on a story or party reel next: the challenge first, the betting rule revealed after the win. Add it to REEL_PLAYBOOK as a structure rule.
- **Same % at 10 s, more watching after the answer:** keep the twist ending, because it fixes the dead tail. Keep looking for a 4–10 s lever (Test 31 lock-in, Test 24 try-along).
- **No difference:** the rule block is not what loses people. The cliff is about the content or the look (diagnosis causes #2 to #6). Next: test visual load ("one thing on screen at a time").
- **Twist loses (lower % at 10 s):** the "if she's right… triple points" promise is a hook in itself. Keep it before the answer, and move it earlier (into the second guess).
- **Retention up, profile visits or website clicks down:** the twist is fine for reach. Add a small name tag (D-T4) so the brand is still seen by viewers who leave early.

## 7. Storyboards

### Shared kit
- The T23 scene file (`SharkScenes.tsx`, one CONTENT record per cut)
- the counter
- the real-app UNDERDOG takeover via `AppPhone`
- `BetChip` pile-on (one at a time, then the "YOU" chip hovers and lands: the DESIRE §4 backing beat, kept short)
- kit `EndCard audience="family"` (both EN reels, points only)
- the synthesized T23 music bed
- captions in the solid dark box, off faces, inside the IG safe zone

**Reading-time rule** (PROOF-CHECK §3: 1 s + 0.3 s per word) is checked under each table.

### 7a. T32A-Dice (~24.5 s)

| Time | Picture | On screen | Voice (af_heart) | Sound |
|---|---|---|---|---|
| 0.0–3.4 | Two dice tumbling across a board-game table, landing on 6 and 5; timer bar starts | **HOW MANY DOTS ARE ON A STANDARD PAIR OF DICE?** | "How many dots are on a standard pair of dice? Quick, guess." | Dice rattle, ticking |
| 3.4–4.6 | Grandpa, arms crossed, smug | GRANDPA: **"36."** | "Grandpa, sixty years of board games: thirty-six." | Ding |
| 4.6–5.8 | The son-in-law, mid-bite of a cracker | HIM: **"…42?"** | "The son-in-law who's never won once: forty-two?" | Family laughs |
| 5.8–8.0 | Chips slide to Grandpa one by one; one chip, **YOU**, hovers, then lands on him | **everyone → GRANDPA** · then "except you" | "Everyone backed Grandpa… except you." | Chip clacks |
| 8.0–10.2 | One die fills the screen; opposite faces glow in pairs: 1+6, 2+5, 3+4 | **opposite sides = 7** | "One clue: opposite sides always add up to seven." | Three soft plinks |
| 10.2–13.4 | Dots light up on both dice as the counter rolls 7 → 14 → 21 → 28 → **36** (Grandpa smirks) → 38… | **7…14…21…28…36…** | "Seven… fourteen… twenty-one… thirty-six…" | Drumroll, speeding up |
| 13.4–15.4 | **42** slams; the son-in-law shrugs; Grandpa's jaw drops | **42 DOTS 🎲** | "Forty-two." | Bass drop, gasp |
| 15.4–16.8 | Push in on one chip on the table: **YOU** | **only YOU backed him** | "And you? You were the only one who backed him." | Music drops to a heartbeat |
| 16.8–19.6 | Real app UNDERDOG takeover on a phone in your hand | **under ⅓ of the votes = UNDERDOG → ×3 points** | "Under a third of the votes makes him the underdog… so you win triple points." | Underdog sting |
| 19.6–21.0 | The phone shows "+3 POINTS"; the family cheers; Grandpa recounts the dots | **you: ×3 points** | "Never bet against the son-in-law." | Cheer, coin |
| 21.0–24.5 | End card | "What did YOU guess? 👇" | "So… what did you guess?" | Music out |

**Reading-time check:**
- The question (9 words) needs 3.7 s. It stays on screen 0–4.6 s, with the first guess placed below it. ✅
- "everyone → GRANDPA · except you" (5 words) needs 2.5 s and gets 2.2 s. ⚠️ Fix: the two parts appear one after the other (3 + 2 words, 1.9 s + 1.6 s), and "everyone → GRANDPA" stays up the whole time. Trim in the first build if needed.
- "opposite sides = 7" (4 words) needs 2.2 s and gets 2.2 s. ✅
- "under ⅓ of the votes = UNDERDOG → ×3 points" (9 words) needs 3.7 s and gets 2.8 s. ❌ **Fix:** start it at 16.2 s, where the "only YOU" pill shrinks into the phone. That gives 3.4 s. Or shorten it to "UNDERDOG → ×3 points" (4 words, 2.2 s) and leave "under ⅓" to the voice. **Recommended: the short caption.** The app's own takeover already shows "UNDERDOG".
- The two guess stamps are 1.2 s each, 1–2 words. ✅

### 7b. T32B-Hairs (~24.5 s)

| Time | Picture | On screen | Voice (af_heart) | Sound |
|---|---|---|---|---|
| 0.0–3.4 | Close on hair being brushed in a mirror, strands flicking; timer bar | **HOW MANY HAIRS ARE ON THE AVERAGE HUMAN HEAD?** | "How many hairs are on the average human head? Guess." | Hairdryer whoosh, ticking |
| 3.4–4.6 | Her at the mirror, 40 minutes in, brush in hand | HER: **"A million, easily."** | "The friend who's been doing her hair for forty minutes: a million." | Ding |
| 4.6–5.8 | Him with a buzz cut, rubbing his head | HIM: **"…100,000?"** | "The friend with a buzz cut: a hundred thousand?" | Group laughs |
| 5.8–8.0 | Chips slide to her; the **YOU** chip hovers, lands on him | **everyone → HER** · then "except you" | "Everyone backed her… except you." | Chip clacks |
| 8.0–10.2 | Zoom on one strand → a tiny grid of dots on a scalp | **one clue: 1 cm² ≈ 200 hairs** | "One clue: one square centimetre holds about two hundred." | Plinks |
| 10.2–13.4 | Counter rolls 1,000,000 → 600,000 → 300,000 (she smirks) → 150,000… | **1,000,000…600,000…300,000…** | "A million… six hundred thousand… three hundred thousand…" | Drumroll, slowing |
| 13.4–15.4 | **≈100,000** slams; he rubs his head, grinning; she drops the brush | **≈100,000 HAIRS 💇** | "About a hundred thousand." | Bass drop, "no way" |
| 15.4–16.8 | Push in on the **YOU** chip | **only YOU backed him** | "And you? You were the only one who backed him." | Heartbeat |
| 16.8–19.6 | Real app UNDERDOG takeover | **UNDERDOG → ×3 points** | "Under a third of the votes makes him the underdog… so you win triple points." | Underdog sting |
| 19.6–21.0 | "+3 POINTS"; the group cheers; she checks her hair | **you: ×3 points** | "Never bet against the buzz cut." | Cheer, coin |
| 21.0–24.5 | End card | "What did YOU guess? 👇" | "So… what did you guess?" | Music out |

**Fact check, to do at build:** the "≈200 hairs per cm²" clue needs a source before use. If none is found, use the bank's own framing as the clue ("blondes have more, redheads fewer") or drop the clue and give the counter 2 s more. The answer itself is the bank's ("About 100,000").

**Reading-time check:** same as 7a. The clue (7 words) needs 3.1 s and gets 2.2 s. ❌ **Fix:** shorten it to "1 cm² ≈ 200 hairs" (4 units, 2.2 s), or the fallback clue above.

## 8. The Spanish reel: T32-LA-Elefanta (S5, voice)

**What it is:** a guess-along reel in the **answer-mid** structure, with the rule before the answer. That is the same structure as T23A-LA, T23B-LA, T25B-LA and T28-LA, and **not** the twist, so only the voice differs. Latin-American Spanish (es-419 phonemes, seseo), in the app's Spanish UI.

**Spanish-series variable: S5, voice.**
- **New:** the male `em_alex`, phonemized as es-419: `kokoro-la:em_alex`, the same route that already works for ef_dora.
- **Baseline:** every Spanish reel so far used the female `ef_dora`.
- **The English version of this question is Test 16** (af_heart vs am_michael). No Spanish voice read exists yet.

**Why S5 today:**
- S1 has two reels. S4 is T28-LA. S7 is T31-LA (not built yet).
- **S2 (posting at 01:30) still waits on your answer.**
- S5 needs nothing from you.
- Voice is the one thing heard from 0.0 s in every Spanish reel. If male wins, it changes every Spanish reel after this.

**Real bank question** (basic-1ig57mi, the app's Spanish, word for word): *"¿Cuántos meses dura el embarazo de una elefanta?"* Answer: *"Unos 22 meses"*.

**Cast:**
- **Favourite:** the tía with four kids: "¡Nueve, como todas!"
- **Underdog:** the quiet cousin who always watches documentaries: "…¿dos años?" That is 24, off by 2, against the tía's 13 off. Closest wins.
- The family at the table.

**Matched comparison:** T23A-LA, T23B-LA, T25B-LA and T28-LA. They match on:
- format (answer-mid)
- accent
- persona (family)
- end card
- caption shape
- hashtags (#juegosenfamilia set)
- the **21:00 Madrid** slot

Only the voice changes.

**Build check:** confirm `kokoro-la:em_alex` gives seseo ("sinco") and not "thinco". If the es-419 route fails for em_alex, use plain `kokoro:em_alex` (Spain accent) and log the accent change as a confound. Or swap the variable for S9 (end ask "Etiqueta a quien…"), which needs no new voice.

| Time | Picture | On screen | Voice (em_alex es-419) | Sound |
|---|---|---|---|---|
| 0.0–3.4 | A cartoon elephant walking across a family dining room, a calendar flipping fast behind it; timer bar | **¿CUÁNTOS MESES DURA EL EMBARAZO DE UNA ELEFANTA?** | "¿Cuántos meses dura el embarazo de una elefanta? Adivina." | Trumpet sting, ticking |
| 3.4–4.8 | The tía, four kids' photos on the wall behind her | LA TÍA: **"¡9, como todas!"** | "La tía con cuatro hijos: ¡nueve, como todas!" | Ding |
| 4.8–6.2 | The quiet cousin, documentary on the TV behind | ÉL: **"…¿dos años?"** | "El primo de los documentales: ¿dos años?" | Silence → laughs |
| 6.2–8.4 | Chips slide to the tía; one chip, **TÚ**, lands on the cousin | **todos → LA TÍA** · "menos tú" | "Todos apostaron por la tía… menos tú." | Chip clacks |
| 8.4–11.0 | Real UNDERDOG takeover (the app's Spanish) | **solo TÚ le creíste → ×3 puntos** | "Porque si él se acerca más… ganas el triple de puntos." | Underdog sting |
| 11.0–15.5 | Calendar counter 9 → **12** → 15 → 18 → 20… (the tía smirks at 9) | **9…12…15…18…** | "Nueve… doce… quince… dieciocho…" | Drumroll |
| 15.5–17.8 | **22 MESES** slams; the tía's fork stops mid-air | **22 MESES 🐘** | "Veintidós meses. Casi dos años." | Bass drop, gasp |
| 17.8–21.0 | Phone "+3 PUNTOS", family cheering him | **gana él · tú: ×3 puntos** | "Gana el primo. Y tú… triple de puntos." | Cheer, coin |
| 21.0–25.0 | End card (`lang="es"`, `audience="family"`) | "¿Tú qué dijiste? Sé sincero 👇" | "¿Y tú qué dijiste?" | Music out |

**Language check:** neutral and LatAm wording. No "vosotros". "Adivina" is fine in both.

**Reading-time check:** "solo TÚ le creíste → ×3 puntos" (6 units) needs 2.8 s and gets 2.6 s. ⚠️ Start it at 8.2 s.

## 9. Schedule (Tue 22 Dec, Madrid time)

| # | When | Reel | Note |
|---|---|---|---|
| 1 | **13:00** | T32A-Dice (EN) | Trial reel |
| 2 | **17:00** | T32B-Hairs (EN) | Trial reel |
| 3 | **21:00** | T32-LA-Elefanta (ES) | Trial reel, the Spanish 21:00 slot |

- 2 EN + 1 ES (the Spanish series rule). Each reel is a new picture from frame 0, and posts are ≥ 4 h apart.
- **If you'd rather build Test 31 on Tue 22,** Test 32 moves to Wed 23 and its read-out to Sat 26. The two tests don't conflict: both use the answer-mid controls.
- **Christmas week:** feeds behave differently on 24–26 Dec. Read-outs on those days get a note in the tracker, and a surprising result gets one repeat after 27 Dec.

## 10. Captions, hashtags and end-card questions (drafts)

### English · T32A-Dice
```
be honest, what did you guess? 🎲👇
(grandpa has played for 60 years 💀)
🐶 Underdog: the free party game on the App Store & Google Play. Back the one nobody believes in and win ×3 points.

#trivia #familygamenight #funfacts #gamenight #boardgames
```
- **Pinned comment:** `I said 36 like grandpa 😭 what did YOU guess?`
- **End-card question:** "What did YOU guess? 👇"

### English · T32B-Hairs
```
be honest, what did you guess? 💇👇
the buzz cut knew. of course he knew.
🐶 Underdog: the free party game on the App Store & Google Play. Back the one nobody believes in and win ×3 points.

#trivia #gamenight #funfacts #didyouknow #friendgroup
```
- **Pinned comment:** `I said a million too 😭 what did YOU guess?`
- **End-card question:** "What did YOU guess? 👇"

### Spanish · T32-LA-Elefanta
```
sé sincero, ¿tú qué dijiste? 🐘👇
la tía sigue diciendo que nueve 😅
🐶 Underdog: el juego de fiesta gratis en App Store y Google Play. Apuesta por quien nadie cree y gana ×3 puntos.

#trivia #nochedejuegos #juegosenfamilia #datoscuriosos #animales
```
- **Pinned comment:** `yo dije 9 como la tía 😭 ¿y TÚ qué dijiste?`
- **End-card question:** "¿Tú qué dijiste? Sé sincero 👇"

The final posting guide opens with copy-paste blocks: one EN caption and pinned comment, and one ES caption and pinned comment.

## 11. Assets and cost

**Already exist:**
- `SharkScenes.tsx` (one CONTENT record per cut)
- the counter
- the `BetChip` pile-on
- the real UNDERDOG takeover screenshots (EN and ES)
- kit `EndCard`
- `t23_build_vo.py`
- Kokoro af_heart and `kokoro-la:ef_dora`
- the music bed and SFX

**New, free (code):**
- dice dots lighting up as the counter runs (A)
- the "only YOU" chip push-in (A, B)
- the calendar counter (ES)
- `kokoro-la:em_alex` (the same espeak es-419 route, a different Kokoro voice)

**New, free (ChatGPT free tier, cast style, ref `t15_grandma.png`), ~12 images:**
- T32A: dice table, Grandpa, the son-in-law, family cheering (4)
- T32B: mirror and brush, her at the mirror, him with the buzz cut, group cheering (4)
- T32-LA: dining room with the elephant and calendar, the tía, the cousin with the TV, family cheering (4)

**Cost: €0.** No Higgsfield, Canva AI, paid voices or paid music.

## 12. Rule check

| Rule | T32A-Dice | T32B-Hairs | T32-LA-Elefanta |
|---|---|---|---|
| Persona fit (§1b) | Family game night, dice ✅ | Friends getting ready ✅ | Family ✅ |
| Real bank prompt, word for word | ✅ basic-0ai6f78 | ✅ basic-1bqq0ni | ✅ basic-1ig57mi (app's Spanish) |
| Adults only | ✅ | ✅ (20s) | ✅ |
| Sips / drinks | None, points only | None | None |
| "×3 points", never bare | ✅ | ✅ | ✅ "×3 puntos" |
| Browser-join wording | End card only, unchanged | Same | Same |
| No competitor names | ✅ (no board-game brand names either) | ✅ | ✅ |
| One language | EN | EN | ES (LatAm), caption and comment too |
| Voice-over from 0.0 s | ✅ | ✅ | ✅ |
| Safe zones, captions off faces | Plan ✅ | Same | Same |
| Length / reading time | ~24.5 s; two captions flagged, fixes in §7 | ~24.5 s; clue flagged | ~25 s; one ⚠️ |
| §1 full-game teaching | ⚖️ Deliberately partial (the guess-along decision, RESEARCH_INDEX 14 Dec). The bet, the underdog and ×3 are all taught, **after** the answer | ⚖️ Same | ⚖️ Answer-mid, as the controls |
| DAILY_REEL_AGENT backing beat step 5 ("UNDERDOG + the rule as a **promise**") | ⚖️ **Deliberately broken: it is the test variable.** The rule is shown as a win after the answer. Steps 1–4 are kept. Logged as a research-over-instructions choice (RETENTION_DIAGNOSIS §1.1) | ⚖️ Same | ✅ Kept (control structure) |
| Real app screens | UNDERDOG takeover = real screenshot ✅ | ✅ | ✅ (app's Spanish UI) |
| End card | Kit, both store badges ✅ | ✅ | ✅ `lang="es"` |
| Not near-identical cuts (TEST23 rule 7) | New picture ✅ | New picture ✅ | New Spanish picture ✅ |

## 13. Risks and open questions for the owner

1. **Test 31 or Test 32 first?** Test 31 (lock-in, piano keys, Indonesia, T31-LA la previa) has no build commit. Recommendation: **build Test 32 on Tue 22 and Test 31 on Wed 23.** Test 32 tests the diagnosis' top-ranked cause directly. Test 31 adds a beat to a window we may be about to empty.
2. **Were T25B, T24, T23B-LA, T28, T29, T25B-LA, T30A/B and T28-LA posted?** The tracker shows "Ready to post" with no posted times or numbers after 16 Dec. A metric check (and "% at 5 s / % at 10 s" from the retention graphs) is the most useful thing for every open test, Test 30's read-out included.
3. **OK to break the backing-beat rule "the rule as a promise" for this test?** It is the variable itself. The reel still teaches the bet, the underdog and ×3.
4. **Spanish S5 with `kokoro-la:em_alex`:** OK? If the es-419 route doesn't work for em_alex, the fallback is S9 (end ask).
5. **Spanish S2 (posting at 01:30):** still unanswered.
6. **~12 new ChatGPT images on the free tier:** OK, as for T23–T31?
7. **Risk:** the "200 hairs per cm²" clue needs a source at build time (fallback in §7b).
8. **Risk:** read-outs fall on Christmas Day. Feed behaviour may be unusual, so a surprising result gets one repeat.
9. **Parked:** T26-HotTake (comments test), T20A/B (end ask) and T24-Backwards (try-along) still wait for a slot.
