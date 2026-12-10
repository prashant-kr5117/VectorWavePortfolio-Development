import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import { Card, CardIcon } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import PlatformArchitectureFlow from "@/components/services/PlatformArchitectureFlow";
import ServiceCTA from "@/components/services/ServiceCTA";
import {
  getServiceBySlug,
  getPlatform,
  getPlatformProfile,
  getRelatedServices,
  serviceCategories,
} from "@/lib/services";
import { buildMetadata } from "@/lib/seo";
import { ArrowLeft, Check } from "lucide-react";

export function generateStaticParams() {
  // "zoho-bundled-suite" has its own dedicated static route
  // (app/services/zoho-bundled-suite/page.tsx) with a custom design.
  return serviceCategories
    .filter((service) => service.slug !== "zoho-bundled-suite")
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

/**
 * Shared architecture for all 18 templated service pages (everything except
 * zoho-bundled-suite, which keeps its own separate design — see
 * ai-optimization/reports/WORKSTREAM-04-RESULT.md Section 15). The sections below are
 * genuinely populated with per-service data (problem/useCases/tools/integrations) and
 * per-platform data (architecture/implementation/ctaLabel), not a fixed template with
 * blanks filled in with filler — see lib/services.ts and
 * ai-optimization/reports/SERVICE-CONTENT-RESEARCH.md for what's real vs. what platform
 * documentation vs. what's a VectorWave-specific statement.
 */
export default async function ServiceDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const platform = getPlatform(service.platform);
  const profile = getPlatformProfile(service.platform);
  const related = getRelatedServices(service);

  return (
    <>
      <ServiceJsonLd service={service} />
      <main className="flex-1">
        {/* 1. Hero — solution overview */}
        <section className="relative overflow-hidden bg-surface-alt px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <Reveal>
              <Link
                href="/services"
                className="group mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-primary"
              >
                <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to services
              </Link>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-inverse text-on-inverse">
                  <ServiceIcon icon={service.icon} size={22} />
                </div>
                {platform && (
                  <span className="section-eyebrow section-eyebrow--light">{platform.name}</span>
                )}
              </div>
              <h1 className="type-h1 text-ink">{service.heading ?? service.title}</h1>
              <p className="type-lead mt-6 max-w-xl text-ink-muted">{service.intro}</p>
            </Reveal>
            <Reveal delay={120} from="right" className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_30px_60px_-30px_rgba(11,27,51,0.35)]">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. Business context/problem + use cases */}
        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <span className="section-eyebrow section-eyebrow--light mb-5">Where this fits</span>
              <h2 className="section-heading text-ink">{service.problem}</h2>
              {service.problemDetail && (
                <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">{service.problemDetail}</p>
              )}
            </Reveal>
            <Reveal delay={80}>
              <div className="card p-6 sm:p-8">
                <div className="mb-5 text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                  {service.useCasesLabel ?? "Common use cases"}
                </div>
                <ul className="flex flex-col gap-4">
                  {service.useCases.map((useCase) => (
                    <li key={useCase} className="flex items-start gap-3 text-base leading-relaxed text-ink-soft">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-chip text-primary">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Capabilities */}
        <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12">
              <SectionHeading
                heading={service.toolsHeading ?? "Capabilities"}
                description={service.toolsIntro}
                align="center"
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.tools.map((tool, i) => (
                <Reveal key={tool.name} delay={i * 60} className="h-full">
                  <Card>
                    <span className="mb-4 block h-1 w-8 rounded-full bg-accent transition-[width] duration-300 group-hover:w-12" />
                    <h3 className="type-card mb-2 text-ink">{tool.name}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-muted">{tool.desc}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
            {service.toolsNote && (
              <Reveal className="mx-auto mt-12 max-w-2xl text-center">
                <h3 className="type-card text-ink">{service.toolsNote.heading}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{service.toolsNote.text}</p>
              </Reveal>
            )}
          </div>
        </section>

        {/* 4. Technology/platform architecture */}
        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal className="mb-12">
              <SectionHeading
                heading="How it fits together"
                description={
                  service.flow
                    ? service.flowDescription
                    : `${platform?.name ?? "This platform"}'s real architecture — the platform is one stage in the work, not the whole of it.`
                }
                align="center"
              />
            </Reveal>
            <PlatformArchitectureFlow stages={service.flow ?? profile.architecture} />
          </div>
        </section>

        {/* 5. Implementation approach + integrations */}
        <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <Reveal>
              <span className="section-eyebrow section-eyebrow--light">
                {service.implementationLabel ?? "Implementation approach"}
              </span>
              <ol className="relative mt-8 flex flex-col gap-7">
                <span aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 w-px bg-border" />
                {(service.implementation ?? profile.implementation).map((step, i) => (
                  <li key={step.step} className="relative flex gap-5">
                    <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-inverse font-[family-name:var(--font-display)] text-sm font-bold text-on-inverse ring-4 ring-surface-alt">
                      {i + 1}
                    </span>
                    <div className="pt-0.5">
                      <h3 className="type-card text-ink">{step.step}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={80}>
              <div className="card p-6 sm:p-8">
                <span className="section-eyebrow section-eyebrow--light">Connects with</span>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {service.integrations.map((integration) => (
                    <span
                      key={integration}
                      className="rounded-lg border border-border bg-surface-alt px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:border-primary/30 hover:text-ink"
                    >
                      {integration}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. Related services */}
        <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-12 text-center">
              <h2 className="type-h2 text-ink">Related services</h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((s, i) => (
                <Reveal key={s.slug} delay={i * 60} className="h-full">
                  <Card href={`/services/${s.slug}`} align="center">
                    <CardIcon>
                      <ServiceIcon icon={s.icon} size={20} />
                    </CardIcon>
                    <span className="type-card text-ink transition-colors duration-200 group-hover:text-primary">{s.title}</span>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contextual CTA */}
        <ServiceCTA
          platform={service.platform}
          serviceTitle={service.title}
          heading={service.ctaHeading}
          text={service.ctaText}
          label={service.ctaLabel}
        />
      </main>
    </>
  );
}
