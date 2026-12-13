# Test 21 proof-check · T21A-AgainstYou (13 Dec 2026)

| Gate | Result |
|---|---|
| Research gate | PASS: RESEARCH_INDEX, REEL_PLAYBOOK A0–A6, breakdowns/_observations.md (hit/flop pairs), LEARNINGS read first; decision logged (13 Dec) |
| §0 Ideal customer (Pregame Crew): understand + want it | PASS: you vs the room, a fast party race, bets + sips, "prove them all wrong" |
| §1 Cold viewer learns the game | PASS: "bet on which friend wins" (wheel) → card → favourite → bets → 33% / underdog / ×3 → Party-mode sips → race → payoff |
| §1b Persona fit | PASS: real party bank prompt word for word; a race, not a familiar named game; spicy not used |
| §2a Hook-first: muted 0–4 s | PASS: 4 big faces turn to laugh / smirk as stamps slam on them every 0.23 s, then Ava's card slams in |
| §2a Hook-first: sound only | PASS: boom + 4 thunk/coin slams + voice from 0.07 s |
| §2a Not just a caption on an ordinary shot | PASS |
| §2a ≥ 2 mini-climaxes | PASS: "except one" twist, freeze on 0:06 ("if you lose, Ava loses too"), the crash |
| §2a Direction | (1) not an ad: Underdog first named at 6.2 s |
| §2a Audience rotation | PASS: party (last finished concept, Test 19, is family). Party mode named; sips only in Party mode |
| §2 Hook on screen by 0.2 s, sound from frame 0, faces showing emotion | PASS (bar and faces at frame 0) |
| §2 Hook text ≥ 90 px | PASS after fix (white POV bar raised from the kit's 64 px to 90 px) |
| §2b Phone screens fit the phone (f3 wheel, f1 + AppReveal, f2) | PASS: real screenshots via AppPhone |
| §2b Captions / pills off faces and key visuals | PASS after fixes (bet stamps moved from the mouths to each card's top edge; Ava's stamp too) |
| §2b Stakes at every key moment; "prove them all wrong" | PASS: at the hook, the rule, the freeze and the win |
| §3 Reading time (1 s + 0.3 s / word) | PASS: built into the timeline (t21_build_vo.py HOLD) |
| §3 One text block at a time | EXCEPTION (research): the POV bar stays for the whole 6 s hook, like the Insight hit that holds its bar, while "except one" / "now prove them all wrong" appear lower down |
| §3 Safe zones (y 250–1500, right 160 px clear) | PASS on stills (right card edges reach x 990, but labels and text stay inside x 920) |
| §5 Something new every ~2 s | PASS |
| §6 Audio | PASS: −14.0 LUFS, peak −1.5 dBFS (master), −1.4 (phone copy), no black frames, 69.2 s |
| Voice | PASS: every one of the 23 lines matched by Whisper; "six! seven! eight!" re-recorded with pauses after the first take ran together |
| Transcript (phone copy) = script | PASS ("loses too" is written "loses 2" by the speech-to-text, the audio says "too") |
| Compliance | PASS: adults, 18+ on the card, plain unbranded cups, no drinks shown, "×3 points", no competitor names, browser-join wording on the end card |
| Length | NOTE: 69 s, longer than Test 18 A/C (61 s); the reading-time rule plus the full loop set it |


## v2 (13 Dec, owner edits) — re-checked
- Hook rebuilt: LEO vs YOU + five friends; chips fly to Leo's pile, live vote meter, emoji bursts, Ava's chip to YOU, meter "20% · under 33%!", 🐶 UNDERDOG ×3 badge (mechanic inside the hook). Every zone moves from frame 0. PASS
- Wheel screen: the app's logo wheel spins under the wheel-tick sounds (ticks placed on real slice crossings) and lands on the red Party slice (🎉) with a "🎉 PARTY" label; six bettor avatars drop in. PASS (sound = picture)
- Challenge screen: living room with the cast, a demo cup tower going up with pops, a ticking 0:30 clock, emoji bursts. PASS
- VO: "If you win, you AND Ava get triple points." / "And in Party mode, because you're the underdog, everyone who bet on Leo… sips three times." / "Triple points for you AND Ava!" / "Everyone who backed Leo? Three sips each!" Pills on the rule screen and payoff match. Whisper: 0 mismatches. PASS
- End: cut to the end card 22 frames after the last line (was 64). PASS
- QA: master + phone copy -14.0 LUFS, peak -1.4 dBFS, black 0, 71.4 s. Phone copy re-encoded at CRF 35 (6.5 MB) so Drive accepts the upload.

## Reels 2 and 3 (13 Dec, built on the owner's "Yes, build both")
- **T21A-ES** (Spanish, 75.7 s): every visible word and the voice are Spanish (app words from src/i18n/game/es.ts, the bank's Spanish prompt). No English anywhere: the English upset-screen screenshot is replaced by the living room + "🐶 UNDERDOG ×3" pill; AppReveal in `lang="es"` (its "MULTIPLICADOR 3×" title shrunk for es so it fits the phone). POV bar shortened to "POV: todos contra ti 😤" so it stays 2 lines. Whisper: all lines match except "Ava" heard as "Abba" (normal Spanish /b/) and "por qué" spelled "porque" (spelling only). "¿Tú? Solo cinco." lost its "¿Tú?" in synthesis → re-recorded as "¿Y tú? Solo cinco." PASS
- **T21B-Crash** (68.5 s): frame 0 = Leo's tower mid-fall, shocked face, LEO · 0, ❌ (moved off his face), five friends reacting with emoji bursts, native white bar + voice from 0.07 s; "here's how" with the crash rewinding (scanlines, ⏪ 30 s) into the wheel at 3.2 s. After that identical to T21A v2. Whisper: 0 mismatches. PASS
- QA: both masters and phone copies -14.0 LUFS, peak ≤ -1.3 dBFS, black 0.
