import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";

import { CalEmbed } from "@/components/cal-embed";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a free 30-minute audit call with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <h1 className="font-display text-[2.6rem] leading-[1.02] font-medium text-balance sm:text-6xl">
          Book a free 30-minute audit
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted-foreground text-pretty">
          We&apos;ll look at how customers find you today, and I&apos;ll point out the quickest
          wins. No pressure to buy anything.
        </p>
        <ul className="mt-8 space-y-3 text-muted-foreground">
          <li className="flex items-center gap-3">
            <Mail className="size-4 shrink-0" aria-hidden />
            <a
              href={`mailto:${site.email}`}
              className="underline decoration-foreground/30 transition-colors duration-150 hover:text-foreground"
            >
              {site.email}
            </a>
            <CopyButton value={site.email} label="Copy" />
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="size-4 shrink-0" aria-hidden />
            Serving {site.region}
          </li>
          <li className="flex items-center gap-3">
            <Clock className="size-4 shrink-0" aria-hidden />
            Replies within one business day
          </li>
        </ul>
      </div>

      <div className="space-y-12">
        {site.calLink && (
          <div id="book" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-2xl font-medium">Pick a time</h2>
            <CalEmbed />
          </div>
        )}
        <div id={site.calLink ? "message" : "book"} className="scroll-mt-24">
          <h2 className="mb-4 font-display text-2xl font-medium">
            {site.calLink ? "Or send me a message" : "Send me a message"}
          </h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
