// Centralized SEO/site metadata used across sitemap/robots.
export const siteConfig = {
  // Update NEXT_PUBLIC_SITE_URL env to override fallback deployment URL.
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.greentreepro.ro",
}


