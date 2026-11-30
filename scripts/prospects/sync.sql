-- Run by .github/workflows/import-prospects.yml as the database owner (bypasses RLS).
-- :'payload' is a JSON array of new prospects, passed in as a psql variable (quoted safely by psql).
\set ON_ERROR_STOP on

with incoming as (
  select *
  from jsonb_to_recordset(:'payload'::jsonb) as x(
    found_on date, name text, city text, category text, phone text,
    website text, maps_url text, problem text, pitch text, opener text
  )
), inserted as (
  insert into public.prospects (found_on, name, city, category, phone, website, maps_url, problem, pitch, opener)
  select coalesce(found_on, current_date), name, city, category, phone, website, maps_url, problem, pitch, opener
  from incoming
  on conflict (dedupe_key) do nothing
  returning 1
)
select format('imported %s new, skipped %s already known',
  (select count(*) from inserted), (select count(*) from incoming) - (select count(*) from inserted));

-- Every prospect with Austin's review, for the next weekly run to learn from and to avoid repeats.
\echo PROSPECTS_EXPORT_BEGIN
select coalesce(jsonb_agg(jsonb_build_object(
  'name', name, 'city', city, 'found_on', found_on, 'status', status, 'notes', notes
) order by found_on, name), '[]'::jsonb)
from public.prospects;
\echo PROSPECTS_EXPORT_END
