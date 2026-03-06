"use client"

import { Phone } from "lucide-react"

/* ─── Google Ads conversion config ───────────────────────────────────────────
   Replace CONVERSION_LABEL with your specific conversion action label from:
   Google Ads → Tools → Conversions → [your phone action] → Tag details
   Example: "AW-17997466459/AbCdEfGhIjKlMnOp"
   If you only have one conversion action, leave send_to as just the account ID.
   ─────────────────────────────────────────────────────────────────────────── */
const GA_CONVERSION_ID = "AW-17997466459"

/** Fire a Google Ads conversion event for a phone call click */
function reportPhoneConversion() {
  if (typeof window === "undefined") return
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
  if (typeof w.gtag !== "function") return

  w.gtag("event", "conversion", {
    send_to: GA_CONVERSION_ID,
    event_category: "engagement",
    event_label: "phone_call_click",
  })

  /* Also send a standard click event so it appears in GA4 reports */
  w.gtag("event", "click", {
    event_category: "CTA",
    event_label: "phone_call",
    value: 1,
  })
}

interface PhoneCTAProps {
  /** Phone number in href format, e.g. "tel:+40725092933" */
  href: string
  /** Display label shown to the user */
  label: string
  /** Optional extra classes for the anchor element */
  className?: string
  /** Visual size variant */
  size?: "lg" | "xl"
}

/**
 * Accessible phone call CTA button that fires a Google Ads conversion
 * event on every click.  Uses an <a href="tel:…"> so mobile browsers
 * can dial directly without JavaScript.
 */
export function PhoneCTA({
  href,
  label,
  className = "",
  size = "lg",
}: PhoneCTAProps) {
  const sizeClasses =
    size === "xl"
      ? "px-10 py-5 text-xl font-bold"
      : "px-8 py-4 text-lg font-semibold"

  return (
    <a
      href={href}
      onClick={reportPhoneConversion}
      /* rel="noopener" not needed for tel: links, but kept as a pattern */
      className={`group inline-flex items-center justify-center gap-3         bg-primary text-white rounded-xl
        hover:bg-primary-dark transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]
        shrink-0 ${sizeClasses} ${className}`}
    >
      <Phone
        className={`group-hover:animate-pulse ${size === "xl" ? "h-6 w-6" : "h-5 w-5"}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </a>
  )
}
