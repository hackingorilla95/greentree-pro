import type { MetadataRoute } from "next"

import { siteConfig } from "@/lib/site-config"

// Static routes to expose for Google Search Console and other crawlers.
const staticRoutes: Array<{ path: string; priority: number }> = [
  { path: "/", priority: 1 },
  { path: "/despre-noi", priority: 0.9 },
  { path: "/servicii", priority: 0.9 },
  { path: "/galerie", priority: 0.8 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return staticRoutes.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.baseUrl).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority,
  }))
}


