/** Shared marketing copy used across the home page and its dedicated sub-pages. */

import { usd } from "@/lib/utils";
import { site } from "@/site.config";

const automationsOnly = site.pricing.find((p) => p.id === "automations")!;

export const steps = [
  {
    mark: "Ask",
    when: "Day 0",
    title: "Free audit call",
    body: "30 minutes on how customers find you and what eats your week. You leave with a list of quick wins.",
  },
  {
    mark: "Plan",
    when: "Day 1",
    title: "One-page proposal",
    body: "What I'll build, what changes for you, a fixed price and a date. No hourly billing.",
  },
  {
    mark: "Build",
    when: "Week 1–2",
    title: "Build and review",
    body: "A live preview link you can click through, with two rounds of changes before anything goes live.",
  },
  {
    mark: "Scale",
    when: "Ongoing",
    title: "Launch and look after it",
    body: "Your domain connected, a short walkthrough video, then monthly updates, monitoring and small changes.",
  },
] as const;

export const faqs = [
  {
    q: "Why are your prices so low?",
    a: "I'm a computer science student building a portfolio of real local work. The lower price is a trade: if you're happy, I ask for a testimonial and a Google review.",
  },
  {
    q: "What does the monthly fee cover?",
    a: "Hosting, security and software updates, uptime monitoring, small text and photo changes, and keeping any automations running. Automation plans include up to 500 texts a month; if you need more, it's $10 for each extra 250.",
  },
  {
    q: "Who owns the website?",
    a: "You do. The domain, content and data are in your name. The monthly service can be cancelled with 30 days' notice.",
  },
  {
    q: "How long does it take?",
    a: "Most websites go live in one to two weeks once I have your content and photos. Each automation adds a few days.",
  },
  {
    q: "Do I need to be good with tech?",
    a: "No. I set everything up, record a short walkthrough, and you can text me for small changes.",
  },
  {
    q: "I already have a website. Can you just add automations?",
    a: `Yes. The ${automationsOnly.name} plan (${usd(automationsOnly.setup)} setup + ${usd(automationsOnly.monthly)}/mo) adds them to the site you already have. On the audit call we'll check that your site can support them.`,
  },
] as const;
