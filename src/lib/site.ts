/**
 * Site-wide settings. Everything a launch needs to change — addresses, links,
 * contact details — lives here.
 *
 * Contact details and social profiles are deliberately empty: the repository
 * has no approved company details, and the site must not show invented ones.
 * An empty value hides its line or icon; fill it in and it appears.
 */

const trimSlash = (value: string) => value.replace(/\/+$/, "");

/**
 * The site's one public address. Every canonical URL, Open Graph URL, sitemap
 * entry and the robots.txt sitemap line are built from it.
 *
 * A production build always uses this address, whatever the host's environment
 * says. Until December 2026 a stale NEXT_PUBLIC_SITE_URL on the host pointed
 * every canonical at www.askmira.com, a domain that redirects to an unrelated
 * site, which kept askmiraa.com out of Google. NEXT_PUBLIC_SITE_URL is now read
 * only by `next dev`.
 */
export const PRODUCTION_URL = "https://www.askmiraa.com";

const siteUrl =
  process.env.NODE_ENV === "production"
    ? PRODUCTION_URL
    : trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3200");

type SiteConfig = {
  name: string;
  /** Other spellings people search for; schema.org alternateName. */
  alternateNames: string[];
  title: string;
  description: string;
  url: string;
  appUrl: string;
  locale: string;
  contact: { email: string; phone: string; address: string };
  social: { linkedin: string; x: string; youtube: string; instagram: string };
  legalName: string;
  /** The person who answers privacy questions and grievances (DPDP s.8(9)). */
  grievanceOfficer: { name: string; email: string };
};

export const siteConfig: SiteConfig = {
  /** The one spelling of the brand in visible copy, titles and schema (decided 4 Dec 2026). */
  name: "Ask Miraa",
  alternateNames: ["AskMiraa"],
  title: "HRMS & Payroll Software for Indian Companies | Ask Miraa",
  description:
    "HRMS and payroll software for Indian companies. One employee record, PF, ESI, PT and TDS payroll built in, plus attendance and hiring. Book a demo.",
  /** This website's public address — canonical URLs, sitemap, Open Graph. */
  url: siteUrl,
  /** The Ask Miraa portal ("Sign in"). */
  appUrl: trimSlash(process.env.NEXT_PUBLIC_APP_URL || "https://app.askmiraa.com"),
  locale: "en_IN",

  /** Shown in the footer and on /contact when set. */
  contact: {
    email: "",
    phone: "",
    address: "",
  },

  /** A footer icon appears for each profile that has a URL. */
  social: {
    linkedin: "",
    x: "",
    youtube: "",
    instagram: "",
  },

  /** The legal entity named in the copyright line and the legal pages. */
  legalName: "",

  /**
   * Named on /privacy. Set by environment so the real person is decided at
   * launch, not invented here; until then the page says none is named yet.
   */
  grievanceOfficer: {
    name: process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER_NAME ?? "",
    email: process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER_EMAIL ?? "",
  },
};

export const signInUrl = `${siteConfig.appUrl}/signin`;

/** Routes whose hero is the dark band, so the header starts in its light-on-dark state. */
export const DARK_HERO_ROUTES = new Set(["/", "/platform", "/ai", "/demo", "/connected-platform", "/pricing"]);
