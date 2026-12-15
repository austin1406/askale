/** Review marks for prospects; must match the check constraint on public.prospects.status. */
export const PROSPECT_STATUSES = ["new", "good", "bad", "called", "won"] as const;
export type ProspectStatus = (typeof PROSPECT_STATUSES)[number];

export const PROSPECT_STATUS_LABELS: Record<ProspectStatus, string> = {
  new: "New",
  good: "Good fit",
  bad: "Not a fit",
  called: "Called",
  won: "Won",
};

export type Prospect = {
  id: string;
  found_on: string;
  name: string;
  city: string;
  category: string | null;
  phone: string | null;
  website: string | null;
  maps_url: string | null;
  problem: string | null;
  pitch: string | null;
  opener: string | null;
  status: ProspectStatus;
  notes: string | null;
};
