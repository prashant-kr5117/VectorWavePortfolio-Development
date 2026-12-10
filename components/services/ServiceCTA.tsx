import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import HoverGlow from "@/components/HoverGlow";
import BookConsultationButton from "@/components/BookConsultationButton";
import type { PlatformSlug } from "@/lib/services";
import { getPlatformProfile } from "@/lib/services";

/**
 * Contextual, per-platform CTA for service detail pages — replaces the generic sitewide
 * <CTA /> ("Would you like to start a project with us?") that every service page
 * previously repeated identically. Still uses the single BookConsultationButton
 * mechanism (no second "Book a call" implementation), per
 * ai-optimization/BRAND_GUIDELINES.md's CTA philosophy. See
 * ai-optimization/reports/WORKSTREAM-04-RESULT.md Section 13.
 */
export default function ServiceCTA({
  platform,
  serviceTitle,
  heading,
  text,
  label,
}: {
  platform: PlatformSlug;
  serviceTitle: string;
  /** Optional per-service overrides; each falls back to the platform default. */
  heading?: string;
  text?: string;
  label?: string;
}) {
  const profile = getPlatformProfile(platform);

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <Reveal>
        <HoverGlow className="mx-auto max-w-6xl rounded-3xl border border-border bg-ink-inverse px-6 py-16 text-center transition-colors duration-300 hover:border-accent/50 sm:px-12 lg:py-20">
          <h2 className="type-h2 mx-auto max-w-2xl text-on-inverse">{heading ?? profile.ctaHeading}</h2>
          <p className="type-lead mx-auto mt-5 max-w-2xl text-on-inverse-muted">
            {text ??
              `Tell us about your ${serviceTitle.toLowerCase()} requirements and we'll map out how it fits with what you already run.`}
          </p>
          <BookConsultationButton className="btn btn-primary btn--md mt-10">
            {label ?? profile.ctaLabel} <ArrowRight size={16} />
          </BookConsultationButton>
        </HoverGlow>
      </Reveal>
    </section>
  );
}
