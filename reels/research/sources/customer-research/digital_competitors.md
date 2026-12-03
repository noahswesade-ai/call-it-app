# Digital competitors to Underdog: voice-of-customer research (second pass)

Research date: 2026-12-02. How it was collected:
- **App Store reviews** came from Apple's public customer-review RSS feeds (`https://itunes.apple.com/{cc}/rss/customerreviews/id={id}/sortBy={mostHelpful|mostRecent}/json`). Each feed returns up to 100 reviews per sort. The human-readable page for each app is `https://apps.apple.com/{cc}/app/id{id}?see-all=reviews`. Every App Store quote below shows the stars, date and reviewer name exactly as the feed gave them.
- **Steam reviews** were read from the steamcommunity.com review pages ("Most helpful (all time)", English). Steam's JSON review API refused automated calls.
- **Exact text.** Every quote is copied character for character. Typos are kept and marked [sic]. "…" means I cut text from a longer review. Nothing in quotation marks is a paraphrase. Where I summarise, it is labelled *Paraphrase*.
- **Repeats.** None of the 17 first-pass quotes the brief excluded is reused. Some of the same reviews appear again, but only with different sentences from them.
- **Gaps.** Several sources could not be reached; they are listed under Gaps. Reddit returned no threads through the search engine, so I quote no Reddit content.

