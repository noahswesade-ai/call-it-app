# Spanish test series (owner, 14 Dec 2026)

> **PAUSED since 28 Dec 2026 (owner):** the owner is home in Austria for the holidays, so the day is now **4 English reels, no Spanish reel**. The series is paused, not dropped. The records show Spanish reels were often among the most-viewed, so resume only when the owner says so.

**Why:** the Spanish reels are among the owner's most-viewed every time. Their viewers are spread across Spain, Argentina, Chile and the rest of South America, a much more diverse base than the English reels, which reach mostly European countries.

**Rule:**
- English stays the majority: 2 English posts a day.
- At least **one Spanish reel every day**, and each one tests **one deliberate variable** from the list below.
- One variable at a time. Everything else matches the baseline.

## Why Spanish may be over-performing (hypotheses)

1. **A bigger, emptier pool.** Instagram sorts reels by language (voice, on-screen text, caption). A Spanish reel competes in a pool of 20+ countries with far fewer party-game creators. Our English reels compete with large US/UK creators.
2. **Location plus language.** The account is in Spain. English reels from a Spanish account seem to be tested on European English-speakers. Spanish reels are tested on Spanish speakers everywhere, including Latin America, where evenings are 4–6 hours behind Madrid.
3. **"La previa" is native culture** in Argentina, Uruguay and Chile (the pregame). Our party positioning may simply fit them better.

## Questions to answer before we lean in

- **Store pages aren't live yet (owner, 14 Dec):** the owner tracks website clicks in Google Analytics before paying the store fees. So the conversion signal for every Spanish test is **website clicks by country** (GA) next to the reel's top countries. When the stores go live, check that Latin-American countries are included.
- **The app's Spanish is Spain Spanish** (vosotros). That's fine for now. If Latin America wins, a neutral-Spanish pass on the app is worth considering (call-it-app/src is not ours to change; it would be a note for the app chat).

## The series (one variable per day; baseline = T21A-ES: Spain Spanish, Kokoro ef_dora, 19:00 Madrid, Spain hashtags)

