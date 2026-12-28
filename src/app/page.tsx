import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PricingCards } from "@/components/marketing/pricing-cards";
import { ProcessSteps } from "@/components/marketing/process-steps";
import { FaqList } from "@/components/marketing/faq-list";
import { ClosingCta } from "@/components/marketing/closing-cta";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/content";
import { site } from "@/site.config";


const pillars = [
  {
    name: "Website",
    line: "A fast, mobile-first site that explains what you do and makes it easy to call, book or ask for a quote.",
    details: [
      "Up to 5 pages, built for phones first",
      "Contact or quote form that emails you",
      "Local SEO, speed and business details Google reads",
      "Hosting, security updates and uptime monitoring",
    ],
  },
  {
    name: "CRM",
    line: "Every customer, note and job in one place, with a simple board that tracks each lead from first call to finished.",
    details: [
      "One record per customer, with notes and history",
      "A simple board from new lead to done",
      "Tasks so follow-ups don't slip",
    ],
  },
  {
    name: "Automations",
    line: "Online booking, missed-call text-back and review requests that run on their own, so fewer leads slip away.",
    details: [
      "Online booking with automatic reminders",
      "Missed-call text-back and instant lead follow-up",
      "New-lead texts to your phone and AI replies after hours",
      "Review requests after each job",
      "AI chat that answers your common questions",
    ],
  },
];

const board = [
  { stage: "New", cards: [["Maria G.", "Water heater quote"], ["Corner Bakery", "Catering order"]] },
  { stage: "Quoted", cards: [["J. Patel", "Kitchen remodel"]] },
  { stage: "Booked", cards: [["Lee Family", "Thu 9:00 AM"], ["R. Okafor", "Fri 2:00 PM"]] },
  { stage: "Done", cards: [["T. Nguyen", "Review requested"]] },
];

const link =
  "inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline decoration-foreground/30 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function Home() {
  return (
    <div className="bg-background">
      {/* 1. Dark, typographic hero. */}
      <section className="bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 md:pt-28 md:pb-20">
          <h1 className="font-display max-w-4xl text-[2.6rem] leading-[1.03] sm:text-[4rem] lg:text-[4.8rem]">
            The website and back office your business has been missing.
          </h1>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-lg text-background/70 text-pretty">
              Websites, CRMs and automations for local businesses, at a fixed price agreed before
              any work starts.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-background text-foreground hover:bg-background/85 focus-visible:ring-offset-foreground"
              >
                <Link href={site.bookingUrl}>
                  Book a free audit <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/85 focus-visible:ring-offset-foreground"
              >
                <Link href="/pricing">See pricing</Link>
              </Button>
            </div>
          </div>

          <ul className="mt-14 grid border-t border-background/20 md:mt-20 md:grid-cols-3">
            {pillars.map((p, i) => (
              <li
                key={p.name}
                className={`border-b border-background/20 py-5 md:border-b-0 md:py-6 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}
              >
                <a href={`#${p.name.toLowerCase()}`} className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60">
                  <p className="font-display text-2xl">{p.name}</p>
                  <p className="mt-1.5 text-background/70 transition-colors duration-150 group-hover:text-background">{p.line}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. What's included: the three pillars in detail, heading pinned on the left. */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">What&apos;s included</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">
            Start with a website and CRM. Add automations when they&apos;ll save you time.
          </p>
          <Link href="/services" className={`mt-6 ${link}`}>
            All services <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="border-t border-foreground">
          {pillars.map((p) => (
            <div
              key={p.name}
              id={p.name.toLowerCase()}
              className="grid scroll-mt-24 gap-4 border-b border-border py-8 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
              <h3 className="font-display text-2xl">{p.name}</h3>
              <ul className="grid gap-x-8 gap-y-2.5 text-muted-foreground sm:grid-cols-2">
                {p.details.map((d) => (
                  <li key={d} className="text-pretty">{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What the CRM looks like: one framed example, no floating chips. */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 className="font-display text-4xl leading-tight text-balance sm:text-5xl">
              Every job, from first call to finished.
            </h2>
            <p className="max-w-md text-muted-foreground md:justify-self-end">
              Your leads, quotes and bookings on one board, so nothing gets lost between jobs.
            </p>
          </div>
          <figure className="mt-10">
            <div className="overflow-hidden rounded-lg border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border px-4 py-3 text-sm sm:px-5">
                <span className="font-medium">Jobs</span>
                <span className="text-muted-foreground tabular-nums">6 open</span>
              </div>
              <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
                {board.map((col) => (
                  <div key={col.stage} className="bg-background p-3 sm:p-4">
                    <p className="text-xs font-medium text-muted-foreground">
                      {col.stage} <span className="tabular-nums">· {col.cards.length}</span>
                    </p>
                    <ul className="mt-3 space-y-2">
                      {col.cards.map(([who, what]) => (
                        <li key={who} className="rounded-md border border-border bg-card px-3 py-2.5 text-sm">
                          <p className="font-medium">{who}</p>
                          <p className="text-muted-foreground">{what}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">Example board with sample customers.</figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Process. */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <h2 className="font-display max-w-2xl text-4xl leading-tight sm:text-5xl">Live in about two weeks.</h2>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">You always know what&apos;s next and what it costs.</p>
          <ProcessSteps variant="compact" />
        </div>
      </section>

      {/* 5. Who you work with. */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <p className="font-display max-w-4xl text-3xl leading-snug text-balance sm:text-[2.6rem]">
            &ldquo;You work with me directly, from the first call through launch and after. No
            hand-offs, and a fixed price we agree on before any work starts.&rdquo;
          </p>
          <p className="mt-6 text-muted-foreground">
            {site.owner}, founder of {site.name} ·{" "}
            <Link href="/about" className={link}>
              About me
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Pricing. */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Fixed pricing</h2>
            <p className="max-w-md text-muted-foreground md:justify-self-end">
              One-time setup plus a small monthly fee, agreed before any work starts.
            </p>
          </div>
          <PricingCards variant="compact" />
        </div>
      </section>

      {/* 7. A few common questions. */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Questions</h2>
            <Link href="/faq" className={`mt-6 ${link}`}>
              All questions <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <FaqList items={faqs.slice(1, 5)} />
        </div>
      </section>

      {/* 8. Close. */}
      <ClosingCta
        title="Start with a free 30-minute audit."
        body="You'll get a short list of quick wins for your business, whether you hire me or not."
      />
    </div>
  );
}
