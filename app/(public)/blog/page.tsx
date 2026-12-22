import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { getPublishedPosts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Educational articles about German learning and animal care awareness.",
};

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Educational articles"
        description="Placeholder blog posts for German learners and veterinary awareness topics."
      />
      <Container className="grid gap-6 py-16 md:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="mesh-card rounded-3xl border border-border p-6 transition hover:border-accent/40"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {post.category}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-navy">{post.title}</h2>
            <p className="mt-3 leading-7 text-muted">{post.excerpt}</p>
          </Link>
        ))}
      </Container>
    </>
  );
}