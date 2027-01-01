# Test 47: "Who cracks first". One broad concept, two reels that share nothing else (Fri 1 Jan 2027)

Owner, 1 Jan: "I believe the variations were too similar so instagram blocked them. Generate two videos for today, testing different variations of the same broader video concept, but make them different enough that instagram will not flag it as reposting the same video twice."

## Why Test 45's B was held back (our reading)

Instagram's originality check compares the picture, the sound and the text. Test 45 changed the room, colours, camera, voice and music, but B still had:
- the same story and cast in the same roles: Jordan, Kai, the same 5 bettors, glasses and bottles;
- **the same body voice-over, word for word**, from second 5 to the end;
- the same challenge card text, the same app screen (f2) in the same spot, and the same stamp;
- the same caption.

**New rule, from this test on:** variations share only the broad concept. Each gets its own:
- bank challenge;
- characters in the lead roles;
- set, props and time of day;
- every spoken sentence;
- voice, music and subtitle style;
- app screens;
- caption, hashtags and pinned comment.

The end card stays, because it is on every reel we post.

## The concept

**A face challenge at a party.** The room is sure one friend's face won't crack, and it's the one nobody backed who wins. Both reels are party reels: Party persona, Party mode with sips, adults only.

| | **T47A-BreathHold** | **T47B-SourSip** |
|---|---|---|
| **Bank prompt, word for word** | Physical, physical-0r238dy: "Who can hold their breath the longest?" | Party, party-03ctgzf: "Who can take a sip of something sour (lemon juice, pickle juice or any drink) with less of a reaction?" |
| **Favourite vs underdog** | Maya the swimmer vs Sam, who never stops talking | Zoe the poker face vs Jordan the drama king |
| **Lone backer** | You (Priya, with a YOU bubble), coins flying | You (POV), the app's bet bar: 83% vs 17% |
| **Set** | Night rooftop, skyline, moon | Bright mint kitchen in the daytime, lemons, a pickle jar |
| **Camera** | Low close-ups, a slow push between two faces | High from above the island, side close-ups |
| **Narrator** | bm_george (British male) | af_sky (US female) |
| **Music** | blink_bed plus a heartbeat under the hold | snack_bed |
| **Subtitles** | Lower-case chunks | One word at a time, caps |
| **Real app screens** | f4b "Who wins? Call it!" (Physical), f8 winner podium | f2 "The underdog won" |
| **End question** | "Who's the talker in YOUR group? 👇" | "Who's the drama king in YOUR group? 👇" |
| **Length** | 29.7 s, gasp at 14.8 s (50%) | 29.3 s, decided at 17.2 s (59%) |

## What's being tested: one long build vs small results on the way

| | From second 5 to the result |
|---|---|
| **A, one long build** | A running timer (0:30, 1:00), Maya turning purple, then one result: she gasps. |
| **B, small results** | Three results on the way: Zoe "0 reaction" (~11 s), Jordan "also 0?!" (~13.5 s), Zoe's eye twitches (~15.5 s). |

This is the same question as Test 46 (Grandma arm-wrestling, family), asked here in a party setting. If both tests point the same way, that counts more than either one alone.

**The test is confounded.** Challenge, cast, set, voice and music all differ too, because they have to: Instagram held back the variations that didn't differ enough. Read it as "which package works", with structure as the main difference we designed in.

## How to read it

1. **First: did both get pushed?** Compare views after about 24 h with the trial median (112). If one is stuck near 0, write down whether Instagram showed an originality or "similar content" note.
2. **Deciding metric:** % at 10 s ÷ % at 5 s, from the retention graph. Average watch time comes second.
3. **What counts as a win:** a gap of 20% or more, with the same leader on both measures. About 110 views per reel is a small sample, so treat any winner as a lead.

| Reel | Posted | Views 24 h | % past 3 s | % at 5 s | % at 10 s | Avg watch | Shares | Pushed? |
|---|---|---|---|---|---|---|---|---|
| T47A-BreathHold | | | | | | | | |
| T47B-SourSip | | | | | | | | |

## Build notes

- `src/reels/u3d/T47FaceOff.tsx`: two separate scenes in one file, with puffed cheeks drawn in the scene.
- Voices come from `reel-research/tools/u_build_vo.py` (T47A, T47B). Whisper heard B's first word "Who" as "You", so the subtitles are corrected in code.
- Cost €0: local Kokoro, Whisper and ffmpeg.
