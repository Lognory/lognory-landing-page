import { cn } from "@/lib/utils";

interface LognoryMarkProps {
  tone?: "dark" | "light";
  className?: string;
}

export function LognoryMark({ tone = "dark", className }: LognoryMarkProps) {
  const bg = tone === "dark" ? "#0F172A" : "#FFFFFF";
  const fg = tone === "dark" ? "#FFFFFF" : "#0F172A";
  const accent = tone === "dark" ? "#2563EB" : "#38BDF8";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <rect width="32" height="32" rx="8" fill={bg} />
      <path
        fill={fg}
        d="M9.5 8.5a1.5 1.5 0 0 1 3 0V20h10a1.5 1.5 0 0 1 0 3H11a1.5 1.5 0 0 1-1.5-1.5v-13Z"
      />
      <rect x="18" y="8" width="6" height="6" rx="2" fill={accent} />
    </svg>
  );
}
