import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] font-medium transition-colors",
  {
    variants: {
      variant: {
        slate: "border-[#2A3646] bg-[#161D27] text-[#CBD5E1]",
        blue: "border-[#2563EB]/40 bg-[#2563EB]/15 text-[#93C5FD]",
        info: "border-[#10B981]/35 bg-[#10B981]/15 text-[#34D399]",
        warn: "border-[#F59E0B]/35 bg-[#F59E0B]/15 text-[#FBBF24]",
        error: "border-[#F43F5E]/35 bg-[#F43F5E]/15 text-[#FB7185]"
      }
    },
    defaultVariants: {
      variant: "slate"
    }
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
