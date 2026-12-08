import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

/**
 * No `Host:` line: Google ignores it, and it once carried the wrong domain.
 * The sitemap line is enough to point crawlers at every page.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
