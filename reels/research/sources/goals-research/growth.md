# Growth and Virality for Mobile Social/Party Games (Underdog)

Note on sources: Primary sources fetched and verified: Apple ratings page, Apple App Review Guidelines, Apple In-App Events page, Google Play In-App Review docs. Most other numbers come from search-result summaries of vendor blogs or press, and are labeled as such. Pages that failed to load: Apple StoreKit "Requesting App Store reviews" doc and App Clips doc (body not rendered), an Andrew Chen viral cycle time essay (404), and the Jackbox GDC 2020 PDF (binary, not parsed).

## 1. Viral coefficient (K-factor), viral cycle time, and how multiplayer invites drive installs

### Takeaway
K = invites sent per user × conversion rate of an invite. Mobile games rarely sustain K > 1. Benchmark values are sparse and come from vendors (median about 0.45 among apps with any measurable virality; game-specific estimates are as low as 0.05–0.15). Cycle time matters as much as K. A party game where a guest is invited and plays within minutes has an unusually short cycle time.

### Cited Findings
- "Very few mobile games sustain a K-factor above 1 over time"; most games combine paid UA with organic referrals, leaving K < 1. — [AppFollow, Mobile Game KPIs 2026](https://appfollow.io/blog/mobile-game-kpis)
- Playio says there is effectively no reliable public K-factor benchmark for games and advises measuring invite rate and invite conversion separately. Its example: at K = 0.6, a 7-day cycle reaches 92% of the theoretical maximum viral installs within 30 days, versus 64% for a 30-day cycle. — [Playio blog](https://blog.playio.co/viral-coefficient-organic-uplift-mobile-games)
- Same K (0.8) with a 2-day cycle compounds about 5x faster than with a 30-day cycle (vendor illustration). Healthy waitlist K is about 0.3–0.7 (non-game context). — [LaunchList K-factor guide (2026)](https://getlaunchlist.com/blog/viral-coefficient-k-factor-guide)
- Adjust-attributed study, about 6 years old (roughly 2019–2020): 30% of sampled apps showed any measurable K-factor. Among those, median K was 0.45. K-factor was present in 22.5% of game apps (470) versus 33.6% of non-games (871) and 38.6% of ecommerce apps (158). The original Adjust report could not be confirmed, so treat as unverified. — [Saxifrage, K-Factor Benchmarks](https://www.saxifrage.xyz/post/k-factor-benchmarks)
- One vendor gives a gaming K-factor range of 0.05–0.15 (no methodology). This conflicts with the 0.45 median above. — [Superscale](https://superscale.ai/learn/what-is-viral-marketing-psychology-strategy-guide/)
- Adjust defines K-factor in relation to organic installs gained from UA. It notes that campaign, country, and timing all affect it. — [Adjust blog, Measuring K-factor](https://www.adjust.com/blog/measuring-k-factor/)
- Tenjin: K > 1 is "rare and difficult to sustain." — [Tenjin glossary](https://tenjin.com/glossary/k-factor/)
- AppsFlyer models organic installs as "baseline + uplift × paid installs." Playio warns that uplift only partly overlaps with true virality. A TUNE 2017 figure of about 1.5 organic installs per paid install is cited secondhand (2017 data). — [Playio blog](https://blog.playio.co/viral-coefficient-organic-uplift-mobile-games)
- A PocketGamer.biz study of 3 apps found a statistically significant UA→organic relationship on iOS for only one app. The authors say the results don't generalize. — [PocketGamer.biz](https://www.pocketgamer.biz/the-impact-of-user-acquisition-on-organic-traffic-in-the-mobile-industry/)

### Inferences
- For Underdog, split K into its parts and measure each: (a) guests per hosted session (party size minus 1, roughly 3–7), (b) the share of web guests who later install, and (c) the share of installers who host. Even a low guest→install rate multiplied by many guests per session could give a meaningful K. The cycle time (host → guest plays → guest hosts their own party) is probably days to weeks, set by how often people get together, not by the invite flow.
- A realistic goal is K of roughly 0.2–0.5 as an organic multiplier on other acquisition, not K > 1. This is an inference from the sparse benchmarks above.

### Gaps
- No public K-factor or guest→install conversion data was found for Jackbox, Kahoot, Gartic Phone, Psych!, or Among Us.
- Andrew Chen's viral cycle time essay URL returned 404, so it was not cited.

## 2. Invite links, deep links, QR codes, and web join without install (Jackbox model, App Clips, Instant Apps)

### Takeaway
The Jackbox model (go to jackbox.tv, enter a room code, any HTML5/websocket browser works) is the established zero-install join pattern. It scaled to 110M+ players in a few months of 2020. Apple App Clips can be launched from links, QR codes, and Messages, and can offer the full app. Google Play Instant has been discontinued (December 2025), so on Android, web join plus deep links is the only path. Deep-link and smart-banner case studies (vendor-reported) show double-digit lifts in web-to-app conversion.

### Cited Findings
- Jackbox: players go to "jackbox.tv" on any device and enter the on-screen room code. Any device with a browser that supports websockets and HTML5 can act as a controller. — [Nintendo eShop listing](https://www.nintendo.com/us/store/products/the-jackbox-party-pack-switch/); [Steam listing](https://store.steampowered.com/app/331670/Jackbox_Party_Pack/)
- Jackbox Audience mode supports up to 10,000 spectators, and Bilder said "We've seen over 10,000 because it's not a hard cap." Streamers having their audiences join led to this feature. — [Game Developer Q&A with Mike Bilder (2020)](https://www.gamedeveloper.com/business/q-a-how-jackbox-ceo-mike-bilder-is-grappling-with-quarantine-driven-success); [GDC Summer 2020 talk PDF](https://media.gdcvault.com/gdcsummer2020/presentations/Bilder-Mike-The%20Players%20You%20Didnt%20Plan%20For%20How%20Jackbox.pdf)
- Jackbox titles reached over 110 million players from March to June 2020, more than in all of 2019 (GDC Summer 2020 talk by Bilder and Hofer, via search summary). Player interactions were up 127% in 2020. Note that these are different metrics. — [GDC Summer 2020 PDF](https://media.gdcvault.com/gdcsummer2020/presentations/Bilder-Mike-The%20Players%20You%20Didnt%20Plan%20For%20How%20Jackbox.pdf); [Yahoo Finance interview, Mar 2021](https://yahoo.com/video/jackbox-ceo-post-pandemic-outlook-180030773.html)
- After COVID, Jackbox's fastest-growing groups were players aged 35–54 and players who identify as female. — [Thumbsticks](https://www.thumbsticks.com/how-lockdown-opened-up-jackbox-party-to-a-massive-new-audience/) / [GamesBeat 2020](https://venturebeat.com/games/how-jackbox-games-adapted-to-a-tumultuous-2020) (via search summary)
- 2026 interview: Bilder said people assumed the pandemic growth would last forever, so they hired and acquired studios. Jackbox came through with a steady player base. — [Hooked Gamers, Oct 2026](https://www.hookedgamers.com/features/2026/10/13/from_bean_bags_to_unreal_engine_an_interview_with_jackbox_ceo_mike_bilder.html)
- Apple Guideline 2.5.16(a): "all App Clip features and functionality must be included in the main app binary. App Clips cannot contain advertising." — [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- App Clips can be launched from QR codes, App Clip Codes, NFC, links in Messages/Safari, and Maps. They can offer the full app through `SKOverlay.AppClipConfiguration`. Size limit is reportedly 10MB → 15MB → up to about 50MB on newer iOS. NOT VERIFIED: the docs page body did not load, so check against the live page. — [Apple App Clips](https://developer.apple.com/app-clips/)
- Google is shutting down Android Instant Apps: "Instant Apps support will be removed by Google Play in December 2025. Publishing and all Google Play Instant APIs will no longer work." A Google spokesperson cited low usage and engagement. Google advises linking to the full app and using deep links. — [heise (Jun 2025)](https://heise.de/-10447201); [Thurrott](https://www.thurrott.com/?p=322106); [Google Play Instant release notes](https://developer.android.com/topic/google-play-instant/release-notes?hl=en)
- Branch case studies (vendor-reported): END. saw +105% app installs and +44% QoQ revenue after web-to-app smart banners (FY24 Q1). — [Branch case study](https://branch.io/resources/case-study/end-s-web-to-app-strategy-transforms-traffic-into-44-percent-revenue-growth/)
- Boats Group: +20–30% view-to-install conversion. — [casestudies.com/Branch](https://www.casestudies.com/company/branch/case-study/how-boats-group-drives-a-30-increase-in-mobile-app-conversions)
- Geekbuying: smart banners with deferred deep linking gave a 58.16% click-to-install rate and 42.8% of attributed installs (2020). — [casestudies.com/Branch](https://www.casestudies.com/company/branch/case-study/geekbuying-drives-organic-traffic-and-increases-web-to-app-conversions-with-branch)
- Branch internal analysis (cited on the Wattpad case page): users who arrive via deep link are 2x as likely to still be app users after one month. — [casestudies.com/Branch](https://www.casestudies.com/company/branch)

### Inferences
- Underdog's web join is the right core mechanic and matches the proven Jackbox pattern. The host screen should show the 4-letter code, a QR code, and a share link. Since Instant Apps is gone, an iOS App Clip is the only native "try before install" option, and it's optional. The web client is the cross-platform baseline.
- Guest→installer conversion should happen at moments of high intent: post-game recap ("Host your own game"), a smart banner on the web client, and a deferred deep link that keeps the guest's name and stats after install.

### Gaps
- No published guest→install conversion rates were found for jackbox.tv, Kahoot (game PIN), Gartic Phone, or Psych!.
- No data was found on QR code vs. typed code join rates.

## 3. Word of mouth, organic share of installs, and how party games grow (streamers, TikTok, seasonality)

### Takeaway
The biggest party-game breakouts (Among Us 2020, Jackbox 2020, Wordle 2021–22) were driven by creator/streamer content, social sharing, and a context shift (lockdowns). They were not driven by paid UA. Among Us had been out for 2 years with little traction before streamers spread it.

### Cited Findings
- Among Us: 18.4M mobile downloads in August 2020 (+661% vs. July's 2.4M). 41.9M downloads Sept 1–14, 2020. The 45-day Aug–Sep window made up about 70% of lifetime downloads, about 86.3M total. Sensor Tower attributed this to spread "through the influencer sphere across YouTube and Twitch." — [Sensor Tower (2020)](https://sensortower.com/blog/among-us-mobile-surpasses-85-million-downloads)
- Among Us launched in 2018 and had about 1M downloads/month in early 2020 before going viral. It was the most-downloaded mobile game of 2020. — [Game Rant](https://gamerant.com/among-us-40-million-download-september-2020/); [TechRadar](https://www.techradar.com/news/among-us-topples-pubg-mobile-as-the-most-downloaded-smartphone-game-of-2020)
- Jackbox's GDC 2020 talk "The Players You Didn't Plan For" named streamers (including "some of the biggest Twitch streamers & YouTubers") among the unplanned player groups. Bilder said the surge took off in late March/early April 2020. — [GDC Summer 2020 PDF](https://media.gdcvault.com/gdcsummer2020/presentations/Bilder-Mike-The%20Players%20You%20Didnt%20Plan%20For%20How%20Jackbox.pdf); [Game Developer Q&A](https://www.gamedeveloper.com/business/q-a-how-jackbox-ceo-mike-bilder-is-grappling-with-quarantine-driven-success)
- Wordle had about 90 players in Nov 2021 and grew to over 300,000 by Jan 3, 2022 after the Dec 16, 2021 spoiler-free emoji share grid. The grid was copied from a player who typed it by hand. The "2 million by end of January" figure is secondhand. NYT later said Wordle brought "tens of millions" of new users. — [TechCrunch, May 2022](https://techcrunch.com/2022/05/04/wordle-new-york-times-user-growth); [CUNY Pressbooks](https://pressbooks.cuny.edu/inspire/part/the-wordle-effect-how-five-letters-changed-the-internet/)

### Inferences
- Plan for streamer/creator play: spectator/audience mode, a streamer-safe mode, and clip-friendly dramatic moments (underdog wins). Seasonal peaks (holidays, New Year's, Thanksgiving gatherings) are likely for in-person party games. This is an inference: no quantitative seasonality source was found.

### Gaps
- No data was found on the organic share of installs for party games, TikTok-driven party game growth, or holiday seasonality curves (Sensor Tower/AppMagic data is paywalled or wasn't returned).
- No Gartic Phone or Psych! growth data was found.

## 4. App Store Optimization: ratings, screenshots, icon, keywords, in-app events

### Takeaway
Star rating strongly affects conversion: one vendor estimate puts 4.0 stars at about 83% of 5-star conversion and 3.0 at 57%. Screenshot/icon tests typically report double-digit lifts (vendor data). Apple In-App Events give free placement in search, product pages, and Today/Games tabs, and suit a party game's seasonal content.

### Cited Findings
- NP Digital (Apr 2024, 49 companies): conversion relative to 5 stars is 0.96 at 4.5 stars, 0.83 at 4 stars, 0.57 at 3 stars, and 0.15 at 2 stars. — [Neil Patel / NP Digital](https://neilpatel.com/marketing-stats/app-downloads-vs-ratings/)
- Apptentive (secondhand, older): going from 2 to 3 stars raised conversion by +340%, and 3 to 4 stars by +89%. Could not verify the original. — [Appalize](https://www.appalize.com/blog/app-marketing/app-store-ratings-impact-on-downloads-data-driven-analysis)
- Screenshot optimization typically gives +15–40% conversion (vendor claim). — [Appalize benchmarks 2026](https://www.appalize.com/uk/blog/case-studies/app-store-conversion-rate-benchmarks-by-category-2026)
- Claimed lifts: screenshots/video about +30%, icon about +18%, store listing A/B tests 17–26% (methodology not given). — [Webtonic ASO stats 2026](https://www.webtonic.io/blog/app-store-optimization-statistics)
- Apple In-App Events can appear on the product page, in search (as an event card for existing users, and searchable directly), and in Today/Games/Apps tab curation. Events last up to 31 days and can be promoted up to 14 days before they start. Up to 10 can be published at once (15 approved in App Store Connect), and they're reviewed independently of app versions. Badge types are Challenge, Competition, Live Event, Major Update, New Season, Premiere, and Special Event. Apple publishes no impact statistics, but App Analytics tracks event impressions, downloads, opens, and notification opt-ins. — [Apple In-App Events](https://developer.apple.com/app-store/in-app-events/)
- Apple's summary rating is per territory and can be reset with a new version ("we recommend using this feature sparingly"). Resetting does not remove written reviews. — [Apple Ratings and Reviews](https://developer.apple.com/app-store/ratings-and-reviews/)

### Inferences
- A rating of 4.5 or higher is a sensible goal. Use In-App Events for holiday packs (e.g., "New Year's Eve Party Pack" as a Special Event or Major Update). Screenshots should show the "friends in a room, phones out, podium" moment and the "no download for guests" value.

### Gaps
- No peer-reviewed or StoreMaven/SplitMetrics primary data was retrieved on icon or title keyword effects. Category conversion benchmarks (product page view → install) for party/word games were not found in primary form.

## 5. Ratings prompts: SKStoreReviewController and Google In-App Review rules and timing

### Takeaway
iOS shows the prompt at most 3 times per 365 days, and the system decides whether it appears. Google uses an undisclosed time-bound quota (calling more than once a month may not show a dialog). Both say to ask after a positive accomplishment, never from a button, and never with pre-screening "do you like the app?" questions on Android.

### Cited Findings
- Apple: "You can prompt for ratings up to three times in a 365-day period." "Make the request when users are most likely to feel satisfaction with your app, such as when they've completed an action, level, or task. Make sure not to interrupt their activity." — [Apple Ratings and Reviews](https://developer.apple.com/app-store/ratings-and-reviews/)
- Apple: you can respond to all reviews. The reviewer is notified and can update their review. Prioritize the lowest-star reviews and those about technical issues. — [Apple Ratings and Reviews](https://developer.apple.com/app-store/ratings-and-reviews/)
- Apple Guideline 3.2.2(x): "Apps must not force users to rate the app, review the app, download other apps, or other store-related actions in order to access functionality." — [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Google: trigger the review "after a user has experienced enough of your app or game to provide useful feedback." Don't prompt excessively. The app "shouldn't ask the user any questions before or while presenting the rating button or card, including questions about their opinion (such as 'Do you like the app?')." — [Google Play In-App Review](https://developer.android.com/guide/playcore/in-app-review)
- Google quota: calling `launchReviewFlow` more than once in a short period ("for example, less than a month") "might not always display a dialog." The quota value is undisclosed and may change. "You should not have a call-to-action option (such as a button) to trigger the API." The card can't be modified or overlaid. — [Google Play In-App Review](https://developer.android.com/guide/playcore/in-app-review)

### Inferences
- For Underdog, trigger the review only for the host or an installed player, after a completed game that ended with a positive emotional beat (podium, comeback win). Never trigger it mid-round or for players who just lost badly, and never from a "Rate us" button (use a store link for that). Android forbids sentiment pre-screening. Using it on iOS is risky.

### Gaps
- No primary study was found that quantifies how prompt timing changes the average rating. The Apple StoreKit doc page did not render.

## 6. Shareable content (recap cards, clips) and referral programs

### Takeaway
The clearest evidence for shareable result artifacts is Wordle: its emoji grid share button preceded growth from about 90 to 300K+ players in 2 months. Measured referral-program effects for games were not found.

### Cited Findings
- Wordle added a share button on Dec 16, 2021 that generated a spoiler-free emoji grid (based on a player who typed grids by hand). Growth went from about 90 players to over 300,000 by Jan 3, 2022. — [TechCrunch](https://techcrunch.com/2022/05/04/wordle-new-york-times-user-growth); [CUNY Pressbooks](https://pressbooks.cuny.edu/inspire/part/the-wordle-effect-how-five-letters-changed-the-internet/)
- Among Us's surge was driven by creator videos and streams, i.e., shareable dramatic moments (impostor reveals). — [Sensor Tower](https://sensortower.com/blog/among-us-mobile-surpasses-85-million-downloads)
- Apple In-App Events can be shared by users, and users can opt in to notifications. — [Apple In-App Events](https://developer.apple.com/app-store/in-app-events/)

### Inferences
- Underdog's "underdog win" and podium recap cards should be spoiler-safe, branded, contain the join or download link, and be one tap to share. Wordle shows that a compact, curiosity-provoking artifact works better than a raw screenshot.

### Gaps
- No measured referral-program lifts for games (e.g., reward-for-invite A/B tests) were found within this research budget. No data was found on share rates of recap cards or clip features.

## 7. Onboarding friction: account requirements and steps to join

### Takeaway
Apple policy forbids requiring login when there are no significant account-based features, which supports guest play. Vendor estimates put sign-up step drop-off at about 25–50%. No rigorous games-specific study was found.

### Cited Findings
- Apple Guideline 5.1.1(v): "If your app doesn't include significant account-based features, let people use it without a login." Inviting friends and sharing are "not considered core app functionality" for social-login purposes. Apps that support account creation must offer in-app account deletion. — [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Vendor benchmarks: the account creation step loses 25–45% (no methodology). Another source says 30–50% abandon at the signup form. — [SEMNexus 2026](https://semnexus.com/app-onboarding-flow-benchmarks-where-users-drop-off-2026); [Chop Dawg](https://www.chopdawg.com/guest-mode-vs-forced-sign-up-what-converts-better/)
- Baymard (e-commerce, cited secondhand): 19% of US online shoppers have abandoned a purchase because of forced account creation. This is a weak proxy for games. — [Chop Dawg](https://www.chopdawg.com/guest-mode-vs-forced-sign-up-what-converts-better/)
- Adrian Crook (freemium game design): deferring registration until after the user experiences value reduces onboarding drop-off. — [Adrian Crook](https://adriancrook.com/reduce-drop-off-during-onboarding/)

### Inferences
- The guest join path should be: open link/QR → enter name → in the lobby. That's 2 steps, with no account and no install. The host path should also work without an account. Offer an account only for persistent stats or purchases, after the first game.

### Gaps
- No controlled games-specific data was found on forced-login drop-off or on how the number of join steps affects conversion.
