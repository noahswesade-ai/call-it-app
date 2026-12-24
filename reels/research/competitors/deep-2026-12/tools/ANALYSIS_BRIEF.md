# Brief for the Phase 3 analysis agents (deep competitor study, Dec 2026)

You dissect competitor party-game-app videos so Underdog can copy what works. Your output is read by the agent who will choose the 4 best videos and write exact Underdog replicas, so **everything that would be needed to rebuild a video shot-for-shot must be in your file**. Be exhaustive. Measured beats impressions. Never invent numbers; label estimates "(est.)".

## Folders
- Repo: `call-it-app/reels/` = `/Users/noahwillheim/Library/Application Support/Claude/scratch-workspaces/812f5c36-5b7a-454b-9f03-925008ea3b40/3155328a-2c65-4f05-9c45-72f1bb13b0e9/scratch-2026-11-09-8005dd/call-it-app/reels` (shell cwd resets: always use absolute paths).
- Study folder: `<repo>/research/competitors/deep-2026-12/` (call it STUDY).
- Your assigned videos: `STUDY/selection.json` filtered by the handles in your task (fields: platform, handle, id, url, views, mult, tier, median, and TikTok likes/comments/shares/saves/date/dur/title).
- Downloads (git-ignored): `<repo>/research/competitors/_downloads/deep-2026-12/<platform>_<handle>_<id>/`.

## Pipeline per video (free local tools only)
`zsh STUDY/tools/process_video.sh <ig|tt> <handle> <id> <url>` downloads with yt-dlp, transcribes with local Whisper large-v3-turbo (word timestamps), extracts frames at 2 fps (`frames/`), scene-change frames (`scenes/` + `scene_times.txt`), contact sheets (`contact_NN.jpg`, 36 frames each, labelled with seconds), audio stats (`audio_stats.txt`: tempo, onsets, loudness per 0.5 s) and `meta.json` (views, likes, comments, shares, saves, date, duration, caption, music track). It takes ~30–90 s. Run several in parallel in the background if you like (`&` + `wait`).
- If a download fails, retry once; then try the browser (see below) to read the numbers and describe from the Reel page; mark the file "no download".
- **Look at the frames yourself** with the Read tool: every contact sheet, plus individual frames (`frames/f_0001.jpg` = 0.0 s, f_0002 = 0.5 s …) at full size for the hook (first 6 frames) and for any moment where you need to read text, fonts or colours. For hex colours you may sample pixels with Python/PIL (`~/.local/reeltools/bin/python -I`) on `video.mp4` frames extracted at full resolution with ffmpeg (`~/.local/bin/ffmpeg -ss <t> -i video.mp4 -frames:v 1 /tmp/x.png`). Use your scratchpad for temp files.
- Spanish/Dutch/French/other-language videos: give the original verbatim AND an English translation.

## Comments
- **TikTok**: the built-in browser (`mcp__Claude_Browser__*`) is logged in to TikTok. Open your OWN tab with `mcp__Claude_Browser__tabs_create`, navigate it to `https://www.tiktok.com/`, then run in that tab with `mcp__Claude_Browser__javascript_tool`:
  `const r=await fetch('https://www.tiktok.com/api/comment/list/?aid=1988&aweme_id=<ID>&count=50&cursor=0',{credentials:'include'}); const j=await r.json(); (j.comments||[]).sort((a,b)=>b.digg_count-a.digg_count).slice(0,15).map(c=>c.digg_count+' | '+c.text).join('\n')`
- **Instagram**: same browser, logged in. In your own tab, navigate to `https://www.instagram.com/reel/<ID>/` and use `get_page_text` (or `find`/`read_page`) to read the caption, likes and the visible top comments. If nothing loads, note it.
- Only ever use your own tab (never close or navigate other tabs). **READ-ONLY: never like, follow, comment, save, share, DM, or click any button that changes anything.** Never enter credentials or solve CAPTCHAs.

## Hard rules
- Never use anything paid (Higgsfield, Canva AI, paid APIs, paid transcription). Free local tools, browsers and public pages only.
- Do not commit or push (the coordinator does). Do not touch any file outside `STUDY/analyses/`, `STUDY/competitor_*.md` and the downloads folder. Delete nothing but your own temp files.
- Cross-posted duplicates: when the same creative is on Instagram and TikTok (same brand), analyse it once in the file of the bigger-view platform, and in the other platform's file write a short stub ("Same creative as <file>; numbers here: …") with that platform's numbers and comments.

