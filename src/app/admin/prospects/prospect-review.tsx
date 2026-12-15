"use client";

import { useRef } from "react";

import { updateProspect } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { PROSPECT_STATUSES, PROSPECT_STATUS_LABELS, type ProspectStatus } from "@/lib/prospects";

/** Status saves as soon as it changes; notes save with the button. */
export function ProspectReview({ id, status, notes }: { id: string; status: ProspectStatus; notes: string | null }) {
  const form = useRef<HTMLFormElement>(null);
  return (
    <form ref={form} action={updateProspect} className="mt-4 flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`status-${id}`}>
        Status
      </label>
      <select
        id={`status-${id}`}
        name="status"
        defaultValue={status}
        onChange={() => form.current?.requestSubmit()}
        className="h-9 rounded-lg border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {PROSPECT_STATUSES.map((s) => (
          <option key={s} value={s}>
            {PROSPECT_STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      <label className="sr-only" htmlFor={`notes-${id}`}>
        Notes for the lead finder
      </label>
      <input
        id={`notes-${id}`}
        name="notes"
        defaultValue={notes ?? ""}
        maxLength={2000}
        placeholder="Why? (helps next week's run)"
        className="h-9 min-w-0 flex-1 basis-48 rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button type="submit" variant="outline" size="sm">
        Save
      </Button>
    </form>
  );
}
