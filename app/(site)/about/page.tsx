import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/Reveal";
import HoverGlow from "@/components/HoverGlow";
import Typewriter from "@/components/Typewriter";
import PartnerLogos from "@/components/sections/PartnerLogos";
import { Card, CardIcon } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import TeamImage from "@/src/TeamImage.jpeg";
import { platforms, serviceCategories } from "@/lib/services";
import { industries } from "@/lib/industries";
import {
  Boxes,
  Code2,
  Headset,
  Calculator,
  Users,
  GraduationCap,
  Briefcase,
  Cpu,
  Truck,
  CheckCircle2,
  Layers,
  Scale,
  BrainCircuit,
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "About VectorWave Technologies",
  description:
    "Meet the VectorWave team: Zoho consultants, CRM specialists, finance pros, web developers, and AI engineers helping businesses bring sales, finance, HR, and operations together in one system.",
  path: "/about",
});

const whatWeDo = [
  { icon: Boxes, label: "Zoho Implementation and Customization" },
  { icon: Code2, label: "Custom Website and Web App Development" },
  { icon: Headset, label: "End-to-End IT Solutions" },
  { icon: Calculator, label: "Accounting and Finance Systems" },
  { icon: Users, label: "HR and Payroll Setup" },
  { icon: GraduationCap, label: "Ongoing Tech Support and Team Training" },
];

const leadership: {
  icon: typeof Briefcase;
  role: string;
  desc: string;
}[] = [
  {
    icon: Briefcase,
    role: "Chief Executive Officer",
    desc: "Brings years of enterprise systems and digital transformation experience to VectorWave. Focuses on helping clients achieve structured growth, clear operations, and strong financial governance.",
  },
  {
    icon: Cpu,
    role: "Head of ERP Development",
    desc: "Leads our technical engineering team with deep expertise in Zoho architecture, third-party integrations, custom automation, and scalable system design.",
  },
  {
    icon: Calculator,
    role: "Finance Advisory Lead",
    desc: "Ensures your chart of accounts makes sense, your financial reports stay accurate, and your books hold up smoothly during tax filings, audits, and compliance reviews.",
  },
  {
    icon: Truck,
    role: "Supply Chain and Operations Lead",
    desc: "Handles the ground-level realities of operations, including inventory tracking, purchasing workflows, warehouse layouts, and order fulfillment logic that mirror your physical floor.",
  },
];

const departments = [
  {
    icon: Layers,
    title: "Zoho Consultants and Implementation Specialists",
    desc: "Our Zoho team handles the full ecosystem, from Zoho CRM and Zoho Books to complete Zoho One rollouts. They manage everything from initial requirement mapping and data migration to custom workflow rules and ongoing optimization.",
  },
  {
    icon: Users,
    title: "CRM and Automation Specialists",
    desc: "We build CRM setups around your actual sales cycle. Instead of cluttered dashboards, your team gets centralized customer records, automated follow-ups, and clear pipeline reporting.",
  },
  {
    icon: Scale,
    title: "Finance and Compliance Team",
    desc: "Qualified accounting and tax professionals who specialize in corporate finance, GST compliance, payroll, and statutory reporting so your numbers remain transparent and reliable.",
  },
  {
    icon: Code2,
    title: "Web Development Team",
    desc: "Builds fast, mobile-friendly websites, customer portals, and custom web applications with clean code and direct integration into your CRM and back-office tools.",
  },
  {
    icon: BrainCircuit,
    title: "AI and Analytics Team",
    desc: "Creates practical AI integrations, predictive analytics, and smart automations inside your existing CRM and finance platforms to cut down repetitive manual work.",
  },
];