## File 1 per `full` video: `STUDY/analyses/<platform>_<handle>_<id>.md`
Use these headings, in this order, all filled:
1. **Header**: account, platform, URL, app, date, length, views, likes, comments, shares, saves, views ÷ account median, views ÷ followers, engagement rate ((likes+comments+shares)/views), music track, language. Source of each number.
2. **One-line summary + format family** (e.g. "3D rules explainer with calm VO", "real friends demo", "POV text frame over animation", "UGC creator talking head", "skit").
3. **The hook (0–3 s)**: exact first words (spoken and on screen), first image, motion in the first second, first sound, what question/tension it opens, why a thumb would stop. Frame-by-frame for 0.0/0.5/1.0/1.5/2.0/2.5/3.0 s.
4. **Full script / voice-over**: verbatim with timestamps (segment level), plus a word-timed version of the first 5 s. Note pauses, emphasis, speaking rate (words per second, measured).
5. **Second-by-second storyboard**: a table, one row per ~0.5–1 s (or per shot when faster): time | what is on screen (subject, action, framing) | camera (static/push/pan/handheld, shot size) | cut/transition | on-screen text | audio. Cover the whole video.
6. **On-screen text spec**: every text string verbatim with in/out times; position (x/y as % of frame or px on 1080×1920); size (cap height as % of frame height); font family best match + weight + case; colour hex (sampled); stroke/shadow/box/highlight; animation (pop, typewriter, word-by-word, karaoke highlight colour); max words on screen at once.
7. **Design and art style**: real people / 2D flat / 3D / mixed; character design (proportions, faces, outlines, clothes, diversity, age look); environment; full colour palette with hex; lighting; textures; app UI shown (which screens, how framed: phone mockup, full screen, floating cards).
8. **Layers**: foreground / middle ground / background for each scene, and what each layer does (information, emotion, depth, motion).
9. **Sound**: music (genre, energy, bpm from audio_stats, where it builds/drops), SFX list with times, meme sounds, VO voice (gender, accent, age, tone, pace, TTS vs human), mix (music under VO in dB est.).
10. **Emotional arc**: beat-by-beat table: time | emotion the viewer should feel | what causes it.
11. **How the game is described and taught**: order of information (premise → rules → example → twist → payoff → CTA), what is shown vs said, how long until a cold viewer understands the game, what is left out.
12. **Retention and loop devices**: open loops, curiosity gaps, dramatic irony, pattern interrupts, re-hooks (with times), ending/loop seam, length vs. information density.
13. **CTA and end card**: exact wording, what is shown (logo, store badges, app name), timing, spoken or not.
14. **Caption, hashtags, pinned comment**: verbatim.
15. **What the comments reveal**: top comments verbatim with like counts; themes (tagging friends, "what's the app called", "this would ruin friendships", "you don't need an app", confusion), what viewers want.
16. **Why it worked** (your reasoned view, tied to evidence: the numbers, the comments, the comparison with the same account's median/flops).
17. **What it would take to reproduce it**: assets, footage vs animation, voice, music, text, timing; what is free with our stack (Remotion 4, three.js via @remotion/three, Kokoro TTS, ChatGPT images, our SFX library) and what would need real filming or a paid tool.
18. **Underdog fit (first thoughts)**: how this video's mechanics map onto Underdog (two friends face off on a challenge, everyone else bets on who wins, a player backed by ≤33% is the UNDERDOG, underdog win = ×3 for them and their backers, Party mode 18+: doubters drink the multiplier in sips or play for points; final round ×2 so ×6; one phone hosts, friends join with the app or a browser). Score 1–5 for replicability for a small new account, and 1–5 for game fit.

Aim for 2,000–4,000 words per full analysis. Existing older beat sheets in `<repo>/reel-research/breakdowns/` may cover some of these videos: read them for extra evidence, but write the full new file.

## Per competitor: `STUDY/competitor_<handle>.md` (one per platform account in your task; name it `competitor_<platform>_<handle>.md`)
- Account numbers (from selection.json + what you saw), what their typical (median) video looks like vs their winners (watch 2–3 median/flop videos from the grid too, at least via contact sheet, to contrast; pick from `STUDY/data/tt_<handle>.tsv` for TikTok or ones near the median on Instagram).
- **Light entries**: for each `light` video: process it, look at its contact sheet(s), read the transcript, and write 1 paragraph (hook words, format, what's on screen, why it likely broke out) + its numbers.
- Patterns: what the winners share, format families, hook types, length, pacing, text style, sound, CTA; what their flops do differently.
- A ranked list of this account's videos by "worth copying for Underdog", with one line each.

## Progress
After each video, append one line to `STUDY/progress/<your-agent-name>.md` (create it): `- <file> done (<views>)`. If you are cut off, the next agent resumes from it.

## Final message
Return: files written, any videos that failed and why, the 3 videos from your set you think are most worth copying for Underdog and why (with numbers), and anything surprising.

## RESUME SCOPE (25 Dec, after a usage-limit stop) — overrides the scope above
The first run used up the usage window. Work tighter now:
- **Full analyses only for the top 3 videos by views of each account** that do not already have a file in `analyses/` (check `ls analyses/`; never redo an existing file). Cross-posts: if the IG and TikTok top videos are the same creative, one file + a stub line in the other competitor file.
- Keep each full analysis complete (all 18 headings) but efficient: read the contact sheets and the first 6 frames at full size; open other single frames only when you need to read text or colours. ~2,000–3,000 words.
- **Light tier: do not process.** In the competitor file just list those videos with their numbers and caption (from `selection.json` / `winners.md`).
- **Every account in your task needs `competitor_<platform>_<handle>.md`** (even if all its analyses were written earlier by another agent: read those files and summarise). Contents: numbers, what the median video looks like vs the winners (look at one median video's contact sheet if one is already downloaded, otherwise judge from captions/thumbnails in the grid data), patterns, ranked "worth copying for Underdog" list.
- Explicit or sexual content in a competitor video: describe it briefly and clinically; do not quote graphic text at length (an earlier agent was stopped by a content filter).
- The download queue for the remaining top-3 videos is running; same claim rule as before (`/private/tmp/claude-501/s/799381766779/scratchpad/data/claims/<id>`).
