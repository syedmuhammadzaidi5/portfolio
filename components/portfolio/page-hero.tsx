import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  tone = "default",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "default" | "german" | "veterinary";
}) {
  const toneClass =
    tone === "german"
      ? "bg-gradient-to-br from-blue-950 via-navy to-slate-900"
      : tone === "veterinary"
        ? "bg-gradient-to-br from-teal-950 via-navy to-slate-900"
        : "gradient-hero";

  return (
    <section className={cn("text-white", toneClass)}>
      <Container className="py-14 md:py-20">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200/90">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100/90">
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}