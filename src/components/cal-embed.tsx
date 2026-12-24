"use client";

import { useEffect } from "react";

import { site } from "@/site.config";

const NAMESPACE = "audit";
const ELEMENT_ID = "cal-inline-audit";

type CalFn = ((...args: unknown[]) => void) & {
  q?: unknown[];
  ns?: Record<string, (...args: unknown[]) => void>;
  loaded?: boolean;
};

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

/**
 * Loads Cal.com's official embed script once (their standard loader, no npm dependency).
 * Calls made before the script arrives are queued and replayed by it.
 */
function loadCal(): CalFn {
  if (window.Cal) return window.Cal;
  const cal = function (...args: unknown[]) {
    const c = window.Cal!;
    if (!c.loaded) {
      c.ns = {};
      c.q = c.q || [];
      const script = document.createElement("script");
      script.src = "https://app.cal.com/embed/embed.js";
      script.async = true;
      document.head.appendChild(script);
      c.loaded = true;
    }
    if (args[0] === "init") {
      const api = function (...a: unknown[]) {
        (api as CalFn).q!.push(a);
      } as CalFn;
      api.q = [];
      const ns = args[1];
      if (typeof ns === "string") {
        c.ns![ns] = c.ns![ns] || api;
        (c.ns![ns] as CalFn).q!.push(args);
        c.q!.push(["initNamespace", ns]);
      } else {
        c.q!.push(args);
      }
      return;
    }
    c.q!.push(args);
  } as CalFn;
  window.Cal = cal;
  return cal;
}

/**
 * Inline Cal.com booking calendar, sized by Cal itself (no fixed height, no clipping on phones)
 * and themed with the brand colours. Set `calLink` in site.config.ts; empty hides it.
 */
export function CalEmbed() {
  useEffect(() => {
    if (!site.calLink) return;
    const Cal = loadCal();
    Cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    const ns = window.Cal!.ns![NAMESPACE];
    ns("inline", {
      elementOrSelector: `#${ELEMENT_ID}`,
      calLink: site.calLink,
      config: { layout: "month_view", theme: "light" },
    });
    ns("ui", {
      theme: "light",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { light: { "cal-brand": "#221a14" } },
    });
  }, []);

  if (!site.calLink) return null;
  return (
    <div className="min-h-[480px] w-full overflow-hidden rounded-md border border-border bg-card">
      <div id={ELEMENT_ID} className="w-full" aria-label="Book a free 30-minute audit call" />
    </div>
  );
}
