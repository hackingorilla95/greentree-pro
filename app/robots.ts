import type { MetadataRoute } from "next"

import { siteConfig } from "@/lib/site-config"

// Basic robots.txt rules referencing the sitemap to help crawlers discover URLs.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteConfig.baseUrl}/sitemap.xml`,
    host: siteConfig.baseUrl,
  }
}


