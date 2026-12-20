"use client";

/**
 * Google Analytics 4 for auroraborewells.in (Measurement ID G-474GZS72E3).
 *
 * Also counts, with no change to any other file:
 *   - call_click      → any tap on a "tel:" link (Call button)
 *   - whatsapp_click  → any tap on a wa.me / api.whatsapp.com link (WhatsApp button)
 * Mark both as Key events in GA4 (Admin → Events) to see how many customers
 * contacted Aurora from the website.
 *
 * Our own visits: open the site once with ?internal=1 on each phone/PC
 * (?internal=0 turns it off). GA4's "Internal Traffic" filter then hides them.
 */

import Script from "next/script";
import { useEffect } from "react";

const GA_ID = "G-474GZS72E3";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleAnalytics() {
  // Count Call / WhatsApp taps anywhere on the site
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !window.gtag) return;
      const href = a.getAttribute("href") ?? "";
      const place = a.textContent?.trim().slice(0, 40) || "link";
      if (href.startsWith("tel:")) {
        window.gtag("event", "call_click", { link_text: place, page_path: location.pathname });
      } else if (/(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(href)) {
        window.gtag("event", "whatsapp_click", { link_text: place, page_path: location.pathname });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="aurora-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          var internal = false;
          try {
            var flag = new URLSearchParams(window.location.search).get('internal');
            if (flag === '1') localStorage.setItem('ab_internal', '1');
            if (flag === '0') localStorage.removeItem('ab_internal');
            internal = localStorage.getItem('ab_internal') === '1';
          } catch (e) {}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', internal ? { traffic_type: 'internal' } : {});
        `}
      </Script>
    </>
  );
}