const process = [
  { n: "01", title: "Discover and Define", desc: "Every project starts with an honest conversation about where things are slowing down. We map your current bottlenecks, goals, and requirements before touching any software." },
  { n: "02", title: "Plan with Purpose", desc: "We put together a clear implementation roadmap with realistic timelines and the right mix of tools for your budget and team size." },
  { n: "03", title: "Design for Impact", desc: "We structure clean, intuitive interfaces and workflows that feel natural to your staff and align with your brand." },
  { n: "04", title: "Build and Integrate", desc: "Our developers configure the system, migrate your historical data cleanly, and connect your existing apps so information flows automatically." },
  { n: "05", title: "Test and Optimize", desc: "Before launch, we run thorough checks on data accuracy, user permissions, security, and speed to catch issues early." },
  { n: "06", title: "Launch and Support", desc: "We guide your team through go-live day with hands-on training, then stay on board for continuous support, monitoring, and updates as your needs evolve." },
];

const whyChooseUs = [
  { title: "Practical, Clean Setups", desc: "Systems built for real users, not bloated with features nobody touches." },
  { title: "24/7 Live Support", desc: "Real engineers available whenever your team runs into a roadblock." },
  { title: "Outcome-Driven Delivery", desc: "We measure success by hours saved and errors eliminated, not just tickets closed." },
  { title: "Dedicated Hands-On Guidance", desc: "Direct access to specialists who know your business inside out." },
  { title: "Focus on ROI", desc: "Every automation and integration is designed to pay for itself in saved time and better control." },
  { title: "Experienced Specialists", desc: "Functional consultants, developers, and chartered finance experts working together on your account." },
];

/**
 * Every value here is a structural fact derived from the same source data the
 * homepage Hero uses (components/sections/Hero.tsx), not a marketing claim — same
 * pattern, same reasoning: a code-derived count can't drift out of sync or need a
 * source no one can point to. "10 Satisfied Clients", "4 Accolades Earned", and
 * "56K+ Lines of Code" were removed — none had a source anywhere in the codebase
 * (ai-optimization/reports/TRUST-FACT-AUDIT.md). "15+ Projects Completed" is kept:
 * it's the same human-verified figure as the Hero's "15+ Projects delivered", and the
 * "15+" wording comes from the client-supplied About content.
 */
