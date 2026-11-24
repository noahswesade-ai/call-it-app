-- Player cards, player reports, promo codes, friend-request pop-ups and 100-coin friend gifts.
-- Run this once in the SQL Editor, after 0001–0005.

-- ---------------------------------------------------------------------------------------
-- Friend gifts are now 100 coins: one free gift per friend every 24 hours, and once that's
-- used, one more for watching an ad (also once per friend every 24 hours). No other limits.
-- ---------------------------------------------------------------------------------------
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
  insert into public.friend_gift_log (from_id, to_id, kind, coins) values (auth.uid(), friend, k, 100);
  insert into public.gifts (user_id, email, coins, note) values (friend, coalesce(their_email, ''), 100, 'friend:' || sender);
  return 'sent';
end;
$$;

-- Friend requests pop up instantly on the other player's phone (Supabase Realtime).
do $$ begin
  alter publication supabase_realtime add table public.friend_requests;
exception when duplicate_object then null; when undefined_object then null;
end $$;

-- ---------------------------------------------------------------------------------------
-- Player card: the quick overview shown when you tap someone in a lobby or the players
-- list. Only totals (games, wins, podiums, best score) and whether you're friends.
-- ---------------------------------------------------------------------------------------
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
  from public.profiles p where p.id = player;
$$;

-- ---------------------------------------------------------------------------------------
-- Player reports (separate from bug reports). The app also sends each one straight to the
-- owner by email (tools/bug-report-script.gs), so they're seen within minutes.
-- ---------------------------------------------------------------------------------------
create table if not exists public.player_reports (
  id bigserial primary key,
  reporter_id uuid references auth.users on delete set null,
  reporter_name text,
  reported_id uuid references auth.users on delete set null,
  reported_name text not null,
  category text not null check (category in ('cheating', 'harassment', 'hate', 'sexual', 'name', 'underage', 'other')),
  details text not null default '',
  room_code text,
  created_at timestamptz not null default now(),
  status text not null default 'open' check (status in ('open', 'closed')),
  closed_note text
);
alter table public.player_reports enable row level security; -- written via report_player(), read from the dashboard only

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
  values (me, (select name from public.profiles where id = me), reported, left(reported_name, 60), category, left(coalesce(details, ''), 1000), room_code);
  return 'ok';
end;
$$;

-- Owner commands (dashboard only): see open reports, then close them.
create or replace function public.open_reports()
returns table (id bigint, created_at timestamptz, category text, reported_name text, reported_email text,
               details text, reporter_name text, reporter_email text, room_code text, times_reported bigint)
language sql security definer set search_path = public, auth stable as $$
  select r.id, r.created_at, r.category, r.reported_name, ru.email, r.details, r.reporter_name, me.email, r.room_code,
         (select count(*) from public.player_reports x where x.reported_id = r.reported_id)
  from public.player_reports r
  left join auth.users ru on ru.id = r.reported_id
  left join auth.users me on me.id = r.reporter_id
  where r.status = 'open'
  order by r.created_at desc;
$$;

create or replace function public.close_report(report_id bigint, note text default null)
returns text language sql security definer set search_path = public as $$
  update public.player_reports set status = 'closed', closed_note = note where id = report_id;
  select 'Report ' || report_id || ' closed.';
$$;

