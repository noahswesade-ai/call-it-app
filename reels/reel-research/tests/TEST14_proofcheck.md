# Test 14 proof-check (story/PROOF-CHECK.md v2), 9 Dec 2026

**Verdict: both cuts PASS, ready to post (organic only, 18+).** No open "no" in section 0. Two judgement calls for the owner are listed at the end.

Files: `out/T14A-NoTag.mp4`, `out/T14B-NameTag.mp4` · 1080×1920 · 30 fps · 45.9 s · −14.1 LUFS · peak −1.9 / −1.4 dBFS · 0 black frames.

## Problems found and fixed
1. Storyboard: B's name tag covered the Party mode card header → the card moved down 60 px (both cuts).
2. Storyboard: Sam's joke bubble covered the "FIRST TO LAUGH LOSES" chip → Sam's row moved down and shortened ("Sam's worst joke… 🤡").
3. Storyboard: the "🥤 ×3 sips each" chip sat at y≈1536 (outside the safe zone) → it now replaces the "75% on Leo" header at the payoff.
4. Storyboard: the tag overlapped the UNDERDOG burst → the tag is hidden for those 1.5 s.
5. Contact sheet (render 1): Sam's row still overlapped the LAUGHED ✗ / STRAIGHT FACE ✓ labels for ~1 s → the row now exits at the verdict. Re-rendered both and checked.
6. Audio: the QA pass left peaks at −0.7 / −0.9 dBFS (target ≤ −1) → a limiter-only pass (limit 0.7); final −1.9 / −1.4 dBFS at −14.1 LUFS.

## 0. Ideal-customer test (persona: the pregame crew, 18–30, zero knowledge of Underdog)

| Check | A: No tag | B: Name tag |
|---|---|---|
| Party game app, played with friends in one room | ✓ pregame flat, the app spins, "You decide who you back" | ✓ same, plus the "📱 … free app" tag says it's an app from 5 s |
| How it works, step by step (two friends → wheel → challenge → everyone backs → ≤33% = underdog → ×3) | ✓ every step shown and voiced | ✓ |
| ×3 always "×3 what" | ✓ "×3 points… or ×3 sips", "×3 points", "×3 sips each"; never bare | ✓ |
| When / where / with whom | ✓ pregame with friends (18+ on screen twice) | ✓ |
| How to get it and start (free, both stores, one phone hosts, app or browser) | ✓ end card only | ✓ end card + "free app" from 5 s |
| Points or sips / Party mode 18+ | ✓ on screen, voiced, end card line | ✓ |
| One language | ✓ English only (text, voice, end card, caption, pinned comment) | ✓ |
| Voice-over from 0.0 s, saying what's on screen | ✓ Kokoro af_heart; 17 lines, none overlapping | ✓ identical |
| Can I picture my friends doing this? | ✓ everyone has a "never laughs" friend and a giggler; terrible jokes at pres are universal | ✓ |
| Backing moment builds and reveals | ✓ ask → you decide (ticks) → pile-on one by one → Maya hovers → lands → UNDERDOG + rule | ✓ |
| Want to play? | ✓ a no-prep challenge you could do tonight; the twist (the giggler wins) is funny | ✓ |
| Could I convince my friends? | ✓ "first to laugh loses, bet on who cracks" is one sentence | ✓ |
| Feels like a feed video, not an ad | ✓ | ✓ mostly: the tag is small and sits under the main line; a slight "ad" feel is exactly what the test measures |
| Doubts left | "Is it a drinking game?" → answered: points or sips, any drink counts (pinned). "How many players?" not claimed | "What's it called?" answered from 5 s |

**Verdict A:** clear and fun for the pregame crew; the twist and the egg joke make it shareable. The name only lands at 41 s, so viewers who leave early don't learn it.
**Verdict B:** same story; anyone who stays past 5 s knows the name and that it's free. The risk is a small "ad" feel. This is the better cut for downloads if it doesn't cost watch time.

## 1. Cold-viewer test — PASS
Two named friends with labels ✓ · wheel spins and lands, then the card with the full prompt (read aloud) ✓ · each bettor's avatar and name lands on a side, with % ✓ · the rule is explained ("33% of the vote or less = UNDERDOG") ✓ · the challenge plays out (Leo cracks, Priya holds) ✓ · payoff says who gets what (Maya ×3 points, doubters ×3 sips each) ✓ · app, free, both stores, app-or-browser join ✓.

## 2. Hook (0–3 s) — PASS
Situation + tension on frame 0 ("THE POKER FACE / VS / THE GIGGLER."), staccato f0/f20/f31, faces matching the labels (Leo smug, Priya laughing), voice from 0.0 s ✓. Hook text 108 px ✓.

## 3. Text — PASS
One main text block at a time ✓ · every hold meets 1 s + 0.3 s/word, except the 15-word card (5.3 s vs 5.5 s) and the joke (3.0 s vs 3.4 s), both read aloud in full by the voice ✓ · sizes: hook 108 px, lines 80–92, rule 66, labels ≥ 40 ✓ · safe zone x 70–920, y 248–1500 (the tag's top edge is at 248, 2 px over; accepted) ✓ · nothing over a face ✓.

## 4. The backing beat (DESIRE §4) — PASS
CallIt buttons, "You decide who you back." with 4 ticks, BetChip pile-on 0.47 s apart, HoverChip Maya hovers then lands, UNDERDOG stamp, `maybeAt` "×3 pts?" on Maya until the joke ✓.

## 5. Motion — PASS
Kit springs and motion tokens only; punch-ins on Maya's landing and Leo's crack ✓.

## 6. Audio — PASS
New synth bed (118 bpm pregame pop, D minor → F major), thins to ticks from the joke, release on the verdict ✓ · SFX for every event (pops, wheel ticks, coins, drumroll, land, underdog sting, rimshot after the joke, crack, boing, buzzer, jackpot, fanfare) ✓ · music ducks ~7 dB under every voice line ✓ · −14.1 LUFS, peaks ≤ −1.4 dBFS ✓.

## 7. Familiar, relatable, fun — PASS
Universal roles (the poker face, the giggler, the one believer, the bad-joke friend) ✓ · warm ending: Leo laughing, not sulking (D8) ✓.

## 8. Engagement prompt — PASS
End card asks for a person ("Who's the giggler in your group? Tag them 👇", D9) ✓ · caption asks for one name ✓ · pinned comment asks who you back ✓.

## 9. Congruence — PASS
Tension music under the joke, release at the verdict; faces follow the beats ✓.

## 10. Conversion — PASS
Kit EndCard: logo, promise, Free to play, both store badges, app-or-browser join (never "no download"), pregame line, held 4.7 s ✓.

## 11. Compliance — PASS (organic only)
Party-led, 18+ on screen ✓ · drinking implied only: plain cups, "sips", no alcohol words, no bottles, no brands, no drunk behaviour, no pressure to drink ✓ · adult cast only, no Grandma ✓ · no competitor names, no unverifiable claims ✓ · **not for paid ads** (party content) ✓.

## 12. Technical — PASS
1080×1920, 30 fps, 45.9 s, 0 black frames, `npx tsc --noEmit` clean ✓.

## For the owner
- The wheel lands on **RANDOM** before the Party mode card (the kit's wheel has no Party category). If Party mode looks different in the app, tell me and I'll match it.
- `#drinkinggames` in the caption (a hashtag only). Swap it for `#pres` on both cuts if you prefer.
