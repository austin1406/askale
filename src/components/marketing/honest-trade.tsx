import Link from "next/link";

import { site } from "@/site.config";

/**
 * The honest trade, signed: why the prices are low. This is the differentiator,
 * so it sits on the home page instead of only inside the FAQ.
 */
export function HonestTrade() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-20">
        <h2 className="font-display text-3xl leading-tight font-medium text-balance sm:text-4xl">Why the prices are this low</h2>
        <div className="max-w-xl">
          <p className="text-lg text-pretty">
            I&apos;m a computer science student building a portfolio of real local work. The lower
            price is a trade: if you&apos;re happy, I ask for a testimonial and a Google review.
          </p>
          <p className="mt-4 text-muted-foreground">
            <Link
              href="/about"
              className="underline decoration-foreground/30 transition-colors duration-150 hover:text-accent hover:decoration-accent"
            >
              More about me
            </Link>
          </p>
          <p className="mt-5 font-hand text-3xl leading-none text-accent">— {site.owner}</p>
        </div>
      </div>
    </section>
  );
}
