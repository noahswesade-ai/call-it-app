# Connecting accounts (Supabase)

Until this is done, the app saves accounts **on the phone only** (test mode). The login
screen says so. After these steps, accounts work across phones.

1. Go to supabase.com, sign up (free), and create a new project. Pick a region close to
   your players and save the database password somewhere safe.
2. In the project, open **SQL Editor** → New query. Paste all of
   `supabase/migrations/0001_initial.sql`, press Run. Then do the same with
   `supabase/migrations/0002_accounts.sql`.
3. Open **Authentication → Sign In / Providers → Email**: keep it on. "Confirm email"
   on is safer (players get a link to confirm); the app handles both.
4. Open **Authentication → URL Configuration** (this is what fixes the 404 after
   clicking the link in a confirmation email):
   1. **Site URL**: type `https://noahswesade-ai.github.io/call-it-app` (later: your own
      website) → **Save**.
   2. **Redirect URLs** → **Add URL** → type
      `https://noahswesade-ai.github.io/call-it-app/confirmed` → **Save URLs**.
      Once you have your own website, add `https://yourwebsite/confirmed` the same way.
   The app sends confirmation and password-reset links to that `/confirmed` page: an
   Underdog page that says "Email confirmed! You can log in", or lets the player choose a
   new password. If the website address ever changes, set `EXPO_PUBLIC_WEB_URL` in `.env`.
5. Get the two values the app needs. Supabase moved these in 2025; either way works:
   - **Easiest:** on your project's main page, click the **Connect** button at the top.
     It shows the **Project URL** and the key together.
   - **Or** click the gear icon (**Project Settings**) at the bottom of the left sidebar:
     - **Data API** shows the **Project URL** (looks like `https://abcdefgh.supabase.co`).
     - **API Keys** shows the **Publishable key** (starts with `sb_publishable_`). If you
       only see older keys, open the **Legacy API Keys** tab and copy the **anon public** key.

   Send Claude the Project URL and the publishable (or anon) key. Both are safe to put
   in the app. **Never share the Secret key** (`sb_secret_…`) or the legacy
   `service_role` key: they bypass all security. They go in `.env` as
   `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

What's saved where:
- `auth.users` (managed by Supabase): email and password (hashed by Supabase).
- `profiles`: name and avatar, which other players can see.
- `profile_data`: the rest (coins, items, stats, My questions), only readable by its owner.
- "Delete account" in the app calls `delete_my_account()`, which removes all of it.

Note: connecting Supabase also switches multiplayer from the free test servers to
Supabase Realtime (Launch Plan, Phase 2), so test a full game after connecting.

## Owner commands (Premium, coins, bans)

One-time setup: SQL Editor → New → Snippet → paste all of `supabase/migrations/0003_gifts.sql` → Run.
Then the same with `supabase/migrations/0004_admin.sql`, `0005_friends.sql` and
`0006_players_reports_promos.sql`, in that order (each one once).

0006 adds player cards, player reports, promo codes, friend-request pop-ups and 100-coin
friend gifts. New commands (also in the Commands tab of the Google Doc):
- `select create_promo('LAUNCH50', 500);` a code worth 500 coins (unlimited uses, no end date).
- `select create_promo('VIPWEEK', 0, true, 100, 7);` Premium for the first 100 players, for 7 days.
- `select end_promo('LAUNCH50');` and `select * from list_promos();`
- `select * from open_reports();` player reports with emails; `select close_report(12, 'note');`

### Developer accounts (once)
SQL Editor → New → paste all of `supabase/migrations/0007_developers.sql` → Run. Then:
- `select make_developer('friend@example.com');` they can switch Premium on and off on their
  profile, and they are the only ones who see "Practice with bots".
- `select remove_developer('friend@example.com');` back to a normal account (Premium off).
- `select * from list_developers();`

### Player reports by email (update the Apps Script once)
1. Open the Underdog Google Doc → Extensions → Apps Script.
2. Select all the code, delete it, paste all of `tools/bug-report-script.gs`, press Save.
3. Choose `testPlayerReport` in the function menu at the top → Run. Google asks for
   permission again (it can now send email as you): Review permissions → your account →
   Advanced → Go to (project) → Allow. You get a test email and a test entry in the
   "Player reports" tab. Delete that entry.
4. Deploy → Manage deployments → pencil icon → Version: "New version" → Deploy.
   The web address stays the same, so nothing in the app changes.

Then, any time (SQL Editor → Snippet → one line → Run). The full list with explanations is
in the "Commands" tab of the Underdog Google Doc.

```sql
select give_premium('friend@example.com');
select remove_premium('friend@example.com');
select give_coins('friend@example.com', 1000);
select take_coins('friend@example.com', 500);
select set_coins('friend@example.com', 2000);
select ban_player('friend@example.com', 'reason');
select unban_player('friend@example.com');
select delete_player('friend@example.com');
select * from list_players();
select * from find_players('sam');
select * from gifts order by created_at desc;
select * from bans order by banned_at desc;
```

Gifts and coin changes arrive the next time the player opens the app while logged in.
