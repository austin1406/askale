import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/site.config";

/** The closing band at the end of every page: one statement, one booking button. */
export function ClosingCta({
  title,
  body,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1fr_auto] md:items-end md:py-20">
        <div>
          <h2 className="font-display text-3xl leading-tight font-medium text-balance sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-lg text-background/70 text-pretty">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {secondaryHref && secondaryLabel && (
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-background hover:bg-background/10 focus-visible:ring-offset-foreground"
            >
              <Link href={secondaryHref}>
                {secondaryLabel} <ArrowRight />
              </Link>
            </Button>
          )}
          <Button
            asChild
            size="lg"
            className="bg-background text-foreground hover:bg-background/85 focus-visible:ring-offset-foreground"
          >
            <Link href={site.bookingUrl}>Book a free audit</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
