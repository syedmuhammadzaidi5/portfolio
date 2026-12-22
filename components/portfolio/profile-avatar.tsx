import { siteProfile } from "@/content/site";
import { cn } from "@/lib/utils";

export function ProfileAvatar({
  className,
  large,
}: {
  className?: string;
  large?: boolean;
}) {
  const initials = siteProfile.displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-blue-800 font-semibold text-white shadow-lg shadow-blue-900/25 ring-4 ring-white/20",
        large ? "h-28 w-28 text-2xl" : "h-16 w-16 text-lg",
        className,
      )}
      aria-hidden
    >
      {initials}
    </div>
  );
}