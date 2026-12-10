"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import { industries } from "@/lib/industries";

/**
 * The interactive industry tab-switcher half of the "Technology & Industry" section
 * (components/sections/TechnologyAndIndustry.tsx). Split out for the same reason as
 * TechPlatformTabs.tsx — see ai-optimization/reports/WORKSTREAM-01-RESULT.md.
 *
 * Each row is a real link to that industry's page (every industry now has one, under
 * /industries/[slug]) — hovering/focusing it expands an in-place preview first (same
 * grid-template-rows pattern as BusinessDiagnosis.tsx's accordion), and clicking
 * anywhere on the row navigates. Rows previously toggled an expand/collapse state on
 * click, which meant clicking an already-expanded (e.g. hover-then-click) row closed it
 * instead of opening its page — a real link fixes that outright.
 */
export default function IndustryTabs() {
  const [activeIndustry, setActiveIndustry] = useState(0);

  return (
    <div>
      <Reveal delay={100}>
        <span className="section-eyebrow section-eyebrow--inverse">
          Industry experience
        </span>
        <h2 className="mt-5 type-h2 text-on-inverse">
          Different industries.
          <br />
          <span className="text-on-inverse-muted">Different processes.</span>
        </h2>
      </Reveal>

      <div aria-label="Industries" className="mt-10 flex flex-col">
        {industries.map((ind, i) => {
          const isActive = i === activeIndustry;
          return (
            <div key={ind.slug} className="border-t border-on-inverse-border last:border-b">
              <Link
                href={`/industries/${ind.slug}`}
                aria-current={isActive ? "true" : undefined}
                onMouseEnter={() => setActiveIndustry(i)}
                onFocus={() => setActiveIndustry(i)}
                className="flex w-full items-center justify-between gap-2.5 py-3.5 text-left"
              >
                <span className="flex items-center gap-2.5">
                  <ind.icon size={16} className={isActive ? "text-accent" : "text-on-inverse-faint"} />
                  <span
                    className={`font-[family-name:var(--font-display)] text-lg font-bold transition-colors duration-200 ${
                      isActive ? "text-on-inverse" : "text-on-inverse-muted hover:text-on-inverse"
                    }`}
                  >
                    {ind.title}
                  </span>
                </span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 transition-all duration-300 ${
                    isActive ? "rotate-180 text-accent" : "text-on-inverse-faint"
                  }`}
                />
              </Link>

              <div
                className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out ${
                  isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-5 pl-[26px]">
                    <p className="text-base leading-relaxed text-on-inverse">{ind.model}</p>

                    <div className="mt-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                      Key processes
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-on-inverse-muted">
                      {ind.caps.join(" · ")}
                    </p>

                    <div className="mt-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                      Management visibility
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-on-inverse-muted">
                      {ind.visibility}
                    </p>

                    {ind.flow && (
                      <>
                        <div className="mt-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                          Signature process
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
                          {ind.flow.map((step, si) => (
                            <span key={step} className="flex items-center gap-1.5">
                              {si > 0 && <ArrowRight size={10} className="shrink-0 text-on-inverse-faint" />}
                              <span className="whitespace-nowrap rounded-md bg-white/10 px-2 py-1 text-xs font-bold text-on-inverse">
                                {step}
                              </span>
                            </span>
                          ))}
                        </div>
                      </>
                    )}

                    <Link
                      href={`/industries/${ind.slug}`}
                      className="group/link mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent"
                    >
                      Explore {ind.title} solutions
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
