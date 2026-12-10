import type { Metadata } from "next";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/Reveal";
import BlogGrid from "@/components/BlogGrid";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { getSortedPosts } from "@/lib/posts";

export const metadata: Metadata = buildMetadata({
  title: "Blog | VectorWave Technologies",
  description:
    "Stay updated with VectorWave's blog on Zoho tools, ERP strategy, and digital transformation for growing businesses.",
  path: "/blog",
});

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/blog#webpage`,
      url: `${SITE_URL}/blog`,
      name: "Blog | VectorWave Technologies",
      description:
        "Insights and articles from VectorWave Technologies covering ERP, CRM, automation, AI and business technology.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en",
    },
    breadcrumbSchema(`${SITE_URL}/blog#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Blog", item: `${SITE_URL}/blog` },
    ]),
  ],
};

export default async function BlogPage() {
  const posts = await getSortedPosts();

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <main className="flex-1">
        <section className="bg-surface-alt px-4 py-20 text-center sm:px-6 sm:py-24">
          <Reveal className="mx-auto max-w-3xl">
            <span className="section-eyebrow section-eyebrow--light">
              Blog
            </span>
            <h1 className="type-h1 mx-auto mt-6 max-w-3xl text-ink">
              Insights on ERP, CRM, AI and business automation
            </h1>
            <p className="type-lead mx-auto mt-6 max-w-2xl text-ink-muted">
              Practical notes from our team on getting more out of Zoho, Odoo,
              CRM automation, and the tools that run your business.
            </p>
          </Reveal>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <BlogGrid posts={posts} />
            </Reveal>
          </div>
        </section>

        <CTA />
      </main>
    </>
  );
}
