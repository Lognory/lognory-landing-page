import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        slate: "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]",
        blue: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]",
        emerald: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
        navy: "border-[#1E293B] bg-[#111C33] text-[#E2E8F0]"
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
