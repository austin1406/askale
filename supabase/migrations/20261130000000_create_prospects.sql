-- Prospects: local businesses found by the weekly lead finder (research only, never contacted
-- automatically). They arrive through the "Import prospects" GitHub Action; Austin reviews them
-- in /admin/prospects and his status marks feed back into the next weekly run.
create table public.prospects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  found_on date not null default current_date,
  name text not null check (char_length(name) between 1 and 160),
  city text not null check (char_length(city) <= 60),
  category text check (char_length(category) <= 80),
  phone text check (char_length(phone) <= 40),
  website text check (char_length(website) <= 500),
  maps_url text check (char_length(maps_url) <= 1000),
  problem text check (char_length(problem) <= 1000),
  pitch text check (char_length(pitch) <= 300),
  opener text check (char_length(opener) <= 600),
  status text not null default 'new'
    check (status in ('new', 'good', 'bad', 'called', 'won')),
  notes text check (char_length(notes) <= 2000),
  -- One row per business per city, so a weekly run can never add the same lead twice.
  dedupe_key text generated always as (lower(regexp_replace(name, '[^a-zA-Z0-9]', '', 'g')) || '|' || lower(city)) stored unique
);

create index prospects_found_on_idx on public.prospects (found_on desc);
create index prospects_status_idx on public.prospects (status);

-- Row level security: on, deny by default. The import Action connects as the database owner
-- (bypasses RLS). No policies for anon, so the public API key can neither read nor write.
alter table public.prospects enable row level security;

create policy "Admins can read prospects"
  on public.prospects for select
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update prospects"
  on public.prospects for update
  to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

revoke all on public.prospects from anon;
-- Admins may only change their own review fields; the lead details come from the import.
grant select on public.prospects to authenticated;
grant update (status, notes) on public.prospects to authenticated;
grant select, insert, update, delete on public.prospects to service_role;
