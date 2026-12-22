import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { getPostBySlug, getPublishedPosts } from "@/content/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} description={post.excerpt} />
      <Container className="py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>
        <article className="mesh-card mt-8 max-w-3xl rounded-3xl border border-border p-8">
          <p className="leading-8 text-muted whitespace-pre-line">{post.body}</p>
        </article>
      </Container>
    </>
  );
}