import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ServicesBannerImage from "@/src/services/banner.jpg";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import PlatformLogo from "@/components/PlatformLogo";
import { Card, CardIcon } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceBySlug, getPlatform } from "@/lib/services";
import { industries } from "@/lib/industries";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "ERP, CRM & Cloud Solutions | VectorWave Services",
  description:
    "VectorWave helps organizations select, implement, customize, integrate and optimize business technology — Zoho, Odoo, Microsoft 365 and custom development.",
  path: "/services",
});

/**
 * Capability groups, not a technology list — answers "what business problem can
 * VectorWave solve" before "which platform does it run on." Every slug below maps to a
 * real service in lib/services.ts; no group was invented to hit a target count, and no
 * service appears in a group it doesn't genuinely belong to. See
 * ai-optimization/reports/WORKSTREAM-04-RESULT.md Section 1 for the reasoning.
 */
const capabilityGroups = [
  {
    name: "Sales & customer relationships",
    description: "Capture leads, manage the pipeline, and keep every customer interaction in one place.",
    slugs: ["sales", "odoo-sales-ecommerce", "dynamics-365-sales"],
  },
  {
    name: "Finance & operations",
    description: "Invoicing, inventory, manufacturing and reporting that stay accurate in real time.",
    slugs: ["zoho-finance", "odoo-accounting", "odoo-inventory-operations", "business-central-finance"],
  },
  {
    name: "People & workforce",
    description: "Recruitment, attendance, payroll and performance in one connected system.",
    slugs: ["human-resources", "odoo-workforce-hr", "dynamics-365-hr"],
  },
  {
    name: "Support & security",
    description: "Keep the business running for customers, and protected for everyone else.",
    slugs: ["it-support", "microsoft-security-device-management"],
  },
  {
    name: "Automation & custom development",
    description: "The custom work — apps, integrations, AI, messaging — that connects everything else together.",
    slugs: ["mobile-app-development", "web-development", "ai-integration", "whatsapp-automation"],
  },
];

const fullPlatformSlugs = ["zoho-bundled-suite", "odoo-business-suite", "microsoft-365-dynamics-suite"];

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: "Services | VectorWave Technologies",
      description:
        "Explore VectorWave Technologies services across Zoho, Odoo, Microsoft Dynamics 365, IT support, web development, AI integration and business automation.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
    breadcrumbSchema(`${SITE_URL}/services#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Services", item: `${SITE_URL}/services` },
    ]),
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <main className="flex-1">
        <section className="relative overflow-hidden px-4 py-24 text-center sm:px-6 sm:py-28 lg:py-32">
          <Image
            src={ServicesBannerImage}
            alt=""
            aria-hidden="true"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-inverse via-ink-inverse/85 to-ink-inverse/70" />
          <Reveal className="relative mx-auto max-w-4xl">
            <span className="section-eyebrow section-eyebrow--inverse">Services</span>
            <h1 className="type-h1 mx-auto mt-6 max-w-4xl text-on-inverse">
              VectorWave helps organizations select, implement, customize, integrate and
              optimize business technology.
            </h1>
            <p className="type-lead mx-auto mt-6 max-w-2xl text-on-inverse-muted">
              Zoho, Odoo, Microsoft 365 and custom development — chosen on business
              requirements, not on which platform we&apos;d rather sell.
            </p>
          </Reveal>
        </section>

        {/* Full platform implementation — the flagship, whole-business commitment level */}
        <section className="bg-ink-inverse px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading
                eyebrow="Full platform implementation"
                heading="Every function, on one connected platform"
                description="For businesses ready to standardize on a single system of record."
                tone="inverse"
                align="center"
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {fullPlatformSlugs.map((slug, i) => {
                const service = getServiceBySlug(slug);
                if (!service) return null;
                const platform = getPlatform(service.platform);
                return (
                  <Reveal key={slug} delay={i * 80} className="h-full">
                    <Link
                      href={`/services/${slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-on-inverse-border bg-white/[0.04] p-7 transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.07]"
                    >
                      {platform && <PlatformLogo platform={platform} size={44} iconSize={20} />}
                      <h3 className="type-card mt-5 text-on-inverse">{service.title}</h3>
                      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-on-inverse-muted">
                        {service.short}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        Explore {platform?.name ?? service.title}
                        <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Capability groups — the "what business problem" answer */}
        {capabilityGroups.map((group, gi) => (
          <section
            key={group.name}
            className={`px-4 py-20 sm:px-6 lg:px-10 lg:py-24 ${gi % 2 === 1 ? "bg-surface-alt" : ""}`}
          >
            <div className="mx-auto max-w-6xl">
              <Reveal className="mb-12">
                <SectionHeading heading={group.name} description={group.description} align="center" />
              </Reveal>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {group.slugs.map((slug, i) => {
                  const service = getServiceBySlug(slug);
                  if (!service) return null;
                  const platform = getPlatform(service.platform);
                  return (
                    <Reveal key={slug} delay={i * 60} className="h-full">
                      <Card href={`/services/${slug}`} padding="md" className="overflow-hidden">
                        <div className="img-zoom relative -mx-6 -mt-6 mb-5 h-40 w-[calc(100%+3rem)]">
                          <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                        </div>
                        <div className="mb-3 flex items-center justify-between">
                          <CardIcon>
                            <ServiceIcon icon={service.icon} size={18} />
                          </CardIcon>
                          {platform && (
                            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">
                              {platform.name}
                            </span>
                          )}
                        </div>
                        <h3 className="type-card mb-2 text-ink transition-colors duration-200 group-hover:text-primary">{service.title}</h3>
                        <p className="text-sm leading-relaxed text-ink-muted">{service.short}</p>
                      </Card>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading
                heading="Industries we serve"
                description="Digital solutions built around the specific needs of the sectors we work with."
                align="center"
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((item, i) => (
                <Reveal key={item.title} delay={i * 50} className="h-full">
                  <Card id={item.slug} href={`/industries/${item.slug}`} className="scroll-mt-24 overflow-hidden">
                    {item.heroImage && (
                      <div className="img-zoom relative -mx-6 -mt-6 mb-5 h-40 w-[calc(100%+3rem)]">
                        <Image src={item.heroImage} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                      </div>
                    )}
                    <CardIcon tone="inverse">
                      <item.icon size={18} />
                    </CardIcon>
                    <h3 className="type-card mb-2 text-ink transition-colors duration-200 group-hover:text-primary">{item.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-muted">{item.desc}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
    </>
  );
}
