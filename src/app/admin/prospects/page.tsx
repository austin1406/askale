import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ProspectReview } from "@/app/admin/prospects/prospect-review";
import { requireAdmin } from "@/lib/admin-auth";
import { PROSPECT_STATUSES, PROSPECT_STATUS_LABELS, type Prospect } from "@/lib/prospects";

export const metadata: Metadata = { title: "Prospects" };

export default function ProspectsPage() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading prospects…</p>}>
      <Prospects />
    </Suspense>
  );
}

const dayFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

async function Prospects() {
  const { supabase } = await requireAdmin();
  // Reads as the signed-in admin: the "Admins can read prospects" RLS policy decides what comes back.
  const { data, error } = await supabase
    .from("prospects")
    .select("id, found_on, name, city, category, phone, website, maps_url, problem, pitch, opener, status, notes")
    .order("found_on", { ascending: false })
    .order("name")
    .limit(500);
  const prospects = (data ?? []) as Prospect[];
  const counts = Object.fromEntries(PROSPECT_STATUSES.map((s) => [s, prospects.filter((p) => p.status === s).length]));

  // Group by the week's run date, newest first.
  const weeks = new Map<string, Prospect[]>();
  for (const p of prospects) weeks.set(p.found_on, [...(weeks.get(p.found_on) ?? []), p]);

  return (
    <>
      <Link href="/admin" className="text-sm text-accent underline underline-offset-4">
        ← Admin
      </Link>
      <h1 className="font-display mt-4 text-3xl font-medium">Prospects</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Local businesses the weekly lead finder flagged in Richardson and Irving. Research only: nobody has been
        contacted. Mark each one so next Monday&apos;s run learns what you like.
      </p>

      <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
        {PROSPECT_STATUSES.map((s) => (
          <li key={s} className="rounded-full border border-border bg-card px-3 py-1">
            {PROSPECT_STATUS_LABELS[s]}: {counts[s]}
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" className="mt-6 rounded-lg bg-accent-soft px-3 py-2 text-sm text-destructive">
          Couldn&apos;t load prospects: {error.message}
        </p>
      )}

      {!error && prospects.length === 0 && (
        <p className="mt-10 text-muted-foreground">No prospects yet. They appear after the next weekly run.</p>
      )}

      {[...weeks].map(([day, list]) => (
        <section key={day} className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Found {dayFmt.format(new Date(day))} · {list.length}
          </h2>
          <ul className="mt-4 space-y-4">
            {list.map((p) => (
              <li key={p.id} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-medium">
                    {p.maps_url ? (
                      <a className="underline underline-offset-4" href={p.maps_url} target="_blank" rel="noreferrer">
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                    <span className="text-muted-foreground">
                      {" "}
                      · {p.category ? `${p.category}, ` : ""}
                      {p.city}
                    </span>
                  </p>
                  <p className="flex flex-wrap gap-x-4 text-sm">
                    {p.phone && (
                      <a className="text-accent underline underline-offset-4" href={`tel:${p.phone}`}>
                        {p.phone}
                      </a>
                    )}
                    {p.website && /^https?:\/\//.test(p.website) ? (
                      <a className="text-accent underline underline-offset-4" href={p.website} target="_blank" rel="noreferrer">
                        Website
                      </a>
                    ) : (
                      <span className="text-muted-foreground">No website</span>
                    )}
                  </p>
                </div>
                <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
                  {p.problem && (
                    <>
                      <dt className="text-muted-foreground">What&apos;s wrong</dt>
                      <dd>{p.problem}</dd>
                    </>
                  )}
                  {p.pitch && (
                    <>
                      <dt className="text-muted-foreground">Pitch</dt>
                      <dd>{p.pitch}</dd>
                    </>
                  )}
                  {p.opener && (
                    <>
                      <dt className="text-muted-foreground">Opener</dt>
                      <dd className="italic">&ldquo;{p.opener}&rdquo;</dd>
                    </>
                  )}
                </dl>
                <ProspectReview id={p.id} status={p.status} notes={p.notes} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
