import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Ruler } from "@/components/ruler";
import { cn } from "@/lib/utils";
import { steps } from "@/lib/content";

/**
 * The process as one ruler timeline: Ask, Plan, Build, Scale marked along a single strip.
 * Used in full on /process and, with a link to it, on the home page.
 */
export function ProcessSteps({ variant = "full" }: { variant?: "full" | "compact" }) {
  return (
    <div className="mt-12">
      <Ruler className="hidden text-foreground/30 md:block" />
      <ol className="border-l border-foreground/30 md:grid md:grid-cols-4 md:border-l-0">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={step.title} className="relative pb-8 pl-6 md:pb-0 md:pl-0 md:pr-8">
              {/* The mark on the ruler (desktop) or on the vertical line (phone). */}
              <span
                aria-hidden
                className={cn(
                  "absolute top-1.5 -left-[5px] size-[9px] rounded-full md:static md:-mt-[7px] md:block md:h-5 md:w-px md:rounded-none",
                  last ? "bg-accent" : "bg-foreground",
                )}
              />
              <p className={cn("font-display text-3xl font-medium leading-none md:mt-4", last && "text-accent")}>
                {step.mark}
              </p>
              <h3 className="mt-3 font-semibold">
                {step.title}
                <span className="block text-sm font-normal text-muted-foreground">{step.when}</span>
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-muted-foreground text-pretty">{step.body}</p>
            </li>
          );
        })}
      </ol>

      {variant === "compact" && (
        <Link
          href="/process"
          className="mt-8 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline decoration-foreground/30 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          See the full process <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
