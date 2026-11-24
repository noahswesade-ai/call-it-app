-- Friends: friend codes, requests, lobby invites, game history for stats, daily coin gifts.
-- Run this once in the SQL Editor (after 0001–0004). Accounts only; guests can't have friends.
--
-- Everything players do here goes through the functions below (security definer), so
-- nobody can fake a friendship, read strangers' data, or send more gifts than allowed.

-- ---------------------------------------------------------------------------------------
-- Friend codes: a short code per account, shown on the Friends screen ("Add by code").
-- ---------------------------------------------------------------------------------------
alter table public.profiles add column if not exists friend_code text unique;

create or replace function public.new_friend_code()
returns text language plpgsql as $$
declare
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- no 0/O or 1/I
  code text;
begin
  loop
    code := '';
    for i in 1..6 loop
      code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.profiles where friend_code = code);
  end loop;
  return code;
end;
$$;

update public.profiles set friend_code = public.new_friend_code() where friend_code is null;

-- New accounts get a profile row with a friend code straight away.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, friend_code)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''), public.new_friend_code())
  on conflict (id) do nothing;
  return new;
end;
$$;

-- ---------------------------------------------------------------------------------------
-- Friend requests (accepted = friends, in either direction).
-- ---------------------------------------------------------------------------------------
create table if not exists public.friend_requests (
  id bigserial primary key,
  from_id uuid not null references auth.users on delete cascade,
  to_id uuid not null references auth.users on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  unique (from_id, to_id),
  check (from_id <> to_id)
);
alter table public.friend_requests enable row level security;
drop policy if exists "see own requests" on public.friend_requests;
create policy "see own requests" on public.friend_requests for select to authenticated
  using (from_id = auth.uid() or to_id = auth.uid());

