import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { germanLanding } from "@/content/german";

export const metadata: Metadata = {
  title: "German Tutoring",
  description: "Placeholder German language courses from A1 to B2.",
};

const features = [
  "Individual and group learning paths",
  "Structured A1, A2, B1, and B2 courses",
  "Class materials, notes, and assignments",
  "Student portal for approved learners",
];

export default function GermanPage() {
  return (
    <>
      <PageHero
        eyebrow="German LMS"
        title={germanLanding.title}
        description={germanLanding.intro}
        tone="german"
      />
      <Container className="py-16">
        <SectionHeading
          eyebrow="Levels"
          title="Courses designed for steady progress"
          description="Edit all course copy in content/german.ts and sync database seeds when ready."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {germanLanding.levels.map((course) => (
            <article
              key={course.level}
              className="mesh-card rounded-3xl border border-border p-6"
            >
              <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                Level {course.level}
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-navy">
                {course.title}
              </h3>
              <p className="mt-3 leading-7 text-muted">{course.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-8 rounded-3xl border border-border bg-white p-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold text-navy">What learners get</h3>
            <ul className="mt-5 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-muted">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-white p-6">
            <h3 className="text-xl font-semibold text-navy">Student registration</h3>
            <p className="mt-3 leading-7 text-muted">
              The full registration and student dashboard flows are part of the
              next LMS development tasks. For now, use the contact page if you
              want to collect interest.
            </p>
            <ButtonLink href="/contact" className="mt-6">
              Contact for course interest
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}