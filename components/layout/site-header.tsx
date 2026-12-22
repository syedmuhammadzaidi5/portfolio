"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { publicNav } from "@/content/navigation";
import { siteProfile } from "@/content/site";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-deep/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" className="group flex flex-col">
          <span className="text-sm font-semibold tracking-wide text-white">
            {siteProfile.displayName}
          </span>
          <span className="text-[11px] text-blue-200/80 group-hover:text-blue-100">
            Portfolio &amp; German LMS
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {publicNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/10 text-white"
                    : "text-blue-100/90 hover:bg-white/5 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink
            href="/german"
            variant="secondary"
            className="!border-white/20 !bg-white/10 !text-white hover:!bg-white/20"
          >
            German courses
          </ButtonLink>
          <ButtonLink href="/contact" className="shadow-lg shadow-blue-900/30">
            Contact
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex rounded-lg p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-white/10 bg-navy-deep lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {publicNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-blue-50 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
              <ButtonLink href="/german" variant="secondary" className="w-full">
                German courses
              </ButtonLink>
              <ButtonLink href="/contact" className="w-full">
                Contact
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}