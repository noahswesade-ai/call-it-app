# App store compliance, legal and safety requirements for "Underdog" (drinking and 18+ party game with UGC)

Research date: 2026-11-11. Apple guideline text was quoted from the live page, which shows no "last updated" date. Change history comes from MacRumors (June 2026).

## Apple App Review Guidelines: exact current wording (1.1.4, 1.2, 1.4.3, 2.3, 3.1.1, 4.3, 5.1.1, 5.3) and the new age ratings

### Takeaway
The biggest Apple risk is guideline 4.3(b), not content. Since June 2026 it calls drinking games "mediocre, low-quality, or low-effort", so Underdog has to be presented and built as a distinct party game (face-off betting, custom questions) with drinking as an optional mode. Suggestive but non-explicit content is allowed with an honest age rating; under the 2025 tiers, frequent alcohol plus sexual content leads to 18+. Picolo, the market leader, is rated 18+.

### Cited Findings
- **4.3(b) Spam (current text):** "Don't submit apps that are indistinguishable from what's already widely available... Other kinds of apps, such as drinking games, Kama Sutra, fart, and burp apps, are mediocre, low-quality, or low-effort and do not add value to the App Store. Repeated submissions of this kind may lead to removal from the Apple Developer Program." — [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **What changed in June 2026:** Apple hardened 4.3(b). Saturated-category apps are now rejected unless they offer "a meaningfully different or improved experience" (the old wording was "unless they provide a unique, high-quality experience"). Apple says it "may remove these apps... if they are not updated, improved, or do not attract customers." Drinking games are now explicitly called "mediocre, low-quality, or low-effort". — [MacRumors, 9 Jun 2026](https://macrumors.com/2026/06/09/app-store-guidelines-low-quality-apps/)
- **4.3(a):** "Don't create multiple Bundle IDs of the same app... consider submitting a single app and providing the variations using in-app purchase." This rules out separate "Underdog Spicy" or "Underdog Drinking" apps. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **Background:** Apple first listed drinking games as a saturated category under 4.3 in the June 2021 update. — [MacRumors 2021](https://www.macrumors.com/2021/06/07/app-store-review-guidelines-updated/)
- **Developer reports (anecdotal):**
  - Reviewers told one developer the app "is classified as a drinking game app and we simply have enough of these types of apps." — [Apple Dev Forums thread 744164](https://developer.apple.com/forums/thread/744164)
  - Another developer got a 4.3(b) rejection on an update to a 7-year-old app. — [Apple Dev Forums 806515](https://developer.apple.com/forums/thread/806515)
  - See also [Are drinking games forbidden?](https://developer.apple.com/forums/thread/649488)
- **1.4.3 Physical Harm:** "Apps that encourage consumption of tobacco and vape products, illegal drugs, or excessive amounts of alcohol are not permitted. Apps that encourage minors to consume any of these substances will be rejected." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **1.1.4 Overtly sexual material:** This is defined as "explicit descriptions or displays of sexual organs or activities intended to stimulate erotic rather than aesthetic or emotional feelings." The rule also covers "hookup" apps. Non-explicit suggestive prompts fall outside this definition but must be age-rated. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **1.2 User-Generated Content:** Apps where users "create, generate, upload, share, or otherwise contribute content" must include:
  - "A method for filtering objectionable material from being posted to the app"
  - "A mechanism to report offensive content and timely responses to concerns"
  - "The ability to block abusive users from the service"
  - "Published contact information so users can easily reach you"
  
  UGC apps used primarily for "objectification of real people (such as 'hot-or-not' voting)... or bullying do not belong on the App Store." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **1.2 addition in June 2026:** "It is your responsibility to remove content that violates this guideline, your terms of service, or your community standards... Egregious or repeated behavior is grounds for immediate removal." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/); [MacRumors 2026](https://macrumors.com/2026/06/09/app-store-guidelines-low-quality-apps/)
- **1.2.1(a) Creator content:** Creator apps must "use an age restriction mechanism based on verified or declared age to limit access by underage users." This is a pattern Apple endorses for gating content above the app's rating. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **2.3.1(a) Accurate metadata:** "All new features... must be described with specificity in the Notes for Review... marketing your app in a misleading way... is grounds for removal." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **2.3.6 Age Rating:** "Answer the age rating questions in App Store Connect honestly... If your app is mis-rated... it could trigger an inquiry from government regulators." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **2.3.8 Age-appropriate metadata:** Icons, screenshots and previews must "adhere to a 4+ age rating even if your app is rated higher." Spicy or drinking imagery therefore cannot appear in screenshots. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **3.1.1 IAP:** Unlocking "subscriptions, in-game currencies, game levels, access to premium content, or unlocking a full version" must use in-app purchase. Apps offering "'loot boxes' or other mechanisms that provide randomized virtual items for purchase must disclose the odds... prior to purchase." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **5.1.1(v) Accounts:** "If your app doesn't include significant account-based features, let people use it without a login. If your app supports account creation, you must also offer account deletion within the app." Apps may not require personal info unless it is core or legally required. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **5.1.2 Tracking:** "You must receive explicit permission from users via the App Tracking Transparency APIs to track their activity." — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **5.3 Gaming, Gambling, and Lotteries:**
  - "5.3.3 Apps may not use in-app purchase to purchase credit or currency for use in conjunction with real money gaming of any kind."
  - "5.3.4 Apps that offer real money gaming... must have necessary licensing..."
  
  Points betting with no cash-out value is not real-money gaming. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **1.3 Kids Category:** Kids apps "should not include third-party analytics or third-party advertising." This is irrelevant to Underdog, which should not choose the Kids Category, and 2.3.8 reserves "For Kids" terminology for that category. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **New age rating tiers:**
  - Apple added 13+, 16+ and 18+ alongside 4+ and 9+, and added new questions on in-app controls, capabilities, medical/wellness topics and violent themes.
  - Developers had to answer the new questions by 31 Jan 2026 to keep submitting updates.
  - Announced 24 Jul 2025.
  
  — [Apple Developer News "Updated age ratings in App Store Connect"](https://developer.apple.com/news/?id=ks775ehf); [MacRumors 25 Jul 2025](https://www.macrumors.com/2025/07/25/apple-overhauls-app-store-age-ratings/)
- **Mapping of descriptors to tiers (global table):**

  | Descriptor | Infrequent | Frequent |
  |---|---|---|
  | Alcohol, Tobacco, or Drug Use or References | 13+ | 18+ |
  | Sexual Content or Nudity | 13+ | 18+ |
  | Mature or Suggestive Themes | 9+ | 16+ |
  | Simulated Gambling | 13+ | 18+ |
  | Contests | 4+ | 13+ |

  Gambling (real money) is 18+ with no frequency split. User-Generated Content, Messaging and Chat, and Age Assurance appear under 4+ as capabilities or controls. Australia rates even infrequent simulated gambling R18+. — [Apple age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions/)
- **Apple's definitions:**
  - "Simulated Gambling: Betting or wagering without using real money or in-game currency that can be exchanged for real money."
  - "Mature or Suggestive Themes... May include: sexual innuendo..."
  - "Sexual Content or Nudity: Non-explicit depictions of sexual behavior... implied sexual activity, or erotic or sensual dialog."
  - "User-Generated Content: Includes the broad distribution of content created by users..."
  - "Age Assurance: ...declared age range API; age estimation...; age verification via government-issued [ID]."
  
  — [Apple age ratings reference](https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions/)
- **Approved comparable (Picolo · Party game, US listing):**
  - Rated **18+**: "Frequent: Alcohol, Tobacco, Drug Use or References"; "Infrequent: Mature or Suggestive Themes; Sexual Content or Nudity".
  - Sells subscriptions (weekly with a 3-day trial, monthly, yearly) and themed packs ("Caliente", "Bar", etc.).
  - Privacy label: only Usage and Diagnostics data, "Not Linked to You", with no tracking shown.
  - The description avoids explicit alcohol language ("Whether you're at the bar or hanging out at home").
  
  — [Picolo on App Store](https://apps.apple.com/us/app/id1001473964)
- **Picolo's in-app disclaimer:** A third-party review says Picolo tells players it is for 16+ depending on local legal drinking age and that use is at the player's own responsibility. This is not verified against the app itself. — [Malavida](https://malavida.com/en/soft/picolo/iphone)

### Inferences
- With frequent alcohol prompts in Party mode and sexual prompts in Spicy mode, Underdog will almost certainly rate 18+ on Apple, matching Picolo. Frequent points betting could independently push it to 18+ under "Simulated Gambling". Rating honestly as 18+ is the safest path; trying to reach 13+ or 16+ would require removing alcohol and sexual content from the shipped app.
- To survive 4.3(b):
  - Present Underdog as a party or face-off game where drinking is one optional forfeit style.
  - Explain the unique mechanics (betting points, underdog face-offs, custom room questions) in detail in the Review Notes (2.3.1).
  - Do not use "drinking game" as the primary keyword or title.
- To reduce 1.4.3 risk: keep forfeits as "sips", never "chug/shot/finish your drink"; offer non-alcoholic forfeits; never target minors.
- Because Apple counts "share" as UGC, the custom questions feature probably needs the four 1.2 elements even though content is room-scoped (see the UGC section).

### Gaps
- No official Apple statement was found on whether "simulated gambling" applies to betting points on face-offs specifically, as opposed to casino-style games. The classification above follows the definition text.
- No public case was found of a drinking game rejected specifically for sexual content.
- Drinkopoly rejection or approval history was not found.

## Google Play policies: sexual content, alcohol, UGC, Families, gambling, Data safety, account deletion

### Takeaway
Google prohibits "sexual content" but, in the policy text, targets pornography and depictions of sex acts. Suggestive text prompts are handled via the IARC rating plus an adults-only target audience. Alcohol is fine unless the app encourages inappropriate or illegal use, portrays excessive drinking favorably, or involves minors. UGC requires terms, defined rules, in-app reporting and blocking, and ongoing moderation. Account deletion (in-app and via a web link) and a Data safety form are mandatory once accounts or SDKs are added.

### Cited Findings
- **Sexual content:**
  - "We don't allow apps that contain or promote sexual content or profanity, including pornography."
  - Common violations listed include "Depictions of sexual nudity" and "Depictions, animations or illustrations of sex acts."
  - The policy page does not explicitly address non-explicit suggestive text.
  
  — [Google Play Inappropriate Content](https://support.google.com/googleplay/android-developer/answer/9878810)
- **Alcohol:**
  - Apps may not "encourage the illegal or inappropriate use of alcohol, tobacco, or nicotine."
  - "Depicting or encouraging the use or sale of alcohol or tobacco to minors is not allowed."
  - Listed as not allowed: "Portraying excessive drinking favorably."
  
  — [Google Play Inappropriate Content](https://support.google.com/googleplay/android-developer/answer/9878810)
- **UGC requirements:**
  - The app "Requires users accept the app's terms of use and/or user policy before users can create or upload UGC".
  - It "Defines objectionable content and behaviors".
  - It must provide "an in-app system for reporting and blocking objectionable UGC and users".
  - It must implement "robust, effective, and ongoing UGC moderation".
  - It "Provides safeguards to prevent in-app monetization from encouraging objectionable user behavior".
  - Incidental sexual content must be "hidden by default behind filters that require at least two user actions in order to completely disable".
  - Some UGC apps must ensure "Children, as defined in the Families policy, are explicitly prohibited from accessing your app" via age screening.
  
  — [Google Play UGC policy](https://support.google.com/googleplay/android-developer/answer/9876937)
- **Gambling:**
  - Real-money gambling requires "a valid gambling license for each country or state/territory in which the app is distributed".
  - Google does not allow "games that accept money and offer prizes of cash or other real world value" outside licensed programs.
  - For gamified loyalty in games, earned benefits "may not be wagered, awarded or exponentiated by game performance or chance-based outcomes."
  - Gambling-ad rules ban "simulated gambling content (for example, social casino apps; apps with virtual slot machines)" in the ads context.
  - Points with no real-world value are not gambling under this policy.
  
  — [Google Play Real-Money Gambling, Games and Contests](https://support.google.com/googleplay/android-developer/answer/9877032)
- **Families policy:**
  - It applies "If one of the target audiences for your app is children".
  - Google warns that "imagery and terminology... that could be considered targeting children" may affect its assessment of your declared audience.
  - Mixed audiences need a neutral age screen so that children only see ads from "Families self-certified ads SDK versions".
  
  — [Google Play Families policy](https://support.google.com/googleplay/android-developer/answer/9893335)
- **Account deletion:**
  - If "your app allows users to create an account from within your app", you must "provide users with an in-app path to delete their app accounts and associated data" AND "provide a web link resource where users can request app account deletion".
  - Associated user data must be deleted, though some may be retained "for legitimate reasons".
  - Data safety deletion questions were due 7 Dec 2023, with extensions to 31 May 2024.
  
  — [Google Play account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111)
- **Data safety section:**
  - All developers must complete an accurate Data safety section covering collection, use and sharing, including by third-party SDKs (for example ad SDKs).
  - It must be consistent with the privacy policy.
  
  — [Google Play Data safety help](https://support.google.com/googleplay/android-developer/answer/10787469); [Google IMA SDK Play data disclosure](https://developers.google.com/interactive-media-ads/docs/sdks/android/client-side/play-data-disclosure)
- **Ad SDK data:** Ad SDKs such as Google IMA automatically collect IP address, interactions, diagnostics and device identifiers. These must be disclosed, and the Android advertising ID can be disabled via the manifest. — [Google IMA SDK Play data disclosure](https://developers.google.com/interactive-media-ads/docs/sdks/android/client-side/play-data-disclosure)

### Inferences
- On Play, declare the target audience as 18+ only, avoid child-appealing art, and complete IARC honestly (alcohol, sexual themes, simulated gambling). This keeps the app out of Families obligations.
- "Name sex positions"-style prompts are text, not depictions of sex acts. They are likely acceptable with a mature rating, but they sit near the line, so keep Spicy prompts non-graphic.
- Ad SDKs must be configured for mature content and disclosed in Data safety.

### Gaps
- The exact IARC questionnaire wording was not retrieved.
- The exact Google Play age-rating outcome for suggestive text was not retrieved. It varies by region, for example ESRB M vs PEGI 16/18.

## Drinking-game apps: approval and rejection examples and how they comply

### Takeaway
Drinking and party games do get approved; Picolo is live at 18+ with subscriptions and packs. Rejections cluster around 4.3 (saturated category) and occasionally 1.4.3 (encouraging excessive drinking).

### Cited Findings
- **Picolo** (live, US App Store): 18+; frequent alcohol, infrequent sexual and suggestive descriptors; subscriptions and themed packs; minimal privacy label. — [App Store](https://apps.apple.com/us/app/id1001473964)
- **Regional Picolo listings** show 17+ in some storefronts (older tier naming) and 18+ in Russia. — [Picolo EG listing](https://apps.apple.com/eg/app/picolo/id1001473964)
- **Rejected "unique" concept:** A developer with a unique concept was rejected under 4.3 as a drinking game app. — [Apple Dev Forums 744164](https://developer.apple.com/forums/thread/744164)
- **Reframing attempts:** A developer seeking to get a drinking game approved reports mixed results from reframing it as a party or getting-to-know-you game (Reddit, anecdotal). — [r/iosdev](https://red.127.pp.ua/r/iosdev/comments/1l2q0q7/seeking_advice_getting_a_drinking_game_app)
- **Commercial app with drinking games:** There is a separate forum thread about an app that sells drinks and has drinking games. — [Apple Dev Forums 688592](https://developer.apple.com/forums/thread/688592)

### Inferences
- Successful competitors present themselves as "party games" rather than "drinking games" in the title. Picolo's title is "Picolo · Party game".
- The 1.4.3 rejection anecdote, where a reviewer judged that a party game's "primary purpose" was encouraging excessive drinking, suggests making drinking an optional layer, not the core loop.

### Gaps
- No primary source was found for Drinkopoly's review history.
- No official Apple statement exists on which drinking games are acceptable.
- The forum evidence is anecdotal.

## Simulated gambling, points betting and loot boxes

### Takeaway
Betting points with no monetary value counts as "Simulated Gambling" for Apple ratings (13+ if infrequent, 18+ if frequent). It is not gambling under store policy as long as points can't be bought for cash-out or exchanged for real value. Loot-box law (Belgium, the Netherlands, PEGI 2026) applies only if Underdog sells randomized items. Sold packs must therefore be deterministic.

### Cited Findings
- **Apple's definition:** Simulated Gambling is "Betting or wagering without using real money or in-game currency that can be exchanged for real money." It is 13+ if infrequent and 18+ if frequent. — [Apple age ratings reference](https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions/)
- **Apple IAP limit:** IAP may not buy currency "for use in conjunction with real money gaming of any kind" (5.3.3). — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **Apple odds disclosure:** Randomized paid items require odds disclosure before purchase (3.1.1). — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **Belgium:**
  - The Gaming Commission ruled in 2018 that paid loot boxes are illegal gambling.
  - Its position is that they are illegal regardless of whether items can be traded for cash.
  - A January 2025 Antwerp Enterprise Court ruling found Top War's paid loot boxes to be illegal games of chance.
  - Enforcement is described as uneven.
  
  — [Promise Legal blog (secondary)](https://blog.promise.legal/loot-box-laws-game-developers/); [CMS law](https://cms.law/en/aut/publication/loot-boxes-a-treasure-trove-of-gambling-regulatory-issues)
- **Netherlands:** The KSA's position is that loot boxes breach the law only where items have tradeable "market value". The outcome of the EA fine appeal is reported inconsistently across sources (unverified). — [Public Gaming](https://publicgaming.com/news-categories/legal/2849-four-publishers-must-change-in-game-loot-boxes-to-avoid-dutch-gambling-laws); [Promise Legal](https://blog.promise.legal/loot-box-laws-game-developers/)
- **PEGI (from June 2026), new "interactive risk criteria":**
  - Games with paid random items default to a minimum PEGI 16, and some go to PEGI 18.
  - "Paid random items" are defined as "all in-game offers to purchase digital goods or premiums where players don't know exactly what they are getting prior to the purchase".
  - Time- or quantity-limited offers rate PEGI 12.
  - Unrestricted online communication without blocking or reporting tools rates PEGI 18.
  
  — [Greenberg Traurig, Mar 2026](https://www.gtlaw.com/en/insights/2026/3/pegi-updates-eu-video-game-age-rating-system); [Reed Smith](https://www.reedsmith.com/articles/pegi-launches-interactive-risk-categories-overhauls-age-ratings-for-loot-boxes-in-game-spending-and-communication-features/); [PocketGamer.biz](https://www.pocketgamer.biz/pegi-expands-age-ratings-to-cover-loot-boxes-and-in-game-spending)
- **PEGI reclassification of existing games:** Sources disagree on the date (from 1 Oct 2026 vs an operational-guideline announcement on 6 Oct). — [Bird & Bird](https://mediawrites.twobirds.com/post/102mn2b/pegi-age-rating-classification-update); [Reed Smith](https://www.reedsmith.com/articles/pegi-launches-interactive-risk-categories-overhauls-age-ratings-for-loot-boxes-in-game-spending-and-communication-features/)
- **Brazil:** A 2025 law reportedly bans loot box sales to under-18s, effective March 2026 (secondary source, unverified). — [siege.gg](https://siege.gg/news/several-eu-countries-have-introduced-stricter-regulations-on-loot-boxes-in-games-in-2025)

### Inferences
- **Keep points non-purchasable and non-redeemable.** Never sell points via IAP, never offer cash or prizes, and never make points tradeable. This keeps Underdog in "simulated" territory everywhere.
- **Sell deterministic packs.** A named question pack the buyer can preview, plus ad removal, avoids loot-box law and PEGI 16 random-item escalation.
- **Avoid fake urgency.** Under PEGI 2026, countdown or scarcity offers trigger a PEGI 12 risk descriptor.
- **Rating impact.** The app will likely be 18+ anyway because of alcohol and sexual content, so simulated gambling adds no extra rating cost. Framing should still avoid casino imagery (chips, slots) to stay clear of "social casino" ad restrictions.

### Gaps
- No official Belgian or Dutch regulator text was fetched; the findings rely on law-firm and press secondary sources.
- No ruling was found on non-purchasable points betting in party games.

## Privacy laws: GDPR, COPPA, ATT, Google Data safety, age gates

### Takeaway
An 18+ app that doesn't target children largely avoids COPPA, but needs a neutral age gate. If it knowingly collects data from under-13s it is bound anyway. GDPR requires parental consent below 16 (13–16 by member state) for consent-based processing of children's data. ATT opt-in for games is about 38–39%, so ad revenue planning should assume most iOS users are untracked. New US app-store age laws (Texas SB 2420, in effect) require use of the Apple and Google age-signal APIs.

### Cited Findings
- **GDPR Art. 8(1):**
  - Consent-based processing for information society services offered directly to a child is lawful "where the child is at least 16 years old".
  - Below 16, consent must be "given or authorised by the holder of parental responsibility".
  - Member states may set a lower age "not below 13 years".
  
  — [GDPR Art. 8 (gdpr-info.eu)](https://gdpr-info.eu/art-8-gdpr/); official text at [EUR-Lex 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- **GDPR Art. 8(2):** "The controller shall make reasonable efforts to verify in such cases that consent is given or authorised... taking into consideration available technology." — [gdpr-info.eu](https://gdpr-info.eu/art-8-gdpr/)
- **COPPA FAQ, directed-to-children test and actual knowledge:**
  - Whether a service is directed to children is a multi-factor test: subject matter, visual content, animated characters, audience evidence.
  - Age screens must "ask age information in a neutral manner" and "Avoid encouraging children to falsify age information". A drop-down limited to 13+ birth years is not neutral.
  - Operators gain "actual knowledge" through, for example, parent alerts or monitoring posts.
  
  — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- **COPPA amendments:**
  - The amended Rule took effect 23 June 2025, with full compliance due 22 April 2026.
  - It requires separate verifiable parental consent before disclosing children's data to third parties for targeted advertising (not "integral" to the service).
  - On 25 Feb 2026 the FTC issued a policy statement limiting enforcement for data used for age verification.
  
  — [Davis Polk](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect); [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/coppa-rule-amendment-compliance-deadline-approaches); [Loeb](https://www.loeb.com/en/insights/publications/2025/05/childrens-online-privacy-in-2025-the-amended-coppa-rule)
- **ATT opt-in rates (Adjust, among users shown the prompt):**
  - Industry-wide: 35% in Q2 2025.
  - Gaming: 37.9% in Q1 2025 and 39% in Q1 2026.
  - Other sources report lower gaming figures (15–30%) with unclear denominators.
  
  — [Adjust ATT opt-in rates 2025](https://www.adjust.com/blog/att-opt-in-rates-2025); [Adjust Gaming App Insights 2026](https://a.storyblok.com/f/47007/x/20551740ee/gaming-app-insights-report-2026.pdf)
- **Texas SB 2420 and Apple's Declared Age Range API:**
  - Google's support page states the law is in effect after an appeals court stayed the December 2025 injunction.
  - Apple's Declared Age Range API returns an age category (under 13, 13–15, 16–17, 18+).
  
  — [Apple "Next steps for apps distributed in Texas"](https://developer.apple.com/news/?id=2ezb6jhj); [Google Play help](https://support.google.com/googleplay/android-developer/answer/16569691); [Mondaq/FKKS](https://technologylaw.fkks.com/post/102lxsp/countdown-to-jan-1-2026-mobile-developers-must-adopt-apple-google-apis-to-com)
- **Google Play Age Signals API:**
  - It is in beta and returns 0–12, 13–15, 16–17 or 18+ plus verification or supervision status.
  - Live signals for Texas accounts began after 28 May 2026.
  - Google said on 29 Jul 2026 it will expand the API to all markets by end-2026.
  
  — [Google Play help](https://support.google.com/googleplay/android-developer/answer/16569691); [Reclaim The Net](https://reclaimthenet.org/google-to-expand-play-age-signals-api-to-all-users-worldwide); [BetaNews](https://betanews.com/article/google-play-age-signals-api-global-rollout/)
- **Apple 5.1.1(v):** No forced login unless the app has significant account-based features. Account deletion is required in-app if accounts exist. — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)

### Inferences
- Keeping profiles on-device with no login minimizes GDPR, COPPA and deletion scope. Adding optional sign-in later triggers Apple in-app deletion and Google in-app plus web deletion.
- **Age gating.** Use a neutral date-of-birth or age gate at first launch and again before Party or Spicy modes. Where available, use the Declared Age Range and Play Age Signals APIs to gate drinking and Spicy content (age 18+, or local legal drinking age).
- **Under-age users.** If a user says they are under the threshold, lock adult modes and serve no personalized ads. Under-13 users shouldn't be onboarded at all, to avoid COPPA "actual knowledge".
- **EU consent.** Ads in the EU/UK need a consent management platform (GDPR consent for personalized ads) in addition to the ATT prompt on iOS.

### Gaps
- No EU-specific rule on alcohol-themed games was found.
- The EU Digital Services Act and UK Online Safety Act obligations for small apps with UGC were not researched within this budget.
- The exact Apple Declared Age Range API obligations for non-Texas markets were not fetched.

## Responsible drinking messaging and age gates

### Takeaway
No authoritative "responsible drinking in games" standard was found. The binding rules are the store policies themselves: Apple 1.4.3 bans encouraging excessive drinking or drinking by minors, and Google bans encouraging inappropriate use, portraying excessive drinking favorably, or alcohol use by minors.

### Cited Findings
- Apple: "excessive amounts of alcohol are not permitted... Apps that encourage minors to consume any of these substances will be rejected." — [Apple guidelines 1.4.3](https://developer.apple.com/app-store/review/guidelines/)
- Google: no apps that "encourage the illegal or inappropriate use of alcohol"; "Portraying excessive drinking favorably" is not allowed; alcohol use by minors may not be depicted or encouraged. — [Google Play Inappropriate Content](https://support.google.com/googleplay/android-developer/answer/9878810)
- Picolo reportedly shows an age and own-responsibility disclaimer (third-party report). — [Malavida](https://malavida.com/en/soft/picolo/iphone)

### Inferences
- Best-practice design that maps directly onto those rules:
  - Forfeits measured in "sips" with a per-round cap, and no speed or volume challenges.
  - A non-alcoholic option ("any drink" or a forfeit swap).
  - A legal-drinking-age confirmation before Party mode.
  - A one-time "play responsibly, know your limits, never drink and drive" notice.
  - No drinking imagery in store screenshots (2.3.8).
  
  These are inferences, not sourced standards.

### Gaps
- No alcohol-industry or public-health guidance specific to drinking-game apps was retrieved (for example the Portman Group code in the UK or national health bodies). The report writer should not cite a specific responsible-drinking standard from this research.

## Moderation obligations for UGC shared only within a private room

### Takeaway
Neither Apple's nor Google's rules exempt private or room-scoped UGC. Apple's 1.2 covers any content users "share", and Google requires reporting, blocking and moderation for UGC. Apple's age-rating "User-Generated Content" descriptor, however, is defined around "broad distribution". A lightweight implementation should satisfy reviewers: a profanity and slur filter on custom questions, an in-room report/skip button, a way to remove or block a player's questions, and published contact info.

### Cited Findings
- Apple 1.2 applies to apps that let users "create, generate, upload, share, or otherwise contribute content". It requires filtering, reporting with "timely responses", blocking, and "Published contact information". — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Apple's age-rating "User-Generated Content" descriptor refers to "the broad distribution of content created by users", and "Messaging and Chat" covers direct communication. — [Apple age ratings reference](https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions/)
- Google UGC policy:
  - Terms accepted before creating UGC; objectionable content defined.
  - "in-app system for reporting and blocking objectionable UGC and users".
  - "robust, effective, and ongoing UGC moderation".
  
  — [Google Play UGC policy](https://support.google.com/googleplay/android-developer/answer/9876937)
- PEGI's 2026 criteria rate unrestricted online communication without blocking or reporting tools at PEGI 18. — [Greenberg Traurig](https://www.gtlaw.com/en/insights/2026/3/pegi-updates-eu-video-game-age-rating-system)
- Apple's June 2026 1.2 change makes developers explicitly responsible for removing violating content, and Apple may require a compliance plan. — [MacRumors 2026](https://macrumors.com/2026/06/09/app-store-guidelines-low-quality-apps/)

### Inferences
- **Local vs networked play.** If custom questions are typed on one device and shown only locally (pass-and-play), the case for the UGC rules applying is weaker. If questions sync across players' devices or persist in shared or community packs, treat the feature as UGC and implement all four Apple elements and the Google terms, reporting and blocking requirements.
- **Spicy-mode prompts.** Custom questions in Spicy mode create the risk of sexual content about real people in the room. Prohibit naming or targeting real people sexually in the terms; Apple 1.2 bars "objectification of real people" and bullying.
- **Telling reviewers.** State the moderation features in the Review Notes.

### Gaps
- No official Apple or Google guidance or rejection case was found specifically on room-scoped or ephemeral UGC in party games.
- DSA and Online Safety Act applicability to small private-room UGC was not researched.
