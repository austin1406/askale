import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { HeroVisual } from "@/components/marketing/hero-visual";
import { Section, SectionHeader } from "@/components/marketing/section";
import { ServiceCards } from "@/components/marketing/service-cards";
import { PricingCards } from "@/components/marketing/pricing-cards";
import { ProcessSteps } from "@/components/marketing/process-steps";
import { HonestTrade } from "@/components/marketing/honest-trade";
import { Scribble } from "@/components/hand";
import { Ruler } from "@/components/ruler";
import { Button } from "@/components/ui/button";
import { site } from "@/site.config";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-10">
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-12 pb-16 sm:px-6 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-24">
          <div>
            <h1 className="font-display text-[2.75rem] leading-[1.02] font-medium sm:text-[4rem] lg:text-[4.4rem]">
              <span className="block text-balance">Ask what&apos;s slowing you down.</span>
              <span className="relative mt-1 inline-block text-accent">
                Then scale.
                <Scribble className="absolute -bottom-3 left-0" />
              </span>
            </h1>
            <p className="mt-7 max-w-md text-lg text-muted-foreground text-pretty">
              I&apos;m {site.owner}. I build fast websites and simple automations for local
              businesses in {site.areaServed.slice(0, 2).join(" and ").replaceAll(", TX", "")}, at
              fixed prices.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link href={site.bookingUrl}>
                  Book a free 30-min audit <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/services">See what I build</Link>
              </Button>
            </div>
          </div>
          <div className="animate-rise">
            <HeroVisual />
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between font-hand text-xl leading-none">
            <span className="text-muted-foreground">ask</span>
            <span className="text-accent">then scale →</span>
          </div>
          <Ruler className="mt-2 text-foreground/20" />
        </div>
      </section>

      {/* Services teaser */}
      <Section>
        <SectionHeader
          title="A website first. Automations when they save you time."
          body="Every piece has a fixed price, and you can add automations later."
        />
        <div className="mt-10">
          <ServiceCards variant="compact" />
        </div>
      </Section>

      {/* Process teaser */}
      <Section className="bg-card">
        <SectionHeader
          stacked
          title={<>Ask on day 0. Live in about two weeks.</>}
          body="You always know what's next and what it costs."
        />
        <ProcessSteps variant="compact" />
      </Section>

      <HonestTrade />

      {/* Pricing teaser */}
      <Section>
        <SectionHeader
          title="Three plans. One-time setup, small monthly fee."
          body="Fixed prices, agreed before any work starts. Cancel the monthly service anytime with 30 days' notice."
        />
        <PricingCards variant="compact" />
      </Section>

      {/* Closing CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-lg bg-foreground px-6 py-14 text-background sm:px-12 sm:py-16">
          <Ruler className="absolute inset-x-0 bottom-0 h-4 text-background/20" />
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_auto] md:items-end">
            <div>
              <h2 className="font-display text-4xl leading-[1.02] font-medium text-balance sm:text-6xl">
                Not sure where to start? Ask.
              </h2>
              <p className="mt-4 max-w-lg text-background/65">
                Book a free 30-minute audit. You&apos;ll get a short list of quick wins for your
                business, whether you hire me or not.
              </p>
            </div>
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90">
              <Link href={site.bookingUrl}>
                Book a free audit <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
