import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  className?: string;
};

const variants = {
  primary:
    "bg-accent text-white hover:bg-blue-700 shadow-sm shadow-blue-900/20",
  secondary:
    "bg-white text-navy hover:bg-slate-50 border border-white/20",
  ghost: "text-slate-700 hover:bg-slate-100",
  outline:
    "border border-slate-300 bg-white text-navy hover:border-accent hover:text-accent",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}