import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageHero } from "@/components/portfolio/page-hero";
import { contactContent, siteProfile } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact details and inquiry information for the website owner.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={contactContent.title}
        description={contactContent.intro}
      />
      <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_1.1fr]">
        <section className="mesh-card rounded-3xl border border-border p-8">
          <h2 className="text-2xl font-semibold text-navy">Contact details</h2>
          <ul className="mt-6 space-y-5 text-muted">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-accent" />
              <span>{siteProfile.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 text-accent" />
              <span>{siteProfile.email || "Add email in content/site.ts"}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 text-accent" />
              <span>{siteProfile.phone || "Add phone in content/site.ts"}</span>
            </li>
          </ul>
          <p className="mt-6 text-sm leading-7 text-muted">
            {contactContent.responseNote}
          </p>
        </section>

        <section className="rounded-3xl border border-dashed border-border bg-white p-8">
          <h2 className="text-2xl font-semibold text-navy">Inquiry form</h2>
          <p className="mt-3 leading-7 text-muted">
            A secure contact form will be added in a later phase. Until then,
            update the contact details in `content/site.ts` so visitors can reach
            the owner directly.
          </p>
          <div className="mt-8 space-y-4">
            <div className="h-11 rounded-xl bg-slate-100" aria-hidden />
            <div className="h-11 rounded-xl bg-slate-100" aria-hidden />
            <div className="h-28 rounded-xl bg-slate-100" aria-hidden />
            <p className="text-xs text-slate-400">
              Form preview only — not wired to email yet.
            </p>
          </div>
        </section>
      </Container>
    </>
  );
}