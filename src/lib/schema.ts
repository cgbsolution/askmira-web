/*
 * Structured data (schema.org JSON-LD). Every value here comes from the site's
 * own content: no ratings, reviews or customer counts are ever invented.
 */

import { PLANS } from "@/lib/content/pricing";
import { siteConfig } from "@/lib/site";

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

const absolute = (path: string) => (path === "/" ? siteConfig.url : `${siteConfig.url}${path}`);

/** Who publishes the site. `sameAs` lists only the social profiles that are filled in. */
export function organizationJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icons/icon-512.png`,
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

/** The product, with one offer per published plan (prices exclude GST). */
export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "HRMS and payroll software",
    operatingSystem: "Web, Android",
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
    offers: PLANS.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description:
        plan.perAdditional === null
          ? `Up to ${plan.includedEmployees} employees.`
          : `Up to ${plan.includedEmployees} employees, then ₹${plan.perAdditional} a month for each additional employee. ${plan.note}.`,
      price: String(plan.price),
      priceCurrency: "INR",
      url: absolute("/pricing"),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(plan.price),
        priceCurrency: "INR",
        valueAddedTaxIncluded: false,
        ...(plan.price > 0 ? { unitCode: "MON", unitText: "month" } : {}),
      },
    })),
  };
}

export type Crumb = { name: string; path: string };

/** Home, then each step down to the page itself. */
export function breadcrumbJsonLd(trail: Crumb[]) {
  const items: Crumb[] = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

/** Only for a page whose answers are visible in its HTML (FaqList renders them). */
export function faqPageJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
