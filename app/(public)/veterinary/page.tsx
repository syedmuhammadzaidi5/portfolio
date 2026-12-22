import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { veterinaryLanding } from "@/content/veterinary";

export const metadata: Metadata = {
  title: "Veterinary Medicine",
  description:
    "Educational veterinary portfolio content. Not a clinic and not a diagnosis service.",
};

export default function VeterinaryPage() {
  return (
    <>
      <PageHero
        eyebrow="Veterinary portfolio"
        title={veterinaryLanding.title}
        description={veterinaryLanding.intro}
        tone="veterinary"
      />
      <Container className="py-16">
        <div className="rounded-3xl border border-teal-200 bg-teal-50 px-6 py-5 text-sm leading-7 text-teal-900">
          {veterinaryLanding.disclaimer}
        </div>

        <SectionHeading
          className="mt-12"
          eyebrow="Expertise"
          title="Educational focus areas"
          description="Placeholder interests that can be replaced with the owner's real professional focus."
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {veterinaryLanding.expertise.map((item) => (
            <li
              key={item}
              className="mesh-card rounded-3xl border border-border p-5 text-sm leading-7 text-muted"
            >
              {item}
            </li>
          ))}
        </ul>

        <SectionHeading
          className="mt-16"
          eyebrow="Articles"
          title="Awareness and education"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {veterinaryLanding.articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="mesh-card block rounded-3xl border border-border p-6 transition hover:border-teal-300"
            >
              <h3 className="text-xl font-semibold text-navy">{article.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{article.summary}</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}