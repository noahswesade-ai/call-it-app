# Language plan: English reels and Spanish reels (owner, 8 Dec 2026)

**The owner's rule:** never mix English and Spanish in one reel, caption or comment. Each reel is fully one language: on-screen text, voice-over, end card, caption, hashtags and pinned comment.

## 1. The decision: English first, Spanish as a steady second

**Each posting day has two English posts and one Spanish post.** The Spanish post is a Spanish version of the *previous* concept, so we never post the same visuals twice on one day.

**Why (research):**
- **English has a far higher ceiling.** The English-language hits in our 34-reel competitor set reached 6–12M views (for example 12.2M and 11.5M). The best Spanish-language one reached 276K (DESIRE_PLAYBOOK §1). Underdog can be downloaded worldwide, and reels that get engagement get shown to wider and more international audiences.
- **English reels already reach Spanish speakers.** The most-liked comment on one English hit is in Spanish ("Y si no tengo amigos?", 2,312 likes). Barcelona's student scene is also very international (Erasmus, business schools), and they understand English.
- **Spanish still matters now.** Our early viewers and followers are in Spain. The Spanish competitor reels had high desire rates: "¿Cómo se llama?", "¿es todo gratis?", and tags right after a Spanish voice-over asked "¿A quién invitas…?" (50% desire, DESIRE_PLAYBOOK §1). The app is already translated into Spanish (`src/i18n/es.ts`), so a Spanish reel leads to a Spanish app.
- **Mixing is worse than either.** A mixed reel is half-understood by both groups. It also blurs the language signal Instagram uses (caption, on-screen text and speech) when it chooses who to show the reel to.
- **We don't know the best ratio yet.** No source measured English vs Spanish for an account like ours. So the plan builds in a matched comparison for every concept, and the numbers decide (section 4).

## 2. How a day looks

| Slot | What | Example (from 12 Dec) |
|---|---|---|
| 14:30 | English, today's concept, variant A | Test 13 EN-A |
| 19:00 | **Spanish**, yesterday's concept, its predicted-best variant | Test 12 ES (from B2) |
| 21:30 | English, today's concept, variant B | Test 13 EN-B |

- **Rotate the Spanish slot** day by day (19:00 → 21:30 → 14:30), so Spanish doesn't always get the same hour.
- **One concept a day.** The daily agent builds **two English variants** (the tested variable) plus the **Spanish version of yesterday's predicted-best variant**. That's 3 posts a day, the daily cap.
- **Test 12** (moved to 9–10 Dec, because the owner started posting on 9 Dec) stays English-only: it's already scheduled. Test 13 is on 11 Dec. Its Spanish version (from B2, the predicted best) is the first Spanish post, on 12 Dec, if the agent can build it in time. If not, 10 Dec has two posts.

## 3. Spanish done right

- **Spain Spanish:** use *vosotros* ("jugad", "apostad"), *móvil*, *previa*, *sorbos*.
- **Match the app's own words** (`src/i18n/es.ts`): "Underdog", "Modo Party", "sorbos", "×3".
- **Translate the idea, not word for word.** The hook must work as a Spanish hook. Keep the same beats and timing, so the comparison with English stays fair.
- **Everything in Spanish:**
  - a Spanish caption, Spanish hashtags (e.g. #juegosdemesa #juegosparafiestas #previa #amigos #juegodemovil) and a Spanish pinned comment
  - the end card with `lang="es"`
  - a Spanish voice
- **Names:** cast names that work in both languages (Maya, Leo, Ava, Sam…).

## 4. How we decide the ratio (after about two weeks)

Every concept gives one English/Spanish pair with the same story. After **5 or more pairs** (around 15–17 Dec), the tracker compares them:
- views per post, % past 3 s, comments, shares and follows per 1K views, and desire rate
- the top countries and cities, if Insights shows them

**What the result means:**

| Result | Change |
|---|---|
| Spanish ≥ 20% better on follows and desire, and reach is similar | Move to 1:1. |
| English as good or better | Keep 2:1. At launch (mid–late Dec) consider 3:0 English, with Spanish once or twice a week. |
| Spanish far ahead in Spain but English reaching other countries | Keep both, and add Spanish captions on the website/store for Spain. |

**Launch day:** the app store pages go live in both languages, and the reels follow whatever the data says.

## 5. Captions and the website

- **English reel:** English caption only. Spanish reel: Spanish caption only. The Test 12 caption had one Spanish line; it was removed on 8 Dec.
- **Website:** one language per page, with an EN/ES switch. That's for the website chat (see the website prompt).
