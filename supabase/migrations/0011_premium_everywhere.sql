-- Premium on every device. Run this once in the SQL Editor (after 0010).
--
-- A gift is collected by whichever device opens first (the app or the website). Until now the
-- others only heard about Premium through the saved profile, so an older copy on one device
-- could switch it off again. Now every device asks this on every open.
--
-- true / false = the last thing the owner (or a promo code) set; null = never given, so the
-- app leaves things as they are. When Premium is sold, purchases must be counted here too.
create or replace function public.my_premium()
returns boolean language sql security definer set search_path = public stable as $$
  select g.premium from public.gifts g
  where g.user_id = auth.uid() and g.premium is not null
  order by g.id desc limit 1;
$$;
revoke all on function public.my_premium() from public, anon;
grant execute on function public.my_premium() to authenticated;
