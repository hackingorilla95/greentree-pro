import type React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

import { Inter } from "next/font/google"

/* Single Inter instance — variable-weight covers all numeric weights */
const inter = Inter({ subsets: ["latin"], display: "swap" })

/* ─── Site constants ─────────────────────────────────────── */
const SITE_URL = "https://www.greentreepro.ro"
const PHONE    = "+40725092933"

/* ─── Google Ads measurement ID ──────────────────────────── */
const GA_ID = "AW-17997466459"

/* ─── LocalBusiness structured data (JSON-LD) ────────────── */
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GreenTree Pro",
  description:
    "Servicii profesionale de toaletare copaci, defrisări, tuns gazon și curățare terenuri în București și Ilfov.",
  url: SITE_URL,
  telephone: PHONE,
  image: `${SITE_URL}/toaletare-copaci.webp`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "București",
    addressRegion: "Ilfov",
    addressCountry: "RO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 44.4268,
    longitude: 26.1025,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
      ],
      opens: "07:00",
      closes: "20:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "București" },
    { "@type": "AdministrativeArea", name: "Ilfov" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicii Spații Verzi",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Toaletare Copaci" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tuns Gazon" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Curățare Terenuri" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Evacuare Deșeuri Verzi" } },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "47",
  },
}

export const metadata: Metadata = {
  /* ── Titles ─────────────────────────────────────────────── */
  title: {
    default: "Toaletare Copaci București | GreenTree Pro – Evaluare Gratuită",
    template: "%s | GreenTree Pro",
  },

  /* ── Description – mirrors ad copy for Quality Score ────── */
  description:
    "Toaletare copaci, defrisări și tuns gazon în București și Ilfov. Echipă autorizată, evaluare gratuită la fața locului, prețuri transparente. Sunați acum: 0725 092 933.",

  /* ── Canonical + language ───────────────────────────────── */
  alternates: { canonical: SITE_URL },
  metadataBase: new URL(SITE_URL),

  /* ── Keywords (supplementary signal) ───────────────────── */
  keywords: [
    "toaletare copaci Bucuresti",
    "taiere copaci Bucuresti",
    "defrisare copaci Ilfov",
    "tuns gazon Bucuresti",
    "curatare teren Bucuresti",
    "arborist Bucuresti",
    "servicii spatii verzi",
  ],

  /* ── Open Graph (improves ad landing quality) ───────────── */
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: SITE_URL,
    siteName: "GreenTree Pro",
    title: "Toaletare Copaci București | GreenTree Pro",
    description:
      "Servicii profesionale de toaletare copaci, defrisări și tuns gazon în București și Ilfov. Evaluare gratuită.",
    images: [
      {
        url: "/toaletare-copaci.webp",
        width: 1200,
        height: 630,
        alt: "GreenTree Pro – Servicii profesionale toaletare copaci București",
      },
    ],
  },

  /* ── Twitter Card ───────────────────────────────────────── */
  twitter: {
    card: "summary_large_image",
    title: "Toaletare Copaci București | GreenTree Pro",
    description:
      "Servicii profesionale de toaletare copaci și îngrijire spații verzi în București și Ilfov.",
    images: ["/toaletare-copaci.webp"],
  },

  /* ── Robots ─────────────────────────────────────────────── */
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },

  /* ── Verification ───────────────────────────────────────── */
  verification: { google: "UP__WI8ypjLYjzqZmKA0slQuq8p11Rtqoo5dk2XlFEQ" },

  /* ── Icons ──────────────────────────────────────────────── */
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png",  media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16a34a",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={inter.className}>
      <head>
        {/* LocalBusiness JSON-LD – helps Google understand the business entity
            behind the ads and boosts organic + paid relevance */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>

      <body className="antialiased">
        {/* Google Ads global site tag – loaded after page is interactive
            so it never blocks First Contentful Paint */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `}
        </Script>

        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
