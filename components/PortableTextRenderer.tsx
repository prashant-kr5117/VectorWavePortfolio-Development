import Image from "next/image";
import type { PortableTextComponents } from "@portabletext/react";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { urlFor } from "@/lib/sanity/image";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const url = urlFor(value).width(1200).fit("max").url();
      return (
        <span className="relative my-4 block h-64 w-full overflow-hidden rounded-2xl sm:h-96">
          <Image
            src={url}
            alt={value.alt ?? ""}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 704px, 100vw"
          />
        </span>
      );
    },
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-200 hover:decoration-primary"
        target={value?.href?.startsWith("http") ? "_blank" : undefined}
        rel={value?.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-accent">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="flex list-decimal flex-col gap-2 pl-6 marker:font-semibold marker:text-primary">{children}</ol>
    ),
  },
  listItem: ({ children }) => (
    <li className="pl-1 text-base leading-[1.75] text-ink-soft sm:text-[17px]">{children}</li>
  ),
  block: {
    h2: ({ children }) => (
      <h2 className="type-h3 mt-6 text-ink">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="type-card mt-4 text-ink">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-2 border-l-4 border-accent bg-surface-alt py-4 pl-6 pr-4 text-lg italic leading-relaxed text-ink-soft">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-base leading-[1.8] text-ink-soft sm:text-[17px]">{children}</p>
    ),
  },
};

export default function PortableTextRenderer({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
