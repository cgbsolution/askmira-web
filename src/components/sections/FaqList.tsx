import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import type { Faq } from "@/lib/content/types";
import { faqPageJsonLd } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * FAQ accordion, plus FAQPage structured data. Every answer is in the page's
 * HTML (FaqAccordion collapses it with CSS only), so the schema matches what
 * the page shows.
 */
export function FaqList({ items, className, withSchema = true }: { items: Faq[]; className?: string; withSchema?: boolean }) {
  return (
    <>
      <FaqAccordion
        items={items}
        className={cn("rounded-3xl border border-cream-200 bg-white px-5 sm:px-7", className)}
      />
      {withSchema && <JsonLd data={faqPageJsonLd(items)} />}
    </>
  );
}