create or replace function public.is_friend(a uuid, b uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (
    select 1 from public.friend_requests
    where status = 'accepted' and ((from_id = a and to_id = b) or (from_id = b and to_id = a))
  );
$$;

-- Send a request by friend code, or by account id (from a lobby). If they already asked
-- you, this accepts it instead.
create or replace function public.send_friend_request(code text default null, target uuid default null)
returns text language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  them uuid := target;
begin
  if me is null then raise exception 'not signed in'; end if;
  if them is null then
    select id into them from public.profiles where friend_code = upper(trim(code));
  end if;
  if them is null then return 'not_found'; end if;
  if them = me then return 'self'; end if;
  if public.is_friend(me, them) then return 'already_friends'; end if;
  if exists (select 1 from public.friend_requests where from_id = them and to_id = me and status = 'pending') then
    update public.friend_requests set status = 'accepted', responded_at = now() where from_id = them and to_id = me;
    return 'accepted';
  end if;
  insert into public.friend_requests (from_id, to_id) values (me, them)
  on conflict (from_id, to_id) do update set status = 'pending', created_at = now(), responded_at = null;
  return 'sent';
end;
$$;

create or replace function public.respond_friend_request(request_id bigint, accept boolean)
returns text language plpgsql security definer set search_path = public as $$
begin
  update public.friend_requests
  set status = case when accept then 'accepted' else 'declined' end, responded_at = now()
  where id = request_id and to_id = auth.uid() and status = 'pending';
  return case when found then 'ok' else 'not_found' end;
end;
$$;

create or replace function public.remove_friend(friend uuid)
returns void language sql security definer set search_path = public as $$
  delete from public.friend_requests
  where (from_id = auth.uid() and to_id = friend) or (from_id = friend and to_id = auth.uid());
$$;

-- ---------------------------------------------------------------------------------------
-- Game history: each logged-in player records their own finished (non-practice) games,
-- so friends can compare stats and see their head-to-head record.
-- ---------------------------------------------------------------------------------------
create table if not exists public.game_results (
  id bigserial primary key,
  game_id text not null,
  user_id uuid not null references auth.users on delete cascade,
  rank int not null,
  points int not null,
  won boolean not null,
  correct_calls int not null default 0,
  player_count int not null,
  played_at timestamptz not null default now(),
  unique (game_id, user_id)
);
alter table public.game_results enable row level security;
drop policy if exists "record own result" on public.game_results;
drop policy if exists "see own and friends results" on public.game_results;
create policy "record own result" on public.game_results for insert to authenticated with check (user_id = auth.uid());
create policy "see own and friends results" on public.game_results for select to authenticated
  using (user_id = auth.uid() or public.is_friend(auth.uid(), user_id));

-- Overall stats for me or a friend (from their saved games).
create or replace function public.player_stats(player uuid)
returns table (games int, wins int, podiums int, points int, correct_calls int, best_points int)
language sql security definer set search_path = public stable as $$
  select count(*)::int, count(*) filter (where won)::int, count(*) filter (where rank <= 3)::int,
         coalesce(sum(points), 0)::int, coalesce(sum(correct_calls), 0)::int, coalesce(max(points), 0)::int
  from public.game_results
  where user_id = player and (player = auth.uid() or public.is_friend(auth.uid(), player));
$$;

-- Games we played together, and who finished higher.
create or replace function public.head_to_head(friend uuid)
returns table (games_together int, my_wins int, their_wins int, ties int)
language sql security definer set search_path = public stable as $$
  select count(*)::int,
         count(*) filter (where a.rank < b.rank)::int,
         count(*) filter (where b.rank < a.rank)::int,
         count(*) filter (where a.rank = b.rank)::int
  from public.game_results a
  join public.game_results b on b.game_id = a.game_id and b.user_id = friend
  where a.user_id = auth.uid() and public.is_friend(auth.uid(), friend);
$$;

-- ---------------------------------------------------------------------------------------
-- Lobby invites: a friend gets an in-app notification with a one-tap Join.
-- ---------------------------------------------------------------------------------------
create table if not exists public.room_invites (
  id bigserial primary key,
  from_id uuid not null references auth.users on delete cascade,
  to_id uuid not null references auth.users on delete cascade,
  room_code text not null check (room_code ~ '^[A-Z]{4}$'),
  created_at timestamptz not null default now(),
  seen_at timestamptz
);
alter table public.room_invites enable row level security;
drop policy if exists "see own invites" on public.room_invites;
create policy "see own invites" on public.room_invites for select to authenticated
  using (to_id = auth.uid() or from_id = auth.uid());

create or replace function public.invite_friend(friend uuid, code text)
returns text language plpgsql security definer set search_path = public as $$
begin
  if not public.is_friend(auth.uid(), friend) then return 'not_friends'; end if;
  -- One invite per friend per room every 2 minutes, so nobody gets spammed.
  if exists (select 1 from public.room_invites where from_id = auth.uid() and to_id = friend
             and room_code = upper(code) and created_at > now() - interval '2 minutes') then
    return 'already_invited';
  end if;
  insert into public.room_invites (from_id, to_id, room_code) values (auth.uid(), friend, upper(code));
  return 'sent';
end;
$$;

-- Unseen invites from the last 15 minutes, with who sent them.
create or replace function public.my_invites()
returns table (id bigint, room_code text, from_name text, from_avatar jsonb, created_at timestamptz)
language sql security definer set search_path = public stable as $$
  select i.id, i.room_code, p.name, p.avatar, i.created_at
  from public.room_invites i join public.profiles p on p.id = i.from_id
  where i.to_id = auth.uid() and i.seen_at is null and i.created_at > now() - interval '15 minutes'
  order by i.created_at desc;
$$;

create or replace function public.mark_invite_seen(invite_id bigint)
returns void language sql security definer set search_path = public as $$
  update public.room_invites set seen_at = now() where id = invite_id and to_id = auth.uid();
$$;

-- Invites arrive instantly through Supabase Realtime.
do $$ begin
  alter publication supabase_realtime add table public.room_invites;
exception when duplicate_object then null; when undefined_object then null;
end $$;

-- ---------------------------------------------------------------------------------------
-- Friend gifts: 200 coins to each friend once every 24 hours, plus one more 200 every
-- 24 hours for watching an ad. Coins arrive through the gifts table (0003).
-- ---------------------------------------------------------------------------------------
create table if not exists public.friend_gift_log (
  id bigserial primary key,
  from_id uuid not null references auth.users on delete cascade,
  to_id uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('daily', 'ad')),
  coins int not null,
  sent_at timestamptz not null default now()
);
alter table public.friend_gift_log enable row level security; -- read through my_friends()

