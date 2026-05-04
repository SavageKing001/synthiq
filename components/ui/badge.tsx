import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-purple-900/50 text-purple-300 border border-purple-700/50",
        success: "bg-emerald-900/50 text-emerald-300 border border-emerald-700/50",
        warning: "bg-amber-900/50 text-amber-300 border border-amber-700/50",
        info: "bg-blue-900/50 text-blue-300 border border-blue-700/50",
        secondary: "bg-slate-800 text-slate-300 border border-slate-700",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
