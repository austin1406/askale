import Link from "next/link";

import { site } from "@/site.config";

/** Why the prices are lower than an agency's: a one-person business and reused building blocks. */
export function HonestTrade() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.4fr] md:gap-16 md:py-20">
        <h2 className="font-display text-3xl leading-tight font-medium text-balance sm:text-4xl">Why the prices are lower</h2>
        <div className="max-w-xl">
          <p className="text-lg text-pretty">
            {site.name} is a one-person business, so there&apos;s no office, sales team or account
            managers to pay for. Each piece is built once and reused across clients, which keeps
            setup fast and the price fixed.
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
