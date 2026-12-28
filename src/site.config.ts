/**
 * Every piece of brand and business info lives here.
 * Pages read from this file; never hardcode the name, prices or contact details elsewhere.
 * When the brand name and domain are decided, change them here and the whole site updates.
 */
export const site = {
  name: "Askale",
  shortName: "Askale",
  url: "https://askale.app",
  tagline: "Websites, CRMs and automations for local businesses",
  motto: "Ask. Then scale.",
  description:
    "Fast websites, a simple CRM to track every customer and job, and time-saving automations for local businesses in the Dallas area. Fixed prices, no long contracts.",
  owner: "Austin",
  email: "hello@askale.app", // forwarded to Austin's inbox via Porkbun email forwarding
  bookingUrl: "/contact#book",
  calLink: "askale/free-30-minute-audit", // Cal.com username/event. Empty hides the calendar.
  region: "the Dallas area", // how the service area is described to visitors
  areaServed: ["Richardson, TX", "Irving, TX", "Dallas–Fort Worth"], // for search engines (business schema)
  pricing: [
    {
      id: "website",
      name: "Website",
      setup: 500,
      monthly: 50,
      blurb: "A fast, modern site that turns visitors into calls and bookings.",
      features: [
        "Up to 5 pages, built for phones first",
        "Contact or quote form that emails you, and nudges you if a lead waits",
        "A simple CRM on your phone: every customer, note and job",
        "Google-friendly setup: speed, local SEO, business schema",
        "Hosting, security updates and uptime monitoring",
        "Small text and photo changes each month",
        "A short monthly report: leads and jobs done",
      ],
    },
    {
      id: "website-automations",
      name: "Website + automations",
      setup: 750,
      monthly: 100,
      blurb: "Everything in Website, plus automations that save you hours each week.",
      featured: true,
      features: [
        "Everything in Website",
        "Online booking with automatic reminders",
        "Missed-call text-back and instant lead follow-up",
        "New-lead texts to your phone, AI replies after hours",
        "Review, rebooking and referral requests after each job",
        "A text inbox to read and answer customer texts in one place",
        "AI chat that answers your common questions",
        "A short monthly report: leads, bookings, reviews",
      ],
    },
    {
      id: "automations",
      name: "Automations only",
      setup: 350,
      monthly: 75,
      blurb: "Keep the website you have. Add the automations that save you hours each week.",
      features: [
        "Works with your current site: Wix, WordPress and more",
        "Online booking with automatic reminders",
        "Missed-call text-back and instant lead follow-up",
        "New-lead texts to your phone, AI replies after hours",
        "Review requests after each job",
        "AI chat that answers your common questions",
        "A short monthly report: leads, bookings, reviews",
      ],
    },
  ],
} as const;

export type Site = typeof site;