| # | Variable | Variant vs baseline | Why it matters | Feasible free? |
|---|---|---|---|---|
| S1 | **Accent and wording** | Neutral Latin-American Spanish: "ustedes" not "vosotros", the same voice re-phonemized as es-419 (seseo: "sinco", not "thinco"), "la previa", no Spain-only words | Tells us whether to speak to Latin America or Spain | ✅ same Kokoro voice, only the accent changes (checked: es-419 phonemes work) |
| S2 | **Posting time** | 01:30 Madrid (= 21:30 Buenos Aires / Santiago, 18:30 Mexico City) vs 19:00 Madrid | If Latin America drives views, their evening may beat ours | ✅ |
| S3 | **Same-day twin** | The Spanish version of *today's* concept, posted the same day as its English twin | The cleanest EN vs ES comparison (same story, same day) | ✅ |
| S4 | **Native hook** | A hook written in Spanish first (idioms, rhythm), not a translation | Tells us whether translated hooks lose punch | ✅ |
| S5 | **Voice** | Male em_alex vs female ef_dora | Narrator effect in Spanish (Test 16 is the English version of this) | ✅ |
| S6 | **Hashtags** | Pan-regional (#previa #juntada #juegosparafiestas #nochedejuegos) vs Spain-leaning | Which audience Instagram seeds the reel to | ✅ |
| S7 | **Persona** | Spanish family reel vs Spanish party reel | Family gatherings are big in Latin America; is the party angle what wins? | ✅ |
| S8 | **Ratio** | Two Spanish posts on one day (replacing one English) | Whether Spanish deserves more slots (LANGUAGE_PLAN §4) | ✅ |
| S9 | **End ask** | "Etiqueta a quien…" vs "¿Quién…? 👇" | The comment/tag culture may differ | ✅ |
| S10 | **Question type** (added 22 Dec) | Pick one of two pictured answers vs guess a number (T23A-LA, T23B-LA) | Tests the same idea as T34A on a second audience | ✅ |
| S11 | **Occasion hook** (added 23 Dec) | "Pregunta esto en la cena de Nochebuena" before the question vs the bare question (T23A-LA, T23B-LA) | Tests the same idea as T36A on a second audience | ✅ |

**How to read each one:**
- Look at views, % past 3 s, % at 5 s and 10 s, follows per 1K and shares per 1K.
- Look at **top countries** (Insights → audience on the reel). This is key for S1, S2 and S6.
- About 20% counts as a gap. Repeat a surprising result once before trusting it.

## Log

| Date | Reel | Variable | Result |
|---|---|---|---|
| 13 Dec | T21A-ES | baseline (Spain, 19:00) | — |
| 14 Dec (proposed) | T21A-LA | S1: Latin-American accent and wording; same picture, voice timbre and time as T21A-ES | — |
- 14 Dec build note: T21A-LA voiced with `kokoro-la:ef_dora` (Kokoro with espeak es-419 phonemes → seseo, "sinco" not "thinco"). Wording: "ganan", "va por", "les demostraste que estaban equivocados"; end card "celular", "Jueguen". Whisper's only differences were names/spelling ("Abba" for Ava).
- **14 Dec 20:10: Instagram refused T21A-LA as a trial reel, "too similar" to T21A-ES.** Lesson: Instagram's originality check treats the same picture with a re-voiced track as a duplicate. **Rule: every Spanish reel needs a picture not posted before in Spanish; never re-voice a posted Spanish reel.** (EN + ES of the same picture on the same day was accepted on 13 Dec.) S1 moved to T22A-LA (popcorn story, Latin-American Spanish, posted 23:00 Madrid). Since the story differs from T21A-ES, the accent read is only indicative; compare top countries.
| 16 Dec (proposed) | T23C-LA | S2: posting time 01:30 Madrid (21:30 Buenos Aires / Santiago) vs T23A-LA at 21:00; same format, accent, voice, persona; new question (Napoleon) since Spanish pictures cannot be re-used. Fallback if 01:30 is not possible: 23:30 + S6 hashtags | — |
| 18 Dec (proposed) | T28-LA-Napoleon | S4: native hook ("Todos tenemos un tío que jura que Napoleón era bajito") vs the translated question openers of T23A-LA / T23B-LA; same format (answer-mid), accent, voice, persona, 21:00 slot. S2 (01:30) still waits on the owner | — |
| 19 Dec (proposed) | T31-LA-Minutos | S7: persona, friends at la previa (plain cups, points only) vs the family/neutral Spanish reels (T23A-LA, T23B-LA, T28-LA); same answer-mid format, accent, voice, 21:00 slot; only the persona hashtag swaps (#previa) | — |
| 22 Dec (proposed) | T32-LA-Elefanta | S5: voice, male `kokoro-la:em_alex` (es-419) vs ef_dora in T23A-LA / T23B-LA / T25B-LA / T28-LA; same answer-mid format, accent, family persona, hashtags, 21:00 slot. Fallback if es-419 fails for em_alex: S9 end ask. S2 (01:30) still waits on the owner | — |
| 23 Dec (proposed) | T34-LA-Oxford | S10: question type, pick-one (Oxford or the Aztec Empire) vs number-guess T23A-LA / T23B-LA; same answer-mid format, accent, ef_dora voice, family persona, ~22:15 slot. S2 (01:30) still waits on the owner | — |
| 24 Dec (proposed) | T36-LA-Gallina | S11: occasion hook (Nochebuena dinner) vs T23A-LA / T23B-LA; same answer-mid format, accent, ef_dora voice, family persona; 14:00 slot so it lands before dinner. S2 (01:30) still waits on the owner | — |
| 26 Dec (built) | U12-TresPasos-LA | S13 (new): save-bait 3-step tutorial copied from a Spanish-language hit (padconsole.es, 453K, 36.5K saves) vs S12's story format; es-419, ef_dora, 21:00+ slot. Watch saves | — |
| 27 Dec (built) | U16-EstaNoche-LA | S14 (new): host-POV "esta noche" night tour copied from a Spanish-language hit (padconsole.es, 75.6K) vs S12 story and S13 tutorial; es-419, ef_dora, 21:00+ slot. Watch watch-time and shares | — |
| 25 Dec (built) | U6-UnaRondaMas-LA | S12 (new): format copied from a Spanish-language competitor hit (padconsole.es sofa sitcom, 360K) vs our translated formats; es-419, ef_dora, party persona, 21:00+ slot. T37A-LA was not built today (owner asked for competitor copies) | — |
| 25 Dec (proposed, not built) | T37A-LA-OsoPolar | S3: same-day twin of T37A-PolarBear, same pictures and story, posted one hour later (20:00 vs 19:00); language is the only change. Also read against T23A-LA / T23B-LA. S2 (01:30) still waits on the owner | — |
| 27 Dec (proposed) | T38A-LA-Elefanta | S3: same-day twin of T38A-ElephantMonths, posted one hour later (21:00 vs 20:00); language is the only change. Uses the unposted T34-LA-Elefanta pictures, so only one of the two can go out. Also read against T23A-LA / T23B-LA. S2 (01:30) still waits on the owner | — |
| 28 Dec (proposed) | T39A-LA-Jirafa | S11: occasion (New Year's Eve dinner, "adivina antes de las 12") vs T38A-LA (same order, no occasion) if it runs, else T23A-LA / T23B-LA (these explain the ×3 before the answer, so only a rough match); es-419, ef_dora voice, family persona, 21:00 slot. S2 (01:30) still waits on the owner | — |
| 29 Dec (proposed) | T40A-LA-Gallina | S3: same-day twin of T40A-HenEggs, posted one hour later (21:00 vs 20:00); language is the only change. Also read against T23A-LA / T23B-LA (rough match). Would replace T36-LA-Gallina (same question, never built). S2 (01:30) still waits on the owner | — |
