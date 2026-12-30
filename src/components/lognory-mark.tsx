import { cn } from "@/lib/utils";

interface LognoryMarkProps {
  className?: string;
}

export function LognoryMark({ className }: LognoryMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <path
        stroke="#F8FAFC"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 4 28 16 16 28 4 16 16 4Z"
      />
      <path
        stroke="#3B82F6"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12.5 11.5v9h7.5"
      />
    </svg>
  );
}
