import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import HoverGlow from "@/components/HoverGlow";
import BookConsultationButton from "@/components/BookConsultationButton";
import IndustryJsonLd from "@/components/IndustryJsonLd";
import IndustryFAQ from "@/components/industries/IndustryFAQ";
import IllustrativeDashboardPreview from "@/components/industries/IllustrativeDashboardPreview";
import ServiceIcon from "@/components/ServiceIcon";
import PlatformArchitectureFlow from "@/components/services/PlatformArchitectureFlow";
import { Card, CardIcon } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/lib/industries";
import { getServiceBySlug, getPlatform } from "@/lib/services";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  // real-estate has its own static route (app/industries/real-estate), which wins over
  // this dynamic segment, so it's excluded here to avoid generating a shadowed page.
  return industries
    .filter((industry) => industry.slug !== "real-estate")
    .map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return buildMetadata({
    title: `${industry.title} CRM & ERP Systems | Zoho, Odoo Implementation | VectorWave`,
    description: `VectorWave implements Zoho, Odoo and Microsoft 365 for ${industry.title.toLowerCase()} businesses: ${industry.desc.toLowerCase()}`,
    path: `/industries/${industry.slug}`,
  });
}

/**
 * Shared template for all industry pages, generated from lib/industries.ts — the same
 * data already used in the homepage's IndustryTabs and /services' "Industries we serve"
 * grid, not new/invented content. The "Illustrative Example Architecture" section only
 * renders when relatedServiceSlugs is set on the industry (currently Real Estate only)
 * and is explicitly labeled as illustrative, matching the precedent set on
 * /services/zoho-bundled-suite — see ai-optimization/BUSINESS_FACTS.md
 * ("Existing honest-labeling precedent"). No client names, testimonials, or results are
 * attached to it.
 */
