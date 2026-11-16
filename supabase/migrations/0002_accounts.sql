-- Accounts (sign up / log in). Run this once in the Supabase SQL editor, after 0001.
--
-- public.profiles (from 0001) holds what other players see in games: name and avatar.
-- public.profile_data holds the private rest of an account's profile (coins, items,
-- stats, "My questions", settings), readable and writable only by its owner, so it
-- follows the player to any phone.
--
-- Note: until purchases go through RevenueCat (Launch Plan, Phase 3), the app also
-- saves its Premium flag and coins here. RevenueCat's entitlement then becomes the
-- source of truth for Premium, and coins should move to the server-side token_ledger.

alter table public.profiles add column if not exists updated_at timestamptz not null default now();

create table if not exists public.profile_data (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.profile_data enable row level security;

drop policy if exists "own data read" on public.profile_data;
drop policy if exists "own data insert" on public.profile_data;
drop policy if exists "own data update" on public.profile_data;
create policy "own data read" on public.profile_data for select to authenticated using (user_id = auth.uid());
create policy "own data insert" on public.profile_data for insert to authenticated with check (user_id = auth.uid());
create policy "own data update" on public.profile_data for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- A public profile row is created automatically for every new account.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- In-app "Delete account" (required by Apple guideline 5.1.1(v) and by Google Play).
-- Deleting the login deletes the profile, its data and everything linked to it (cascade).
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
