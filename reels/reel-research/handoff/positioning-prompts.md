# Prompts for the website chat and the app chat (positioning, 8 Dec 2026)

Both prompts apply the same decisions as the reels: `reels/story/PARTY_POSITIONING.md` and `reels/story/LANGUAGE_PLAN.md`.

---

## 1. For the website chat

Please update the website's positioning and copy. Read `reels/story/PARTY_POSITIONING.md` and `reels/story/LANGUAGE_PLAN.md` in the repo first: they are the decisions the reels already follow. Explain what you change in simple words; I'm not technical.

**Positioning (the default everywhere):** Underdog is a party game where you bet on which friend wins, and it doubles as a pregame game. Show it in three layers, in this order:
1. **The game:** bet on your friends. Back the underdog and win ×3 points.
2. **The pregame twist:**
   - In Classic you can play for sips instead of points.
   - Party mode adds party and pregame challenges (18+).
3. **Not only that:** it's also the game for game night, birthdays and family get-togethers.

**Wording rules:**
- **Drinking is implied, never named.** Use "sips", "pregame", "pres", "previa", plain cups 🥤 and "any drink counts". Never use alcohol, shots, chug, drunk, bottles or brands.
- **Browser join is an option:** "friends can join with the app or a browser". Never "no download" or "your friends don't need the app".

**What to change:**
- **Hero:** something like "The party game where you bet on your friends. Points at game night, sips at the pregame."
- **Party mode section:** marked 18+, with the guardrails (sips not shots, any drink counts, adults only).
- **FAQ:**
  - "Can we play it as a drinking game?" → yes: play for sips, or try Party mode (18+).
  - "Do my friends need the app?" → they can join with the app or a browser.
- **Languages: English and Spanish (Spain).** One language per page view with an EN/ES switch. Never mix both on one screen. Default to the visitor's browser language, with English as the fallback. Spanish uses *vosotros* and the app's own Spanish words (`src/i18n/es.ts`: "Modo Party", "sorbos", "Underdog").
- **Ads (from my earlier ads request):** AdSense restricts alcohol-related content. Keep ads off the Party mode section and pages, or check the policy and tell me what's allowed.

---

## 2. For the app chat (store listings and one feature idea)

Please write the App Store and Google Play listings in **English and Spanish (Spain)**, following `reels/story/PARTY_POSITIONING.md` §4, and tell me which fields go where.

**Rules (these come from Apple's and Google's guidelines, see `reels/research/sources/goals-research/compliance.md`):**
- **Lead with the party game:** betting on friends, the face-off, the underdog ×3, custom questions.
- **Mention the adult side gently:** "play for points or forfeits" and "Party mode for adults".
- **Never use "drinking game"** in the title, subtitle, keywords or screenshots. Apple 4.3(b) calls drinking games low-quality "spam" apps and has rejected apps "classified as a drinking game".
- **Screenshots must suit ages 4+** (Apple 2.3.8), even though the app is rated 18+. No cups, no Party mode prompts in screenshots.
- **Answer the age-rating questions honestly** (expect 18+).

**Feature idea, check it with me before building:** a **"Play for: Points / Sips" switch in Classic mode**, so a group can turn any Classic game into a pregame game with one tap.
- The underdog rule would read "×3 sips" instead of "×3 points".
- Party mode already uses sips (`ph.dogSips`), so the wording exists.
- Tell me if this conflicts with Premium (Party mode is Premium) or with the store rules, and what you'd recommend.
