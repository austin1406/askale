import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn, usd } from "@/lib/utils";
import { site } from "@/site.config";

/**
 * The pricing tiers from site.config.ts, as one ruled comparison rather than three floating cards.
 * `variant="full"` (the /pricing page) lists every feature; `variant="compact"` (home) shows price and blurb.
 */
export function PricingCards({ variant = "full" }: { variant?: "full" | "compact" }) {
  return (
    <div className="mt-12 grid border-y border-foreground lg:grid-cols-3">
      {site.pricing.map((plan, i) => {
        const featured = "featured" in plan && plan.featured;
        // On the home page the outer plans sit on dark coffee and the featured one stays light.
        const dark = variant === "compact" && !featured;
        return (
          <div
            key={plan.id}
            className={cn(
              "flex flex-col py-8 sm:px-6 lg:px-8",
              i > 0 && "border-t border-border lg:border-t-0 lg:border-l",
              featured && "-mx-4 bg-card px-4 sm:mx-0",
              dark && "-mx-4 border-foreground bg-foreground px-4 text-background sm:mx-0",
            )}
          >
            <h3 className="font-display text-2xl font-medium">{plan.name}</h3>
            <p className={cn("mt-2 text-sm text-pretty", dark ? "text-background/70" : "text-muted-foreground")}>{plan.blurb}</p>

            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl font-medium tabular-nums">{usd(plan.setup)}</span>
              <span className={cn("text-sm tabular-nums", dark ? "text-background/70" : "text-muted-foreground")}>setup + {usd(plan.monthly)}/mo</span>
            </p>

            {variant === "full" ? (
              <>
                <ul className="mt-6 flex-1 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="border-t border-border py-2.5">
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" variant={featured ? "default" : "outline"} className="mt-6 w-full">
                  <Link href={site.bookingUrl}>Start with a free audit</Link>
                </Button>
              </>
            ) : (
              <Link
                href="/pricing"
                className={cn(
                  "mt-6 inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium underline transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  dark
                    ? "decoration-background/40 hover:decoration-background focus-visible:ring-offset-foreground"
                    : "decoration-foreground/30 hover:text-accent hover:decoration-accent focus-visible:ring-offset-background",
                )}
              >
                See what&apos;s included <ArrowRight className="size-3.5" />
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
