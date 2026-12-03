# Underdog: curiosity history and the honest "what changed" story

Researched 2 Dec 2026. Ratings: **Strong** = primary source or peer-reviewed paper read directly; **Medium** = reputable secondary report, or primary source seen only through a search summary; **Weak** = single or low-quality source, or conflicting. Facts are kept separate from interpretation ("Inferences" = what this means for Underdog). Search tools return paraphrased summaries; where I could not open the page itself, the item is marked Medium at most.

---

## Q1. Pari-mutuel betting and Joseph Oller: date, invention, prison, legalisation

### Takeaway
A Catalan-born showman in Paris invented betting where the people betting set the odds, since all stakes go into one pool and the winners share it. He did a short spell in jail for it in 1874, and France then made his system the only legal way to bet on horse racing (law of 2 June 1891). This is the clearest ancestor of Underdog's "the room sets the payout" mechanic. The invention date is disputed: 1865 and 1867 are both in print, and I found no scholarly primary source that settles it.

### Cited Findings
- **Invention date (Weak, conflicting).** The Racing Post says Oller unveiled pool betting on horse racing at the La Marche racecourse on **5 March 1865** (the article prints "La Manche", which is probably a typo). It credits him with bringing the idea "to France (and the world)". — [Racing Post, "Allez France…"](https://www.racingpost.com/news/features/allez-france-the-arc-the-quinte-and-marie-myriam-on-eurovision-aJjYj1e5vOoV/)
  - English Wikipedia says **1867** in Paris, but gives no inline citation, and the article is tagged as needing more citations. — [Wikipedia: Joseph Oller](https://en.wikipedia.org/wiki/Joseph_Oller)
  - Britannica names the inventor "Pierre Oller" and dates the method to about **1870** (seen only in a search summary). — [Britannica](https://britannica.com/print/article/443547)
  - The Computer History Museum says only "the 1860s". — [CHM, "Racetrack Betting Mechanized"](https://computerhistory.org/blog/racetrack-betting-mechanized/)
  - **No source I found supports 1872.** The safest public wording is "in the 1860s" or "around 1865–67".
- **How it worked (Medium).** Oller towed a yellow carriage around the course. Clerks inside handled the tickets, and a board on its roof showed the returns. — [Racing Post](https://www.racingpost.com/news/features/allez-france-the-arc-the-quinte-and-marie-myriam-on-eurovision-aJjYj1e5vOoV/)
- **Prison (Medium).** Two independent sources say **15 days in 1874 for "illegal gambling"**: the Racing Post, and Wikipedia, which adds a fine. — [Racing Post](https://www.racingpost.com/news/features/allez-france-the-arc-the-quinte-and-marie-myriam-on-eurovision-aJjYj1e5vOoV/); [Wikipedia](https://en.wikipedia.org/wiki/Joseph_Oller). A search summary of a University of Auckland totalisator-history PDF gave **18 days**, but I could not decode the PDF to check it. — [Auckland CS history PDF](https://www.cs.auckland.ac.nz/historydisplays/SecondFloor/Totalisators/ToteHistory/BookSummary.pdf). Use "about two weeks" or "15 days (some sources say 18)".
- **Legalisation (Medium-Strong).** The law of **2 June 1891** banned bookmaking in France. It gave the racing and trotting governing bodies, together with the Ministry of Agriculture, the job of running pari-mutuel betting, for "improving horse species and breeding as well as the rural economy". Illegal bookmaking carried up to three years in prison. — [Racing Post](https://www.racingpost.com/news/features/allez-france-the-arc-the-quinte-and-marie-myriam-on-eurovision-aJjYj1e5vOoV/). Wikipedia also says 1891, legalised, fixed-odds banned. — [Wikipedia](https://en.wikipedia.org/wiki/Joseph_Oller)
- **Two firms merged; PMU in 1930 (Medium).** The system was first run by two companies, "Pari mutuel Oller" and "Pari mutuel Chauvin", which later merged. The race companies' legal monopoly has run through the PMU since 1930. — [franco.wiki: Pari mutuel](https://franco.wiki/fr/Pari_mutuel.html); [Autorité de la concurrence](https://autoritedelaconcurrence.fr/en/press-release/online-horserace-betting)
- **The surprising rest of his life (Medium).** Oller co-founded the **Moulin Rouge** in 1889 with Charles Zidler. That claim is cited to moulinrouge.fr. In 1892 he opened the **Olympia** music hall, cited to Kelley Conway, *Chanteuse in the City* (UC Press, 2004). He was born on 10 Feb 1839 in Terrassa, Catalonia, and died in 1922. — [Wikipedia](https://en.wikipedia.org/wiki/Joseph_Oller)
- **Related betting quirk, the favourite–longshot bias (Medium).** A study of about 6 million US horse races found that returns on winning bets fall steeply as the odds lengthen. In other words, bettors over-back longshots. — [The Week / Slate, "Are underdogs overrated?" (updated 8 Jan 2015)](https://theweek.com/articles/494209/are-underdogs-overrated)

### Inferences (What this means for Underdog)
- Strongest hook (5/5): **"The man who invented betting where the crowd sets the odds went to jail for it, then co-founded the Moulin Rouge."** Every part of it is checkable apart from the exact year. Write "1860s Paris" rather than a specific year.
- Underdog's rule (back the winner when a third of the room or fewer did, and the payout is x3) is a simplified pari-mutuel: rarity sets the reward. It is honest to say it is "inspired by" Oller's idea. Do not call it pari-mutuel betting. No money changes hands, and the wording should stay clearly away from gambling.
- The favourite–longshot bias suggests players will over-back the underdog, which is fun. Watch in playtests whether the x3 payout makes "always back the underdog" the dominant strategy.

### Gaps
- I found no French scholarly or archival source (for example Légifrance for the 1891 law text, or a PMU history) that confirms 1865 versus 1867. Britannica's "Pierre"/1870 entry is unexplained.
- The 18-day figure in the Auckland PDF is unverified.

---

## Q2. Underdog psychology: exact findings

### Takeaway
People back underdogs because they read the disadvantage as **extra effort** and as a matter of **fairness**. If the "underdog" turns out to have more money or resources, the support disappears. **Correction to the brief:** the often-quoted "81% backed the underdog" figure is **not** from Vandello et al. (2007). It comes from Frazier & Snyder (1991). Brands with underdog stories gained choice share (71% in one chocolate study).

### Cited Findings
- **Vandello, Goldschmied & Richards (2007), "The Appeal of the Underdog", *Personality and Social Psychology Bulletin* 33(12), 1603–1616, DOI 10.1177/0146167207307488 (Strong, from the abstract).**
  - Studies 1–2: framing a competitor as the underdog raised support for it, both in Olympic matches and in the Israeli–Palestinian conflict.
  - Study 3: participants credited underdog teams with **more effort**, and that perceived effort explained (mediated) why they liked them.
  - Study 4: a team with a low chance of winning was called an underdog *unless it had more resources than its opponent*. Low expectations alone do not create support; the win also has to feel deserved. — [USF Digital Commons abstract](https://digitalcommons.usf.edu/psy_facpub/2280/)
  - Israel–Palestine design: everyone read the same essay, but the accompanying map showed either Palestine or Israel as the smaller territory. Participants "consistently favored the underdog to win". The authors propose that underdogs "arouse people's sense of fairness and justice". — [ScienceDaily, Dec 2007](https://sciencedaily.com/releases/2007/12/071219155445.htm)
  - **Percentages:** a 2018 review reports that **68%** of an American sample said they would root for the underdog in a forced-choice question, citing Vandello et al. 2007. — [Goldschmied, Galily & Keith 2018, *Frontiers in Psychology* 9:2246](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02246/full) (Medium). In a 2010 Slate piece summarised by The Week, Vandello estimated that "between two-thirds and three-quarters" of people are prone to the underdog effect. — [The Week](https://theweek.com/articles/494209/are-underdogs-overrated) (Medium)
  - A search summary said the Olympic study used Sweden as the favourite, Belgium in the middle, and Slovenia as the underdog, and that 75% preferred the team with fewer medals. **I could not verify either detail (Weak).**
- **The 81% figure belongs to Frazier & Snyder (1991, Bowling Green State University) (Medium).** About 100 college students heard about a best-of-seven series; **81% chose the underdog**. When told that the underdog had won the first three games, **about half switched to the favourite**. — [The Week / Slate](https://theweek.com/articles/494209/are-underdogs-overrated)
- **Labelling raises believed chances (Goldschmied) (Medium).** In a fake rugby preview where the weaker side had a 30% chance, students estimated 41%. When the article explicitly called the side "the underdog", the estimate rose to **44%**. Similar results came from tests with mayoral candidates and businesses. — [The Week / Slate](https://theweek.com/articles/494209/are-underdogs-overrated). The 2004 election finding: two-thirds of voters called their own preferred candidate the "underdog". — same source
- **Goldschmied & Vandello (2009) (Weak).** It is cited as extending underdog support to politics and business ("rival politician or business company"). I found no figures. — [Frontiers 2018](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02246/full). The BPS article instead cites Goldschmied & Vandello (**2012**), "The future is bright", *Basic and Applied Social Psychology* 34, 34–43: underdog success stories may "influence probability estimates for future underdog success". — [The Psychologist (BPS), C. O'Keeffe, 2 Sep 2019](https://bps.org.uk/psychologist/underdog-effect)
- **Kim, Allison, Eylon, Goethals, Markus, Hindle & McGuire (2008), "Rooting for (and then abandoning) the underdog", *Journal of Applied Social Psychology* 38(10), 2550–2573 (Medium).** In an animated-shapes study, participants liked most "a struggling ball" that was bumped "intentionally" by a mighty ball. — [Frontiers 2018](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02246/full). People rooted for the underdog only when self-relevance and consequences were low; when stakes were high they abandoned it (Scott Allison calls this the "Wal-Mart effect"). — [scite/scilit listing](https://www.scilit.net/publications/bc4d88d474d77e1e9c5b9207dcca281d); [The Week](https://theweek.com/articles/494209/are-underdogs-overrated). I found no percentages.
- **Paharia, Keinan, Avery & Schor (2011), "The Underdog Effect: The Marketing of Disadvantage and Determination through Brand Biography", *Journal of Consumer Research* 37(5), 775–790 (Strong/Medium).**
  - An underdog biography has two parts: "a disadvantaged position versus an adversary and passion and determination to beat the odds".
  - **Four experiments.** When participants chose a chocolate bar as payment for taking part, they **picked the underdog brand 71% of the time**. — [EurekAlert press release, 20 Jul 2010](https://www.eurekalert.org/news-releases/731756)
  - Underdog biographies raised purchase intention, real choice and loyalty. The effect was stronger for people who see themselves as underdogs, when buying for oneself rather than for others, and in cultures with underdog national myths. The US showed a stronger effect than Singapore. — [IDEAS/RePEc abstract](https://ideas.repec.org/a/oup/jconrs/doi10.1086-656219.html)
  - More than 2,000 consumers took part across lab and online studies. Examples: Avis's "we're number 2" and Nantucket Nectars' "with only a blender and a dream". Keinan: "consumers identify with the disadvantaged position of the underdog". — [HBS Working Knowledge, 13 Sep 2010](https://www.library.hbs.edu/working-knowledge/the-consumer-appeal-of-underdog-branding)

### Inferences (What this means for Underdog)
- The game's core mechanic matches a robust finding: most people *want* to back the underdog. The x3 payout turns that urge into a reward. Kim et al. warn that people abandon underdogs when the stakes feel real, which is exactly the tension Underdog exploits: "Do you back your heart or your head?"
- Copy hook (4/5): "About two-thirds of people root for the underdog (Vandello, 2007). Underdog pays you for it." Do **not** say "81% (Vandello)". The 81% belongs to Frazier & Snyder (1991).
- Hook (4/5): "Half of underdog fans switch sides once the underdog starts winning." This maps to live in-round betting moments.
- Marketing: a one-time $4.99 indie game going against weekly-subscription party apps is itself an honest underdog brand biography (Paharia: disadvantage plus determination). It only works if the story is true and not overplayed. Keinan warns that the credibility collapses when it isn't.

### Gaps
- I could not open the full Vandello PDF (blocked), so the per-study Ns and percentages are unverified. The same applies to the full Kim 2008 and Goldschmied & Vandello 2009 papers.

---

## Q3. Old ways people "made the night fun": hooks and ratings

### Takeaway
The best historical hooks are the **White's Club betting book**, in which 18th-century London gentlemen bet on anything (including whether a man who collapsed was dead), and **Snapdragon**, a Victorian Christmas game of grabbing raisins out of flaming brandy. The Newlywed Game (1966) is the cleanest ancestor of "how well do you know your friends".

### Cited Findings
- **White's betting book (Medium).** It covers **1743–1878**. An early entry bets on how long the Duchess of Marlborough would live. A 1753 entry reads "Sir George Saville is not chose in ye next Parliament for Yorkshire". In 1750 Horace Walpole recounted that a man collapsed at White's door, was carried in, and the club immediately bet on whether he was dead. An 1815 entry: "Mr Butler bets Sir George Talbot 20 guineas to one that [Napoleon] is not in the room at White's … within two years". White's was founded in 1693 as a hot-chocolate shop. — [*History of White's* (1892), Internet Archive full text](https://archive.org/stream/historyofwhits01bouruoft/historyofwhits01bouruoft_djvu.txt); [John Ashton, *History of Gambling in England*, Project Gutenberg](https://gutenberg.org/cache/epub/48223/pg48223-images.html); [Wikipedia: White's](https://en.wikipedia.org/wiki/White%27s). These come through a search summary; the primary texts are linked for verification.
- **Snapdragon (Medium).** Brandy was warmed in a shallow bowl, raisins were added, the brandy was lit, and players snatched raisins and put them out by closing their mouths on them. Burns were common. Descriptions appear in Johnson's 1755 dictionary. Michael Faraday's *Chemical History of a Candle* (1860) suggested the raisins act like miniature wicks. It was entrenched as a Christmas Eve parlour game by the mid-19th century. — [Wikipedia: Snap-dragon](https://en.wikipedia.org/wiki/Snap-dragon_(game)); [Atlas Obscura](https://www.atlasobscura.com/articles/what-is-snapdragon); [Britannica "One Good Fact", 23 Dec 2022](https://www.britannica.com/one-good-fact/why-did-kids-grab-flaming-raisins-at-christmas)
- **The Newlywed Game (Strong/Medium).** It premiered on **ABC on 11 July 1966** (daytime), was created by Nick Nicholson and E. Roger Muir, produced by Chuck Barris, and hosted by Bob Eubanks. — [Wikipedia](https://en.wikipedia.org/wiki/The_Newlywed_Game). One account says that on premiere night CBS and NBC pre-empted programming for a Robert McNamara address while ABC stayed on air, which helped ratings (Weak; single source in a search summary).
- **Heads Up! (Medium).** It is a Warner Bros./Telepictures app based on a card game Ellen DeGeneres played on her show, with a © 2013 listing. In December 2014 Apple announced that Heads Up! ($0.99) **beat Minecraft as the most-downloaded paid iPhone app of 2014**. — [LA Times via inkl](https://www.inkl.com/news/heads-up-beats-minecraft-as-top-paid-iphone-app-in-2014); [App Store listing](https://apps.apple.com/us/app/-/id623592465). AppGoblin estimates about 18.4M installs (third-party estimate, Weak). — [AppGoblin](https://appgoblin.info/apps/623592465)

### Hook ratings (honest + surprising + on-brand for a betting party game)
| Hook | Rating | Why |
|---|---|---|
| Oller jailed, then Moulin Rouge | 5/5 | True, surprising, directly about crowd-set odds |
| White's Club: gentlemen bet whether a collapsed man was dead | 5/5 | Betting among friends on anything; primary text exists |
| Snapdragon: flaming-brandy raisins | 4/5 | Vivid "Victorians partied harder" angle, not betting |
| Newlywed Game 1966 | 3/5 | Good lineage for "know your friends", but less surprising |
| Heads Up! beat Minecraft (2014) | 3/5 | Proves phone party games can top the charts; a $0.99 one-time price, like Underdog |
| Charades / Blind Man's Buff / Moriarty / truth or dare / Super Bowl squares / office pools | not researched | See Gaps |

### Inferences (What this means for Underdog)
- "People have always bet with friends on silly things. White's Club kept a book of it for 135 years." This is a strong, gambling-free framing: the bets are bragging rights, not money.
- Heads Up!'s 2014 win as a **$0.99 one-time paid app** is a precedent that a one-time paid party game can win big, and supports Underdog's pricing story.

### Gaps
- Not researched (call budget): "Are You There, Moriarty?", Blind Man's Buff, the history of charades and truth or dare, Super Bowl squares and office-pool origins. Heads Up!'s exact launch date (May 2013 per AppGoblin only) and its first-year sales are unconfirmed.

---

## Q4. Viral moments: new specifics

### Takeaway
Every hit spread because **watching it was itself entertaining** (streamers, TV, classrooms). Jackbox and Gartic were built for audiences; Kahoot rode teachers during remote learning.

### Cited Findings
- **Jackbox (Medium, company-reported).** The CEO told CNN Business the player base was close to doubling to **200 million in 2020, from 100 million in 2019**, and that **110 million** people played in the first three months of quarantine. Quiplash was its first game with an audience feature. A Twitch "Jackbox Audience Kit" extension lets viewers play inside the stream. A PC Gamer headline quotes the company: "We went from a gamer name to a household name". — [DualShockers summarising Bloomberg](https://www.dualshockers.com/jackbox-games-200-million-players-bloomberg-report/); [Bloomberg, 20 Oct 2020](https://www.bloomberg.com/news/articles/2020-10-20/jackbox-games-benefits-from-retro-style-party-games-in-pandemic); [PC Gamer](https://www.pcgamer.com/games/the-pandemic-was-transformative-for-jackbox-we-went-from-a-gamer-name-to-a-household-name/); [Jackbox 2020 Year in Review](https://www.jackboxgames.com/jackbox-games-2020-year-in-review)
- **Among Us (Strong/Medium).** Alexandria Ocasio-Cortez's get-out-the-vote Among Us stream on **20 Oct 2020** (with Ilhan Omar, Pokimane and others) peaked at **~435,000–439,000 concurrent viewers**. Rod Breslau ranked it the third most-watched individual Twitch broadcast at the time; only the Ninja + Drake Fortnite stream (600k+) was larger. TwitchTracker gives about 420k peak and about 325k average over about 3.5 hours. — [TechCrunch, 21 Oct 2020](https://techcrunch.com/2020/10/21/aocs-among-us-stream-topped-435000-concurrent-viewers/); [Tubefilter](https://www.tubefilter.com/2020/10/21/aoc-twitch-account-among-us/); [PC Gamer](https://pcgamer.com/over-400000-people-tuned-in-to-watch-alexandria-ocasio-cortez-play-among-us-yesterday)
- **Gartic Phone (Medium).** Developed by Onrizon (Brazil). Streams Charts gives a release date of 2 Oct 2020, while Know Your Meme says Dec 2020. Its all-time Twitch peak was **252.5K concurrent viewers on 4 Jun 2021**. A Twitch Rivals Gartic Phone event peaked at 53K, led by juansguarnizo at 37.5K. — [Streams Charts](https://streamscharts.com/games/gartic-phone); [Streams Charts: Twitch Rivals](https://streamscharts.com/news/twitch-rivals-x-party-games); [Know Your Meme](https://knowyourmeme.com/editorials/guides/what-is-gartic-phone-and-why-do-streamers-love-it-the-multiplayer-drawing-game-explained)
- **Kahoot! (Strong, company reports).**
  - It had **5 billion cumulative participating players** since its 2013 launch, with 1.5 billion in 2020 alone. — [Kahoot blog, 5 Jan 2021](https://kahoot.com/blog/2021/01/05/kahoot-5-billion-players-year-record-high-growth/)
  - In 2020 it had more than 24M active accounts (+57% YoY) and invoiced revenue of $45.3M versus $13.0M in 2019 (+247%). — [Kahoot Q4 2020](https://kahoot.com/blog/2021/02/10/an-update-from-ceo-eilert-hanoa-kahoot-reports-q4-2020-results-delivering-a-year-of-record-high-growth/)
  - Remote use rose 5x by May 2020, and the free premium offer for educators drew more than 100,000 sign-ups a day at peak. — [Kahoot, 2 Jul 2020](https://kahoot.com/blog/2020/07/02/kahoot-delivers-record-growth-global-shift-remote-learning/)
- **Heads Up!** — see Q3 (the top paid iPhone app of 2014).

### Inferences (What this means for Underdog)
- Underdog's "everyone else secretly bets" mechanic is an **audience mechanic**, the same thing Quiplash pioneered. A stream or TikTok viewer could "bet along" in their head. The reveal moment ("only 2 of 9 backed her: x3!") is the clip.
- Kahoot's pattern of one host and everyone joining on their own phone matches Underdog's one-host-buys-for-the-room model.

### Gaps
- I did not find new We're Not Really Strangers numbers beyond the owner's existing ~3M TikTok figure. There are no Sensor Tower Among Us download figures, and no Gartic Phone player counts (only viewers).

---

## Q5. Time with friends (American Time Use Survey)

### Takeaway
Americans' daily time with friends fell from **60 to 34 minutes between 2003 and 2019**, and to 20 minutes in 2020. The steepest fall was among 15–24-year-olds. Time spent at parties roughly halved between 2003 and 2024.

### Cited Findings
- **Kannan & Veazie (2023), *SSM – Population Health* 21:101331, DOI 10.1016/j.ssmph.2022.101331 (Strong, read directly).**
  - Time with friends "decreased overall from **60-min/day in 2003 to 34-min/day in 2019** and continued to decrease to **20-min/day in 2020**."
  - Ages 15–24 had the highest friend time (2003–2019 average 115 min/day) and the steepest decline: a linear-trend slope of **−62 min/day** over 2003–2019. In the authors' words, social engagement with friends "plummeted".
  - The paper uses 15–24 and 25–34 age bands, not 15–29. ATUS collection paused for 52 days in 2020, so treat the 2020 figures with caution. — [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC9811250)
- **US Surgeon General advisory (May 2023), "Our Epidemic of Loneliness and Isolation" (Medium; seen through news coverage).** It reports a **70% drop in time with friends among 15–24-year-olds** and about 20 min/day with friends in 2020, down from 60 min/day nearly two decades earlier. It compares the mortality risk of disconnection to smoking up to 15 cigarettes a day. — [NPR, 2 May 2023](https://www.npr.org/2023/05/02/1173418268/loneliness-connection-mental-health-dementia-surgeon-generalamerica.html); [CBS News](https://www.cbsnews.com/news/loneliness-surgeon-general-epidemic-Covid/)
- **2024 ATUS, reported by Axios (Weak/Medium; page blocked, seen only in a search snippet).** Average daily time socialising fell from 45 to 35 minutes over two decades. Among 15–24-year-olds, time "with others" fell from about an hour a day to 35 minutes. — [Axios, 5 Jul 2026](https://www.axios.com/2026/07/05/americans-socializing-decline)
- **Parties (Medium; secondary quotes of Derek Thompson).** "Between 2003 and 2024, the amount of time that Americans spent attending or hosting a social event declined by 50 percent." One republished excerpt says that 15–24-year-olds "spent 70 percent less time attending or hosting parties in 2024 than in 2003". — [Andrew Yang blog, "The Death of Partying"](https://blog.andrewyang.com/p/the-death-of-partying); [Minot Voice reprint](https://www.theminotvoice.com/minot-news/the-death-of-partying-in-the-u-s-a-and-why-it-matters-33135/). The same piece reportedly also gives a ">35%" figure for under-25s, which is unreconciled.
- **Thompson on NPR (Medium).** Face-to-face socialising is down about 30% for adults over 20 years and "almost 50%" (just over 45%) for teens, per ATUS. — [WUSF/NPR, 19 Feb 2024](https://www.wusf.org/2024-02-19/americans-dont-socialize-face-to-face-as-much-as-they-used-to). His Atlantic piece, "The Anti-Social Century" (Feb 2025), calls self-imposed solitude possibly "the most important social fact of the 21st century in America". The Atlantic itself was not fetchable.
- **Counterpoint (Medium).** A Washington University *Common Reader* essay disputes the "death of partying" framing. — [The Common Reader](https://commonreader.wustl.edu/?p=66772)

### Inferences (What this means for Underdog)
- The honest story is "We didn't stop liking each other. We just get together less, and when we do, the night needs a reason." Underdog gives the reason.
- Avoid "70%" unless the measure is named: the 70% is the Surgeon General's figure for time with friends, and separately Thompson's figure for party time. The two are different measures.

### Gaps
- I did not reach the BLS ATUS tables directly. The 2003→2024 minutes for ages 15–24 (time with friends specifically) still need checking at https://www.bls.gov/tus/.

---

## Q6. Friendship and loneliness data

### Takeaway
Close-friend networks have shrunk: Americans with **no close friends rose from 3% in 1990 to 12% in 2021**. Young US men are unusually lonely by international standards (25% lonely "a lot of yesterday"). UK 16–29-year-olds are about twice as likely as over-70s to be often or always lonely.

### Cited Findings
- **Survey Center on American Life, "The State of American Friendship" (Strong).** Survey of N=2,019, fielded 14–23 May 2021, published 8 Jun 2021.
  - No close friends: **3% (1990) → 12% (2021)**.
  - Ten or more close friends: **33% → 13%**.
  - 16% go to a friend first with a personal problem. In 1990, 45% of young men turned to friends first.
  - In the past week, 30% of men versus 48% of women shared personal feelings with a friend. — [americansurveycenter.org](https://www.americansurveycenter.org/research/the-state-of-american-friendship-change-challenges-and-loss/)
- **Pew Research Center, 12 Oct 2023 (Strong).** N=5,057, fielded 17–23 Jul 2023. 8% have no close friends, 53% have 1–4, and 38% have 5 or more. Only **32% of under-30s** have 5+ close friends, versus about half of those 65+. — [Pew](https://www.pewresearch.org/short-reads/2023/10/12/what-does-friendship-look-like-in-america/)
- **Gallup, May 2025 (Strong/Medium).** In aggregated 2023–2024 data, **25% of US men aged 15–34** felt lonely "a lot of the day yesterday", versus an 18% national average and 18% for young women. The OECD median for young men is 15%. — [Gallup](https://news.gallup.com/poll/690788/younger-men-among-loneliest-west.aspx)
- **Cigna, "Loneliness in America 2025" (Medium).** **57%** of US adults are lonely (more than 7,500 adults surveyed 29 May–14 Jun 2024). A secondary summary gives Gen Z 67% and Millennials 65% (not verified in the PDF). — [Cigna newsroom](https://newsroom.thecignagroup.com/loneliness-in-america); [Report PDF](https://filecache.mediaroom.com/mr5mr_thecignagroup/183661/2025-loneliness-in-america-report-the-cigna-group.pdf). An earlier 2021 Cigna/Morning Consult figure: 79% of 18–24-year-olds versus 41% of those 66+ reported loneliness. — [Cigna newsroom](https://newsroom.cigna.com/loneliness-epidemic-persists-post-pandemic-look)
- **UK (ONS data; Medium).** ONS Opinions and Lifestyle Survey, Nov 2022–Feb 2023: **9.7% of 16–29-year-olds** were often or always lonely, versus 3.7% of over-70s and a 7.08% average across all ages. — [Campaign to End Loneliness](https://www.campaigntoendloneliness.org/press-release/younger-brits-report-higher-levels-of-loneliness/). In January 2025, 7% of all adults were often or always lonely. — [ONS](https://www.ons.gov.uk/peoplepopulationandcommunity/wellbeing/bulletins/publicopinionsandsocialtrendsgreatbritain/january2025)

### Inferences (What this means for Underdog)
- Under-30s have the smallest friend circles (Pew), and young men are notably lonely (Gallup). A game that gives a group of friends a structured, low-stakes reason to talk, tease and cheer fits that audience. Do **not** market Underdog as a loneliness cure; that would be dishonest and preachy. Frame it as "the excuse to get everyone round".

### Gaps
- I did not retrieve the Survey Center 2023/2024 updates or a 2024 ONS age breakdown for 16–29s.

---

## Q7. Phones at hangouts

### Takeaway
Nearly everyone uses their phone at gatherings (**98% of young adults**, Pew 2014). Most people think it hurts the conversation. A field experiment shows phones on the table reduce enjoyment.

### Cited Findings
- **Pew, "Americans' Views on Mobile Etiquette" (26 Aug 2015; fielded 30 May–30 Jun 2014, N=3,217) (Strong).**
  - **89%** of cellphone owners used their phone during the most recent social gathering they attended; **98% of young adults** did.
  - **82%** of adults say phone use at gatherings frequently or occasionally hurts the conversation.
  - 78% used it for at least one "group-contributing" reason (for example sharing a photo), and 30% to retreat from the group. — [Pew, ch. 4](https://www.pewresearch.org/internet/2015/08/26/chapter-4-phone-use-in-social-gatherings/)
- **Dwyer, Kushlev & Dunn (2018), *Journal of Experimental Social Psychology* 78:233–239 (Medium-Strong).** About 300 people in a restaurant field experiment were randomly assigned to keep phones on the table or put them away. Those with phones out felt more distracted and enjoyed the meal less, a "modest" effect. An experience-sampling study replicated it. — [UBC Psychology](https://psych.ubc.ca/?p=15523); [ScienceDaily, 26 Feb 2018](https://www.sciencedaily.com/releases/2018/02/180226122506.htm)
- **Roberts & David (2016), *Computers in Human Behavior* 54:134–141 (Medium).** A survey of 453 US adults: 46.3% reported being phubbed by a partner and 22.6% said it caused conflict. — [Baylor news](https://news.web.baylor.edu/news/story/2015/baylor-study-cellphones-can-damage-romantic-relationships-lead-depression)
- **Phone-free events (Medium/Weak).** A 2025 YouGov survey found 47% of under-30s are trying to reduce screen time, versus 32% of older Americans. — [Axios, 24 Apr 2026](https://www.axios.com/2026/04/24/phone-free-spaces-digital-detox-retreats-gen-z). Eventbrite reports phone-free events grew 567% from 2024 to 2025 (aggregator, unverified). — [Good News Network](https://goodnewsnetwork.org/phone-free-events-grew-567-globally-led-by-the-generations-responsible-for-smartphone-adoption). The Offline Club (London; founded in Amsterdam in 2024) charges £9.50, and more than 2,000 people attended in its first months. Ofcom data puts 25–34-year-olds at about 4h03m a day on smartphones. — [Fortune, 20 Feb 2025](https://fortune.com/europe/2025/02/20/londoners-pay-for-chance-to-switch-off-their-phones-connect-with-real-world-gen-z-digital-detox/)

### Inferences (What this means for Underdog)
- Pew's split between group-contributing and retreating use is the key design insight. Phones aren't the villain: phones that pull people *away* are. Underdog uses the phone in the group-contributing way. Everyone is on their phone *for the same moment*, then looks up at the two players. Proposed line: "The one time phones at the party are the point."
- Keep in-app screens brief so eyes return to the room. This is consistent with Dwyer et al.

### Gaps
- I found no post-2020 survey on "share of young adults who say friends are on phones during hangouts". Pew 2014 is dated.

---

## Q8. Going out less / staying in

### Takeaway
UK nightclubs fell by about a third since 2020, and cost is the main reason young people give. US young adults drink less. Socialising has moved home: the house party and game night.

### Cited Findings
- **NTIA nightclub count (Medium).** UK nightclubs: **1,240 (Mar 2020) → 835 (Nov 2024)**, a fall of 32.7%. An earlier count gave 396 closures between Mar 2020 and Dec 2023. — [Rolling Stone UK](https://www.rollingstone.co.uk/music/31-per-cent-of-uk-nightclubs-closed-since-covid-new-statistics-reveal-36788/); [Morning Advertiser, 14 Feb 2024](https://morningadvertiser.co.uk/Article/2024/02/14/number-of-nightclub-closures-since-march-2020); [Time Out](https://www.timeout.com/uk/news/the-uk-has-already-lost-65-nightclubs-so-far-in-2024-092624). Time Out cites a different series (1,700 in 2023 to 787 in 2024), which is inconsistent and should not be used.
- **NTIA/Obsurvant survey of 2,001 UK 18–30-year-olds (reported 18 Feb 2025) (Medium).** **68%** say the economic climate makes them go out much less, 61% go out less than a year ago, and 53% spend less. NTIA CEO Michael Kill: "young people are being priced out of nightlife". — [Dazed](https://www.dazeddigital.com/life-culture/article/66137/1/young-people-are-being-priced-out-of-nightlife-study-says)
- **Gallup on drinking (Strong).** The share of 18–34-year-olds who drink fell from **72% (2001–03) to 62% (2021–23)**. — [Gallup, Aug 2023](https://news.gallup.com/poll/509690/young-adults-drinking-less-prior-decades.aspx). A later reading of **50% in 2025** comes from a search summary of NPR/Gallup coverage (Medium). — [NPR, 13 Aug 2025](https://www.npr.org/2025/08/13/nx-s1-5501668/americans-drinking-alcohol-study-gallup). A contrary signal: IWSR reports the share of Gen Z who drank alcohol in the past six months rose from 66% to 73% (via Time Out, 2025). — [Time Out](https://www.timeout.com/london/news/are-gen-z-actually-bad-at-partying-090325)

### Inferences (What this means for Underdog)
- The home hangout is where Underdog lives. It needs no venue, no ticket, and no drinking; it works sober. That last point matters because party apps like Picolo are drinking games, and a non-drinking game fits a cohort that drinks less.
- The honest version of the "what changed" story is **cost, not apathy**. Young people quoted below say they still party, just at home.

### Gaps
- I found no data on the growth of board-game cafés or home game nights.

---

## Q9. Party apps moving to subscriptions; subscription fatigue

### Takeaway
The leading drinking-game app, Picolo, now uses a **free-trial-into-weekly-subscription** paywall. Young people churn subscriptions more than others, and the average American spends about $90–111 a month on subscriptions.

### Cited Findings
- **Picolo (Medium).** The App Store lists the subscription options as "1-week with 3-day trial, 1-month, 1-year", with in-app prices including $4.49, $7.99 and $8.99. The weekly price is unconfirmed. ScreensDesign describes a paywall built around a 3-day trial that converts to a weekly subscription. — [App Store: Picolo](https://apps.apple.com/app/id1001473964); [ScreensDesign](https://screensdesign.com/apps/picolo-party-game/). A claim of "$10/week" and user anger at a switch from one-time to weekly pricing comes from a dubious aggregator (Weak; do not use).
- **Heads Up! contrast (Medium).** It sold at $0.99 one-time when it was the top paid app of 2014. — [inkl/LA Times](https://www.inkl.com/news/heads-up-beats-minecraft-as-top-paid-iphone-app-in-2014)
- **CNET subscription survey (Medium).** 2024: an average of **$91/month**, and **48%** had forgotten to cancel a free trial. — [9to5Mac, 18 Oct 2024](https://9to5mac.com/2024/10/18/half-of-americans-have-forgotten-to-cancel-a-trial-subscription/). A 2026 update reports $111/month (+23%) and about $252/yr wasted, via a local TV report. — [WFSB, 16 Jul 2026](https://www.wfsb.com/2026/07/16/average-american-now-spending-111-month-subscriptions-study-finds/)
- **Deloitte Digital Media Trends 2025 (Medium).** N=3,595, age 14+, fielded Oct 2024.
  - 39% cancelled a paid streaming (SVOD) service in the last six months.
  - Within six months, 24% churned and came back; that rises to **40% for Gen Z** and 35% for Millennials.
  - Consumers report "fatigue" with managing multiple subscriptions. — [Deloitte 2025](https://www.deloitte.com/us/en/insights/industry/technology/digital-media-trends-consumption-habits-survey/2025.html)

### Inferences (What this means for Underdog)
- Underdog's "one host pays $4.99 once for the whole room; no subscription" is a concrete, provable contrast to trial-into-weekly paywalls, and it addresses a known pain point (48% forget to cancel trials). Proposed copy: "No trial trap. No weekly fee. One person pays once; everyone plays."
- Keep claims about competitors factual and checkable (for example "many party apps use weekly subscriptions"). Do not name a competitor's price without a dated screenshot.

### Gaps
- I did not verify Picolo's exact weekly price or the date it switched from one-time purchases. There is no hard evidence on Heads Up! deck pricing changes, and no young-adult-specific subscription-fatigue figure beyond Deloitte's churn data.

---

## Q10. Language bank: verbatim quotes from real young adults

### Takeaway
I captured 15 verbatim quotes from 8 named young people. The recurring language: "priced out", "the day is over, I'm home", "tired of it", "addiction to my phone", and the house as the party.

### Cited Findings
1. "I actually cannot afford to be a party girl right now." (Hannah Wilder, 20, London) — [Time Out London, 2025](https://www.timeout.com/london/news/are-gen-z-actually-bad-at-partying-090325)
2. "you have to work at least 20 hours [a week] to barely get enough for the cost of living in London." (Hannah Wilder, 20) — same
3. "We don't have the money and we don't have the time." ("Rosa", 22, name changed) — same
4. "My main setting for a party is a house." (Alice, 25) — same
5. "We will often stay up to five or six in the morning drinking, just chatting shit." (Alice, 25) — same
6. "Who is the person defining what fun means? Fun means something different for so many different people." ("Cora", 25, name changed) — same
7. "I think it's fun to go out and have a really good time that I actually remember." ("Cora", 25) — same
8. "I'm in my prime and I'm in my pyjamas." (Jane Cowan, *Irish Examiner* columnist, a student; age not stated) — [RTÉ, 9 Jan 2026](https://www.rte.ie/lifestyle/living/2026/0109/1552322-gen-z-skipping-nightlife-im-in-my-prime-and-im-in-my-pyjamas)
9. "If I'm done with college for the day, the day is over, I'm home, I'm like, tucked into bed." (Jane Cowan) — same
10. "I need to stop living like I'm an 87-year-old woman." (Jane Cowan) — same
11. "I think social media has gotten to us." (Jane Cowan) — same
12. "We are the technology generation, but we're tired of it. We want to reconnect with the real world." (Bianca Bolum, 25, Offline Club attendee) — [Fortune, 20 Feb 2025](https://fortune.com/europe/2025/02/20/londoners-pay-for-chance-to-switch-off-their-phones-connect-with-real-world-gen-z-digital-detox/)
13. "I don't realise the addiction and then too often I feel the urge to look at my phone and scroll." (Harry Stead, 25) — same
14. "A lot of people are realising that just getting away from your phone for a few hours can be super beneficial." (Ben Hounsell, 23, organiser) — same
15. "I'm bad at switching off. I have a proper addiction to my phone." (Lois Shafier, 35; just outside the core age range) — same

### Inferences (What this means for Underdog)
- Their language frames the problem as **money and time, not lack of desire** ("cannot afford", "don't have the money and we don't have the time"). Fun is still wanted, but cheaply and at home. Underdog fits that: free Classic mode, a single $4.99 that the host buys once for everyone, played on the sofa.
- "Tired of it" refers to phones, not to friends. Underdog should feel like a reason to look *up*.

### Gaps
- I could not access the Atlantic (Thompson) or Guardian pieces, so their quotes from young people are missing. A Telegraph quote, "I feel like we're definitely being priced out of fun", appeared only in a search snippet and is unverified, so it is excluded from the list.
