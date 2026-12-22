import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { projectItems } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "Placeholder projects and achievements.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Highlights"
        title="Projects and achievements"
        description="Dummy portfolio highlights you can replace when the owner shares real achievements."
      />
      <Container className="grid gap-6 py-16 md:grid-cols-2">
        {projectItems.map((project) => (
          <article
            key={project.title}
            className="mesh-card rounded-3xl border border-border p-6"
          >
            <h2 className="text-xl font-semibold text-navy">{project.title}</h2>
            <p className="mt-3 leading-7 text-muted">{project.summary}</p>
          </article>
        ))}
      </Container>
    </>
  );
}