const stats = [
  { value: "15+", label: "Projects Completed" },
  { value: String(platforms.length), label: "Core Technology Platforms" },
  { value: String(industries.length), label: "Industries Served" },
  { value: String(serviceCategories.length), label: "Specialized Services" },
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: "About Us | VectorWave Technologies",
      description:
        "Learn about VectorWave Technologies and our approach to ERP implementation, CRM automation, digital solutions and business transformation.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
    breadcrumbSchema(`${SITE_URL}/about#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "About Us", item: `${SITE_URL}/about` },
    ]),
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <main className="flex-1">
        <section className="relative overflow-hidden px-4 py-24 text-center sm:px-6 sm:py-28 lg:py-32">
          <Image
            src={TeamImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-inverse via-ink-inverse/80 to-ink-inverse/50" />
          <Reveal className="relative mx-auto max-w-4xl">
            <span className="section-eyebrow section-eyebrow--inverse">About Us</span>
            <h1 className="type-h1 mx-auto mt-6 min-h-[114px] max-w-3xl text-on-inverse sm:min-h-[124px] lg:min-h-[118px]">
              <Typewriter text="ERP Systems Built Around How Your Business Actually Works" speed={70} />
            </h1>
            <p className="type-lead mx-auto mt-6 max-w-2xl text-on-inverse-muted">
              We implement and customize Zoho, Odoo, and Microsoft Dynamics 365 to
              connect your sales, finance, HR, and daily operations under one roof.
            </p>
          </Reveal>
        </section>

        <PartnerLogos />

        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="type-h3 border-l-2 border-accent pl-4 text-ink">Who We Are</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                VectorWave Technologies is a hands-on technology partner for
                growing companies. Most businesses buy great software and then
                struggle to get their teams to actually use it. We fix that gap
                by configuring your ERP, CRM, and internal tools to match your
                real workflows instead of forcing you to change how you run your
                company.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="type-h3 border-l-2 border-accent pl-4 text-ink">Our Mission</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                Software should remove friction from your workday, not create new
                headaches. Our goal is to set up the right systems properly from
                day one, train your team so they feel confident using them, and
                build a foundation that scales as you grow.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading heading="What We Do" align="center" />
            </Reveal>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
              {whatWeDo.map((item, i) => (
                <Reveal key={item.label} delay={i * 60} className="h-full">
                  <Card align="center">
                    <CardIcon>
                      <item.icon size={22} />
                    </CardIcon>
                    <span className="type-card text-ink">{item.label}</span>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading heading="Our Perspective on ERP" align="center" />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal className="h-full">
                <Card interactive={false} padding="lg">
                  <h3 className="type-h3 text-ink">The Problem with Off-the-Shelf Setups</h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    Many companies invest heavily in ERP software only to end up
                    back in spreadsheets because the system was never tailored to
                    their day-to-day reality. We treat your ERP as the central
                    backbone of your business. When configured properly, it keeps
                    every department on the same page, protects your data
                    accuracy, and gives you a clear view of your entire operation
                    without chasing people for updates.
                  </p>
                </Card>
              </Reveal>
              <Reveal delay={100} className="h-full">
                <Card interactive={false} padding="lg">
                  <h3 className="type-h3 text-ink">Why Getting It Right Matters</h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    A clean ERP setup takes the guesswork out of daily management.
                    You catch bottlenecks early, reduce manual errors, keep your
                    books audit-ready, and gain the visibility you need to expand
                    into new markets with confidence.
                  </p>
                </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading
                heading="Meet the Team"
                description="Good software only works when experienced people set it up. Behind every project is a practical team that cares about getting the details right."
                align="center"
              />
            </Reveal>
            <Reveal className="mb-5 text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">
              Leadership
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {leadership.map((person, i) => (
                <Reveal key={person.role} delay={i * 60} className="h-full">
                  <Card>
                    <CardIcon>
                      <person.icon size={22} />
                    </CardIcon>
                    <h3 className="type-card mb-2 text-ink">{person.role}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {person.desc}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal className="mb-5 mt-14 text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">
              Our Teams
            </Reveal>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
              {departments.map((dept, i) => (
                <Reveal key={dept.title} delay={i * 60} className="h-full">
                  <Card className="gap-5 sm:flex-row sm:items-start" padding="lg">
                    <CardIcon tone="inverse">
                      <dept.icon size={22} />
                    </CardIcon>
                    <div>
                      <h3 className="type-card mb-2 text-ink">{dept.title}</h3>
                      <p className="text-base leading-relaxed text-ink-muted">
                        {dept.desc}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading heading="How We Work: Our 6-D Process" align="center" />
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {process.map((step, i) => (
                <Reveal key={step.n} delay={i * 60} className="h-full">
                  <Card>
                    <div className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold text-primary/25 transition-colors duration-300 group-hover:text-primary">
                      {step.n}
                    </div>
                    <h3 className="type-card mb-2 text-ink">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{step.desc}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <HoverGlow as="section" className="bg-ink-inverse px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading
                heading="Why Companies Work With Us"
                tone="inverse"
                align="center"
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((item, i) => (
                <Reveal key={item.title} delay={i * 50} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-ink-inverse-alt bg-white/[0.02] p-5 transition-colors duration-300 hover:border-accent/50 hover:bg-white/[0.04]">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <h3 className="text-base font-bold text-on-inverse">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-on-inverse-muted">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200} className="mt-14 grid grid-cols-2 gap-8 border-t border-ink-inverse-alt pt-10 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-on-inverse sm:text-5xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-sm text-on-inverse-muted">{s.label}</div>
                </div>
              ))}
            </Reveal>
          </div>
        </HoverGlow>

        <CTA />
      </main>
    </>
  );
}