export default async function IndustryDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  const relatedServices = (industry.relatedServiceSlugs ?? [])
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <IndustryJsonLd industry={industry} />
      <main className="flex-1">
        {/* 1. Hero */}
        {industry.heroImage ? (
          <section className="bg-ink-inverse px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
              <Reveal>
                <Link
                  href="/industries"
                  className="group mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-on-inverse-muted transition-colors duration-200 hover:text-accent"
                >
                  <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to industries
                </Link>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-on-inverse">
                  <industry.icon size={26} />
                </div>
                <span className="section-eyebrow section-eyebrow--inverse mb-3">Industry</span>
                <h1 className="type-h1 text-on-inverse">
                  {industry.title} systems, implemented around how you actually work.
                </h1>
                <p className="type-lead mt-6 max-w-xl text-on-inverse-muted">
                  {industry.desc}
                </p>
                <BookConsultationButton className="btn btn-primary btn--md mt-9">
                  Book a free audit <ArrowRight size={16} />
                </BookConsultationButton>
              </Reveal>
              <Reveal delay={150} from="right">
                <div className="overflow-hidden rounded-3xl border border-on-inverse-border shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
                  <Image
                    src={industry.heroImage}
                    alt={`${industry.title} — illustrative, not a specific client's site or property`}
                    className="aspect-[4/5] h-full w-full object-cover sm:aspect-[3/4]"
                    priority
                  />
                </div>
              </Reveal>
            </div>
          </section>
        ) : (
          <section className="bg-surface-alt px-4 py-20 text-center sm:px-6 sm:py-24">
            <Reveal className="mx-auto max-w-2xl">
              <Link
                href="/industries"
                className="group mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-primary"
              >
                <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to industries
              </Link>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-ink-inverse text-on-inverse">
                <industry.icon size={26} />
              </div>
              <span className="section-eyebrow section-eyebrow--light mb-3">Industry</span>
              <h1 className="mx-auto type-h1 text-ink">
                {industry.title} systems, implemented around how you actually work.
              </h1>
              <p className="type-lead mx-auto mt-6 max-w-2xl text-ink-muted">
                {industry.desc}
              </p>
              <BookConsultationButton className="btn btn-primary btn--md mt-9">
                Book a free audit <ArrowRight size={16} />
              </BookConsultationButton>
            </Reveal>
          </section>
        )}

        {/* 2. Business model + capabilities */}
        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <span className="section-eyebrow section-eyebrow--light">How this business runs</span>
              <h2 className="section-heading mt-5 text-ink">{industry.model}</h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="card p-6 sm:p-8">
              <div className="mb-5 text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                What we typically set up
              </div>
              <ul className="flex flex-col gap-4">
                {industry.caps.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-base leading-relaxed text-ink-soft">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-chip text-primary">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    {cap}
                  </li>
                ))}
              </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Signature process flow */}
        {industry.flow && (
          <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <div className="mx-auto max-w-4xl text-center">
              <Reveal className="mb-12">
                <SectionHeading
                  heading="The signature process"
                  description={`How ${industry.title.toLowerCase()} moves from start to finish, stage by stage.`}
                  align="center"
                />
              </Reveal>
              <PlatformArchitectureFlow stages={industry.flow} />
            </div>
          </section>
        )}

        {/* 4. Illustrative example architecture — only where explicitly populated */}
        {relatedServices.length > 0 && (
          <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <div className="mx-auto max-w-5xl">
              <Reveal className="mb-4 text-center">
                <span className="section-eyebrow section-eyebrow--light">
                  Illustrative Example Architecture
                </span>
                <h2 className="section-heading mt-5 text-ink">
                  What a {industry.title.toLowerCase()} system looks like on Zoho/Odoo
                </h2>
                <p className="section-description mx-auto text-ink-muted">
                  An illustrative implementation pattern, not a specific client case
                  study unless separately verified — the real modules and connections
                  we typically configure for this industry.
                </p>
              </Reveal>

              {industry.illustrativeDashboard && (
                <div className="mt-8">
                  <IllustrativeDashboardPreview
                    stats={industry.illustrativeDashboard.stats}
                    pipeline={industry.illustrativeDashboard.pipeline}
                  />
                </div>
              )}

              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedServices.map((service, i) => {
                  const platform = getPlatform(service.platform);
                  return (
                    <Reveal key={service.slug} delay={i * 60} className="h-full">
                      <Card href={`/services/${service.slug}`}>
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
        )}

        {/* 5. Management visibility */}
        <section className="bg-ink-inverse px-4 py-20 text-center sm:px-6 lg:px-10 lg:py-24">
          <Reveal className="mx-auto max-w-3xl">
            <span className="section-eyebrow section-eyebrow--inverse">Management visibility</span>
            <p className="type-h3 mt-6 text-on-inverse">
              {industry.visibility}
            </p>
          </Reveal>
        </section>

        {/* 6. FAQ */}
        {industry.faqs && industry.faqs.length > 0 && (
          <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <div className="mx-auto max-w-3xl">
              <Reveal className="mb-10">
                <SectionHeading heading="Frequently asked questions" align="center" />
              </Reveal>
              <IndustryFAQ faqs={industry.faqs} />
            </div>
          </section>
        )}

        {/* 7. CTA */}
        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <Reveal>
            <HoverGlow className="mx-auto max-w-5xl rounded-3xl border border-border bg-surface-alt px-6 py-16 text-center transition-colors duration-300 hover:border-primary/40 sm:px-12 lg:py-20">
              <h2 className="type-h2 mx-auto max-w-2xl text-ink">
                Talk to us about your {industry.title.toLowerCase()} systems
              </h2>
              <p className="type-lead mx-auto mt-5 max-w-xl text-ink-muted">
                Tell us how you run today and we&apos;ll design the right system
                for your {industry.title.toLowerCase()} operation.
              </p>
              <BookConsultationButton className="btn btn-primary btn--md mt-9">
                Book a free audit <ArrowRight size={16} />
              </BookConsultationButton>
            </HoverGlow>
          </Reveal>
        </section>
      </main>
    </>
  );
}
