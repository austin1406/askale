import { usd } from "@/lib/utils";
import { site } from "@/site.config";

/**
 * The hero object: a sample of the one-page proposal every client gets after the audit call.
 * Real deliverable, real prices from site.config, nothing invented.
 */
export function HeroVisual() {
  const plan = site.pricing[0];

  return (
    <figure className="mx-auto w-full max-w-[460px] lg:mr-0">
      <div className="relative">
        {/* A second sheet peeking out underneath, so it reads as paper, not a UI card. */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-2 translate-y-2 rotate-[1.5deg] rounded-sm border border-border bg-muted"
        />

        <div className="relative -rotate-[0.75deg] rounded-sm border border-border bg-card px-6 pt-6 pb-7 shadow-[var(--shadow-float)] sm:px-8 sm:pt-8">
          <div className="flex items-baseline justify-between gap-4 border-b border-foreground pb-3">
            <p className="font-display text-xl font-medium">Proposal</p>
            <p className="text-xs text-muted-foreground">
              Prepared by {site.owner}
            </p>
          </div>

          <dl className="text-sm">
            {[
              ["For", "Your business"],
              [
                "What I'll build",
                `${plan.name}: ${plan.features[0].toLowerCase()}`,
              ],
              ["Live in", "About two weeks"],
              ["Billing", "Fixed, never hourly"],
            ].map(([term, value]) => (
              <div
                key={term}
                className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-border py-2.5"
              >
                <dt className="text-muted-foreground">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-muted-foreground">One-time setup</p>
              <p className="font-display text-4xl font-medium tabular-nums">
                {usd(plan.setup)}
              </p>
            </div>
            <p className="pb-1 text-right text-sm text-muted-foreground tabular-nums">
              then {usd(plan.monthly)}/mo
              <br />
              cancel with 30 days&apos; notice
            </p>
          </div>

          <p className="mt-6 font-hand text-2xl leading-tight text-accent">
            Price is agreed before I start. — {site.owner}
          </p>
        </div>
      </div>

      <figcaption className="mt-5 text-center text-sm text-muted-foreground lg:text-left">
        Sample of the one-page proposal you get the day after your audit call.
      </figcaption>
    </figure>
  );
}
