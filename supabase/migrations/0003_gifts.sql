-- Gifts: give a player Premium or coins from the Supabase dashboard.
-- Run this once in the SQL Editor (after 0001 and 0002).
--
-- How it works: you add a gift for an account's email; the next time that player opens
-- the app (logged in), it collects the gift, applies it and shows "You got a gift!".
-- (Editing the saved profile directly doesn't work: the app keeps saving its own copy.)
--
-- Use (SQL Editor → New query → Run):
--   select give_premium('friend@example.com');
--   select give_coins('friend@example.com', 1000);
--   select remove_premium('friend@example.com');
--   select * from gifts order by created_at desc;      -- see every gift and if it's collected

create table if not exists public.gifts (
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  email text not null,
  premium boolean,              -- true = give Premium, false = take Premium away, null = no change
  coins int not null default 0, -- coins to add
  note text,
  created_at timestamptz not null default now(),
  claimed_at timestamptz        -- when the player's app collected it
);
alter table public.gifts enable row level security;
-- Players can't see, add or change gifts directly; the app only collects through the
-- function below. (The dashboard and SQL Editor bypass this.)

-- The app calls this to collect this player's waiting gifts (each gift only once).
create or replace function public.claim_my_gifts()
returns table (premium boolean, coins int)
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  return query
    with claimed as (
      update public.gifts g set claimed_at = now()
      where g.user_id = auth.uid() and g.claimed_at is null
      returning g.premium, g.coins, g.id
    )
    select c.premium, c.coins from claimed c order by c.id;
end;
$$;
revoke all on function public.claim_my_gifts() from public, anon;
grant execute on function public.claim_my_gifts() to authenticated;

-- Admin helpers (run in the SQL Editor only; players can't call these).
create or replace function public.give_coins(player_email text, amount int, why text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid;
begin
  select id into uid from auth.users where lower(email) = lower(trim(player_email));
  if uid is null then return 'No account with the email ' || player_email; end if;
  insert into public.gifts (user_id, email, coins, note) values (uid, lower(trim(player_email)), amount, why);
  return 'Done: ' || amount || ' coins will arrive next time ' || player_email || ' opens the app.';
end;
$$;

create or replace function public.give_premium(player_email text, why text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid;
begin
  select id into uid from auth.users where lower(email) = lower(trim(player_email));
  if uid is null then return 'No account with the email ' || player_email; end if;
  insert into public.gifts (user_id, email, premium, note) values (uid, lower(trim(player_email)), true, why);
  return 'Done: Premium will switch on next time ' || player_email || ' opens the app.';
end;
$$;

create or replace function public.remove_premium(player_email text, why text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid;
begin
  select id into uid from auth.users where lower(email) = lower(trim(player_email));
  if uid is null then return 'No account with the email ' || player_email; end if;
  insert into public.gifts (user_id, email, premium, note) values (uid, lower(trim(player_email)), false, why);
  return 'Done: Premium will switch off next time ' || player_email || ' opens the app.';
end;
$$;

revoke all on function public.give_coins(text, int, text) from public, anon, authenticated;
revoke all on function public.give_premium(text, text) from public, anon, authenticated;
revoke all on function public.remove_premium(text, text) from public, anon, authenticated;
