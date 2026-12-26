-- Friends online: the home screen shows which of your friends have the app open.
-- Run this once in the SQL Editor (after 0007).
--
-- The app checks in every 30 seconds while it's open. Only accepted friends can see it, only
-- as "online right now or not": no history is kept, just the latest check-in.

create table if not exists public.presence (
  user_id uuid primary key references auth.users on delete cascade,
  seen_at timestamptz not null default now(),
  in_game boolean not null default false
);
-- No policies: nobody can read or write this table directly, only through the functions below.
alter table public.presence enable row level security;

-- "I'm here" (and whether I'm in the middle of a game). Returns my friends, online ones first.
create or replace function public.friends_online(playing boolean default false)
returns table (friend_id uuid, name text, avatar jsonb, premium boolean, online boolean, in_game boolean)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.presence as pr (user_id, seen_at, in_game)
  values (auth.uid(), now(), coalesce(playing, false))
  on conflict (user_id) do update set seen_at = excluded.seen_at, in_game = excluded.in_game;
  return query
    with f as (
      select case when r.from_id = auth.uid() then r.to_id else r.from_id end as fid
      from public.friend_requests r
      where r.status = 'accepted' and (r.from_id = auth.uid() or r.to_id = auth.uid())
    ), s as (
      select distinct f.fid, coalesce(o.seen_at > now() - interval '75 seconds', false) as is_on, coalesce(o.in_game, false) as busy
      from f left join public.presence o on o.user_id = f.fid
    )
    select s.fid, p.name, p.avatar, coalesce((d.data->>'premium')::boolean, false), s.is_on, s.is_on and s.busy
    from s join public.profiles p on p.id = s.fid
    left join public.profile_data d on d.user_id = s.fid
    order by s.is_on desc, s.busy, p.name;
end;
$$;

-- The app was closed or put away: offline straight away instead of after a minute.
create or replace function public.go_offline()
returns void language sql security definer set search_path = public as $$
  delete from public.presence where user_id = auth.uid();
$$;

revoke all on function public.friends_online(boolean) from public, anon;
revoke all on function public.go_offline() from public, anon;
grant execute on function public.friends_online(boolean) to authenticated;
grant execute on function public.go_offline() to authenticated;
