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
5. Open **Project Settings → API**, copy the **Project URL** and the **anon public**
   key, and send both to Claude. (The anon key is safe in the app; never share the
   `service_role` key.) They go in `.env` as `EXPO_PUBLIC_SUPABASE_URL` and
   `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

What's saved where:
- `auth.users` (managed by Supabase): email and password (hashed by Supabase).
- `profiles`: name and avatar, which other players can see.
- `profile_data`: the rest (coins, items, stats, My questions), only readable by its owner.
- "Delete account" in the app calls `delete_my_account()`, which removes all of it.

Note: connecting Supabase also switches multiplayer from the free test servers to
Supabase Realtime (Launch Plan, Phase 2), so test a full game after connecting.
