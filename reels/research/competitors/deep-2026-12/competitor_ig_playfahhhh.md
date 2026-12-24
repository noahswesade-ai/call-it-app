# FAHHHH (photo-rating party game) · Instagram @playfahhhh — competitor file

Analyst: agent-R3 (resume run, Dec 2026). Sources: `data/ig_all.txt`, `selection.json`, the five existing full analyses (earlier run, IG API numbers of 24 Dec). No new full analyses were needed. A TikTok scrape exists (`data/tt_playfahhhh.tsv`) but is not in my scope.

## 1. Account numbers
| Metric | Value | Source |
|---|---|---|
| Followers | 720 | ig_all.txt |
| Posts | 38 (38 reels scraped) | ig_all.txt |
| Median views | **8,930** (p25 2,824, p75 27,300) | ig_all.txt |
| Median of last 30 | 14,100 | ig_all.txt |
| Total views | 1,664,973 | ig_all.txt |
| ≥3× / ≥10× median | 11 / 6 | ig_all.txt |
| App | FAHHHH: players pick funny photos from their own gallery for a prompt, then anonymous photos are rated on a "HELL NAH ↔ FAHHH" slider | analyses |

## 2. Winners vs median: one template, six renders
| Reel | Views | Likes / shares | × med. | Prompt | File |
|---|---|---|---|---|---|
| DhK1eyuhZnz | 247,353 | 5,412 / 14,533 | 27.7× | "This photo screams pick-me" (**master spec**) | `analyses/ig_playfahhhh_DhK1eyuhZnz.md` |
| DgxqAScI1D_ | 243,160 | 6,837 / 21,768 | 27.2× | "What I show my therapist" (v1) | `analyses/ig_playfahhhh_DgxqAScI1D_.md` |
| Dg2iMNeIGQs | 219,149 | **7,890 / 26,039** (ER 15.5 %) | 24.5× | "Batman is afraid of this" (tightest edit, 19.7 s) | `analyses/ig_playfahhhh_Dg2iMNeIGQs.md` |
| DhFqNECxGF2 | 200,948 | 3,243 / 12,451 | 22.4× | "What I show my therapist" (re-render, v3 design) | `analyses/ig_playfahhhh_DhFqNECxGF2.md` |
| DhIQKRvh_X4 | 166,000 | n/a | 18.6× | **Stub**: same template, covered by the master file's family table (not separately analysed) | see DhK1eyuhZnz.md |
| DhDGh81hOdI | 137,502 | 2,452 / 7,740 | 15.3× | "What Gary hides from the landlord" (weakest prompt) | `analyses/ig_playfahhhh_DhDGh81hOdI.md` |

## 3. Patterns
1. **One 20 s "In this game…" 2D rules explainer, re-rendered with new prompts, keeps breaking out at 15–28×.** It uses calm VO, one-word karaoke captions, jelly-bean blobs, a phone gallery, a prompt card, a slider and an App Store tap.
2. **Shares, not likes, are the engine.** Shares run 2.7–3.8× likes on every render. These are send-to-friends videos.
3. **The prompt is the variable.** With everything else frame-identical, the self-relevant or absurd prompts (pick-me, therapist, Batman) beat "What Gary hides from the landlord" by up to 44 % in views.
4. **"From your gallery" triggers self-insertion.** Viewers mentally scroll their own camera roll; one comment: "I deleted the embarrassing photos… IM NOT GONNA WIN".
5. A faster cut (19.7 s, VO about 10 % faster) gave the best engagement.

## 4. Worth copying for Underdog (ranked)
1. **Dg2iMNeIGQs (219K, 26K shares, ER 15.5 %)**: copy the 20 s template.
   - Open: "In this game, two friends face off and everyone bets…"
   - Rotate a funny, self-relevant challenge card each render, for example "Who can down a glass of water slower?" or "Who remembers more of last night?" (pick per persona).
   - Show the bet slider sliding to 1 vs 5. "UNDERDOG ×3" lands.
   - End on the store tap.
   Then re-render with new challenges as a series. Replicability 5, game fit 5.
2. **DhK1eyuhZnz (247K)**: the master spec, to use as the build reference. Replicability 5, game fit 4.
3. **DhDGh81hOdI (137K)**: the lesson that the example prompt matters. Test challenge cards as the main A/B variable.
