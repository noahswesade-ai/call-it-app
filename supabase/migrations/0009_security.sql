-- Security check before launch (27 Dec 2026). Run this once in the SQL Editor, after 0006, 0007 and 0008.
-- Safe to run again. Nothing here deletes any player data.

-- ---------------------------------------------------------------------------------------
-- 1. Player profiles: other players only ever see each other through player_card(),
--    my_friends() and so on. Until now any logged-in account could list EVERY player,
--    friend codes included, and change columns the app never touches.
-- ---------------------------------------------------------------------------------------
drop policy if exists "profiles readable by all signed-in users" on public.profiles;
drop policy if exists "own profile readable" on public.profiles;
create policy "own profile readable" on public.profiles for select to authenticated using (id = auth.uid());

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant insert (id, name, avatar, games_played, games_won, updated_at) on public.profiles to authenticated;
grant update (id, name, avatar, games_played, games_won, updated_at) on public.profiles to authenticated;

-- ---------------------------------------------------------------------------------------
-- 2. Tables from the very first design that the app doesn't use: closed completely.
-- ---------------------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['rooms', 'room_players', 'round_results', 'questions', 'custom_packs', 'custom_questions',
                           'cosmetics', 'inventory', 'seen_questions', 'token_ledger', 'token_balances'] loop
    if to_regclass('public.' || t) is not null then
      execute format('revoke all on public.%I from anon, authenticated', t);
    end if;
  end loop;
end $$;

-- ---------------------------------------------------------------------------------------
-- 3. Nobody who isn't logged in needs any table, and new tables and functions start closed.
--    Logged-in players keep only what the app really does with each table.
-- ---------------------------------------------------------------------------------------
revoke all on all tables in schema public from anon;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

revoke all on public.gifts, public.bans, public.friend_gift_log, public.player_reports, public.promo_codes,
              public.promo_redemptions, public.promo_attempts, public.developers, public.presence from authenticated;
revoke all on public.profile_data, public.game_results, public.friend_requests, public.room_invites from authenticated;
grant select, insert, update on public.profile_data to authenticated;
grant select, insert on public.game_results to authenticated;
grant select on public.friend_requests, public.room_invites to authenticated; -- needed for instant pop-ups

-- ---------------------------------------------------------------------------------------
-- 4. Sensible sizes, so nobody can fill the database or show a giant name on other phones.
--    ("not valid" = only checked from now on; rows that already exist are left alone.)
-- ---------------------------------------------------------------------------------------
alter table public.profiles drop constraint if exists profiles_sizes;
alter table public.profiles add constraint profiles_sizes
  check (char_length(name) <= 40 and octet_length(avatar::text) <= 2000) not valid;
alter table public.profile_data drop constraint if exists profile_data_size;
alter table public.profile_data add constraint profile_data_size check (octet_length(data::text) <= 2000000) not valid;
alter table public.game_results drop constraint if exists game_results_sizes;
alter table public.game_results add constraint game_results_sizes
  check (char_length(game_id) <= 80 and rank between 1 and 500 and points between 0 and 100000
         and correct_calls between 0 and 1000 and player_count between 0 and 500) not valid;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, friend_code)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'name', ''), 40), public.new_friend_code())
  on conflict (id) do nothing;
  return new;
end;
$$;

-- ---------------------------------------------------------------------------------------
-- 5. Friendships are private: you can only ask about your own.
-- ---------------------------------------------------------------------------------------
create or replace function public.is_friend(a uuid, b uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select auth.uid() in (a, b) and exists (
    select 1 from public.friend_requests
    where status = 'accepted' and ((from_id = a and to_id = b) or (from_id = b and to_id = a))
  );
$$;

-- ---------------------------------------------------------------------------------------
-- 6. No pestering: at most 30 friend requests an hour, a declined request can't be sent
--    again for 7 days, and at most 5 game invites to the same friend in 10 minutes.
-- ---------------------------------------------------------------------------------------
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

create or replace function public.invite_friend(friend uuid, code text)
returns text language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if not public.is_friend(auth.uid(), friend) then return 'not_friends'; end if;
  if exists (select 1 from public.room_invites where from_id = auth.uid() and to_id = friend
             and room_code = upper(code) and created_at > now() - interval '2 minutes')
     or (select count(*) from public.room_invites where from_id = auth.uid() and to_id = friend
         and created_at > now() - interval '10 minutes') >= 5 then
    return 'already_invited';
  end if;
  insert into public.room_invites (from_id, to_id, room_code) values (auth.uid(), friend, upper(code));
  return 'sent';
end;
$$;

create or replace function public.report_player(reported uuid, reported_name text, category text, details text, room_code text default null)
returns text language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'not signed in'; end if;
  -- At most 10 reports an hour per account, so nobody can flood the list.
  if (select count(*) from public.player_reports where reporter_id = me and created_at > now() - interval '1 hour') >= 10 then
    return 'too_many';
  end if;
  insert into public.player_reports (reporter_id, reporter_name, reported_id, reported_name, category, details, room_code)
  values (me, (select name from public.profiles where id = me), (select id from auth.users where id = reported),
          left(coalesce(reported_name, ''), 60), category, left(coalesce(details, ''), 1000), left(room_code, 8));
  return 'ok';
end;
$$;

-- "create or replace" keeps who may call a function, but say it again to be sure.
do $$
declare f text;
begin
  foreach f in array array['is_friend(uuid, uuid)', 'send_friend_request(text, uuid)', 'invite_friend(uuid, text)',
                           'report_player(uuid, text, text, text, text)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

select 'Done: Underdog''s database is locked down.' as result;
