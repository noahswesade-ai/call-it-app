# Test 15 "steady hand": the first HOOK-FIRST reel (10 Dec 2026)

Owner, 10 Dec: "the user won't just give you attention, you have to give them a REASON to stay… every single aspect, from script to storyboard to generation, has to embody this hook in the first 4 seconds." Also: the old voice-over was "monotone, as if someone is reading the script after taking a xanax".

- **Concept:** party (the alternation rule: Test 12 blink trivia was the family/general one).
- **Challenge:** the real bank prompt "Steady hand: carry a plastic cup filled to the brim across the room and back. Least spilled wins."
- **Build:** `src/reels/CupScenes.tsx`, with timeline and voice from `reel-research/tools/t15_build_vo.py`.
- **Art:** 7 new ChatGPT scenes in `public/cast/t15_*` (owner allowed ChatGPT images, free).
- **Phone screens:** real app screenshots F1 and F2 (A17).

## The hook was designed first

| | A · T15A-Tension (direction 1: not an ad) | B · T15B-AnyParty (direction 2: direct) |
|---|---|---|
| 0–4 s picture | Extreme close-up: a brim-full cup in a sweaty fist, trembling harder, ripples on the water at every heartbeat, a drop escapes, a slosh at 3.3 s | Pregame party → hard cut to grandma's 80th birthday (pastel daylight) → split screen of both |
| 0–4 s sound | No music. Heartbeat thumps speeding up, the slosh | Pop, record-scratch on the cut, whoosh |
| 0–4 s voice | Whispered: "Don't… spill… it." | "Pregame… or grandma's eightieth? This party game causes chaos at both." |
| Why they stay | Will it spill? Whose hand? What's at stake? | The absurd contrast, plus a promise of chaos |
| First "app/game" mention | 7.5 s ("tonight's party game"), the name "Underdog" at ~15 s | 2 s |

## The same story from the reveal on (mini-climaxes in bold)

1. Leo carries the cup, terrified. "Leo has never carried a drink… without spilling it."
2. **The whole room bets on Ava.** Then **"Except Maya."** (drumroll; Maya → LEO)
3. The real app screen: back the one nobody picks = ×3 points.
4. **Party mode is named:** "bet wrong… and you take three sips" (18+ pill).
5. Ava, confident. Then **she trips: "OH NO!"** (splash, half the cup gone).
6. **Leo's turn:** the hook's close-up returns (the callback). Heartbeat, ripples, then a **freeze-frame** at the worst moment: "careful… careful…"
7. **Resolution:** "HE DID IT!" Not one drop. Maya ×3 on the real app screen. Everyone else: 3 sips.
8. End card: "Who's the Leo in your group? 👇"

## What it answers
- **A vs B:** which hook direction keeps more people past 3 s (and past 5 s), and which earns more comments, shares and follows.
- Compare both with Test 12's scene look, which used the flat Kokoro voice and caption-led hooks: did hook-first plus the acted voice move the 3-second hold?

## Voice
- **Engine:** Chatterbox Turbo (Resemble AI, MIT licence) via mlx-audio. Free and local.
- **One narrator:** the timbre is fixed with `reel-research/voice/t15_narrator_ref.wav`.
- **Acting per line:** a whispered hook, shouted climaxes ("OH NO!", "HE DID IT!").
- **Expressiveness measured on the short lines:** pitch movement of 4–6 semitones, against about 3 for the Kokoro reads.
- **Hook music:** none, so the heartbeat carries it.

## v2 (10 Dec, owner feedback on v1)
- **Voice:** the hook, "OH NO!", "HE DID IT!" (it came out as "hedd id it"), "Maya?" (it came out as a statement) and "beat… that" (it came out as one sentence with a random gap) sounded robotic.
  - Fix: Qwen3-TTS CustomVoice with a per-line acting instruction.
  - Several takes per line, and each take is checked by speech-to-text and pitch: the question must rise, and the pause must be a real pause.
  - "beat…" and "that." are now two separate lines with a deliberate gap.
- **Captions:** v1 captions were hard to read on the art. They now sit on a solid dark box (`Caption`).
- **Process correction:**
  - Family/party is a rotation of concepts, not an A/B.
  - Variations keep the earlier one-caveat procedure.
  - Today: ONE base reel first (cut A, the tension hook). The day's variations get built after the owner's OK.
- **Party mode stays named in this concept.** It's the pregame-targeted concept the owner asked for, the "3 sips" payoff is the story's resolution, and the drinking framing stays implied: plain cups, "any drink", 18+.
