-- Owner commands: coins, bans, deleting players and looking players up.
-- Run this once in the SQL Editor (after 0001, 0002 and 0003). Every command is listed
-- in the "Commands" tab of the Underdog Google Doc and in supabase/SETUP.md.
-- None of these can be called from the app: only from the Supabase dashboard.

-- Bans: history of who was banned and why.
create table if not exists public.bans (
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  email text not null,
  reason text,
  banned_at timestamptz not null default now(),
  unbanned_at timestamptz
);
alter table public.bans enable row level security; -- dashboard only

create or replace function public.find_player(player_email text)
returns uuid language sql security definer set search_path = public, auth stable as $$
  select id from auth.users where lower(email) = lower(trim(player_email)) limit 1;
$$;

-- Take coins away (never below 0).
create or replace function public.take_coins(player_email text, amount int, why text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := public.find_player(player_email);
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  insert into public.gifts (user_id, email, coins, note) values (uid, lower(trim(player_email)), -abs(amount), why);
  return 'Done: ' || abs(amount) || ' coins will be removed next time ' || player_email || ' opens the app.';
end;
$$;

-- Set a player's coins to an exact number (based on their last saved balance).
create or replace function public.set_coins(player_email text, amount int, why text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare
  uid uuid := public.find_player(player_email);
  current_coins int;
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  select coalesce((data->>'tokens')::int, 0) into current_coins from public.profile_data where user_id = uid;
  current_coins := coalesce(current_coins, 0);
  insert into public.gifts (user_id, email, coins, note) values (uid, lower(trim(player_email)), amount - current_coins, coalesce(why, 'set to ' || amount));
  return 'Done: ' || player_email || ' goes from ' || current_coins || ' to ' || amount || ' coins next time they open the app.';
end;
$$;

-- Ban: the player is logged out and can't log in again. They can still play as a guest.
create or replace function public.ban_player(player_email text, why text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := public.find_player(player_email);
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  update auth.users set banned_until = 'infinity' where id = uid;
  delete from auth.sessions where user_id = uid; -- ends every login on every phone
  insert into public.bans (user_id, email, reason) values (uid, lower(trim(player_email)), why);
  return 'Banned: ' || player_email || '. They are logged out and can''t log in again.';
end;
$$;

create or replace function public.unban_player(player_email text)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := public.find_player(player_email);
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  update auth.users set banned_until = null where id = uid;
  update public.bans set unbanned_at = now() where user_id = uid and unbanned_at is null;
  return 'Unbanned: ' || player_email || ' can log in again.';
end;
$$;

-- Delete an account and everything saved with it (e.g. when a player emails asking).
create or replace function public.delete_player(player_email text)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := public.find_player(player_email);
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  delete from auth.users where id = uid;
  return 'Deleted: ' || player_email || ' and all of their saved data.';
end;
$$;

-- Every account, newest first.
create or replace function public.list_players()
returns table (email text, name text, coins int, premium boolean, games int, wins int, banned boolean, joined timestamptz, last_login timestamptz)
language sql security definer set search_path = public, auth stable as $$
  select u.email::text,
         coalesce(d.data->>'name', p.name),
         coalesce((d.data->>'tokens')::int, 0),
         coalesce((d.data->>'premium')::boolean, false),
         coalesce((d.data->>'gamesPlayed')::int, 0),
         coalesce((d.data->>'gamesWon')::int, 0),
         coalesce(u.banned_until > now(), false),
         u.created_at,
         u.last_sign_in_at
  from auth.users u
  left join public.profiles p on p.id = u.id
  left join public.profile_data d on d.user_id = u.id
  order by u.created_at desc;
$$;

-- One player, by email (part of the address is enough, e.g. 'sam').
create or replace function public.find_players(search text)
returns table (email text, name text, coins int, premium boolean, games int, wins int, banned boolean, joined timestamptz, last_login timestamptz)
language sql security definer set search_path = public, auth stable as $$
  select * from public.list_players() l where l.email ilike '%' || trim(search) || '%';
$$;

-- The app asks this on every open: is this account still allowed in?
create or replace function public.my_status()
returns table (banned boolean)
language sql security definer set search_path = public, auth stable as $$
  select coalesce(banned_until > now(), false) from auth.users where id = auth.uid();
$$;

revoke all on function public.find_player(text) from public, anon, authenticated;
revoke all on function public.take_coins(text, int, text) from public, anon, authenticated;
revoke all on function public.set_coins(text, int, text) from public, anon, authenticated;
revoke all on function public.ban_player(text, text) from public, anon, authenticated;
revoke all on function public.unban_player(text) from public, anon, authenticated;
revoke all on function public.delete_player(text) from public, anon, authenticated;
revoke all on function public.list_players() from public, anon, authenticated;
revoke all on function public.find_players(text) from public, anon, authenticated;
revoke all on function public.my_status() from public, anon;
grant execute on function public.my_status() to authenticated;
