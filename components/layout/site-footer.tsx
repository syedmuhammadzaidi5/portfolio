import Link from "next/link";
import { publicNav } from "@/content/navigation";
import { siteProfile } from "@/content/site";
import { Container } from "@/components/layout/container";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-navy">
              {siteProfile.displayName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
              {siteProfile.shortBio}
            </p>
            <p className="mt-4 text-xs uppercase tracking-wider text-slate-400">
              Placeholder portfolio
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-navy">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {publicNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-navy">Contact</p>
            <p className="mt-4 text-sm leading-7 text-muted">
              {siteProfile.location}
            </p>
            <p className="mt-2 text-sm text-muted">
              {siteProfile.email || "Add email in content/site.ts"}
            </p>
            <p className="mt-2 text-sm text-muted">
              {siteProfile.phone || "Add phone in content/site.ts"}
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p suppressHydrationWarning>
            © {year} {siteProfile.displayName}. All rights reserved.
          </p>
          <p>Veterinary content is educational, not clinical care.</p>
        </div>
      </Container>
    </footer>
  );
}