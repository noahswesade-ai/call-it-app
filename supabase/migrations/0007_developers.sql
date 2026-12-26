-- Developer accounts. Run this once in the SQL Editor (after 0006).
--
-- A Developer sees two extra things in the app: a switch on their profile that turns Premium
-- on and off, and "practice with bots" on the home screen. Nobody else sees either.
--
-- Use (SQL Editor → New query → Run):
--   select make_developer('friend@example.com');
--   select remove_developer('friend@example.com');   -- also switches their Premium off
--   select * from list_developers();

create table if not exists public.developers (
  user_id uuid primary key references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
-- No policies: players can't read or change this list. The app only asks the question below.
alter table public.developers enable row level security;

-- The app asks this on every open: is the logged-in account a Developer?
create or replace function public.am_i_developer()
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.developers where user_id = auth.uid());
$$;
revoke all on function public.am_i_developer() from public, anon;
grant execute on function public.am_i_developer() to authenticated;

-- Owner commands (SQL Editor only; players can't call these).
create or replace function public.make_developer(player_email text)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := public.find_player(player_email);
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  insert into public.developers (user_id) values (uid) on conflict (user_id) do nothing;
  return 'Done: ' || player_email || ' is a Developer next time they open the app.';
end;
$$;

create or replace function public.remove_developer(player_email text)
returns text language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := public.find_player(player_email);
begin
  if uid is null then return 'No account with the email ' || player_email; end if;
  delete from public.developers where user_id = uid;
  if not found then return player_email || ' was not a Developer. Nothing changed.'; end if;
  -- They may have left their own Premium switch on.
  perform public.remove_premium(player_email, 'developer removed');
  return 'Done: ' || player_email || ' is a normal player again (Premium off) next time they open the app.';
end;
$$;

create or replace function public.list_developers()
returns table (email text, name text, since timestamptz)
language sql security definer set search_path = public, auth stable as $$
  select u.email::text, p.name, d.created_at
  from public.developers d
  join auth.users u on u.id = d.user_id
  left join public.profiles p on p.id = d.user_id
  order by d.created_at desc;
$$;

revoke all on function public.make_developer(text) from public, anon, authenticated;
revoke all on function public.remove_developer(text) from public, anon, authenticated;
revoke all on function public.list_developers() from public, anon, authenticated;
