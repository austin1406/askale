/**
 * Where a visitor came from, read from utm_ tags on the link they used
 * (for example askale.app/?utm_source=flyer&utm_medium=qr). Shared by the browser and the server.
 */
export const UTM_STORAGE_KEY = "askale:utm";
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
export const LEAD_SOURCE = "website_contact_form";

const clean = (v: string | null | undefined) =>
  (v ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9 _.\-]/g, "")
    .slice(0, 60);

/** Reads utm_ tags from a query string. Returns null when there are none. */
export function readUtm(search: string): Record<string, string> | null {
  const params = new URLSearchParams(search);
  const out: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = clean(params.get(k));
    if (v) out[k] = v;
  }
  return Object.keys(out).length ? out : null;
}

/** Turns the stored tags into a short label like "flyer / qr / spring". Untrusted input in, safe text out. */
export function utmLabel(raw: string | null | undefined): string {
  if (!raw) return "";
  try {
    const obj = JSON.parse(raw) as Record<string, unknown>;
    return UTM_KEYS.map((k) => clean(typeof obj[k] === "string" ? (obj[k] as string) : ""))
      .filter(Boolean)
      .join(" / ");
  } catch {
    return "";
  }
}

/** The value saved in leads.source: the form, plus where the visitor came from when known. */
export function leadSource(label: string) {
  return label ? `${LEAD_SOURCE} (utm: ${label})` : LEAD_SOURCE;
}

/** Pulls the label back out of leads.source for display. */
export function utmFromSource(source: string | null | undefined) {
  return source?.match(/\(utm: (.+)\)$/)?.[1] ?? "";
}
