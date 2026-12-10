import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/Reveal";
import BlogIcon from "@/components/BlogIcon";
import HoverGlow from "@/components/HoverGlow";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import PortableTextRenderer from "@/components/PortableTextRenderer";
import { Card } from "@/components/ui/Card";
import { getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { client } from "@/lib/sanity/client";
import { postSlugsQuery } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(postSlugsQuery);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: `${post.title} | VectorWave Technologies`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.dateValue,
    modifiedTime: post.dateModifiedValue ?? post.dateValue,
  });
}

export default async function BlogPostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post);

  return (
    <>
      <ArticleJsonLd post={post} />
      <main className="flex-1">
        <section className="bg-surface-alt px-4 py-16 sm:px-6 sm:py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Link
              href="/blog"
              className="group mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-primary"
            >
              <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to blog
            </Link>
            <div>
              <span className="section-eyebrow section-eyebrow--light">{post.category}</span>
              <h1 className="type-h1 mx-auto mt-6 text-ink">
                {post.title}
              </h1>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <User size={14} /> {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {post.readTime}
                </span>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="px-4 py-14 sm:px-6 lg:py-20">
          <Reveal className="mx-auto flex max-w-[44rem] flex-col gap-6">
            {post.image ? (
              <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-2xl">
                <Image
                  src={post.image}
                  alt={post.imageAlt ?? post.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 704px, 100vw"
                  priority
                />
              </div>
            ) : (
              <HoverGlow className="mb-4 flex h-48 items-center justify-center rounded-2xl bg-ink-inverse text-on-inverse">
                <BlogIcon icon={post.icon} size={48} />
              </HoverGlow>
            )}
            <div className="flex flex-col gap-5">
              <PortableTextRenderer value={post.body} />
            </div>
          </Reveal>
        </section>

        {related.length > 0 && (
          <section className="bg-surface-alt px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-5xl">
              <Reveal className="mb-10 text-center">
                <h2 className="type-h2 text-ink">
                  More on {post.category}
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {related.map((r, i) => (
                  <Reveal key={r.slug} delay={i * 60} className="h-full">
                    <Card href={`/blog/${r.slug}`}>
                      <span className="mb-3 inline-block w-fit rounded-full bg-surface-chip px-3 py-1 text-xs font-semibold text-primary">
                        {r.category}
                      </span>
                      <h3 className="type-card mb-2 text-ink transition-colors duration-200 group-hover:text-primary">
                        {r.title}
                      </h3>
                      <p className="line-clamp-2 text-[15px] leading-relaxed text-ink-muted">
                        {r.excerpt}
                      </p>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTA />
      </main>
    </>
  );
}
