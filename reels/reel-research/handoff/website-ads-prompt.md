# Prompt for the website chat: ads in the browser game

Copy everything below the line into the website development chat.

---

I want the browser version of Underdog (website `/play/`) to earn ad revenue, starting now while the reels are running. Please plan it, build what you can, and give me a simple step-by-step for the parts only I can do (accounts, approvals). Explain it simply: I'm not technical.

**What's already there (check it in the code):**
- `website/README.md`: `/play/` is the browser game for guests. Log-in, purchases and ads are currently switched off there.
- `src/monetize/AdBreak.tsx`: the end-of-game ad break. It skips itself when `WEB_GUEST` is true ("The website's guest version has no ads").
- `PLAN.md`, ad rules: one interstitial per game per free player, **at the end only, skippable after 5 s, never during a game**. Premium players never see ads, and ads follow each person, not the host.

**Answer first, before building:**
1. **Can anyone play right now without the app?** Can a browser player *host* a game, or only *join* one hosted from the app? The app isn't in the stores yet. If browser players can only join, nobody can play from the reels until launch, so ads would earn nothing yet. Tell me plainly, and what it would take for the website to host a game.
2. Roughly how much this could earn at our scale. Our trial reels get hundreds to low thousands of views, mostly students in Spain. Give a realistic range, not best case.

**Then set it up (my preferences, change them if research says otherwise):**
- **Google AdSense, using the H5 Games Ads / Ad Placement API** (`adBreak()`), because it is built for browser games and supports a "between games" interstitial. Use it only at the end of a game, in the existing AdBreak spot, so the web follows the same rule as the app.
- **Optional:** a rewarded ad where it fits the app's existing rewarded ad, if one exists.
- **Consent (I'm in Spain, so GDPR applies):** use Google's own consent message (AdSense → Privacy & messaging), a Google-certified CMP, so ads can show in the EU. Ads must not load before consent.
- **Site requirements:**
  - a privacy policy page (mention ads and cookies) and a cookie notice
  - `ads.txt` at the domain root
  - the AdSense verification snippet in the head
- **Content:**
  - Party and Spicy mode are 18+ and drinking-related, and AdSense restricts alcohol and adult content.
  - Check the publisher policies, and if needed show ads only in Classic mode games.
  - Never show ads to anyone who might be under 18.
- **Tracking:** if Google Analytics is set up, link it to AdSense so I can see which reel (UTM link) led to ad revenue.

**My steps:** list exactly what I must do and where to click, in order:
1. create an AdSense account
2. add and verify the site
3. wait for approval (how long?)
4. set up the consent message
5. add payment and tax details (I'll do that part myself)
6. anything else

Keep it free. Don't sign up for anything paid without asking me.
