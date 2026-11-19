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
4. Open **Authentication → URL Configuration**: set Site URL to your website (Launch
   Plan, Phase 1). Password-reset links go there.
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
Then the same with `supabase/migrations/0004_admin.sql`.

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
