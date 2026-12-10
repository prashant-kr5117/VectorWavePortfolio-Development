import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import PlatformLogo from "@/components/PlatformLogo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { platforms, getServicesByPlatform } from "@/lib/services";

/**
 * Grouped by the real 4-platform structure (Zoho / Odoo / Microsoft 365 / Custom
 * Development) instead of a hand-picked 10-item subset. The previous version mixed
 * platforms inconsistently, included a service with no working link (Data Migration),
 * and pointed two different cards at the same URL (E-Commerce/Web Development) — sourcing
 * directly from lib/services.ts (the same data the Header mega-menu and /services page
 * already use) removes both bugs by construction rather than needing a separate fix. See
 * ai-optimization/reports/HOMEPAGE-CURRENT-STATE.md item 6.
 */
export default function Services() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14">
          <SectionHeading
            heading="Websites, systems, and everything in between"
            description="We design and build business websites, e-commerce and web apps, and implement ERP, CRM and AI across Zoho, Odoo, Microsoft 365 and custom development."
            align="center"
            size="lg"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform, pi) => (
            <Reveal key={platform.slug} delay={pi * 80} className="card flex h-full flex-col p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex items-center gap-3">
                <PlatformLogo platform={platform} size={36} iconSize={16} />
                <h3 className="type-card text-ink">{platform.name}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{platform.short}</p>

              <div className="mt-5 flex flex-1 flex-col gap-0.5 border-t border-border pt-4">
                {getServicesByPlatform(platform.slug).map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group/item -mx-1.5 flex items-center gap-2.5 rounded-lg px-1.5 py-2 transition-colors duration-200 hover:bg-surface-alt"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-surface-chip text-primary transition-transform duration-300 group-hover/item:scale-110">
                      <ServiceIcon icon={service.icon} size={12} />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-ink-soft group-hover/item:text-ink">
                      {service.title}
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href="/services"
                className="btn-text mt-5 inline-flex items-center text-sm"
              >
                Explore {platform.name} services
                <ArrowRight size={12} className="shrink-0" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
