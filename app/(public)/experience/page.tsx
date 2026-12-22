import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { experienceItems } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description: "Placeholder professional experience entries.",
};

const identityLabel = {
  german: "German tutoring",
  veterinary: "Veterinary",
  general: "General",
} as const;

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Career"
        title="Professional experience"
        description="Placeholder roles for both teaching and veterinary work. Replace these entries with verified experience when provided."
      />
      <Container className="space-y-5 py-16">
        {experienceItems.map((item) => (
          <article
            key={`${item.identity}-${item.title}`}
            className="mesh-card rounded-3xl border border-border p-6 md:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {identityLabel[item.identity as keyof typeof identityLabel] ??
                item.identity}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-navy">{item.title}</h2>
            <p className="mt-2 text-muted">{item.organization}</p>
            <p className="mt-4 leading-7 text-muted">{item.description}</p>
          </article>
        ))}
      </Container>
    </>
  );
}