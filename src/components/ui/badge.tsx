import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-[0.08em] uppercase whitespace-nowrap",
  {
    variants: {
      tone: {
        forest: "bg-forest text-ivory",
        ivory: "bg-ivory/95 text-forest",
        sand: "bg-sand text-charcoal",
        bronze: "bg-bronze text-white",
        outline: "border border-current/25 text-current",
        success: "bg-success/12 text-success",
        warning: "bg-warning/12 text-warning",
        danger: "bg-danger/10 text-danger",
        muted: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { tone: "forest" },
  },
);

export function Badge({ className, tone, ...props }: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("animate-pulse rounded-md bg-charcoal/8", className)} {...props} />;
}

export function Separator({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-border", className)} />;
}
