-- Waitlist sign-ups from fridgesight.com.
-- The website uses the public (publishable) key, so row level security only
-- lets visitors add a row. Nobody can read, change or delete rows with that
-- key; view sign-ups in the Supabase dashboard (Table Editor -> waitlist).

create table if not exists public.waitlist (
  id          bigint generated always as identity primary key,
  email       text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  name        text check (char_length(name) <= 100),
  zip         text check (char_length(zip) <= 12),
  fridge      text check (char_length(fridge) <= 40),
  interests   text[] check (cardinality(interests) <= 10),
  beta        boolean,
  source      text check (char_length(source) <= 40),
  created_at  timestamptz not null default now()
);

-- One row per address, whatever the capitalisation.
create unique index if not exists waitlist_email_key on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

revoke all on public.waitlist from anon, authenticated;
grant insert (email, name, zip, fridge, interests, beta, source) on public.waitlist to anon;

drop policy if exists "Visitors can join the waitlist" on public.waitlist;
create policy "Visitors can join the waitlist"
  on public.waitlist for insert to anon
  with check (true);