Source key (used in citations below):
- [AS-Picolo-US](https://apps.apple.com/us/app/id1001473964?see-all=reviews) (Picolo, app id 1001473964, US store)
- [AS-Picolo-GB](https://apps.apple.com/gb/app/id1001473964?see-all=reviews) (Picolo, UK store)
- [AS-HeadsUp-US](https://apps.apple.com/us/app/id623592465?see-all=reviews) (Heads Up!, id 623592465)
- [AS-Psych-GB](https://apps.apple.com/gb/app/id1005765746?see-all=reviews) (Psych! Outwit Your Friends, id 1005765746)
- [AS-Exposed-US](https://apps.apple.com/us/app/id1553777064?see-all=reviews) ("Exposed – Who's Most Likely To", id 1553777064, 238,222 ratings, the largest "Most Likely To" app)
- [AS-AmongUs-US](https://apps.apple.com/us/app/id1351168404?see-all=reviews) (Among Us!, id 1351168404)
- [AS-Kahoot-US](https://apps.apple.com/us/app/id1131203560?see-all=reviews) (Kahoot!, id 1131203560)
- [Steam-JPP11-neg](https://steamcommunity.com/app/3364070/negativereviews/?browsefilter=toprated&filterLanguage=english), [Steam-JPP11-pos](https://steamcommunity.com/app/3364070/positivereviews/?browsefilter=toprated&filterLanguage=english) (Jackbox Party Pack 11)
- [Steam-Naughty-neg](https://steamcommunity.com/app/2652000/negativereviews/?browsefilter=toprated&filterLanguage=english) (The Jackbox Naughty Pack)
- [Trustpilot-Jackbox](https://www.trustpilot.com/review/jackboxgames.com)
- [iTunes Search API](https://itunes.apple.com/search?term=picolo&entity=software) (prices and rating counts) and [Steam store search API](https://store.steampowered.com/api/storesearch/?term=jackbox%20party%20pack&cc=us&l=english) (current Steam prices)

---

## 1. Price and business model: what each competitor charges today

### Takeaway
The market splits three ways:
- **One-time but expensive per pack:** Jackbox.
- **Paid download plus paid decks:** Heads Up!.
- **Weekly subscriptions:** Picolo and Exposed. These draw the angriest reviews of anything in this research.

A $4.99 one-time unlock that the host buys for the whole room sits in a gap that no top competitor fills. (Strong)

### Cited Findings
- **Jackbox on Steam (US prices):** Party Pack 11 costs $29.99, Party Pack 12 $29.99, the Naughty Pack $19.99 and Survey Scramble $9.99. The older Packs 2, 3 and 4 cost $24.99 and Packs 5 to 9 cost $29.99. — [Steam store search API](https://store.steampowered.com/api/storesearch/?term=jackbox%20party%20pack&cc=us&l=english) (Strong)
- **Jackbox on iOS:** The Jackbox Party Pack 10 is $29.99 on the US App Store, with only 13 ratings (3.3★). Jackbox's phone presence is therefore tiny; people play it on PC or console. — [iTunes lookup](https://itunes.apple.com/lookup?id=1667692686) (Strong)
- **Heads Up!:** a $1.99 paid download (305,178 ratings, 4.77★) plus paid deck bundles. Reviewers cite a $12.99 bundle of 10 decks and "$20 for 6 more decks". — [iTunes Search API](https://itunes.apple.com/search?term=heads+up&entity=software); [AS-HeadsUp-US](https://apps.apple.com/us/app/id623592465?see-all=reviews) (Strong)
- **Picolo:** free download (44,770 ratings, 4.72★), then a weekly subscription that reviewers put at $4.49–$5/week (US) or £4.49/week (UK). UK reviewers recall an earlier one-time price ("one time payment option of £8 for everything"). — [AS-Picolo-US], [AS-Picolo-GB] (Strong)
- **Exposed (Most Likely To):** free download, then a free trial that renews at about $10/week, according to several reviewers. — [AS-Exposed-US](https://apps.apple.com/us/app/id1553777064?see-all=reviews) (Strong)
- **Psych!:** free with ads and in-app purchases. An aggregator says "Remove Ads" costs about $2.99 in the US. This comes from a search summary only, not a primary page. — search summary via [Common Sense Media](https://www.commonsensemedia.org/app-reviews/psych-outwit-your-friends) / [App Store](https://apps.apple.com/app/id1005765746) (Weak)
- **Kahoot!:** free, with a player limit for non-premium users. "A Player limit for non premium users." — mom of 2 cute 1s, 1★, 2023-05-12, [AS-Kahoot-US](https://apps.apple.com/us/app/id1131203560?see-all=reviews) (Medium)
- **Among Us:** free on mobile. One reviewer praises "no ads". — F3ŘN, 4★, 2026-11-29, [AS-AmongUs-US] (Medium)
- **Gartic Phone:** free in the browser. As a Discord Activity it was free until March 29, 2023 and then limited to Nitro members. This comes from a search-result summary of Discord launch coverage; I did not open the primary page. — search summary (Weak)

### Inferences
- **What this means for Underdog:** "one payment, $4.99, whole room, never weekly" is a direct contrast to the two most-hated models (Picolo and Exposed). Underdog also costs about a sixth of a Jackbox pack. Say it explicitly: people have learned to fear the free trial.

### Gaps
- I did not open Picolo's in-app price screen. Weekly prices come from reviewers.
- I found no primary source for current Psych! or skribbl.io pricing.

---

## 2. What people LOVE (verbatim, 4–5★ or "Recommended")

### Takeaway
People love three things:
- **Laughter with a group,** often at the expense of someone in the room.
- **Bonding:** "learn something new", "brought my friend and her now bf together".
- **Zero friction:** play anywhere, in lines, on a bus.

Jackbox fans love variety, and games that work for shy players and small groups. (Strong)

### Cited Findings
1. "Everyone I show this game to loves! … we ALWAYS learn something new about us. It's also a great ice breaker." — cashworth09, 5★, 2021-11-14 (older, included for the "how found" angle), [AS-Picolo-US] (Medium)
2. "i love this game. it's my go to party game whenever i decide to drink." — whoopsies!!!, 4★, 2025-09-05, [AS-Picolo-US] (Strong)
3. "Great party app however I can not give it 5 stars … when new people play this, they get confused/annoyed by the word "penalties" and what they mean." — LetThat_HurtGo, 4★, 2025-06-24, [AS-Picolo-US] (Strong; also a rules-friction objection)
4. "She found my subscription to the freaky version, let's just say family Fridays haven't been the same since 10/10" — Lewis spacey, 5★, 2024-08-25, [AS-Picolo-GB] (Medium; jokey)
5. "Me and my girls had so much fun with this game. … they were laughing for the first time in a while!" — QuinkyDink69, 5★, 2026-08-24, [AS-HeadsUp-US] (Medium)
6. "I believe this is an amazing game to play with family and friends at home, in lines, pretty much anywhere?" — Insightful Reader, 5★, 2026-08-09, [AS-HeadsUp-US] (Medium)
7. "I really enjoyed playing this with a big group of friends! It constantly is a way to enjoy little amounts of time I have with my aqquintances [sic]." — kae brown wood, 5★, 2026-07-31, [AS-HeadsUp-US] (Medium)
8. "Through the game. We all bonded a lot and I feel as if our friendship bond was made much stronger." — Max192730, 5★, 2024-02-10, [AS-Exposed-US] (Medium)
9. "i got this for a bus ride to the city, a school trip. super fun, funny and definitely worth downloading. … it brought my friend and her now bf together" — MKJ279, 4★, 2025-01-30, [AS-Exposed-US] (Medium)
10. "It exposed a lot of stuff about me and my friend group, but it's really fun and all like our friend group didn't end" — Byeeeee😏😏😏, 5★, 2026-07-26, [AS-Exposed-US] (Medium)
11. "I even paid for the full version and the app was a lifesaver for zoom calls over Covid." — geographerrrr, 2★, 2023-10-21, [AS-Psych-GB] (Strong; "love" stated inside a negative review)
12. "Huge change from the previous pack. In pack 10 by the third game I wanted to refund it, I was laughing the whole time with this pack." — DaBluBerryPie, Recommended, 2025-10-25, 16.4 hrs, [Steam-JPP11-pos] (Strong)
13. "Jokes aside this is the one people of their own accord asked to play again immediately." (about Suspectives, a social-deduction game) — IamFat (Fat), Recommended, 2025-10-27, 42.6 hrs, [Steam-JPP11-pos] (Strong)
14. "the fact this game completely functions with a party of 3 or 2 does matter a lot to me … Not everyone I'm playing with is comfortable with being 100% out there." — IamFat (Fat), same review, [Steam-JPP11-pos] (Strong)
15. "We have had many, many hours of fun family time playing these games together." — Christopher Sykes, 5★, 2023-12-26, [Trustpilot-Jackbox](https://www.trustpilot.com/review/jackboxgames.com) (Medium)

### Inferences
- **What this means for Underdog:** the emotional payoff people pay for is *finding out something about your friends* and *laughing together*. Underdog's "everyone bets on who wins the face-off" puts the whole room in judgment of two friends, which serves both. Quote #14 supports keeping spectator betting low-pressure, so shy players still take part without performing. That fits the goal of every phone being a controller.

### Gaps
- I got no verbatim 5★ quotes for Gartic Phone, skribbl.io or Psych! US. The US Psych feed returned empty, and the Gartic Phone App Store feed returned no reviews.

---

## 3. What people HATE (verbatim, 1–3★ / "Not Recommended")

### Takeaway
The complaints fall into five groups:
1. **Billing and paywalls** dominate the mobile apps (Picolo, Exposed, Heads Up!).
2. **Repetition and too few prompts** (Picolo, Exposed, Heads Up!).
3. **Crashes and disconnects that kill the night** (Psych!, Among Us, Exposed).
4. **Jackbox: price for value,** plus missing languages and US-centric content.
5. **"Adult" packs that try too hard.** The Naughty Pack's own fans called it juvenile. (Strong)

### Cited Findings: billing and paywalls
16. "No one in their right mind would pay $5 per WEEK intentionally for this game. They are clearly scamming people who accidentally start a subscription or forget to stop the free trial." — yikeyikeyike, 1★, 2024-03-09, [AS-Picolo-US] (Strong)
17. "The game is fun, but nothing you can't find on google with a quick "drinking game prompts" search. It charges every week and is over $20 for the month." — Achapman1023, 2★, 2024-02-10, [AS-Picolo-US] (Strong; also shows the "I could just Google it" jadedness)
18. "So they even make it convoluted to access your account to cancel as well." — Achapman1023, same review, [AS-Picolo-US] (Strong)
19. "To charge the same as Netflix for a game like this is WI[…]" (truncated in feed) — Kyung 22, 2★, 2025-11-29, [AS-Picolo-US] (Strong)
20. "I unsubscribed myself from their subscription on Apple, deleted it. … Nope. Immediately got resubscribed and charged. It's a sad a great game became such a scam" — Picolo Letdown, 1★, 2024-11-10, [AS-Picolo-US] (Strong)
21. "I'd happily buy the game modes if they were a one-off payment." — Will.I.Am.Tall, 3★, 2023-01-17, [AS-Picolo-GB] (Strong; buyers say outright they want a one-time price)
22. "Either sell us the whole game as a one of [sic] payment of say no more than £20 or let us individually buy the different game modes, i would have spent money on this but instead i'll just use something else." — LON3 WOLF, 1★, 2023-09-17, [AS-Picolo-GB] (Strong)
23. "How can they justify people spending £200+ a year on a game that gets no updates, no new packs, and is just quite repetitive after a couple of plays." — Haribo213, 1★, 2024-01-27, [AS-Picolo-GB] (Strong)
24. "I paid money for access to all 5 game modes quite a few years ago, now I have to pay the same amount weekly just to play the game at all?" — tindersucks152, 1★, 2024-05-26, [AS-Picolo-GB] (Strong)
25. "Who the hell wants to pay $520 during the coarse [sic] of a year to have a game you're gonna play once anyways???" — Tjzig, 1★, 2025-07-30, [AS-Exposed-US] (Strong)
26. "This is such a fun game to play with friends … but having to pay $10 a week for it to be fun!? That's just not fair, like $2 to $5 a month would be much better" — Anonymous222222222222289010, 3★, 2023-03-12, [AS-Exposed-US] (Strong; a stated willingness-to-pay anchor)
27. "$2 to buy ok that's fine. Open the app to find I only have like 6 random packs and everything else is behind a pay wall" — memo5502, 1★, 2026-09-12, [AS-HeadsUp-US] (Strong)
28. "i'm confused why am I already paying for the game as is and then I have to buy the decks inside the game as well?" — 🌼SunFlower, 1★, 2026-09-26, [AS-HeadsUp-US] (Strong)
29. "IF THE GAME DEVELOPERS ARE READING THIS PLEASE FIX THIS OR AT LEAST GIVE US MORE FUN DECKS PAYING $20 for 6 more decks is ridiculous👎" — Eva MICKEY, 3★, 2026-08-17, [AS-HeadsUp-US] (Strong)
30. "This app is not free. You have to pay $1.99 just to download it, then immediately tries to sale [sic] you additional team games packs, it feels misleading" — CalyFlores, 1★, 2026-07-31, [AS-HeadsUp-US] (Strong)
31. "I get the need to make money … A Player limit for non premium users." — mom of 2 cute 1s, 1★, 2023-05-12, [AS-Kahoot-US] (Medium)

### Cited Findings: repetition and content
32. "they don't update the scenes very often, so you'll get LOTS of repeats." — whoopsies!!!, 4★, 2025-09-05, [AS-Picolo-US] (Strong)
33. "I've noticed there are more questions but it's still not enough if you want to play multiple times. Please add many more questions on the free mode." — HadCan, 4★, 2024-06-02, [AS-Exposed-US] (Medium)
34. "I don't want to have to design my own questions it's less fun if you have little players" — rearrangingfurniture, 2★, 2025-08-09, [AS-Exposed-US] (Medium)
35. "the rounds are too short. I would love if there was a button we could hit to extend time" — vbaby swager, 3★, 2026-08-13, [AS-HeadsUp-US] (Medium)

### Cited Findings: Jackbox (Steam)
36. "overpriced" — Tom Pearl, Not Recommended, Jackbox Party Pack 11, 93 helpful (the top negative review), 1.1 hrs, [Steam-JPP11-neg] (Strong)
37. "It's a shame that it's only in English. A step backwards." — Aku, Not Recommended, 2025-10-23, 91 helpful, [Steam-JPP11-neg] (Strong; matters for Underdog's ES/DE/FR plans)
38. "the entire group refused to play Hear Say because no one enjoys listening to their own voice" — The Night's Bringer of Gay, Not Recommended, 2025-10-26, [Steam-JPP11-neg] (Medium)
39. "even with US questions filtered out (which my group always does) half the questions were still US centric." — same reviewer, [Steam-JPP11-neg] (Medium)
40. "the intermission games just don't work with people playing in the same room." — Lionheartwolf, Not Recommended, 2025-11-27 (refunded), [Steam-JPP11-neg] (Medium)
41. "would not buy again, get party pack six, it has quiplash and champ'd up which is mostly all you need." — RaineStorm, Not Recommended, posted "4 February" (year not shown), 14.6 hrs, [Steam-JPP11-neg] (Medium; "we already have Jackbox" shown in a real review)
42. "Cookie Haus doesn't ♥♥♥♥♥♥♥ run" — RaineStorm, same review, [Steam-JPP11-neg] (Medium; device performance on players' phones)

### Cited Findings: the "adult" pack backlash (relevant to Underdog's Spicy mode)
43. "The whole thing is like a 13 year old's version of what a "Naughty Pack" would be like, seriously unfunny, and boring." — JarvisTDP, Not Recommended, 2025-06-21, 64 helpful, [Steam-Naughty-neg] (Strong)
44. "this is like when the cringey teacher tries to be in on the joke" — NicPickle01, Not Recommended, posted "23 March", 73 helpful, [Steam-Naughty-neg] (Strong)
45. "The thing that makes Jackbox games so great is that the maturity of the games depended on those playing. … all of the dirty jokes are funny because they would come from players trying to twist the innocent Jackbox prompts into something dirty." — ToastPresident, Not Recommended, 2024-09-13, 185 helpful, [Steam-Naughty-neg] (Strong)
46. "You can't subvert expectations with "big penis" when the question is already a joke about penises. The magic is gone and nobody is laughing." — gortonanonymous, Not Recommended, 2024-09-22, 115 helpful, refunded, [Steam-Naughty-neg] (Strong)
47. "there's only 3 this time which is very disappointing … "Let Me Finish" is a game I can only imagine is enjoyable if you are extremely intoxicated." — Rick Grimes, Not Recommended, 2024-09-12, 235 helpful (the most helpful negative review), [Steam-Naughty-neg] (Strong)
   - *Attribution caveat for all Steam quotes (Party Pack 11 and Naughty Pack):* in the page text, each reviewer's name is printed *after* their review. I matched each name to the review directly above it. A separate automated read of the Party Pack 11 page paired names with different reviews (for example, it put "Infinite_Twelve" on the 27 Oct review). Review text, dates and helpful counts are exact. Confirm the names by clicking through before publishing them.

### Inferences
- **Billing.** Hatred of weekly billing is the single loudest theme. People also name the price they would accept: "one-off", "no more than £20", "$2 to $5 a month". Underdog's $4.99 one-time price sits inside every one of those anchors. (Strong)
- **Spicy mode.** Quotes 45 and 46 are a direct warning: adult content works when the *players* make it naughty, not when the prompts shout it. Underdog's Spicy question bank should set up the room to be outrageous rather than delivering the punchline itself.
- **Language and region.** Quotes 37 and 39 show that non-US groups punish English-only and US-centric content. This is relevant to the ES/DE/FR question bank.

### Gaps
- I could not reach the steamcommunity pages for older packs (1–10) or Survey Scramble in the time available.
- Party Pack 10's Steam app id redirected to the store home page, so I collected no PP10 reviews.

---

## 4. Horror stories: billing, lost purchases, ruined nights, real fights

### Takeaway
I found horror stories in every category the brief named except family sharing, for which this pass found no new quote:
- surprise weekly charges discovered months later
- purchased decks that never arrived, "right before the party"
- purchases lost across platforms
- crashes on New Year's Eve and at a farewell night
- anonymous-question features that caused real-world fallout

(Strong)

### Cited Findings
48. "Seeing my bank account I thought it was me paying for food using the apple wallet, until I noticed they were the exact same price weekly. The invoices were going to my junk mail" — Wilfytheram, 1★, 2025-03-07, [AS-Picolo-GB] (Strong)
49. "it would only come through on my bank statements as a charge from apple which i had been assuming was my icloud storage" — nellythor, 1★, 2026-07-04, [AS-Picolo-GB] (Strong)
50. "I paid for all the packs a few years ago, went to play with friends a couple days ago, no warning i'd be changed [sic] and why would I if i own the packs" — emmajade2309, 1★, 2026-09-15, [AS-Picolo-GB] (Strong)
51. "I've lost the games I purchased and now I have to spend presumably 240£ A YEAR just for the odd game." — James79310, 1★, 2025-04-15, [AS-Picolo-GB] (Strong)
52. "I have purchased a bundle that cost 12.99 for 10 decks. We didn't get to use it when we had a party. … Apple is denying a refund" — Briannamychell, 1★, 2026-09-05, [AS-HeadsUp-US] (Strong; a ruined party caused by a failed purchase)
53. "charged me and never downloaded the decks. … I'd like my money back since the opportunity to use this has now passed." — llowe0819, 1★, 2026-08-07, [AS-HeadsUp-US] (Strong)
54. "I bought the full pack on a deal then uninstalled eventually and after reinstalling it says no purchase found." — Needs more attention, 1★, 2026-07-29, [AS-HeadsUp-US] (Strong; lost purchase)
55. "Got a notification that this app bought one of the 'packs' today 8/26 and I haven't used this in ages." — kaskaide, 1★, 2026-08-26, [AS-HeadsUp-US] (Medium; the claim is unverified)
56. "the only solution offered was to repurchase the same games again on the new platform." — Bruno Family, 2★, 2025-11-17, [Trustpilot-Jackbox](https://www.trustpilot.com/review/jackboxgames.com) (Medium; purchases don't carry across platforms)
57. "Picture this. NYE the family are buzzing to play a game of psych. … Then half of us get logged out!! … Everyone was in outrage and the night was ruined." — Meallia, 1★, 2023-01-01, [AS-Psych-GB] (Strong)
58. "me and my nearest and dearest reunited after a long time apart … little did we know it was going to crash and ruin our evening. Now this is our lasting memory before we part. Everyone's crying." — Gemmaaaaaa, 1★, 2023-01-13, [AS-Psych-GB] (Strong)
59. "it lets me start a game and everyone joins, but it then crashes and kicks everyone out of the app." — 14MJ✨, 3★, 2023-01-15, [AS-Psych-GB] (Strong)
60. "Today I had my friends download the app and we're gonna play it, but all of us couldn't start a game no matter what.." — jaci west, 3★, 2025-04-01, [AS-Exposed-US] (Strong; everyone installs, then nothing works)
61. "a question came up asking if I was going to break up with my girlfriend and I didn't write that and I couldn't look back to see what we all wrote" — Where the foil, 3★, 2025-07-24, review title "Relationship possibly ruined 🥲", [AS-Exposed-US] (Strong; a game causing a real fight)
62. "some rather rude comments were made about one of them, and nobody happens to know who wrote it, and it has come to where there needs to be a meeting with me and said kids" — Zinnia Peele, 3★, 2026-05-23, [AS-Exposed-US] (Strong; anonymous content leading to school-level fallout)
63. "it felt like it was stalking us bc none of my friends wrote one of the questions that came up" — xxanonymous., 1★, 2023-12-31, [AS-Exposed-US] (Medium)
64. "I've met multiple online predators on this game" — Mc. Migbac, 1★, 2026-11-30, [AS-AmongUs-US] (Medium; public-lobby safety)
65. "It used to be fun but now it's just filled with bots and hackers it's hard to even join a game" — olivia emry, 1★, 2026-11-30, [AS-AmongUs-US] (Strong; many same-day reviews describe a "victory screen" join bug and bots, Nov 2026)
66. "softlocked twice at the final boss of legends of trivia :(" — Orius, Not Recommended, 2025-10-23, [Steam-JPP11-neg] (Medium)

### Inferences
- **What this means for Underdog:**
  1. **Make the purchase visible to the whole room instantly** (host buys → room unlocks), and make "Restore purchase" bulletproof. Lost and undelivered decks before a party are a named pain (quotes 52–54).
  2. **Show the history of who said or answered what** (quotes 61–62). Anonymity without a record caused real fights. Underdog's betting is public, and that is a feature worth saying out loud.
  3. **Reconnect must be rock-solid.** A crash while everyone is in the room is the most emotional 1★ category (quotes 57–59). It is "the night was ruined", not "the app was bad".

### Gaps
- No new family-sharing quote was found in this pass. The first pass already holds one.
- No news coverage of Picolo's subscription complaints turned up. A search for news articles returned only a how-to cancellation page ([awajis.com](https://awajis.com/howto/cancel-picolo-subscription/)), which says deleting the app does not stop the charge.

---

## 5. How people first heard of it, and why they stopped playing

### Takeaway
- **Discovery** is overwhelmingly social: a friend shows it, a friend group asks you to download it, or a TikTok or Facebook challenge.
- **Quitting** has three causes:
  - price changes (subscription switch)
  - repetition
  - reliability breaking at a key moment ("will never rely on this game again")

(Medium. Discovery mentions are fewer than complaints.)

### Cited Findings: discovery
- "When I first saw it on TikTok, I thought it would be a fun game" — V :P !, 2★, 2024-05-20, [AS-Exposed-US] (Medium)
- "I downloaded this game cause I was playing with 2 girls that I knew and they asked me to download this game" — ShadowReppy, 5★, 2023-05-04, [AS-Exposed-US] (Medium)
- "A friend of mine purchased the other game modes" — Will.I.Am.Tall, 3★, 2023-01-17, [AS-Picolo-GB] (Medium)
- "please remove the Facebook challenges which are a pathetic attempt of advertising the scam on social media." — yikeyikeyike, 1★, 2024-03-09, [AS-Picolo-US] (Medium; Picolo markets through in-game social-media challenges)
- "Everyone I show this game to loves!" — cashworth09, 5★, 2021, [AS-Picolo-US] (Weak; older)

### Cited Findings: why they stopped
- **Pricing switch:** "Used to be a great game with a one time payment option of £8 for everything" — Haribo213, 1★, 2024-01-27, [AS-Picolo-GB] (Strong)
- **Uni life ended, then re-download led to surprise billing:** "i used to use this app in my first year of uni and it was brilliant - our go to for pres." — nellythor, 1★, 2026-07-04, [AS-Picolo-GB] (Strong)
- **Reliability:** "This app was my favorite to get the party started but since this incident I feel let down and will never rely on this game again :(" — Meallia, 1★, 2023-01-01, [AS-Psych-GB] (Strong)
- **Toxic public lobbies:** "fun but the players are mean lol. I've never been mocked/called stupid so much in my life." — ilovemorrissey, 3★, 2026-11-29, [AS-AmongUs-US] (Medium)
- **Pack fatigue:** "In pack 10 by the third game I wanted to refund it" — DaBluBerryPie, 2025-10-25, [Steam-JPP11-pos] (Medium)

### Inferences
- **What this means for Underdog:** design for the *re-download moment*. The past fan who returns a year later must find Classic still free and their Premium still owned. Both the Picolo and Heads Up! horror stories start at that moment.
- A shareable 15-second clip of the underdog paying x3 fits how discovery actually happens (TikTok, "a friend showed me").

### Gaps
- I found no YouTube comment quotes; comments were not fetched.
- Gartic Phone and skribbl.io "how found" data came only from editorial summaries (streamers, Discord), not from user quotes. (Weak)

---

## 6. Triggers: the moment someone looks for a party game

### Takeaway
The occasions named in reviews are:
- pre-drinks ("pres"), a Friday night, NYE
- a farewell or reunion night
- Christmas break
- a bus ride or school trip, a youth camp trip
- Covid-era Zoom calls
- "whenever I'm bored", and spare minutes in lines

All are group moments that need something *now*. (Medium)

### Cited Findings
- "I'm always the one suggesting we play on a Friday night." — Kyung 22, 2★, 2025-11-29, [AS-Picolo-US] (Medium)
- "our go to for pres" — nellythor, 2026-07-04, [AS-Picolo-GB] (Medium)
- "NYE the family are buzzing to play a game of psych." — Meallia, 2023-01-01, [AS-Psych-GB] (Strong)
- "me and my nearest and dearest reunited after a long time apart" — Gemmaaaaaa, 2023-01-13, [AS-Psych-GB] (Medium)
- "this is the game I will play when my and my friends get together this Christmas break" — FreddieNotFazbear, 4★, 2023-12-13, [AS-Exposed-US] (Medium)
- "i got this for a bus ride to the city, a school trip." — MKJ279, 2025-01-30, [AS-Exposed-US] (Medium)
- "played when I was 16 with other young teenagers on a youth Christian camp trip" — Ian Bashore, 1★, 2024-01-31, [AS-Exposed-US] (Medium; also an age-rating problem)
- "I love playing this game whenever I'm bored or have nothing to do with friends/families" — vbaby swager, 3★, 2026-08-13, [AS-HeadsUp-US] (Medium)
- "the app was a lifesaver for zoom calls over Covid" — geographerrrr, 2023-10-21, [AS-Psych-GB] (Medium)

### Inferences
- **What this means for Underdog:** the trigger is a room of people *right now*, often drinking. Any setup step (installing an app, reading rules, buying) competes with the moment. Underdog's browser join with no download is a direct answer, and should lead the copy.

### Gaps
- No search data on seasonal peaks (for example Google Trends for "party games app" in December) was collected.

---

## 7. Do people believe these work? Where are they jaded?

### Takeaway
- **Belief in the experience is high.** Even 1★ reviewers say "the game is fun".
- **Trust in the business model is very low.** The words "scam", "cash grab", "rip off" and "money hungry" recur across Picolo, Heads Up! and Exposed.
- **A second jaded group says "I could just Google prompts / make up my own dares".** Card-style apps feel like little value over free text.

(Strong)

### Cited Findings
- "Cash grab" (review title) — memo5502, 1★, 2026-09-12, [AS-HeadsUp-US] (Strong)
- "Scam hella in app purchases just for decks" — Headsuptrash, 1★, 2026-08-16, [AS-HeadsUp-US] (Strong)
- "Money Hungry" (review title) — keieieng, 1★, 2026-08-25, [AS-HeadsUp-US] (Strong)
- "Ripoff. $2 for 5 minutes of games. Do not buy just use a free app" — Jags2003, 1★, 2026-09-11, [AS-HeadsUp-US] (Strong)
- "Might as well just come up with the dares myself tbh" — tindersucks152, 1★, 2024-05-26, [AS-Picolo-GB] (Strong)
- "nothing you can't find on google with a quick "drinking game prompts" search" — Achapman1023, 2★, 2024-02-10, [AS-Picolo-US] (Strong)
- "it is designed to take advantage of you and cost you TONS of money." — Tjzig, 1★, 2025-07-30, [AS-Exposed-US] (Strong)
- "Do not use or download this app unless you want to be charged for a weekly subscription against your knowledge." — Bankingirl18, 1★, 2025-11-07, [AS-Picolo-US] (Strong)
- **Counter-voice (minority):** "If you actually read the print, they explicitly say what they do. It just seems no one checks their charges often… That's your issue." — cashworth09, 5★, 2021-11-14, [AS-Picolo-US] (Weak; older)

### Inferences
- **What this means for Underdog:**
  - "Free trial" is a poisoned phrase in this category. Avoid it.
  - Show the full price on the first screen ("Classic free forever · Party & Spicy: $4.99 once, for the whole room").
  - The "I could Google prompts" objection is answered by mechanics a card list can't copy: the face-off, the betting, and the underdog paying x3. Copy should sell the *game*, not "1,000 questions".

---

## 8. Objections to installing or trying a new party game

### Takeaway
Of the objections in the brief, these turn up in reviews:
- **"It'll be a paywall"** is the strongest.
- **"Everyone needs the app / it breaks when everyone installs."**
- **"Rules confuse new people."**
- **"We already have Jackbox"**, shown as "get party pack six … mostly all you need".
- **"Doesn't work in the same room."**
- **"Runs badly on some phones."**

I found no verbatim quote for "needs a TV or one laptop" or "only one phone gets passed around". (Medium)

### Cited Findings
- **Paywall:** "Open the app to find I only have like 6 random packs and everything else is behind a pay wall" — memo5502, 2026-09-12, [AS-HeadsUp-US] (Strong)
- **Paywall plus pressure to subscribe:** "in order to play the fun versions I had to have a free trial." — Dream Interpretation, 1★, 2025-05-14, [AS-Exposed-US] (Strong)
- **Everyone installs, then it fails:** "I also had friends download the game to see if there app was doing the same thing and it was." — ahebpr, 1★, 2025-04-24, [AS-Exposed-US] (Medium); also jaci west (quote 60) (Strong)
- **Join flow breaks:** "As soon as they joined my game to start playing all our games crashed." — MarianaM2005, 1★, 2023-02-16, [AS-Psych-GB] (Strong)
- **Rules friction:** "brief rules on how piccolo works: for example, when a virus is activated, the game has to be stopped to explain what that means." — LetThat_HurtGo, 4★, 2025-06-24, [AS-Picolo-US] (Strong)
- **We already have Jackbox:** "get party pack six, it has quiplash and champ'd up which is mostly all you need." — RaineStorm, [Steam-JPP11-neg] (Medium)
- **Phones not up to it:** "its still nearly unplayable on a number of devices" (about Cookie Haus) — RunicLibrarian, Not Recommended, 2025-11-29, [Steam-JPP11-neg] (Medium)
- **In-room versus remote:** "works far better over call than in-person" (about Hear Say) — Infinite_Twelve, Recommended, 2025-10-23, [Steam-JPP11-pos] (Medium)
- **Language:** "It only supports English, which feels like a downgrade from Pack 9 or 10. will refund." — GreenCrusader, Not Recommended, posted "23 May", [Steam-JPP11-neg] (Medium)
- **Jackbox's own counter-positioning:** Jackbox's marketing says only one person needs to own the game and players join on their phones. This comes from a search summary of [jackboxgames.com/jackbox-for-game-night](https://www.jackboxgames.com/jackbox-for-game-night). (Medium; the page itself was not opened)
- **Competitors with no download:** Play Friends ("join by scanning a QR code, with no app downloads for your friends") and House Party (shared screen plus phone controllers) both appear in App Store results. This comes from a search summary of [Play Friends](https://apps.apple.com/app/id1547423759) and [House Party](https://apps.apple.com/app/id6470828328). (Weak; these are new direct competitors to Underdog's "no download" claim, and their listings should be checked)

### Inferences
- **What this means for Underdog:**
  - **"No download" is not unique.** Jackbox, Gartic Phone, skribbl.io and small apps like Play Friends already offer it. What is unique is *no TV or laptop as well*: no shared screen. Copy should say "no TV, no download, no subscription" together.
  - **Teach the rules in the first round,** not in a rules screen. Quote from LetThat_HurtGo: the game "has to be stopped to explain".
  - **Test performance on cheap, older phones.** One weak device stalls the whole room.

### Gaps
- No verbatim quote was found for "needs a TV/one laptop" or "only one phone gets passed around". This needs the Reddit threads below or Steam discussions.

---

## 9. Per-competitor summary table

| Competitor | Loves | Hates | How found | Why quit | Price / model (Dec 2026) |
|---|---|---|---|---|---|
| **Jackbox Party Packs** (Steam) | Variety; laughing the whole time; games that work for 2–3 or shy players; asked to "play again immediately" | "overpriced"; English-only (PP11); US-centric questions; buggy drawing game; refunds; Naughty Pack "cringey" | Not captured in reviews (gap); marketing pushes "only one person needs to own it" | Weak packs (PP10); "already have PP6, it's all you need" | One-time $29.99 per pack; Naughty $19.99; Survey Scramble $9.99; iOS PP10 $29.99 (13 ratings) |
| **Heads Up!** | Family laughter; play anywhere, in lines | Paid app *plus* paid decks; decks not delivered; "no purchase found" after reinstall; rounds too short; lag | — | Paywall after paying; decks failed before a party | $1.99 download + deck bundles ($12.99/10 decks; "$20 for 6 more decks" per reviewer) |
| **Picolo** | Go-to drinking game for pres and Friday nights; easy to start | $4.49–$5/week subscription; hidden charges found months later; re-subscribed on re-download; old one-time buyers lost access; repeats; "penalties" confusing | A friend shows it; Facebook challenges | Switch from a one-time £8 price to weekly billing | Free + weekly subscription (£4.49/wk UK, ~$4.49–5/wk US per reviews) |
| **Psych!** | Memories with friends; got groups through Covid on Zoom | Crashes and logouts at key moments (NYE, farewell); kicks everyone after join; ads (aggregator) | — | "will never rely on this game again" | Free + ads; remove-ads IAP (~$2.99 per aggregator, Weak) |
| **Exposed (Most Likely To)** | Bonding; exposing your friend group; bus or school trips | ~$10/week trial renewal; rooms won't start; anonymous questions causing real fights; age-rating mismatch | TikTok; friends asked them to download | Paywall on "fun" modes; app stopped working | Free + ~$10/week subscription (per reviewers) |
| **Among Us** | No ads; social deduction | Bots, hackers, "victory screen" join bug (Nov 2026); toxic public lobbies; predators | — | Bots and bugs making games unplayable | Free (mobile) |
| **Kahoot!** | Fun in school; trivia with friends | Player limit for non-premium users; manual saving | School | Player cap | Free + premium |
| **Gartic Phone / skribbl.io** | Free browser telephone/drawing for up to 30 (editorial) | — (no user quotes captured) | Streamers; Discord Activity | — | Free web; Discord Activity moved to Nitro after Mar 29 2023 (Weak) |

---

## 10. Reddit and forum threads for the owner to open and paste back

The search engine returned **no Reddit threads** for any query, so I cannot give exact thread URLs without guessing, and I won't guess. Below are exact search URLs on Reddit itself, plus two real Steam discussion threads that came up in results:

1. https://www.reddit.com/r/jackboxgames/search/?q=price+worth+it&sort=top : r/jackboxgames threads on price and value
2. https://www.reddit.com/r/jackboxgames/search/?q=friends+won%27t+play&sort=top : "friends won't play" and the social objection
3. https://steamcommunity.com/app/774461/discussions/0/1743353164087814118 : a Steam discussion on Jackbox Party Pack 5 (which pack to buy). The thread came up in search; its content was not read.
4. https://steamcommunity.com/app/434170/discussions/0/1741134331873971029 : a Steam discussion on Jackbox Party Pack 3 (which pack to buy). The thread came up in search; its content was not read.
