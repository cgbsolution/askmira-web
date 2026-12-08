import { SpotAuditLog, SpotBook, SpotBuildings, SpotCalendar, SpotChart, SpotConnected, SpotDevice, SpotLock, SpotMira, SpotPerson, SpotPin, SpotPlane, SpotPlug, SpotPrivacy, SpotTeam, SpotTile, SpotToggle, type SpotIcon } from "@/components/illustrations/spots";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { AppWindow } from "@/components/product/AppWindow";
import { ProductMockup } from "@/components/product/registry";
import { screens } from "@/lib/content/screens";
import { CtaBand } from "@/components/sections/CtaBand";
import { DarkHero } from "@/components/sections/DarkHero";
import { MiraAcross } from "@/components/sections/ecosystem/MiraAcross";
import { FaqList } from "@/components/sections/FaqList";
import { IconChip, MockStage, SectionHeading } from "@/components/sections/primitives";
import { faqGroups } from "@/lib/content/faq";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Ask Miraa AI: HR Assistant for Your Team | Ask Miraa",
  description:
    "Ask Miraa AI helps your team with HR questions and tasks. It is off by default and every request is logged with the model, outcome and requester.",
  path: "/ai",
});

const CAPABILITIES: { icon: SpotIcon; title: string; body: string; points: string[] }[] = [
  {
    icon: SpotBook,
    title: "Policy answers, with the source quoted",
    body: "Employees ask in their own words. Miraa answers from your handbook and policies, and names the document and section it used.",
    points: ["No more hunting through PDFs", "An answer anyone can check", "The helpdesk is there when a person is needed"],
  },
  {
    icon: SpotChart,
    title: "Reports, asked in plain words",
    body: "Ask \"how many joiners in Pune this quarter?\" and Miraa turns it into a report definition. The model sees field names, never a single row.",
    points: ["The same safeguards as the report builder", "Shows how it read your question", "Rows scoped to what you may see"],
  },
  {
    icon: SpotToggle,
    title: "Does it for you, when you confirm",
    body: "Apply for leave, raise an attendance correction or a ticket, approve what waits on you, move a deal in Saleinx or approve in ProcureFlow. Miraa shows what it will do; nothing happens until you confirm.",
    points: ["The module's own rules are checked first", "Leave only against the balance you have", "Recorded as done through Ask Miraa AI"],
  },
  {
    icon: SpotChart,
    title: "Charts over your own data",
    body: "Payroll cost by month, leave by type, exits by department, expenses and tickets — as line, bar or pie charts with the table beside them.",
    points: ["Each person sees only what their role may see", "The AI reads figures only for groups of five or more", "Follow-up questions change the chart"],
  },
  {
    icon: SpotPlug,
    title: "Your AI assistant, connected",
    body: "Connect Ask Miraa to Claude or ChatGPT over MCP. The assistant signs in as the person and gets exactly their permissions.",
    points: ["Sign-in with OAuth", "Every call recorded", "The same permissions as in Ask Miraa"],
  },
];

const LOOKUPS: { icon: SpotIcon; label: string }[] = [
  { icon: SpotBook, label: "Company policies" },
  { icon: SpotPerson, label: "Your own record" },
  { icon: SpotTeam, label: "People" },
  { icon: SpotCalendar, label: "Who is on leave" },
  { icon: SpotDevice, label: "Attendance" },
  { icon: SpotBuildings, label: "Departments" },
  { icon: SpotPin, label: "Locations" },
  { icon: SpotChart, label: "Reports and charts" },
  { icon: SpotChart, label: "Payroll totals" },
  { icon: SpotBuildings, label: "Department budgets" },
  { icon: SpotConnected, label: "AnytimeHire, Expense Genie, CGB Helpdesk, Saleinx and ProcureFlow" },
];

