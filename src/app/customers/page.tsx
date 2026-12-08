import { Building2 } from "lucide-react";

import { SpotQuote } from "@/components/illustrations/spots";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { StoryCard, type CustomerStory } from "@/components/sections/StoryCard";
import { CheckList, SectionHeading } from "@/components/sections/primitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Customer Stories | Ask Miraa",
  description:
    "Companies running HR, attendance and payroll on Ask Miraa, named with their agreement. Their full stories follow as each one approves them.",
  path: "/customers",
});

/**
 * Companies that run on Ask Miraa, by name only. Logos, quotes and results
 * appear only once each company has approved them in writing.
 *
 * `group`: a company in Ask Miraa's own group of companies. It is said on the
 * page, so no buyer or review site finds the link undisclosed.
 */
const CUSTOMERS: { name: string; group?: boolean }[] = [
  { name: "Promitheia Technologies" },
  { name: "TransferIT Solutions" },
  { name: "Virtue e-Varsity" },
  { name: "Artbox Solutions", group: true },
  { name: "DIAA Jewels", group: true },
];

/** Full stories, each approved by the customer before it is published. */
const STORIES: CustomerStory[] = [];

export default function CustomersPage() {
  return (
    <>
      <PageHero
        eyebrow="Customers"
        eyebrowIcon={SpotQuote}
        title="Companies running on Ask Miraa"
        lead="These teams run their HR, attendance and payroll on Ask Miraa today. Their full stories will follow in their own words, with their own numbers, as each one approves them."
      />

      <section className="section-y-sm bg-background" aria-labelledby="customers-heading">
        <div className="container-site">
          <h2 id="customers-heading" className="sr-only">
            Customers
          </h2>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMERS.map((c) => (
              <StaggerItem key={c.name}>
                <div className="flex h-full items-center gap-4 rounded-3xl border border-cream-200 bg-white p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blush-50 text-brand-800">
                    <Building2 className="size-6" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-xl font-semibold text-ink-950">{c.name}</p>
                    {c.group && (
                      <Badge variant="muted" className="mt-1.5">
                        Group company
                      </Badge>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          {CUSTOMERS.some((c) => c.group) && (
            <p className="mt-5 text-sm text-ink-500">
              Group companies belong to the same group of companies as Ask Miraa.
            </p>
          )}
        </div>
      </section>

      <section className="section-y-sm bg-background" aria-labelledby="stories-heading">
        <div className="container-site">
          {STORIES.length > 0 ? (
            <>
              <h2 id="stories-heading" className="font-display text-display-3 font-semibold text-ink-950">
                Customer stories
              </h2>
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {STORIES.map((s) => (
                  <StoryCard key={s.company} story={s} />
                ))}
              </div>
            </>
          ) : (
            <Reveal className="max-w-2xl">
              <SectionHeading
                id="stories-heading"
                align="left"
                title="What every story will include"
                lead="A story goes up only when the customer has read and approved every word of it."
              />
              <CheckList
                className="mt-8"
                items={[
                  "The company's name and logo, with their written approval",
                  "A quote from a named person, in their own words",
                  "Results they measured themselves, with the period they cover",
                  "Which Ask Miraa modules they use, and what they replaced",
                ]}
              />
            </Reveal>
          )}
        </div>
      </section>

      <CtaBand
        title="See what Ask Miraa would do for your team"
        lead="Book a demo and tell us what you want HR to stop spending its month on."
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Customers", path: "/customers" }])} />
    </>
  );
}
