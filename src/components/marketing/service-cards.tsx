import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { site } from "@/site.config";

const [website, both, automationsOnly] = site.pricing;
const automationPlans = [both.name, automationsOnly.name];

const services = [
  {
    title: "A website that earns its keep",
    body: "Fast on a phone, clear about what you do and where, and set up so Google can find you locally.",
    plans: [website.name, both.name],
  },
  {
    title: "A CRM for every customer and job",
    body: "Every customer, note and job in one place, a simple board from new lead to done, and tasks so nothing slips.",
    plans: [website.name, both.name],
  },
  {
    title: "Online booking",
    body: "Customers pick a time at any hour. Automatic reminders cut no-shows.",
    plans: automationPlans,
  },
  {
    title: "Missed-call text-back",
    body: "Miss a call on a job and the caller gets a text in seconds, not a voicemail.",
    plans: automationPlans,
  },
  {
    title: "More Google reviews",
    body: "A short, friendly review request goes out after every job.",
    plans: automationPlans,
  },
  {
    title: "AI chat for your FAQs",
    body: "Answers the questions you hear every day, in your words, with your prices.",
    plans: automationPlans,
  },
  {
    title: "Custom automations",
    body: "Quotes, follow-ups, invoices, weekly reports. If you do it by hand every week, it can probably run on its own.",
    plans: ["Ask on the audit call"],
  },
];

const cols = "md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,13rem)]";

/**
 * Services as a ruled list: what it is, what changes for the owner, and which plan includes it.
 * `variant="compact"` (home page) shows the first three and links to /services.
 */
export function ServiceCards({ variant = "full" }: { variant?: "full" | "compact" }) {
  const items = variant === "compact" ? services.slice(0, 3) : services;

  return (
    <div>
      <div className={`hidden gap-8 border-b border-foreground pb-2 text-xs text-muted-foreground md:grid ${cols}`}>
        <span>Service</span>
        <span>What changes for you</span>
        <span>Included in</span>
      </div>
      <ul className="border-t border-foreground md:border-t-0">
        {items.map((s) => (
          <li key={s.title} className={`grid gap-1.5 border-b border-border py-5 md:gap-8 md:py-6 ${cols}`}>
            <h3 className="font-display text-xl leading-snug font-medium">{s.title}</h3>
            <p className="max-w-prose text-muted-foreground text-pretty">{s.body}</p>
            <p className="text-sm md:pt-1">
              <span className="text-muted-foreground md:hidden">Included in: </span>
              {s.plans.map((plan, i) => (
                <span key={plan} className="md:block">
                  {plan}
                  {i < s.plans.length - 1 && <span className="md:hidden">, </span>}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>

      {variant === "compact" && (
        <Link
          href="/services"
          className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline decoration-foreground/30 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          All seven services, including automations <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
