import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import HoverGlow from "@/components/HoverGlow";
import BookConsultationButton from "@/components/BookConsultationButton";

export default function CTA() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <Reveal>
        <HoverGlow className="mx-auto max-w-6xl rounded-3xl border border-border bg-ink-inverse px-6 py-16 text-center transition-colors duration-300 hover:border-accent/50 sm:px-12 lg:py-20">
          <h2 className="type-h2 mx-auto max-w-2xl text-on-inverse">
            Ready to bring your systems into one place?
          </h2>
          <p className="type-lead mx-auto mt-5 max-w-2xl text-on-inverse-muted">
            Start with a free audit. We map where your processes break down across
            Sales, Finance, Marketing and Supply Chain, then show the right
            connected setup to fix it &mdash; across Zoho and Odoo ERP, custom
            development and agentic AI.
          </p>
          <ul className="mx-auto mt-8 flex max-w-xl flex-wrap justify-center gap-2">
            {[
              "Sales",
              "Finance",
              "Marketing",
              "SCM",
              "Custom development",
              "Agentic AI",
            ].map((area) => (
              <li
                key={area}
                className="rounded-full border border-on-inverse-border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-on-inverse-muted"
              >
                {area}
              </li>
            ))}
          </ul>
          <BookConsultationButton className="btn btn-primary btn--md mt-10">
            Book a free audit <ArrowRight size={16} />
          </BookConsultationButton>
        </HoverGlow>
      </Reveal>
    </section>
  );
}
