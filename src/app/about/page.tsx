import { SpotAiTrail, SpotAuditLog, SpotChart, SpotPayslip, SpotVault, type SpotIcon } from "@/components/illustrations/spots";

import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { IconChip, SectionHeading } from "@/components/sections/primitives";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "About Ask Miraa | HR & Payroll for India",
  description:
    "Ask Miraa builds HR, payroll and culture software for Indian companies, with one employee record and statutory payroll built in.",
  path: "/about",
});

const PRINCIPLES: { icon: SpotIcon; title: string; body: string }[] = [
  {
    icon: SpotChart,
    title: "Every number on screen is real",
    body: "Every figure on a screen is your own. Ask Miraa never fills a screen with sample figures that a customer might mistake for theirs.",
  },
  {
    icon: SpotAuditLog,
    title: "History does not change",
    body: "A new statutory rate is a new dated version. Last year's payroll recomputes exactly as it was, and the audit log can only be added to.",
  },
  {
    icon: SpotVault,
    title: "Your data stays yours",
    body: "Each company's data is separated on every query, from the workspace in your sign-in — never from anything a browser sends.",
  },
  {
    icon: SpotAiTrail,
    title: "AI shows its working",
    body: "No AI answer without its sources or its reasoning, no AI call without your admin's say-so, and a record of each one.",
  },
  {
    icon: SpotPayslip,
    title: "Built for how India works",
    body: "PF, ESI, professional tax, LWF and TDS; biometric devices on the shop floor; payroll bureaus working alongside HR.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="HR software for the way Indian companies actually work"
        lead="In most Indian companies, HR spends the month moving data between spreadsheets so that payroll can be right. Ask Miraa is built to make that unnecessary — and to give the time back to people."
        secondary={{ label: "Contact us", href: "/contact" }}
      />

      <section className="section-y-sm bg-background" aria-labelledby="principles-heading">
        <div className="container-site">
          <SectionHeading
            id="principles-heading"
            eyebrow="What we hold ourselves to"
            title="The principles behind the product"
            lead="These are written into how Ask Miraa is built and tested, not just into this page."
          />
          <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, title, body }, i) => (
              <StaggerItem key={title} className={i === 0 ? "lg:col-span-2" : undefined}>
                <div className="h-full rounded-3xl border border-cream-200 bg-white p-7">
                  <IconChip icon={Icon} accent={i === 0 ? "red" : i % 2 ? "marigold" : "ink"} />
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink-950">{title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y-sm bg-background" aria-labelledby="family-heading">
        <div className="container-site">
          <div className="rounded-[2rem] bg-marigold-50 p-8 sm:p-12">
            <h2 id="family-heading" className="font-display text-display-3 font-semibold text-ink-950">
              Connected to the products around it
            </h2>
            <p className="mt-4 max-w-3xl text-lead text-ink-700">
              Ask Miraa connects in one click to AnytimeHire for hiring, Expense Genie for expenses and CGB Helpdesk for IT
              tickets and assets — so a company already using them sees everything in one place, with one sign-in.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
    </>
  );
}
