# Prospects (weekly lead finder)

Every Monday morning a scheduled Claude task in the BIZ project finds about 10 local businesses in Richardson and Irving that could use a website or automations. It never contacts them. The leads show up at **askale.app/admin/prospects**, where you mark each one so the next run learns what you like.

## How it flows
1. The weekly run researches leads, then starts the **Import prospects** GitHub Action with them as JSON.
2. The Action (`.github/workflows/import-prospects.yml`) connects with the `SUPABASE_DB_URL` secret (the same one backups use) and runs `scripts/prospects/sync.sql`: it inserts new prospects, skips any business already saved (same name + city), and prints every prospect's status and notes between `PROSPECTS_EXPORT_BEGIN` / `PROSPECTS_EXPORT_END`.
3. The run reads that output from the job log to avoid repeats and to learn from your marks.
4. In /admin/prospects you set a status (New, Good fit, Not a fit, Called, Won) and an optional note ("too big", "loved the opener"). Notes are the most useful signal for the next run.

## One-time setup
1. Apply the migration: `npx supabase db push` (creates `public.prospects` with RLS: admins can read it and change only status and notes; the public key can't touch it).
2. Nothing else: the Action reuses the existing `SUPABASE_DB_URL` repository secret.

## Run it by hand
GitHub → Actions → Import prospects → Run workflow. Paste a JSON array like the one below, or leave `[]` to only print the current statuses.

```json
[{"found_on":"2026-11-29","name":"Jojo Car Repair","city":"Irving","category":"Auto repair",
  "phone":"(972) 904-1857","website":"none","maps_url":"https://www.google.com/maps/search/?api=1&query=Jojo+Car+Repair+Irving+TX",
  "problem":"4.9 stars from 183 reviews, no website","pitch":"Website + review requests","opener":"Your customers clearly love you..."}]
```

Fields: `name` and `city` are required; `found_on`, `category`, `phone`, `website`, `maps_url`, `problem`, `pitch`, `opener` are optional. At most 50 per run.
