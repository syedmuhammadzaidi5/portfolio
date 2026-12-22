import { ArrowRight, BookOpen, GraduationCap, Stethoscope } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ProfileAvatar } from "@/components/portfolio/profile-avatar";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPublishedPosts } from "@/content/blog";
import { germanLanding } from "@/content/german";
import { testimonials } from "@/content/portfolio";
import { siteProfile } from "@/content/site";
import { veterinaryLanding } from "@/content/veterinary";

export default function HomePage() {
  const posts = getPublishedPosts().slice(0, 2);

  return (
    <>
      <section className="gradient-hero text-white">
        <Container className="relative py-16 md:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200/90">
                Personal brand portfolio
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
                {siteProfile.displayName}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100/95 md:text-xl">
                {siteProfile.headline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100/80">
                {siteProfile.shortBio}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/about">About the owner</ButtonLink>
                <ButtonLink href="/german" variant="secondary">
                  Explore German courses
                </ButtonLink>
                <ButtonLink
                  href="/veterinary"
                  variant="outline"
                  className="!border-white/25 !bg-transparent !text-white hover:!bg-white/10"
                >
                  Veterinary section
                </ButtonLink>
              </div>
            </div>
            <div className="mesh-card rounded-3xl border border-white/60 p-8 text-navy">
              <div className="flex items-center gap-5">
                <ProfileAvatar large />
                <div>
                  <p className="text-sm font-medium text-accent">Placeholder profile</p>
                  <p className="mt-1 text-xl font-semibold">{siteProfile.displayName}</p>
                  <p className="mt-1 text-sm text-muted">{siteProfile.location}</p>
                </div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {siteProfile.identities.map((identity) => (
                  <Link
                    key={identity.id}
                    href={identity.href}
                    className="rounded-2xl border border-border bg-slate-50 p-4 transition hover:border-accent/40 hover:shadow-sm"
                  >
                    <p className="font-semibold text-navy">{identity.title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {identity.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Two professional paths"
            title="One premium personal brand, two areas of focus"
            description="German tutoring and veterinary education live as separate sections, while sharing the same elegant public experience."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="mesh-card overflow-hidden rounded-3xl border border-border">
              <div className="bg-gradient-to-r from-blue-50 to-white px-6 py-5">
                <div className="flex items-center gap-3 text-german">
                  <GraduationCap className="h-6 w-6" />
                  <h3 className="text-xl font-semibold text-navy">
                    {germanLanding.title}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="leading-7 text-muted">{germanLanding.intro}</p>
                <ul className="mt-5 space-y-3">
                  {germanLanding.levels.map((course) => (
                    <li
                      key={course.level}
                      className="flex items-start justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-navy">{course.title}</p>
                        <p className="mt-1 text-sm text-muted">{course.summary}</p>
                      </div>
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                        {course.level}
                      </span>
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/german" className="mt-6">
                  View German landing
                </ButtonLink>
              </div>
            </article>

            <article className="mesh-card overflow-hidden rounded-3xl border border-border">
              <div className="bg-gradient-to-r from-teal-50 to-white px-6 py-5">
                <div className="flex items-center gap-3 text-veterinary">
                  <Stethoscope className="h-6 w-6" />
                  <h3 className="text-xl font-semibold text-navy">
                    {veterinaryLanding.title}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="rounded-2xl bg-teal-50 px-4 py-3 text-sm leading-6 text-teal-900">
                  {veterinaryLanding.disclaimer}
                </p>
                <p className="mt-5 leading-7 text-muted">{veterinaryLanding.intro}</p>
                <ul className="mt-5 space-y-2 text-sm text-muted">
                  {veterinaryLanding.expertise.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-veterinary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/veterinary" className="mt-6 !bg-veterinary hover:!bg-teal-800">
                  View veterinary portfolio
                </ButtonLink>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-white py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Student voices"
            title="Placeholder testimonial"
            description="Replace this with a real quote only when the owner provides one."
          />
          <blockquote className="mesh-card rounded-3xl border border-border p-8">
            <p className="text-lg leading-8 text-navy">
              “{testimonials[0]?.quote}”
            </p>
            <footer className="mt-6 text-sm font-medium text-muted">
              — {testimonials[0]?.attribution}
            </footer>
          </blockquote>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Insights"
              title="Latest educational articles"
              description="Dummy blog entries you can edit in content/blog.ts."
            />
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-blue-700"
            >
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="mesh-card group rounded-3xl border border-border p-6 transition hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2 text-accent">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    {post.category}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-navy group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="gradient-hero rounded-3xl px-8 py-12 text-center text-white md:px-12">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Ready to update this site with real owner details?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100/90">
              Edit the `content/` folder now. The German LMS dashboards will be
              added in the next development phases.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="secondary">
                Contact page
              </ButtonLink>
              <ButtonLink
                href="/about"
                variant="outline"
                className="!border-white/25 !bg-transparent !text-white hover:!bg-white/10"
              >
                Read full biography
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}