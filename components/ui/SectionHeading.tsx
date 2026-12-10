import type { ReactNode } from "react";

/**
 * Shared "eyebrow + heading + description" pattern repeated (with minor variations)
 * across nearly every section on the site. `tone="inverse"` matches the styling used on
 * dark panels (Footer/CTA/Hero-adjacent sections); `tone="light"` matches the default
 * light-surface sections. Sizes come from the type scale in app/globals.css.
 */
export function SectionHeading({
  eyebrow,
  heading,
  description,
  tone = "light",
  align = "left",
  as: Heading = "h2",
  size = "default",
}: {
  eyebrow?: string;
  heading: ReactNode;
  description?: ReactNode;
  tone?: "light" | "inverse";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "default" | "lg";
}) {
  const centered = align === "center";
  const headingTone = tone === "inverse" ? "text-on-inverse" : "text-ink";
  const descriptionTone = tone === "inverse" ? "text-on-inverse-muted" : "text-ink-muted";
  const large = size === "lg";

  return (
    <div className={centered ? "text-center" : ""}>
      {eyebrow && (
        <span
          className={`section-eyebrow mb-4 ${
            tone === "inverse" ? "section-eyebrow--inverse" : "section-eyebrow--light"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <Heading
        className={`${Heading === "h1" ? "type-h1" : "section-heading"} ${headingTone} ${
          large ? "max-w-3xl" : "max-w-2xl"
        } ${centered ? "mx-auto" : ""}`}
      >
        {heading}
      </Heading>
      {description && (
        <p
          className={`section-description ${descriptionTone} ${large ? "max-w-3xl" : "max-w-2xl"} ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