create or replace function public.send_friend_gift(friend uuid, via_ad boolean default false)
returns text language plpgsql security definer set search_path = public, auth as $$
declare
  k text := case when via_ad then 'ad' else 'daily' end;
  sender text;
  their_email text;
begin
  if not public.is_friend(auth.uid(), friend) then return 'not_friends'; end if;
  if exists (select 1 from public.friend_gift_log where from_id = auth.uid() and to_id = friend
             and kind = k and sent_at > now() - interval '24 hours') then
    return 'wait';
  end if;
  select coalesce(nullif(name, ''), 'A friend') into sender from public.profiles where id = auth.uid();
  select email into their_email from auth.users where id = friend;
  insert into public.friend_gift_log (from_id, to_id, kind, coins) values (auth.uid(), friend, k, 200);
  insert into public.gifts (user_id, email, coins, note) values (friend, coalesce(their_email, ''), 200, 'friend:' || sender);
  return 'sent';
end;
$$;

-- My friends, with their public profile, stats and when I can next gift them.
create or replace function public.my_friends()
returns table (friend_id uuid, name text, avatar jsonb, premium boolean, games int, wins int,
               daily_ready_at timestamptz, ad_ready_at timestamptz)
language sql security definer set search_path = public stable as $$
  with f as (
    select case when from_id = auth.uid() then to_id else from_id end as fid
    from public.friend_requests
    where status = 'accepted' and (from_id = auth.uid() or to_id = auth.uid())
  )
  select f.fid, p.name, p.avatar, coalesce((d.data->>'premium')::boolean, false),
         coalesce(p.games_played, 0), coalesce(p.games_won, 0),
         (select max(sent_at) + interval '24 hours' from public.friend_gift_log g
           where g.from_id = auth.uid() and g.to_id = f.fid and g.kind = 'daily' and g.sent_at > now() - interval '24 hours'),
         (select max(sent_at) + interval '24 hours' from public.friend_gift_log g
           where g.from_id = auth.uid() and g.to_id = f.fid and g.kind = 'ad' and g.sent_at > now() - interval '24 hours')
  from f join public.profiles p on p.id = f.fid
  left join public.profile_data d on d.user_id = f.fid
  order by p.name;
$$;

-- Requests waiting for my answer.
create or replace function public.my_friend_requests()
returns table (request_id bigint, from_id uuid, name text, avatar jsonb, created_at timestamptz)
language sql security definer set search_path = public stable as $$
  select r.id, r.from_id, p.name, p.avatar, r.created_at
  from public.friend_requests r join public.profiles p on p.id = r.from_id
  where r.to_id = auth.uid() and r.status = 'pending'
  order by r.created_at desc;
$$;

create or replace function public.my_friend_code()
returns text language sql security definer set search_path = public stable as $$
  select friend_code from public.profiles where id = auth.uid();
$$;

-- Gifts now also say who sent them (friend gifts show "Maya sent you 200 coins").
drop function if exists public.claim_my_gifts();
create function public.claim_my_gifts()
returns table (premium boolean, coins int, note text)
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  return query
    with claimed as (
      update public.gifts g set claimed_at = now()
      where g.user_id = auth.uid() and g.claimed_at is null
      returning g.premium, g.coins, g.note, g.id
    )
    select c.premium, c.coins, c.note from claimed c order by c.id;
end;
$$;

-- Who can call what: players call the functions; nobody calls them without an account.
do $$
declare f text;
begin
  foreach f in array array[
    'is_friend(uuid, uuid)', 'send_friend_request(text, uuid)', 'respond_friend_request(bigint, boolean)',
    'remove_friend(uuid)', 'player_stats(uuid)', 'head_to_head(uuid)', 'invite_friend(uuid, text)',
    'my_invites()', 'mark_invite_seen(bigint)', 'send_friend_gift(uuid, boolean)', 'my_friends()',
    'my_friend_requests()', 'my_friend_code()', 'claim_my_gifts()'
  ] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
revoke all on function public.new_friend_code() from public, anon, authenticated;
