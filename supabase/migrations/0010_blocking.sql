-- Blocking players (App Store rule for apps where players write things others see).
-- Run this once in the SQL Editor, after 0009. Safe to run again. Deletes no player data by itself.
--
-- Blocking someone ends the friendship and any waiting requests and invites, in both directions.
-- After that neither of you can send the other a friend request, invite or gift, or open the
-- other's player card. The blocked player isn't told.

create table if not exists public.player_blocks (
  blocker_id uuid not null references auth.users on delete cascade,
  blocked_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index if not exists player_blocks_blocked on public.player_blocks (blocked_id);
-- No policies: nobody reads or writes this table directly, only through the functions below.
alter table public.player_blocks enable row level security;
revoke all on public.player_blocks from anon, authenticated;

create or replace function public.block_player(target uuid)
returns text language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not signed in'; end if;
  if target is null or target = me then return 'self'; end if;
  if not exists (select 1 from auth.users where id = target) then return 'not_found'; end if;
  if (select count(*) from public.player_blocks where blocker_id = me) >= 1000 then return 'too_many'; end if;
  insert into public.player_blocks (blocker_id, blocked_id) values (me, target) on conflict do nothing;
  delete from public.friend_requests where (from_id = me and to_id = target) or (from_id = target and to_id = me);
  update public.room_invites set seen_at = now()
  where seen_at is null and ((from_id = me and to_id = target) or (from_id = target and to_id = me));
  return 'ok';
end;
$$;

create or replace function public.unblock_player(target uuid)
returns void language sql security definer set search_path = public as $$
  delete from public.player_blocks where blocker_id = auth.uid() and blocked_id = target;
$$;

-- Only for the other functions here: players can't look up who blocked them.
create or replace function public.is_blocked_between(a uuid, b uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.player_blocks
                 where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a));
$$;

create or replace function public.send_friend_request(code text default null, target uuid default null)
returns text language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  them uuid;
begin
  if me is null then raise exception 'not signed in'; end if;
  if target is not null then
    select id into them from public.profiles where id = target;
  else
    select id into them from public.profiles where friend_code = upper(trim(code));
  end if;
  if them is null then return 'not_found'; end if;
  if them = me then return 'self'; end if;
  -- I blocked them: say so. They blocked me: "sent", like any request that's never answered.
  if exists (select 1 from public.player_blocks where blocker_id = me and blocked_id = them) then return 'blocked'; end if;
  if exists (select 1 from public.player_blocks where blocker_id = them and blocked_id = me) then return 'sent'; end if;
  if public.is_friend(me, them) then return 'already_friends'; end if;
  if exists (select 1 from public.friend_requests where from_id = them and to_id = me and status = 'pending') then
    update public.friend_requests set status = 'accepted', responded_at = now() where from_id = them and to_id = me;
    return 'accepted';
  end if;
  -- Already waiting, or declined less than a week ago: say "sent", but don't bother them again.
  if exists (select 1 from public.friend_requests where from_id = me and to_id = them
             and (status = 'pending' or (status = 'declined' and responded_at > now() - interval '7 days'))) then
    return 'sent';
  end if;
  if (select count(*) from public.friend_requests where from_id = me and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'too many requests';
  end if;
  insert into public.friend_requests (from_id, to_id) values (me, them)
  on conflict (from_id, to_id) do update set status = 'pending', created_at = now(), responded_at = null;
  return 'sent';
end;
$$;

create or replace function public.player_card(player uuid)
returns table (name text, avatar jsonb, games int, wins int, podiums int, best_points int,
               member_since timestamptz, friendship text)
language sql security definer set search_path = public stable as $$
  select p.name, p.avatar,
         (select count(*)::int from public.game_results g where g.user_id = player),
         (select count(*) filter (where won)::int from public.game_results g where g.user_id = player),
         (select count(*) filter (where rank <= 3)::int from public.game_results g where g.user_id = player),
         (select coalesce(max(points), 0)::int from public.game_results g where g.user_id = player),
         p.created_at,
         case
           when player = auth.uid() then 'self'
           when public.is_friend(auth.uid(), player) then 'friends'
           when exists (select 1 from public.friend_requests where from_id = auth.uid() and to_id = player and status = 'pending') then 'sent'
           when exists (select 1 from public.friend_requests where from_id = player and to_id = auth.uid() and status = 'pending') then 'received'
           else 'none'
         end
  from public.profiles p where p.id = player and not public.is_blocked_between(auth.uid(), player);
$$;

do $$
declare f text;
begin
  foreach f in array array['block_player(uuid)', 'unblock_player(uuid)', 'send_friend_request(text, uuid)', 'player_card(uuid)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
revoke all on function public.is_blocked_between(uuid, uuid) from public, anon, authenticated;

select 'Done: Underdog''s database is locked down and blocking works.' as result;
