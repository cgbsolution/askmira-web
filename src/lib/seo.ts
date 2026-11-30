import type { Metadata } from "next";

import { siteConfig } from "./site";

/**
 * Title, description, canonical URL and Open Graph for one page.
 * `title` is the full title, brand included: the layout's template is not applied.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: path,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
