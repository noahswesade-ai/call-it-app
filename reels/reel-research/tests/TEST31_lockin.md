# Test 31: "lock your pick" at second 4 (EN ×2) + a Spanish reel set at la previa (Spanish S7) · PROPOSAL, waiting for the owner's OK

Written by the nightly agent, Fri 18 Dec 2026, ~05:45 Madrid (step 1 of `DAILY_PROCEDURE.md` only: no voice, no renders, no uploads). Posting day proposed: **Sat 19 Dec**.

**Numbering:** T28-NapoleonLoops and T29-FinlandLakes were built on Thu 17 Dec, and the Fri 18 proposal is filed as **Test 30** (T30A-Koala, T30B-HundredYears, T28-LA-Napoleon). So this one is **Test 31**. (First drafted as "Test 29" while `git pull` was failing; renumbered and the Finland question swapped out once the pull went through.)

**Run notes (honest):**
- `git pull` failed three times tonight (GitHub connection reset) and only went through at commit time; the proposal was then corrected for the IDs and questions already used.
- The tracker sheet timed out (Google Sheets connector). The numbers below are the ones in the Test 28 proposal (16 Dec check). No new results were read.

---

## 0. Where we stand

- Owner focus: **retention after second 4** (~80% gone by 4 s; ~15–20% left between 4 and 10 s, RETENTION_DIAGNOSIS §0).
- Guess-along is our best format so far: T23A-SharkBones 54.8% avg watch (16 s of 29 s), T23B-NewbornBones 394 views and our first share. Story reels T15–T21: 3–25%.
- **Test 30 (the Test 28 proposal, refiled as Test 30 for Fri 18)** tests the *end* of the reel: answer moved to the last beat.
- **What nobody has tested yet is the 4–8 s section itself**: the guesses and bets, where the viewer only watches other people choose. Test 29 tests that window.

## 1. The idea

At ~4 s, right after the two guesses are shown, the reel **stops and makes the viewer pick a side**: two big tappable-looking cards (the favourite's guess vs the underdog's guess), "Who do YOU back? 3·2·1", and then a lock sound and the stamp "🔒 locked". This puts the viewer in the same position as a player in the app (you bet on a friend) at the very moment people usually leave. After that, the reel tells you whether *your* pick was the underdog (×3 points) and you stay to find out if you were right.

Format: guess-along in the **answer-mid** structure (same as T23A / T25B), so the only new thing vs those controls is the lock-in beat. This keeps Test 29 clean whatever Test 30 shows.

**T31A-PianoKeys (EN · family / game night · Classic, points only)**
- **Real bank question, word for word** (basic-0ykkwtt, SPOKEN_CLOSEST): *"How many keys are on a standard piano?"* Answer: *"88"*.
- **Cast (roles, adults only):** the cousin who "did piano lessons for three years" (favourite: "64. Trust me."), **the brother-in-law who has never touched a piano** (underdog: "…88?"), the family laughing.
- Why it works: the "expert" is wrong with confidence; the underdog's number sounds random but it's exact.

**T31B-IndonesiaIslands (EN · friend group before going out · Classic, points only)**
- **Real bank question, word for word** (geography-0az9cv6): *"Roughly how many islands make up Indonesia?"* Answer: *"About 17,000"*.
- **Cast:** the friend who "went to Bali once" (favourite: "Like… 500?"), **the friend scrolling on her phone, not listening** (underdog: "20 thousand."). She wins on closest (3,000 off vs 16,500 off), the group laughing at her.
- Why: the true answer is absurd, so the "silly" guess being closest is the payoff, and the gap (500 vs 20,000) makes the lock-in choice feel like a real bet.

**T31-LA-Minutos (ES · friends at la previa · Latin-American Spanish):** see §8.

## 2. What we're testing

**Does making the viewer lock in a pick at second 4 (D-T1, "you decide" pause) hold more people from 4 s to 10 s than letting them watch the bets?**

Secondary: does it raise comments per 1K that state a pick ("I locked 88!")?

## 3. Why it matters

