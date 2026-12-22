# Reel research index

Read this before you plan, script or build any reel, then open the files relevant to the task. Only research that affects **how reels are made** (PROCESS) or **what goes in them and why** (SUBSTANCE) is listed here.

**Path keys**
- `reels/` = `call-it-app/reels/` (in the repo)
- `src/` = `reels/research/sources/`. Copies of the research reports and notes, now committed. The originals were in a session workspace that isn't permanent.
- `Doc` = the Underdog Google Doc, id `1Jp7BAglrJHX1XS7xHtp6_roxnE7AO0Ayq_CuN1O4qN8`. Tab ids are given per row.
- `Drive` = a separate Google Doc, id given per row.

**Precedence**
1. Owner direction and logged decisions
2. story/PROOF-CHECK.md
3. story/STRATEGY.md
4. The research reports
5. REEL_PLAYBOOK.md (when it exists) adds to these files and replaces none of them.

## Process and rules

| # | Item | Location | One-line summary | Governs |
|---|---|---|---|---|
| 1 | Reel proof-check | `reels/story/PROOF-CHECK.md` + Doc tab "Reel Proof-Check" (`t.hcehns3n8uii`) | 13-section pass/fail gate every reel must clear before it's shown as finished | PROCESS |
| 2 | Owner direction (chat, 2–3 Dec) | `reels/research/owner-direction.md` | Owner's verbatim rules: cartoon style, story pacing, teach the full game, bet avatars, end-card question, music and meme sounds, copy-paste prompts | BOTH |
| 3 | Generation lessons | `reels/research/higgsfield-lessons.md` | Higgsfield/Kling failure modes and the prompt fixes; ChatGPT-still → Higgsfield workflow; clip specs | PROCESS |
| 4 | Phase brief and content rules | `reels/story/DEEP-RESEARCH-PROMPT.md` | Owner's 3-phase brief (research → strategy → production), evidence rules (Strong/Medium/Weak, no invented quotes), content and legal rules | PROCESS |
| 5 | Film U production package | `reels/story/FILM-U.md` | Cartoon style anchor, cast, ChatGPT and Higgsfield prompts, v2 overlay timeline; photoreal v1 kept for reference | PROCESS |
| 6 | Cookie Face round (earlier) | `reels/story/cookie-face/` (README, AB-TESTS, HIGGSFIELD, MASTER-PROMPTS) | First story-reel attempt: cast, A/B variants, Kling 4.0 settings, master prompts | PROCESS |
| 7 | Remotion project and brand tokens | `reels/README.md`, `reels/src/brand/theme.ts`, `reels/src/brand/assets.ts`, `reels/src/components/` | How to preview and render; brand colours, fonts, safe zones, game sounds, reusable UI (wheel, avatars, cards) | PROCESS |
| 8 | Memory: Higgsfield @ tags | Claude memory `higgsfield-at-tags.md` | Every Element mention in a Higgsfield prompt needs @ | PROCESS |
| 9 | Memory: reel craft rules | Claude memory `reel-craft-rules.md` | Standing reel rules (mirrors #1 and #2) | BOTH |
| 10 | Memory: doc sync | Claude memory `underdog-doc-sync.md` | Keep the Google Doc and repo in sync both ways | PROCESS |
| 11 | Goals research: compliance (partial) | `src/goals-research/compliance.md`: sections "Drinking-game apps", "Simulated gambling, points betting" and "Responsible drinking messaging" | What reels and ads may show or claim about drinking, 18+ and points betting | PROCESS |

## Substance: who, what and why

| # | Item | Location | One-line summary | Governs |
|---|---|---|---|---|
| 12 | Reel strategy (Phase 2) | `reels/story/STRATEGY.md` + Drive "Underdog: Reel Strategy" (`1Vl9hQC9VvyjUZORbCzgbDA4Q0PpnnSalBsiInSEX8HY`) + Doc tab "Reels" (`t.wua364eyhxn2`) | Positioning, 8 angles, 37 sourced hooks, 12 reels in 7 tests, rules for every reel, scoreboard | BOTH |
| 13 | Customer research report (Phase 1) | Drive "Underdog: Customer Research Report" (`1QfriAEDLvMFrgNqfBzmuoF4RliZfGdENFzYfaZpc-rA`) + `src/customer-research/REPORT.md` | Segments (Host first), pains, beliefs, competitors, 113-line language bank, 115 sources | SUBSTANCE |
| 14 | Customer research notes | `src/customer-research/`: host_persona, other_segments, digital_competitors, physical_games, history_and_change, discovery_sharing_pricing | Verbatim quotes with URLs and ratings behind the report; history facts for R10 (Oller, "1860s Paris") | SUBSTANCE |
| 15 | Reddit round | `src/customer-research/reddit_answers.md` | 54 Reddit quotes the owner gathered via Reddit Answers (planning fatigue, no-shows, game-night fights, non-gamers, Jackbox, family, pregame, Picolo) | SUBSTANCE |
| 16 | Instagram comments | `src/customer-research/instagram_comments.md` + `comment_screenshots/` (7 images) | Top comments on rival party-game reels; the share unit is a person; the "comment for iOS reminder" tactic | SUBSTANCE |
| 17 | Competitor reel scripts | `src/customer-research/competitor_reel_scripts.md` | @partyduels (same face-off + bets loop, penalty model) and @socialgamebox (voiceover how-to format), as pasted by the owner | SUBSTANCE |
| 18 | Customer Research tab | Doc tab "Customer Research" (`t.zd7bdmarusqs`) | Owner's research method adapted for an app; personas; language bank; next steps | SUBSTANCE |
| 19 | Content Ideas tab | Doc tab "Content Ideas" (`t.2ayortd5os7o`) | What competitors do, "Rules for every Underdog reel", 14 reel ideas, posting plan and metrics | BOTH |
| 20 | Short-form marketing research | `src/short-form-marketing/REPORT.md` + `src/short-form-marketing/` (growth_strategies, ugc_best_practices, competitor_reels_ads) | What makes party-game reels work: film the room, prompt-as-content, reaction-first hooks, organic then amplify, clean paid track | BOTH |
| 21 | Goals research: growth (partial) | `src/goals-research/growth.md`, §3 (word of mouth, TikTok, seasonality) and §6 (shareable content) | How party games spread; why shares and the holiday window matter | SUBSTANCE |
| 22 | Goals tab | Doc tab "Goals" (`t.iqom3ywstac0`) | App goals that reels must serve (downloads, every room becomes the next host) | SUBSTANCE |
| 23 | Affiliates tab (partial) | Doc tab "Affiliates" (`t.4zcxjg9e5lrp`): creator deliverables + section C | Creator video format rules and recruitment-video playbook | SUBSTANCE |
| 24 | Memory: research-first marketing | Claude memory `research-first-marketing.md` | Reels and copy start from the Customer Research tab | PROCESS |

## Competitor reel research (4 Dec)

| # | Item | Location | One-line summary | Governs |
|---|---|---|---|---|
| 25 | Reel playbook | `reels/reel-research/REEL_PLAYBOOK.md` | Part A universal rules A1–A16 with evidence and confidence; Part B code-built motion language; Underdog translation; conflicts C1–C5 awaiting the owner | BOTH |
| 26 | Motion tokens | `reels/src/brand/motionTokens.ts` + `reels/reel-research/motion-tokens.json` | Calibrated springs, durations, camera, rig, type and audio values for code-built reels | PROCESS |
| 27 | Avatar study | `reels/reel-research/avatars/AVATAR_STUDY.md` | Why PadConsole's avatars worked (and why the same-style flop didn't): design, acting, staging | BOTH |
| 28 | Underdog cast | `reels/reel-research/avatars/CAST.md` | Sam, Priya, Leo, Maya, Jordan, Ava (host), Grandma Rosa, Jake: roles, looks, colours, props | SUBSTANCE |
| 29 | ChatGPT asset guide | `reels/reel-research/handoff/chatgpt-assets.md` | ChatGPT-vs-code table + copy-paste prompts and file specs for the cast, rooms and props | PROCESS |
| 30 | Competitor breakdowns | `reels/reel-research/breakdowns/` (34 beat sheets + `_observations.md`), `contact-sheets/`, `motion-strips/`, `meta/`, `calibration/` | Measured evidence behind the playbook; links in `reel-research/reels.tsv` (videos not committed) | BOTH |
| 32 | Test 1 (hooks) plan + results | `reels/reel-research/tests/TEST1_hooks.md` | The 5 hook variants, what each comparison tests, predictions, posting protocol, scoreboard. Read before any hook or pacing decision | BOTH |
| 33 | Test 8 (water wall sit) plan + proof-check | `reels/reel-research/tests/TEST8_water.md`, `TEST8_proofcheck.md` | When to answer the reel's question: at 6 s (A), at the end (B) or never (C). Read before deciding where any reel puts its payoff | BOTH |
| 34 | Test 9 (party, bottle flip) plan + proof-check | `reels/reel-research/tests/TEST9_party.md`, `TEST9_proofcheck.md` | Points vs sips (owner's hypothesis) and situation hook vs drinking-first hook (A15). Also the alcohol reach-throttling risk and how to spot it. Read before any Party-mode or drinking content | BOTH |
| 35 | Test 10 (stare-down, length) plan + proof-check | `reels/reel-research/tests/TEST10_length.md`, `TEST10_proofcheck.md` | Short (22 s) vs Medium (29 s) vs Full (38 s) of the same cast reel. Decides the default reel length. Also the first reel built to *sell the fun* (betting on friends, cheering). Read before choosing any reel's length | BOTH |
| 36 | Test 11 (alphabet race, viewer invite) + Test 12 (blink trivia, perspective × hook style grid) | `reels/reel-research/tests/TEST11_invite.md`, `TEST12_perspective.md`, `TEST11_12_proofcheck.md` | T11: none / play along / place a bet. T12: narrator / backer POV / underdog POV × big title / native bar (6 cuts). Read before writing any caption, invite or POV hook | BOTH |
| 37 | The learning ledger | `reels/reel-research/tests/LEARNINGS.md` | One line per test: the question, the status, the lesson. Update it whenever results arrive; read it before planning any new test | BOTH |
| 38 | Desire playbook | `reels/reel-research/DESIRE_PLAYBOOK.md` | What makes a viewer WANT to play, from competitor comments: desire rules D1–D9, the animated backing-a-friend beat (5 copy sequences with timings), end-card and caption rewrites, open desire tests D-T1–D-T6. Read before writing any betting beat, end card or caption | BOTH |
| 39 | Test 13 (opener: story / "In this game…" / story + promise) plan, captions, proof-check | `reels/reel-research/tests/TEST13_opener.md`, `TEST13_captions.md`, `TEST13_proofcheck.md` | First test of the owner's "In this game…" opener (text only until a voice is approved), on a Know Your Friends round (SUBJECT_JUDGED: the friend locks in the answer). Read before choosing any reel's first seconds | BOTH |
| 40 | Test 14 (name tag: none vs "Underdog · free app" from 5 s; DESIRE D-T4) plan, captions, proof-check | `reels/reel-research/tests/TEST14_nametag.md`, `TEST14_captions.md`, `TEST14_proofcheck.md` | First party-led pregame concept with the voice-over (straight-face duel, Party mode 18+, organic only) and the first test of an early name/free tag. Read before adding any persistent brand element to a reel | BOTH |
| 41 | Test 16 (narrator voice: female af_heart vs male am_michael) plan, beats, captions, proof-check | `reels/reel-research/tests/TEST16_coldpizza.md`, `TEST16_beats.md`, `TEST16_captions.md`, `TEST16_proofcheck.md` | First voice test, on a hook-first family / game-night Turns round ("name breakfast foods", cold pizza). Classic, no drinks, paid-ad safe. Read before choosing any reel's narrator | BOTH |
| 42 | Test 20 (end ask: comment vs send; DESIRE D-T5) plan, beats, captions, proof-check | `reels/reel-research/tests/TEST20_searchhistory.md`, `TEST20_beats.md`, `TEST20_captions.md`, `TEST20_proofcheck.md` | First test of the end ask, on a hook-first party / pregame round ("let the room read your last 3 searches", Party mode 18+). Read before writing any reel's last line or end-card question | BOTH |
| 31 | Reel workflow skill | `reels/.claude/skills/underdog-reel/SKILL.md` | The standing workflow: classify → shot list → checkpoint → build/handoff/footage → QA → proof-check | PROCESS |

## Decision log

| Date | Decision | Source |
|---|---|---|
| 4 Dec | Film U rebuilt in code with the cast; the app UI (face-off, wheel, challenge, bet board, ×3) fills the wall above the sofa, and the hook stays pinned as a header | Owner feedback "too much empty purple space" + REEL_PLAYBOOK B8 |
| 4 Dec | Test 1 gets a 5th variant (E: "Nobody bet on her." as a native bar) so B vs E isolates hook style; D alone would change words and style at once | Test design; TEST1_hooks.md |
| 4 Dec | Test 1 is text and speech bubbles, no voiceover. Only robotic local voices exist and would add a variable; PadConsole's sofa hit (our closest style) also has none. Voiceover gets its own test (Test 7) | REEL_PLAYBOOK A4 exception, B10 |
| 4 Dec | Test 1 end card is identical in all variants (no hook-specific callback), so only the hook differs | Test hygiene over A14; TEST1_hooks.md |
| 4 Dec | Music bed synthesised in code (117 bpm, sections follow the beats) until owner music or trending audio is chosen | A13, spending rule; `reel-research/tools/music_bed.py` |
| 4 Dec | Test 8 (water reel) varies *when the viewer learns if she spills* (6 s / end / never), not the hook: the mood flip is the concept's new risk, Test 1 already covers hooks, and the answer applies to every future reel | A10, C1 vs the A-variant's early shock; TEST8_water.md |
| 4 Dec | Water reel: Ava (the glass holder) is the *favourite* so the owner's line "they all believed in you" is literally true, and the twist is that she spills and the underdog wins ×3 | Story fit with the owner's hook line; A4 |
| 4 Dec | Water reel has its own look (code-drawn cinematic close-up + split-screen hallway), not the sofa/cast; no new ChatGPT images (would need a spending yes) | Owner, 4 Dec; spending rule |
| 4 Dec | Party/drinking reels are tested, not banned (owner's hypothesis: sips beat points for young adults). A15's "drinking-first flops" rests on one confounded flop (NextRound club reel: also brand backstory, "we", tiny characters), so it's weak evidence. Organic trial reels only; paid stays Classic | Owner 4 Dec; _observations.md; TEST9_party.md |
| 4 Dec | Party reel safety design: plain cups (no bottles, brands, amounts), 3 sips (the app's rule), "any drink counts, non-alcoholic too", 18+ on screen, adults only. Reason: Meta's recommendation guidelines name alcohol promotion as non-recommendable, and trial reels depend on non-follower reach | Meta recommendation guidelines; Apple 1.4.3; Google Play; compliance.md |
| 4 Dec | Test 9 uses bottle flip (physical-15to512), which is in both Classic and Party, so A (points) vs B (sips) changes only the stakes | Test design |
| 4 Dec | Use the ChatGPT cast whenever a high-quality version is possible; code-drawn figures only when the concept needs poses the cast doesn't have (new poses need a spending yes) | Owner, 4 Dec ("far more engaging and relatable") |
| 4 Dec | Every reel sells the fun, not just the rules: a hype beat for **betting on your friends and cheering them on** (the main download motivator), backers visibly cheering during the challenge, a celebration payoff | Owner, 4 Dec; applies to all future reels |
| 4 Dec | Test 10 varies length (22 / 29 / 38 s) with one faces-only cast concept (stare-down). The playbook's 25–66 s hits vs the plan's 11 s conflict, and Tests 1, 8, 9 are all 37–38 s, so length is untested | REEL_PLAYBOOK C1, observations; TEST10_length.md |
| 4 Dec | The reel programme's goal for now is LEARNING: every test isolates a variable (or crosses two in a grid), results go into LEARNINGS.md, and the winning strategy is built from them later | Owner, 4 Dec |
| 4 Dec | Grids are allowed and encouraged when a concept has several things worth testing (Test 12 = 3 perspectives × 2 hook styles); read main effects as averages across the other factor | Owner, 4 Dec; TEST12_perspective.md |
| 4 Dec | QA adds a −1.5 dB peak limiter after loudness normalising (linear loudnorm let peaks go above 0 dBFS on Test 12) | `reel-research/tools/qa_reel.sh` |
| 6 Dec | The backing beat is always an animated build-up and reveal in second person ("Which friend wins this?" → "You decide who you back." → pile-on one by one → the lone backer hovers and lands → UNDERDOG + the rule as a promise, dashed "×3 pts?"); never one block of "bet on your friends". Applied to Tests 11–12 (+5–6.5 s) | Owner, 4 Dec; DESIRE_PLAYBOOK §4 |
| 6 Dec | Every ×3 names its unit: "×3 points" (Party-persona reels: sips). End card line 1 is now "Back the underdog. Win ×3 points."; the wheel line says "game night" so viewers know when you'd play | Owner, 4 Dec; DESIRE_PLAYBOOK §5; PROOF-CHECK §0 |
| 2 Dec | Lead message "Back the underdog. Win ×3." (the ×3 reward is what is unique, not betting) | STRATEGY.md, after the competitor scripts |
| 3 Dec | Cartoon style replaces photoreal for Film U | owner-direction.md |
| 3 Dec | Real viral or meme audio for organic posts; licensed audio before any paid ad; replaces "game sounds only" | owner-direction.md, PROOF-CHECK.md Decisions |
| 3 Dec | Every reel teaches the full game loop to a cold viewer | owner-direction.md |

| 4 Dec | Owner rule: always choose what the research shows is best, even over the owner's earlier instructions (spending, safety and legal content rules excepted) | owner, 4 Dec |
| 4 Dec | Playbook conflicts decided by research: story reels 25–35 s opening on situation + stakes (C1); app UI by ~5 s, brand at the end (C2); native bar for POV/question hooks, staccato for situation hooks (C3); voiceover default (C4); films built free in code with the ChatGPT cast. STRATEGY §5 updated | REEL_PLAYBOOK.md §C |
| 3 Dec | Avatars drawn in ChatGPT by the owner, rigged and animated in code by Claude; app UI, text and logo always code | owner, 3 Dec |

Log each future decision here, including any conflict with the competitor-reel research and how the owner resolved it.
- **7 Dec 2026, browser-join wording (owner):** reels, captions and pinned comments no longer say "friends join from their browser, no download" or "your friends don't need the app". They now say friends *can* join with the app or a browser. **Why:** the old wording read as advice not to download. The research reason for mentioning it (DESIRE_PLAYBOOK D7: "do we all need the app?" was a top doubt) is still met, because the option is named, just not recommended. I agreed with the owner; the research didn't favour the stronger "no download" claim enough to keep it. Applied to the kit `EndCard`, Test 12's re-renders, TEST12_captions, the posting guides, PROOF-CHECK, DESIRE_PLAYBOOK and the daily agent.
- **10 Dec 2026, HOOK-FIRST (owner rule):** every reel is designed from its first 4 s (plot, emotion, visuals, sound, voice), then story with mini-climaxes, then explanation. Two directions tested (not-an-ad vs direct). Family/party alternate per finished concept; party concepts name party mode. Voice-over moves from Kokoro to Chatterbox (acted). → REEL_PLAYBOOK A0, PROOF-CHECK §2a, `reels/reel-research/tests/TEST15_hookfirst.md`
- **8 Dec 2026, dual positioning (owner approved):** by default, Underdog is a party game that doubles as a pregame game ("play for points… or for sips", Party mode 18+). Family-only reels need a written reason. Drinking is implied, never named: Meta doesn't recommend alcohol promotion, and REEL_PLAYBOOK lists drinking-first framing as an anti-pattern. The store listings never say "drinking game" (Apple 4.3(b) and 2.3.8). Paid ads stay Classic. → `story/PARTY_POSITIONING.md`
- **8 Dec 2026, languages (owner rule + research):** never mix languages. Each day has 2 English posts (today's concept) and 1 Spanish post (yesterday's concept). **Why:** English hits reached 6–12M views vs 276K for the best Spanish one, and English reels already reach Spanish speakers. Spanish keeps the early Spain base, and the app is translated. The ratio is decided by matched EN/ES pairs after about 2 weeks. → `story/LANGUAGE_PLAN.md`
- **8 Dec 2026, voice-over on every reel (owner + research A4: 18/19 hits):** free local Piper voices (Ryan for English, davefx for Spanish), built with `reel-research/tools/vo.py`. No voice-over only as a deliberate, written test variant. → `reel-research/voice/VOICE.md`

## Known gaps

- Unverified product claims (don't use in reels): the minimum player count, and whether guests can join mid-game.

## Drive backups

Google Docs copies of the key documents, in the owner's Drive folder **Underdog / Reel Research** (folder id `1SXjvCu1VY1lMFVeb5toJrHkzE74_oIf3`). When a file changes, update its copy. When a new key document is created, add its copy here.

| File | Google Doc id | Last synced |
|---|---|---|
| `research/RESEARCH_INDEX.md` | `1tIxzUTAazOifozLwFOxpUSp7uC6X7kTSsIrvKJJHK3U` | 4 Dec |
| `REEL_PLAYBOOK.md` | `1AtSabVfwF8D4mQMw0x38Morn6s2vfgvERD5wasTguEg` | 4 Dec |
| `AVATAR_STUDY.md` | `1BzfeflV8_8Z23i8ht6AtiU-wBIqn8ESGqfsNCZ_pKHU` | 4 Dec |
| `CAST.md` | `1IW-tH_VlR1FNDzeVAnPHq9CoA4c7sSrofoyrxJ6m7sU` | 4 Dec |

- **8 Dec 2026, Test 13 opener test is text only (daily agent):** the owner's "In this game…" opener calls for a voice-over from 0.0 s, but `reel-research/voice/VOICE.md` says no voice is approved, and paid voices need a spending yes. Built text-only so the *words* are tested now; the voice version waits for the owner's pick. **Why:** REEL_PLAYBOOK A4 (voice-over hits) vs the spending rule; a robotic `say` voice would add a confound.
- **8 Dec 2026, Test 13 opener held to 7.5 s (daily agent):** the reading-time rule (PROOF-CHECK §3) beat a shorter opener: B's 8-word title needs 3.4 s after its last line lands, so all three openers run 7.5 s (+0.9 s, total 46.3 s), keeping everything after the opener identical.
- **9 Dec 2026, Test 14 is the small set (daily agent):** the weekly usage limit was at 86% (> 85%), so the run built one concept with two English variants and skipped the Spanish version of Test 13 (LANGUAGE_PLAN). **Why:** the agent's usage guard; the 19:00 slot on Fri 11 Dec stays free for a Spanish post.
- **9 Dec 2026, Test 14 variable = D-T4 name tag (daily agent):** chosen over a new opener test (Test 13 already tests openers, no results yet) because "what's it called / is it free?" is the most common doubt (24% of coded comments, DESIRE §1) and it tests downloads most directly. Party-led because Tests 10–13 were all points-led (owner's one-in-three rule).
- **9 Dec 2026, Facebook Page: no drink words, no "sips" in Facebook captions (research over the dual-positioning default):** Facebook (not Instagram) limits recommendations for Pages it sees as alcohol-related, and a new Page lives on recommendations. So the Page's name, category, bio and cover stay game-only; Facebook captions lead with points and may say "pregame" but drop "…or for sips"; reels are unchanged (plain cups). Review after 2 weeks of Facebook data. **Why:** Movendi / The Spirits Business on Meta limiting alcohol Pages on Facebook; Meta recommendation guidelines. → `posting/FACEBOOK_ACCOUNT.md` (Doc tab "Facebook Account", `t.cdhkjx952y4j`)
- **11 Dec 2026, Test 16 variable = narrator voice (daily agent):** female `af_heart` vs male `am_michael`, the test VOICE.md names. Chosen because every reel's voice now starts at 0.0 s (part of the hook) but has never been tested; D-T1 would break the owner's "You decide who you back" rule, D-T5 needs bigger samples, and Tests 13 and 15 (openers, hook direction) have no results yet. One timeline built from the longer take of each line, so only the voice differs.
- **11 Dec 2026, Test 16 voice engine = Kokoro, not Chatterbox (daily agent):** the daily-agent file says Chatterbox, but VOICE.md records the owner's later decision (10 Dec) to stay on Kokoro `af_heart` after rejecting the acted engines. The owner's latest decision wins. **Why:** VOICE.md "Owner decision, 10 Dec 2026"; PROOF-CHECK §2b.
- **11 Dec 2026, Test 16 is ~51 s, over the 40–45 s target (daily agent):** every caption is the voice's own words and must hold 1 s + 0.3 s per word (PROOF-CHECK §3); with the full game loop (wheel, rule, face-off, five-step backing beat, ×3 rule, duel, climax, payoff, family line, end card) that sets a floor near 50 s even after cutting the script from 26 lines to 19. The reading-time rule beat the length preference (same call as Test 13).
- **11 Dec 2026, Test 16 family concept and Spanish post (daily agent):** family / game night because Test 15 was party (hook-first rotation); `EndCard audience="family"`, no sips or Party mode, the app reveal in its non-party wording. The Spanish version of Test 15 was not built: Test 15 is still being reworked with the owner (one base reel first, variations after their OK), so the 19:00 slot on Sun 13 Dec stays free.
- **12 Dec 2026, Test 19 variable = a VOICED "In this game…" opener vs a story hook (daily agent):** the owner's 7 Dec rule asks for the opener in about one concept in three, and Test 13 B could only test it as text (no voice then). Now every reel has a voice, so this is the first test of it as designed. Only the words of the first 5.9 s differ, over the same picture. Not a repeat of Test 18, which compares three party hook styles, none of them an explainer. **Why:** owner rule (7 Dec); REEL_PLAYBOOK A4 (the voice at 0.0 s); LEARNINGS open question "Voiceover vs text".
- **12 Dec 2026, Test 19 concept = the owner's parked "poker face vs giggler" as a family reel (daily agent):** it's the family turn in the rotation (Test 18 was party). The owner parked this idea "for a family reel" on 11 Dec. The challenge is a familiar one ("first to laugh loses"), which PROOF-CHECK §1b allows only in family reels; there, the hook carries the excitement ("He has never laughed at a joke"). Real Classic bank prompt (Physical · Easy). Maya is the lone backer because the real F2 payoff screenshot shows Maya at the top of the standings.
- **12 Dec 2026, Test 19 voice = Kokoro af_heart, not Chatterbox; length 56.7 s; no Spanish post (daily agent):**
  - **Voice:** the owner's 10 Dec decision in VOICE.md beats the agent file's older Chatterbox line (same call as Test 16).
  - **Length:** the reading-time rule set the length. The 11-word bank card alone needs 4.3 s.
  - **Spanish:** T18A-ES was not built. Only T18A exists so far, it's a spicy party reel whose Spanish wording needs care, and its own results aren't in. The 19:00 slot on Mon 14 Dec stays free; the owner decides.
- **13 Dec 2026, Test 20 variable = the end ask, comment vs send (daily agent):** DESIRE D-T5 is the only desire test never run, and every reel so far ends on a comment question. Sends are the strongest reach signal and each one lands on a friend group. Only the last voice line and the end-card question differ (from 63.3 s). B stays a question ("Whose searches would you read first? Send them this 📲"), so PROOF-CHECK §8 holds. **Why:** DESIRE_PLAYBOOK §6; LEARNINGS open questions.
- **13 Dec 2026, Test 20 concept, party rotation and length (daily agent):**
  - **Concept:** party / pregame, because Test 19 was family. The prompt is the real Spicy bank card the owner named in IDEAS.md ("Let the room read your last 3 Google searches"). Spicy stays a moment: the voice never says it, and the searches are funny, not sexual.
  - **Wheel:** our code wheel has Classic slices only, so it lands on the red slice with the app's 🌶️ SPICY label.
  - **Voice:** Kokoro af_heart, not Chatterbox (the owner's 10 Dec decision, as in Tests 16 and 19).
  - **Length:** 67.8 s. The reading-time rule plus two full turns (the twist needs Sam's boring list) set it, after cutting from 77 s. The owner may prefer a one-turn cut (about 55 s) if Test 10 favours short.
- **13 Dec 2026, no Spanish post again (daily agent):** T19A-ES (yesterday's predicted best) was not built. The egg pun needs a new Spanish joke and its own timeline, and the run's time went to getting both English cuts clean. The 19:00 slot on Tue 15 Dec is left free. The owner decides whether tomorrow's run builds it.
- **13 Dec 2026, Test 21 = the first 2 seconds (owner: "still losing over 40% of viewers in the first two seconds"):** every opener from Test 15 to 19 started on one still picture (a face, a card or two phones) with a slow zoom, a dark caption box and a third-person line. The hit/flop pairs (`breakdowns/_observations.md`) show the opposite in 0–2 s: motion from frame 0 (staggered pop-ins, a push), "you" + friendship at stake in the first words (Insight 3.4K → 874K from a native "POV: …" bar alone), big centred group faces, native-looking text. Test 21 A puts all four on frame 0; B tests mid-action spectacle (the climax as a flash-forward). Sunday's Test 16 moves to a later day. → `reels/reel-research/tests/TEST21_firsttwo.md`
- **14 Dec 2026, daily procedure + Test 22 + Spanish series (owner):** daily reels now go proposal → owner OK → first reel → owner OK → the rest (`reel-research/DAILY_PROCEDURE.md`). Test 22 isolates *what happens at 4 s* (≈80% gone by then): story-never-stops (app only on phones in the scene) vs a fast second-hook app beat, same hook. A daily Spanish reel tests one variable at a time (`reel-research/tests/SPANISH_SERIES.md`), starting with Latin-American vs Spain Spanish. → `reel-research/tests/TEST22_fourseconds.md`
- **14 Dec 2026, retention diagnosis (owner asked for a neutral review):** likely causes ranked: named-character stories that need the rules explained (the 4–10 s cliff), crowded first frames, near-duplicate A/B variants possibly being held back (Instagram refused T21A-LA as too similar), cold start, ad look, synthetic voice. At ~150 views per reel, variant differences are within noise. → `research/RETENTION_DIAGNOSIS_2026-12-14.md`. No rule changed yet: the owner will choose the next formats.
- 2026-12-14 · T23A-SharkBones skips the full-game teaching (proof-check §1) on purpose: guess-along format per tracker review (TEST23 §1–2); only the payoff (back the underdog → ×3 points) is shown.
- **21 Dec 2026, daily A/B = content type (owner):** every day has at least one **type A** reel (a fact or question as the hook, open/close loops) and at least one **type B** reel ("In this party game…" + loops, pitching Underdog's fun to people already into party games). Variants inside each type test single ideas. Volume goes to 3–4 Instagram trial reels a day (sources report a cap of roughly 5–20 a day that Instagram doesn't publish; exceeding it can block trial reels), and 1–2 a day are cross-posted to TikTok (one of each type). Type B structure comes from the 21 saved reels → `research/sources/saved-reels-2026-12-21.md`.
- **21 Dec 2026, type B rules (owner, after v1):** one short phrase on screen at a time, revealed in beats with a pause (each wait is a loop); every type-B reel mentions sips early as an option ("×3 points… or sips" + 18+ pill + dual end card) without making it a drinking-only game → `research/sources/saved-reels-2026-12-21.md`.
- **22 Dec 2026, Test 34 variable = question type, pick-one vs guess-a-number (nightly agent):** the 21 Dec tracker check shows loops and answer-last both failed to raise watch time, so the next lever is the first 5 s. How early the first guess appears was checked on 10 guess-along reels and shows no relation with average watch (r = −0.08). Type B variant tests a personal promise ("they bet on you") against T33B's reward promise. Proposal only, waiting for the owner. → `reel-research/tests/TEST34_pickone.md`
- **22 Dec 2026, 4 reels/day and a matched A/B pair:** Instagram volume rises to 4 (2 type A, 1 type B, 1 Spanish). T34B (type B) and T34C (type A) share the question, the cast and the pictures, so the comparison isolates content type. Test 32's twist order (×3 revealed after the answer) runs in T34C and T34A. No Spanish type B until Spanish app screenshots exist (no mixed-language screens). (Naming: these reels took the T34 IDs; the nightly agent's pick-one proposal is also called Test 34 and is still waiting for the owner's OK. If built, it becomes Test 35.)
