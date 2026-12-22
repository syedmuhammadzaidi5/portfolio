import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { educationItems } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Education",
  description: "Placeholder education and qualification entries.",
};

export default function EducationPage() {
  return (
    <>
      <PageHero
        eyebrow="Qualifications"
        title="Education and credentials"
        description="These entries are placeholders only. Do not treat them as verified qualifications."
      />
      <Container className="grid gap-6 py-16 md:grid-cols-2">
        {educationItems.map((item) => (
          <article
            key={`${item.identity}-${item.title}`}
            className="mesh-card rounded-3xl border border-border p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {item.identity}
            </p>
            <h2 className="mt-3 text-xl font-semibold text-navy">{item.title}</h2>
            <p className="mt-2 text-muted">{item.organization}</p>
            <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-navy">
              {item.credential}
            </p>
          </article>
        ))}
      </Container>
    </>
  );
}