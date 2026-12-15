#!/usr/bin/env bash
# One-off: create public.prospects from its migration if it's missing, and record it in
# Supabase's migration history so a later `supabase db push` doesn't try to apply it again.
set -euo pipefail
F=supabase/migrations/20261130000000_create_prospects.sql
if [ "$(psql "$DB_URL" -X -At -c "select to_regclass('public.prospects') is not null")" = t ]; then
  echo "prospects table already exists"; exit 0
fi
psql "$DB_URL" -X -q -v ON_ERROR_STOP=1 --single-transaction -f "$F" \
  -c "do \$\$ begin
        if to_regclass('supabase_migrations.schema_migrations') is not null then
          insert into supabase_migrations.schema_migrations (version) values ('20261130000000')
          on conflict do nothing;
        end if; end \$\$;"
echo "created prospects table"
