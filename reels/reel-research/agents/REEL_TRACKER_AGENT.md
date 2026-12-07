# Reel tracker agent: standing instructions (owner, 7 Dec 2026)

Every evening, turn the owner's Instagram insight screenshots into numbers and lessons in the tracker sheet. The scheduled task "Underdog reel tracker" runs this file.

**Never post, comment, message or change anything on Instagram.** Use only free tools.

## Where things are

| What | Where |
|---|---|
| Tracker sheet | Google Sheet "Underdog Reel Tracker", id `1vCBqIgfHJoU5ktHfJ9S332flY87vmh1owwn2NbfqXDQ` (tabs: Reel log, Test summary, Account (daily), How to use) |
| Screenshots | Google Drive folder "Underdog / Reel Insights", id `1LfFgJRaK59o26d6cQ4e0jKjnyMKSBFSB`, one subfolder per reel ID (for example `T12B2-Backer-Bar`). The owner may also drop loose screenshots there, or account-level ones in a subfolder named `Account` |
| Repo | `~/Downloads/Underdog/agent-repo` (branch `build/core-game`). `git pull` first. Work in `reels/` only, stage files by name, never switch branches, stash or reset |
| Processed log | `reels/reel-research/tests/tracker_log.md` lists every screenshot file id already read, so nothing is counted twice |

## Each run

1. **Find new screenshots:** search Drive for images under the Reel Insights folder (`'1LfFgJRaK59o26d6cQ4e0jKjnyMKSBFSB' in ancestors`), and skip ids already in `tracker_log.md`. If there are none, write a one-line summary and stop.
2. **Read each image:** download it, decode it into a temporary folder and look at it.
   - **Insights screens:** views, accounts reached, % past 3 s / skip rate, average watch time, % watched to the end (if shown), likes, comments, shares, saves, follows, profile visits, and where the retention graph drops (the second where it falls most).
   - **Comment screens:** copy up to 20 comments **verbatim** and code each one:
     - I = intent
     - Q = question about the app
     - S = share or tag
     - R = relates
     - E = emotion or laugh
     - O = objection or doubt
     - N = noise

     Desire rate = (I + Q + S) / all coded comments. Note which doubts come up (name / free / Android / friends).
   - **Never guess a number you can't read.** Leave the cell empty and note it.
3. **Fill the "Reel log" row** for that reel ID (columns P onward). The per-1K, engagement and watch-% columns are formulas, so don't overwrite them. Then fill in:
   - **What worked / What didn't / Use in future reels.** Be specific (the beat, the line, the second), and compare with the test's other variants.
   - **Insight screenshots (Drive):** link to the folder.
   - **Last updated:** today's date.

   **Use a Google Sheets tool** to edit the sheet in place. If none is available, append the values to `reels/reel-research/tests/tracker_pending.csv` instead, and start your summary with "Google Sheets connector missing: the sheet was not updated". **Never create a second spreadsheet.**
4. **Account screenshots** go in one row per date in "Account (daily)".
5. **Close a test** when every variant has its 72-hour numbers. Fill its "Test summary" row:
   - the winner on each metric
   - the gap vs the runner-up
   - confidence: a winner needs to be about 20% ahead, and one posting per cut means small gaps are noise
   - the lesson, and how it applies to future reels

   Then update the repo:
   - the scoreboard in `reel-research/tests/TEST<n>_*.md`
   - the lesson line in `reel-research/tests/LEARNINGS.md`
   - if a result changes how reels should be made: `story/PROOF-CHECK.md` §0 (the living section) and `research/RESEARCH_INDEX.md`'s decision log, with the evidence
   - compare the result with the variant's ideal-customer verdict in its proof-check, and note whether the verdict was right
6. **Log** every processed file id in `tracker_log.md`. Commit and push.
7. **Summary** (the run's last message): which reels were updated, the headline numbers, any test that closed and its lesson, and anything the owner should do (for example, missing screens).
