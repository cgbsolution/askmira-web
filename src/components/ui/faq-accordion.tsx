"use client";

import { PlusIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

/*
 * An FAQ accordion whose answers are always in the HTML.
 *
 * The Radix accordion (ui/accordion) leaves a closed panel empty, so search
 * engines and AI crawlers saw the questions without their answers. Here every
 * answer is rendered on the server and a closed one is only collapsed by CSS
 * (and made `inert`, so it cannot take focus). Same look as ui/accordion, and
 * the WAI-ARIA accordion pattern: a heading holding a button that controls
 * its region.
 */

export type FaqAccordionItem = { q: string; a: string };

export function FaqAccordion({ items, className }: { items: FaqAccordionItem[]; className?: string }) {
  const id = React.useId();
  const [open, setOpen] = React.useState<number | null>(null);

  return (
    <div data-slot="accordion" className={className}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const state = isOpen ? "open" : "closed";
        const triggerId = `${id}-q${i}`;
        const panelId = `${id}-a${i}`;
        return (
          <div key={item.q} data-slot="accordion-item" data-state={state} className="border-b border-cream-200 last:border-b-0">
            <h3 className="flex">
              <button
                type="button"
                id={triggerId}
                data-slot="accordion-trigger"
                data-state={state}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group/trigger flex flex-1 items-start justify-between gap-6 rounded-lg py-5 text-left text-base font-semibold text-ink-900 transition-colors outline-none hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {item.q}
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-cream-100 text-ink-700 transition-colors group-hover/trigger:bg-blush-100 group-data-[state=open]/trigger:bg-brand-500 group-data-[state=open]/trigger:text-white">
                  <PlusIcon
                    className="size-4 transition-transform duration-300 group-data-[state=open]/trigger:rotate-45"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-slot="accordion-content"
              data-state={state}
              data-faq-answer=""
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="pr-12 pb-5 text-[0.9375rem] leading-relaxed text-ink-600">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
