import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { ProfileAvatar } from "@/components/portfolio/profile-avatar";
import { ButtonLink } from "@/components/ui/button-link";
import { siteProfile } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Placeholder biography for the website owner.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${siteProfile.displayName}`}
        description={siteProfile.shortBio}
      />
      <Container className="grid gap-10 py-16 lg:grid-cols-[280px_1fr]">
        <aside className="mesh-card h-fit rounded-3xl border border-border p-6 text-center">
          <ProfileAvatar large className="mx-auto" />
          <p className="mt-5 text-xl font-semibold text-navy">
            {siteProfile.displayName}
          </p>
          <p className="mt-2 text-sm text-muted">{siteProfile.headline}</p>
          <p className="mt-4 text-sm text-muted">{siteProfile.location}</p>
          <div className="mt-6 flex flex-col gap-2">
            <ButtonLink href="/contact" className="w-full">
              Contact
            </ButtonLink>
            <ButtonLink href="/experience" variant="outline" className="w-full">
              Experience
            </ButtonLink>
          </div>
        </aside>
        <article className="prose prose-slate max-w-none">
          <div className="mesh-card rounded-3xl border border-border p-8">
            <h2 className="mt-0 text-2xl font-semibold text-navy">Biography</h2>
            <p className="leading-8 text-muted">{siteProfile.about}</p>
            <h3 className="mt-8 text-xl font-semibold text-navy">
              Professional identities
            </h3>
            <ul className="mt-4 space-y-4">
              {siteProfile.identities.map((identity) => (
                <li
                  key={identity.id}
                  className="rounded-2xl border border-border bg-slate-50 p-4"
                >
                  <p className="font-semibold text-navy">{identity.title}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {identity.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Container>
    </>
  );
}