const RULES: { icon: SpotIcon; title: string; body: string }[] = [
  { icon: SpotToggle, title: "Off by default", body: "No AI call is made until your admin turns AI on for the workspace, with their name on the audit entry." },
  { icon: SpotPrivacy, title: "Consent comes first", body: "Where the data is an employee's own, their consent for that purpose must allow it. A blank is not a yes." },
  { icon: SpotPlane, title: "Transfers are recorded", body: "Any data sent to a provider outside India is recorded with the provider, the purpose and the categories of data." },
  { icon: SpotAuditLog, title: "Every request logged", body: "The model used, the outcome and who asked — published to admins in the AI Trust Center." },
  { icon: SpotLock, title: "Never more than the asker", body: "Miraa works with the signed-in person's permissions. It cannot see what they cannot." },
  { icon: SpotMira, title: "Quick lookups without AI", body: "With AI off, Miraa still answers common questions by rule, and nothing leaves Ask Miraa." },
  { icon: SpotPlug, title: "Your choice of AI", body: "Each workspace picks Anthropic, OpenAI, Google Gemini or its own Ollama server, with its own key." },
];

export default function AiPage() {
  const aiFaqs = faqGroups.find((g) => g.title === "AI")?.items ?? [];
  return (
    <>
      <DarkHero
        eyebrow="Ask Miraa AI"
        eyebrowIcon={SpotMira}
        title="An HR companion that shows its working"
        lead="Ask Miraa AI answers questions from your own policies and records, quotes where the answer came from, and never sees more than the person asking."
        secondary={{ label: "The rules Miraa follows", href: "#guardrails" }}
        visual={
          <AppWindow screen={screens.amMira} priority className="mx-auto max-w-5xl shadow-frame" />
        }
      />

      <section className="section-y bg-background" aria-labelledby="capabilities-heading">
        <div className="container-site">
          <SectionHeading
            id="capabilities-heading"
            eyebrow="What it does"
            title="Three ways AI helps inside Ask Miraa"
            lead="Each one is built so a person can check the result — not just trust it."
          />
          <Stagger className="mt-14 grid gap-4 lg:grid-cols-3">
            {CAPABILITIES.map(({ icon: Icon, title, body, points }) => (
              <StaggerItem key={title}>
                <div className="flex h-full flex-col rounded-3xl border border-cream-200 bg-white p-7">
                  <IconChip icon={Icon} accent="marigold" />
                  <h3 className="mt-6 font-display text-display-4 font-semibold text-ink-950">{title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">{body}</p>
                  <ul className="mt-6 grid gap-2 border-t border-cream-200 pt-5">
                    {points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm font-medium text-ink-700">
                        <span className="size-1.5 rounded-full bg-brand-500" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y-sm bg-background" aria-labelledby="lookups-heading">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 id="lookups-heading" className="font-display text-display-3 font-semibold text-ink-950">
              What Miraa can look up for you
            </h2>
            <p className="mt-4 text-lead text-ink-600">
              Miraa changes something only when the person asking confirms it, through the module&apos;s own rules. These
              are the things it can read — each one only as far as the person asking is allowed to see.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {LOOKUPS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-semibold text-ink-800">
                  <SpotTile icon={Icon} size="xs" className="-my-1 -ml-2.5 size-7 rounded-full p-1" />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <MockStage tone="marigold">
              <ProductMockup name="mira" />
            </MockStage>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="across-heading">
        <div className="container-site">
          <SectionHeading
            id="across-heading"
            eyebrow="Across your apps"
            title="Questions managers ask, and what Miraa answers today"
            lead="Miraa reads AnytimeHire, Expense Genie, CGB Helpdesk, Saleinx and ProcureFlow where they are connected, and Ask Miraa's own budgets. It acts only when the person asking confirms."
          />
          <MiraAcross className="mt-12" />
        </div>
      </section>

      <section id="guardrails" className="section-y bg-ink-950 text-white" aria-labelledby="rules-heading">
        <div className="container-site">
          <SectionHeading
            id="rules-heading"
            tone="dark"
            eyebrow="Guardrails"
            title="The rules Miraa follows"
            lead="These are enforced in the product's code, not in a policy document."
          />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-7">
                  <SpotTile icon={Icon} size="md" tone="cream" />
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="ai-faq-heading">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="ai-faq-heading" align="left" title="Questions about AI" lead="If yours is not here, ask us in a demo." />
          <FaqList items={aiFaqs} />
        </div>
      </section>

      <CtaBand title="See Ask Miraa AI answer your questions" lead="Bring a policy question your team asks every week. We will show you the answer, and where it came from." />
      <JsonLd data={breadcrumbJsonLd([{ name: "Ask Miraa AI", path: "/ai" }])} />
    </>
  );
}
