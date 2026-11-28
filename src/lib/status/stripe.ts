import "server-only";

import { getJson, off, type ServiceStatus } from "./types";

/*
 * Askale's own billing at a glance: care plans and monthly income, unpaid invoices,
 * failed subscription payments, balance and the next payout.
 * Uses a Stripe *restricted* key with read-only access, so the admin page can see
 * money but never move it (see docs/setup-admin-status.md).
 */

const API = "https://api.stripe.com/v1";
const DASH = "https://dashboard.stripe.com";

type List<T> = { data: T[]; has_more: boolean };
type Money = { amount: number; currency: string };
type Customer = { name?: string | null; email?: string | null } | string | null;
type Subscription = {
  id: string;
  status: string;
  customer: Customer;
  items: { data: { quantity?: number; price: { unit_amount: number | null; recurring: { interval: string; interval_count: number } | null } }[] };
};
type Invoice = {
  id: string;
  customer_name: string | null;
  customer_email: string | null;
  amount_remaining: number;
  due_date: number | null;
  created: number;
};
type Payout = { amount: number; arrival_date: number; status: string };

const usd = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);

const day = (unix: number) => new Date(unix * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Chicago" });

function who(c: Customer, fallback = "Unknown client") {
  if (!c || typeof c === "string") return fallback;
  return c.name || c.email || fallback;
}

/** Monthly value of a subscription, in cents (yearly plans count as 1/12 per month). */
function monthly(sub: Subscription) {
  return sub.items.data.reduce((sum, item) => {
    const p = item.price;
    if (!p.unit_amount || !p.recurring) return sum;
    const months = p.recurring.interval === "year" ? 12 * p.recurring.interval_count : p.recurring.interval === "month" ? p.recurring.interval_count : 0;
    return months ? sum + (p.unit_amount * (item.quantity ?? 1)) / months : sum;
  }, 0);
}

export async function paymentsStatus(): Promise<ServiceStatus> {
  const key = process.env.STRIPE_READ_KEY;
  if (!key) return off("Not connected: add STRIPE_READ_KEY", DASH);

  const get = <T>(path: string) => getJson<T>(`${API}${path}`, { headers: { Authorization: `Bearer ${key}` } }).then((r) => r.data);

  const [subs, open, balance, payouts] = await Promise.all([
    get<List<Subscription>>("/subscriptions?status=all&limit=100&expand[]=data.customer"),
    get<List<Invoice>>("/invoices?status=open&limit=100"),
    get<{ available: Money[]; pending: Money[] }>("/balance"),
    get<List<Payout>>("/payouts?limit=1"),
  ]);

  const now = Date.now() / 1000;
  const active = subs.data.filter((s) => s.status === "active" || s.status === "past_due");
  const failing = subs.data.filter((s) => s.status === "past_due" || s.status === "unpaid");
  const overdue = open.data.filter((i) => i.due_date && i.due_date < now);
  const mrr = active.reduce((sum, s) => sum + monthly(s), 0);

  const sumUsd = (list: Money[]) => list.filter((b) => b.currency === "usd").reduce((s, b) => s + b.amount, 0);
  const available = sumUsd(balance.available);
  const pending = sumUsd(balance.pending);
  const payout = payouts.data[0];

  const items: NonNullable<ServiceStatus["items"]> = [
    ...failing.map((s) => ({
      label: `${who(s.customer)}: care plan payment failed`,
      meta: s.status === "unpaid" ? "unpaid, charges stopped" : "past due, Stripe is retrying",
      href: `${DASH}/subscriptions/${s.id}`,
      tone: "warn" as const,
    })),
    ...overdue.map((i) => ({
      label: `${i.customer_name || i.customer_email || "Client"}: ${usd(i.amount_remaining)} overdue`,
      meta: `was due ${day(i.due_date!)}`,
      href: `${DASH}/invoices/${i.id}`,
      tone: "warn" as const,
    })),
  ];
  const waiting = open.data.length - overdue.length;
  if (waiting > 0) {
    const total = open.data.filter((i) => !overdue.includes(i)).reduce((s, i) => s + i.amount_remaining, 0);
    items.push({ label: `${waiting} invoice${waiting === 1 ? "" : "s"} waiting to be paid`, meta: `${usd(total)} total`, href: `${DASH}/invoices?status=open` });
  }
  items.push({
    label: `Balance: ${usd(available)} available`,
    meta: pending ? `${usd(pending)} on the way` : undefined,
    href: `${DASH}/balance`,
  });
  if (payout) {
    items.push({
      label: `${payout.status === "paid" ? "Last" : "Next"} payout: ${usd(payout.amount)}`,
      meta: `${payout.status === "paid" ? "arrived" : "arrives"} ${day(payout.arrival_date)}`,
      href: `${DASH}/payouts`,
    });
  }

  const problems = failing.length + overdue.length;
  const plans = active.length ? `${active.length} care plan${active.length === 1 ? "" : "s"} · ${usd(mrr)}/mo` : "No care plans yet";

  return {
    state: problems ? "warn" : "ok",
    summary: problems ? `${plans} · ${problems} need${problems === 1 ? "s" : ""} a look` : plans,
    items: items.slice(0, 6),
    href: DASH,
  };
}
