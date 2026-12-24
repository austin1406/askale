import type { Metadata } from "next";

import { Section, SectionHeader } from "@/components/marketing/section";
import { ServiceCards } from "@/components/marketing/service-cards";
import { ClosingCta } from "@/components/marketing/closing-cta";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Services",
  description: `Websites, a simple CRM and automations for local businesses in ${site.areaServed.slice(0, 2).join(" and ")}: booking, missed-call text-back, review requests and AI chat.`,
};

export default function ServicesPage() {
  return (
    <>
      <Section>
        <SectionHeader
          title="A website and a CRM first. Automations when they save you time."
          body="Each piece is built once and reused across clients, which is why it's fast and fairly priced."
        />
        <div className="mt-10">
          <ServiceCards />
        </div>
      </Section>

      <ClosingCta
        title="Compare the three plans."
        body="Fixed prices: a one-time setup plus a small monthly fee."
        secondaryHref="/pricing"
        secondaryLabel="View pricing"
      />
    </>
  );
}