- **The owner's numbers:** the 4–10 s window is where the reel loses most of the people who survived the hook. Test 22 (what happens at 4 s) and Test 28 (answer at the end) work around it; neither gives the viewer anything to *do* at 4 s.
- **Research:**
  - DESIRE_PLAYBOOK §6, **D-T1** ("Does a 'pick a side' pause make people care more?") is the only core desire test never run. Its prediction: more comments, about the same retention (Low–Medium confidence). We're testing the retention part against that prediction.
  - Commitment / prediction: once a viewer has made a guess, they want to see if they were right (the open loop becomes *theirs*). The open/close-loops reference (`research/sources/open-close-loops_transcript.txt`) says each line should open the next question; "you locked X — were you right?" is the strongest loop we can open at 4 s.
  - It's also the product itself: betting on a friend is the main download motivator (owner, 4 Dec; DESIRE D1). The viewer feels the app's core mechanic in the reel, not just sees it.
  - The 16 Dec owner note: guess-along softened the 0–4 s drop. This builds on that format instead of changing it.
- **Hypotheses:**
  - **H1:** % still watching at 10 s is **≥ 20% higher** than the answer-mid controls (T23A, T23B, T25B, T24).
  - **H2:** avg watch % ≥ the controls (the 2.5 s pause doesn't push people out).
  - **H3:** comments that state a number or a side are ≥ 50% of comments (vs "what did you guess" comments on controls).
  - **Risk:** a 3·2·1 pause can feel like dead air. §7 keeps sound, motion and the timer moving through it.

## 4. The variations

TEST23 rule 7 applies (no near-identical A/B cuts; Instagram may hold them back), so each reel is its own picture and we compare **structures across reels**:

| Group | Reels | Structure |
|---|---|---|
| **Lock-in (new)** | T31A-PianoKeys (family), T31B-IndonesiaIslands (friends) | Question 0 s → guess 1 → guess 2 → **LOCK-IN (≈4.0–6.6 s)** → bets: "everyone backed X… if you picked Y, you're the underdog" → app UNDERDOG beat + ×3 → counter → answer (~17–19 s) → payoff → end card. ~27 s |
| **Answer-mid (control, posted)** | T23A-SharkBones, T23B-NewbornBones, T25B-MammothLoops, T24-ShortestWar | Same order without the lock-in |
| (Answer-last, Test 30) | T30A, T30B (if built) | Read separately; not a control here |

**Held identical to the controls:** guess-along format, real bank question word for word at 0 s with the timer bar, roles not names, ChatGPT cast style, Kokoro af_heart from 0.0 s, the one real-app UNDERDOG beat, "×3 points", answer mid-reel then payoff, end card (both store badges), end ask "What did YOU guess? 👇" (the T24 send-ask test stays clean), caption + hashtag shape, ~13:00 / 17:00 slots.

**What differs:** only the lock-in beat (+2.6 s) and the one line after it that speaks to the viewer's pick.

## 5. What we're trying to see

| Reel | Deciding metric | Gap that counts | Read-out | Prediction |
|---|---|---|---|---|
| T31A-PianoKeys | **% at 10 s** (retention graph), then avg watch %, then pick-comments share | ≥ 20% relative vs the control average | **Tue 22 Dec, 13:00** (72 h) | ~32% at 10 s (controls est. ~20–25%), avg watch ~55%, most comments "88" or "64" |
| T31B-IndonesiaIslands | Same | Same | **Tue 22 Dec, 17:00** | ~30% at 10 s; the absurd answer drives "no way" comments (shares possible) |

At ~150 viewers per reel, noise is about ±7 points, so only a clear gap on **both** reels changes the rule. **We need "% at 5 s" and "% at 10 s" from the retention graph** for the controls (asked in Test 28 too); without them H1 can't be read and we fall back on avg watch %.

## 6. Implications

- **Lock-in wins on % at 10 s (both reels):** every guess-along gets a lock-in at ~4 s; try it on story / party reels next (pick-a-side between two friends before the challenge). Combine with the Test 30 winner.
- **More pick-comments but same retention (D-T1's own prediction):** keep it as a comment driver (good for reach), but look elsewhere for the 4–10 s fix (e.g. Test 24 try-along).
- **No difference:** the viewer's choice isn't the lever; the drop is about the content of the question. Next: question choice (absurd vs everyday facts).
- **Lock-in loses (lower avg watch):** the pause reads as dead air. Drop it; keep the "you decide" line inside the bets only.

## 7. Storyboards

Shared kit: the T23 scene file (`SharkScenes.tsx`, one CONTENT record per cut) + a new `LockIn` component (two cards, 3·2·1 ring, lock stamp; code only), the counter, the real-app UNDERDOG takeover via `AppPhone`, kit `EndCard audience="family"` (both EN reels, points only). Voice Kokoro af_heart; the synthesized T23 bed; captions in the solid dark box, off faces, IG safe zone.

**The lock-in beat (shared design, ≈2.6 s):** the two faces slide into two big cards side by side (left = favourite's number, right = underdog's number), a bright ring counts 3·2·1 around "WHO DO YOU BACK?", a soft tick per count, a heartbeat bass under it, then a padlock *clunk* and "🔒 LOCKED" stamps over both cards (we don't know which one you chose). Motion never stops (cards bob, ring fills).

### 7a. T31A-PianoKeys (~27 s)

| Time | Picture | On screen | Voice | Sound |
|---|---|---|---|---|
| 0.0–2.2 | Piano keyboard sliding across frame, timer bar starts | **HOW MANY KEYS ARE ON A STANDARD PIANO?** | "How many keys are on a standard piano? Guess." | Piano run, ticking |
| 2.2–3.2 | The cousin, chin up, at a piano | COUSIN: **"64. Trust me."** | "The cousin who did three years of piano: sixty-four." | Ding |
| 3.2–4.0 | The brother-in-law, mouth full of cake | HIM: **"…88?"** | "The brother-in-law who's never touched one: eighty-eight?" | Family laughs |
| 4.0–6.6 | **LOCK-IN:** two cards "64" vs "88", ring 3·2·1, 🔒 | **WHO DO YOU BACK? 3·2·1** → **🔒 LOCKED** | "Your turn. Who do you back? Three… two… one. Locked." | Ticks, heartbeat, clunk |
| 6.6–8.8 | Wide: everyone's chips slide to the cousin; one chip left over | **everyone → COUSIN** | "The whole family backed the cousin. So if you picked eighty-eight…" | Chip clacks |
| 8.8–11.4 | Real UNDERDOG takeover on a phone | **only you → UNDERDOG ×3 points** | "…you're the underdog. Triple points if he's right." | Underdog sting |
| 11.4–16.5 | Counter rolls 50 → **64** (cousin smirks) → 70 → 80… | **64…70…80…** | "Sixty-four… seventy… eighty…" | Drumroll |
| 16.5–19.0 | **88** slams; brother-in-law shrugs, cake in hand; cousin's jaw drops | **88 KEYS 🎹** | "Eighty-eight. Exactly." | Bass drop, gasp |
| 19.0–22.5 | Phone "+3 POINTS", family cheering him | **HE WINS · you: ×3 points** | "He wins. And if you locked eighty-eight… triple points." | Cheer, coin |
| 22.5–27.0 | End card | "What did YOU lock in? 👇" | "So… what did you pick?" | Music out |

### 7b. T31B-IndonesiaIslands (~27 s)

| Time | Picture | On screen | Voice | Sound |
|---|---|---|---|---|
| 0.0–2.2 | A map of Indonesia, islands popping in fast; timer bar | **ROUGHLY HOW MANY ISLANDS MAKE UP INDONESIA?** | "Roughly how many islands make up Indonesia? Guess." | Water plinks, ticking |
| 2.2–3.2 | Kitchen before going out; the "went to Bali once" friend, confident | HIM: **"Like… 500?"** | "The friend who went to Bali once: five hundred." | Ding |
| 3.2–4.0 | The friend on her phone, not looking up | HER: **"20 thousand."** | "The friend who wasn't listening: twenty thousand." | Group laughs |
| 4.0–6.6 | **LOCK-IN:** "500" vs "20,000", 3·2·1, 🔒 | **WHO DO YOU BACK? 3·2·1** → **🔒 LOCKED** | "Your turn. Who do you back? Three… two… one. Locked." | Ticks, heartbeat, clunk |
| 6.6–8.8 | Chips slide to him | **everyone → HIM** | "Everyone backed him. So if you picked her…" | Chip clacks |
| 8.8–11.4 | Real UNDERDOG takeover | **only you → UNDERDOG ×3 points** | "…you're the underdog. Triple points if she's closer." | Underdog sting |
| 11.4–16.5 | Counter rolls 100 → 500 (he smirks) → 2,000 → 8,000 → 14,000… | **500…2,000…8,000…14,000…** | "Five hundred… two thousand… eight thousand…" | Drumroll speeding |
| 16.5–19.0 | **≈17,000** slams; she finally looks up | **≈17,000 ISLANDS 🏝️** | "About seventeen thousand." | Bass drop, "no way" |
| 19.0–22.5 | Your phone "+3 POINTS"; his face in shock | **SHE WAS CLOSER · you: ×3 points** | "She was closer. And if you locked her… triple points." | Cheer, coin |
| 22.5–27.0 | End card | "What did YOU lock in? 👇" | "So… what did you pick?" | Music out |

**Note on the end ask:** "What did YOU lock in?" is a tiny wording change from "What did YOU guess?" to match the beat; it's still a comment question (PROOF-CHECK §8), not the send ask. If the owner wants the controls' exact words, use "What did YOU guess? 👇".

### Reading-time check (PROOF-CHECK §3: 1 s + 0.3 s per word)

- Questions (8 and 7 words) need 3.4 s / 3.1 s: they stay up 0–4 s (guesses sit below). ✅
- "WHO DO YOU BACK? 3·2·1" (4 words + count) needs 2.2 s, gets 2.6 s. ✅
- "only you → UNDERDOG ×3 points" (5 words) needs 2.5 s, gets 2.6 s. ✅
- Guess stamps at 2.2–3.2 and 3.2–4.0 s are short (0.8–1.0 s) but 2–3 words each, and both reappear on the lock-in cards at 4.0 s. ⚠️ acceptable; the first build shows whether they read.
- Payoff "HE WINS · you: ×3 points" (5 words) needs 2.5 s, gets 3.5 s. ✅

## 8. The Spanish reel: T31-LA-Minutos (S7, persona)

- **What it is:** guess-along, answer-mid (same structure as T23A-LA / T23B-LA / T28-LA, **no lock-in**, so only the persona differs), Latin-American Spanish (`kokoro-la:ef_dora`, es-419 seseo), the app's Spanish UI.
- **Spanish-series variable: S7, persona.** Every Spanish reel so far was family or a calm friend scene (T22A-LA popcorn, T23A-LA shark, T25B-LA mammoths, T28-LA Napoleon) or neutral (T23B-LA). This one is set at **la previa**: friends in a living room before going out, plain cups on the table (no bottles, no amounts, no drink named, points only). Hypothesis 3 in SPANISH_SERIES ("la previa" is native culture in Argentina, Uruguay, Chile) says the party angle may fit Latin America better.
- **Real bank question** (basic-06rq6ko, the app's Spanish, word for word): *"¿Cuántos minutos tiene una semana?"* Answer: *"10.080"*.
- **Cast:** the friend who "es ingeniero" and does the maths out loud (favourite: "¡5.000, fácil!"), **the friend still choosing an outfit** (underdog: "…¿diez mil?"), the group.
- **Matched comparison:** T23A-LA / T23B-LA / T28-LA: same format, accent, voice, end card, caption shape, **21:00 Madrid** slot. Hashtags: the same set except the one persona tag (#juegosenfamilia → #previa); that's the persona showing in the caption, noted as a small confound (S6 is its own test later).
- **Why S7 now:** S4 (native hook) is T28-LA; S1 has two reels; **S2 (01:30 posting) still waits on your answer**; S7 needs nothing from you and answers "is it the party angle that wins in Spanish?", which decides what the Spanish slot should be.

| Time | Picture | On screen | Voice (ef_dora es-419) | Sound |
|---|---|---|---|---|
| 0.0–2.2 | Living room at la previa, a big clock on the wall spinning fast; timer bar | **¿CUÁNTOS MINUTOS TIENE UNA SEMANA?** | "¿Cuántos minutos tiene una semana? Adivina. Ya." | Party bed low, ticking |
| 2.2–4.0 | The engineer friend counting on his fingers | ÉL: **"¡5.000, fácil!"** | "El amigo ingeniero, haciendo cuentas: cinco mil." | Ding |
| 4.0–5.8 | The friend in the doorway holding two shirts | ELLA: **"…¿diez mil?"** | "La amiga que todavía no sabe qué ponerse: ¿diez mil?" | Silence → laughs |
| 5.8–7.6 | Chips slide to him; one chip, **TÚ**, to her | **todos → ÉL** · "menos tú" | "Todos apostaron por él… menos tú." | Chip clacks |
| 7.6–10.2 | Real UNDERDOG takeover (app's Spanish) | **solo TÚ le creíste → ×3 puntos** | "Porque si ella se acerca más… ganas el triple de puntos." | Underdog sting |
| 10.2–15.0 | Counter rolls 1.000 → **5.000** (he smirks) → 8.000 → 9.000… | **5.000…8.000…** | "Cinco mil… ocho mil…" | Drumroll |
| 15.0–17.5 | **10.080** slams; she drops the shirts; he re-counts on his fingers | **10.080 MINUTOS ⏰** | "Diez mil ochenta." | Bass drop, gasp |
| 17.5–21.0 | Phone "+3 PUNTOS", friends cheering her | **gana ella · tú: ×3 puntos** | "Gana ella. Y tú… triple de puntos." | Cheer, coin |
| 21.0–25.5 | End card (`lang="es"`, party wording: "Juega por puntos"; no sips line) | "¿Tú qué dijiste? Sé sincero 👇" | "¿Y tú qué dijiste?" | Music out |

- Language check: "la previa", "ponerse", "celular" are neutral/LatAm; no "vosotros", no "petaca", no Spain-only words.
- Stakes stay points only, so S7 doesn't also test sips (that's Test 9's question).

## 9. Schedule (Sat 19 Dec, Madrid time)

| # | When | Reel | Note |
|---|---|---|---|
| 1 | **13:00** | T31A-PianoKeys (EN) | Trial reel |
| 2 | **17:00** | T31B-IndonesiaIslands (EN) | Trial reel |
| 3 | **21:00** | T31-LA-Minutos (ES) | Trial reel, matches the Spanish 21:00 slot |

- 2 EN + 1 ES (Spanish series rule). Each is a new picture from frame 0, ≥ 4 h apart.
- If Test 30 slips from Fri 18 to Sat 19, Test 31 moves one day (read-outs shift by one day too).

## 10. Captions, hashtags and end-card questions (drafts)

**English · T31A-PianoKeys**
```
be honest, who did you lock in? 🎹👇
(the cousin did 3 years of lessons 💀)
🐶 Underdog: the free party game on the App Store & Google Play. Back the one nobody believes in and win ×3 points.

#trivia #familygamenight #funfacts #gamenight #didyouknow
```
- **Pinned comment:** `I locked 64 like the cousin 😭 who did YOU back?`
- **End-card question:** "What did YOU lock in? 👇"

**English · T31B-IndonesiaIslands**
```
be honest, who did you lock in? 🏝️👇
17,000. and she wasn't even listening.
🐶 Underdog: the free party game on the App Store & Google Play. Back the one nobody believes in and win ×3 points.

#trivia #gamenight #funfacts #geography #friendgroup
```
- **Pinned comment:** `I backed the Bali guy 😭 who did YOU back?`
- **End-card question:** "What did YOU lock in? 👇"

**Spanish · T31-LA-Minutos**
```
sé sincero, ¿tú qué dijiste? ⏰👇
el ingeniero sigue contando 😅
🐶 Underdog: el juego de fiesta gratis en App Store y Google Play. Apuesta por quien nadie cree y gana ×3 puntos.

#trivia #nochedejuegos #previa #datoscuriosos #juegosdefiesta
```
- **Pinned comment:** `yo dije 5.000 😭 ¿y TÚ qué dijiste?`
- **End-card question:** "¿Tú qué dijiste? Sé sincero 👇"

The final posting guide opens with one EN caption + pinned comment block and one ES block (copy-paste), as usual.

## 11. Assets and cost

- **Exist:** `SharkScenes.tsx` (one CONTENT record per cut), counter, real UNDERDOG takeover screenshots (EN + ES), kit `EndCard`, `t23_build_vo.py`, Kokoro af_heart and `kokoro-la:ef_dora`, the music bed and SFX.
- **New, free (code):** the `LockIn` component (cards, 3·2·1 ring, padlock stamp, tick/heartbeat/clunk synthesized).
- **New, free (ChatGPT free tier, cast style, ref `t15_grandma.png`), ~13 images:**
  - T31A: piano keyboard, the cousin at the piano, the brother-in-law with cake, family laughing / reveal (~4).
  - T31B: Indonesia island map (or code-drawn dots), the Bali friend, the phone friend, group reveal (~4).
  - T31-LA: previa living room with clock, the engineer friend, the friend with two shirts, group cheer, plain cups on the table (~5).
- **Cost: €0.** No Higgsfield, Canva AI, paid voices or music.

## 12. Rule check

| Rule | T31A-PianoKeys | T31B-IndonesiaIslands | T31-LA-Minutos |
|---|---|---|---|
| Persona fit (§1b) | Family; trivia ✅ | Friends before going out ✅ | Party / la previa ✅ (spicy not used) |
| Real bank prompt, word for word | ✅ basic-0ykkwtt | ✅ geography-0az9cv6 | ✅ basic-06rq6ko (app's Spanish) |
| Adults only | ✅ | ✅ | ✅ (20s) |
| Sips / drinks | None, points only | None, no cups | Plain cups on a table, nothing named, no drinking shown, points only |
| "×3 points", never bare | ✅ | ✅ | ✅ "×3 puntos" |
| Browser-join wording | End card only, unchanged | Same | Same |
| No competitor names | ✅ | ✅ | ✅ |
| One language | EN | EN | ES (LatAm), caption + comment too |
| Voice-over from 0.0 s | ✅ | ✅ | ✅ |
| Safe zones, captions off faces | Plan ✅ (lock-in cards mid-frame, above the IG bottom bar) | Same | Same |
| Length / reading time | ~27 s; guess stamps flagged ⚠️ (§7) | ~27 s; same | ~25.5 s |
| §1 full-game teaching | ⚖️ Deliberately not met (guess-along decision, RESEARCH_INDEX 14 Dec); the lock-in teaches the betting step better than before | ⚖️ Same | ⚖️ Same |
| Real app screens | UNDERDOG takeover = real screenshot ✅; the lock-in cards are a reel graphic, not shown as an app screen | ✅ | ✅ (app's Spanish UI) |
| End card | Kit, both store badges ✅ | ✅ | ✅ `lang="es"` |
| Not near-identical cuts (TEST23 rule 7) | New picture ✅ | New picture ✅ | New Spanish picture ✅ |

## 13. Risks and open questions for the owner

1. **Is Test 30 (koala / Hundred Years' War) posting Fri 18 as planned?** If it slips to Sat 19, Test 31 moves to Sun 20.
2. **OK to make the lock-in (D-T1) the variable?** Alternative: the try-along from the Test 24 proposal (also a 4–10 s test, still unbuilt).
3. **Please fill "% at 5 s" and "% at 10 s"** from the retention graph for T23A, T23B, T25B, T24 (and T30 once posted). H1 is read on % at 10 s.
4. **Spanish S2 (01:30 posting):** still unanswered. Can you post or schedule a trial reel at 01:30?
5. **~13 new ChatGPT images on the free tier:** OK, as for T23–T28? (`DAILY_REEL_AGENT.md` asks for a yes on new images.)
6. **Spanish party reel with plain cups visible:** OK, or should the previa be shown with no cups at all (safer for reach, a slightly weaker "previa" read)?
7. **End-ask wording:** "What did YOU lock in?" (matches the beat) or keep "What did YOU guess?" exactly as the controls?
8. **Risk:** the 3·2·1 may feel like dead air; motion and sound never stop in it, and the first build will show.
9. **Risk:** island counts for Indonesia vary by source; we only say "about 17,000" (the bank's answer), no extra claims.
10. **Parked:** T26-HotTake (comments test) and T20A/B (end-ask test) still wait for a slot.