-- ---------------------------------------------------------------------------------------
-- Promo codes: the owner creates a code; any logged-in player types it in the shop and
-- gets the coins and/or Premium (once per account). Coins arrive through gifts (0003).
-- ---------------------------------------------------------------------------------------
create table if not exists public.promo_codes (
  code text primary key check (code ~ '^[A-Z0-9]{3,20}$'),
  coins int not null default 0 check (coins >= 0),
  premium boolean not null default false,
  max_uses int,              -- null = unlimited
  uses int not null default 0,
  expires_at timestamptz,    -- null = never
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.promo_codes enable row level security; -- dashboard only

create table if not exists public.promo_redemptions (
  code text not null references public.promo_codes on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  redeemed_at timestamptz not null default now(),
  primary key (code, user_id)
);
alter table public.promo_redemptions enable row level security; -- dashboard only

create table if not exists public.promo_attempts (
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  tried_at timestamptz not null default now()
);
alter table public.promo_attempts enable row level security; -- dashboard only

-- Called from the shop. Returns 'ok', 'not_found', 'expired', 'used_up' or 'already_used'.
create or replace function public.redeem_promo(promo text)
returns table (result text, coins int, premium boolean)
language plpgsql security definer set search_path = public, auth as $$
#variable_conflict use_column
declare
  me uuid := auth.uid();
  c public.promo_codes;
  my_email text;
begin
  if me is null then raise exception 'not signed in'; end if;
  -- Slow down guessing: at most 10 tries per 10 minutes per account.
  if (select count(*) from public.promo_attempts where user_id = me and tried_at > now() - interval '10 minutes') >= 10 then
    return query select 'too_many'::text, 0, false; return;
  end if;
  insert into public.promo_attempts (user_id) values (me);
  select * into c from public.promo_codes where code = upper(trim(promo)) for update;
  if not found or not c.active then return query select 'not_found'::text, 0, false; return; end if;
  if c.expires_at is not null and c.expires_at < now() then return query select 'expired'::text, 0, false; return; end if;
  if c.max_uses is not null and c.uses >= c.max_uses then return query select 'used_up'::text, 0, false; return; end if;
  if exists (select 1 from public.promo_redemptions r where r.code = c.code and r.user_id = me) then
    return query select 'already_used'::text, 0, false; return;
  end if;
  insert into public.promo_redemptions (code, user_id) values (c.code, me);
  update public.promo_codes set uses = uses + 1 where code = c.code;
  select email into my_email from auth.users where id = me;
  insert into public.gifts (user_id, email, coins, premium, note)
  values (me, coalesce(my_email, ''), c.coins, case when c.premium then true else null end, 'promo:' || c.code);
  return query select 'ok'::text, c.coins, c.premium;
end;
$$;

-- Owner commands (dashboard only).
create or replace function public.create_promo(code text, coins int default 0, premium boolean default false,
                                               max_uses int default null, days_valid int default null)
returns text language plpgsql security definer set search_path = public as $$
begin
  insert into public.promo_codes (code, coins, premium, max_uses, expires_at)
  values (upper(trim(code)), coins, premium, max_uses,
          case when days_valid is null then null else now() + make_interval(days => days_valid) end);
  return 'Promo code ' || upper(trim(code)) || ' created: ' || coins || ' coins' ||
         case when premium then ' + Premium' else '' end ||
         case when max_uses is null then ', unlimited uses' else ', ' || max_uses || ' uses' end ||
         case when days_valid is null then ', never expires.' else ', valid for ' || days_valid || ' days.' end;
exception when unique_violation then
  return 'There is already a promo code called ' || upper(trim(code)) || '.';
end;
$$;

create or replace function public.end_promo(code text)
returns text language sql security definer set search_path = public as $$
  update public.promo_codes set active = false where promo_codes.code = upper(trim(end_promo.code));
  select 'Promo code ' || upper(trim(end_promo.code)) || ' switched off.';
$$;

create or replace function public.list_promos()
returns table (code text, coins int, premium boolean, uses int, max_uses int, expires_at timestamptz, active boolean)
language sql security definer set search_path = public stable as $$
  select code, coins, premium, uses, max_uses, expires_at, active from public.promo_codes order by created_at desc;
$$;

-- Who can call what.
do $$
declare f text;
begin
  foreach f in array array['send_friend_gift(uuid, boolean)', 'player_card(uuid)',
                           'report_player(uuid, text, text, text, text)', 'redeem_promo(text)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
  foreach f in array array['open_reports()', 'close_report(bigint, text)', 'create_promo(text, int, boolean, int, int)',
                           'end_promo(text)', 'list_promos()'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
  end loop;
end $$;
