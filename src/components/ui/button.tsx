import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-sans text-sm font-semibold tracking-wide transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-forest text-ivory hover:bg-charcoal",
        secondary: "bg-ivory text-forest ring-1 ring-forest/15 hover:bg-white hover:ring-forest/30",
        bronze: "bg-bronze text-white hover:bg-[#8f7149]",
        outline: "border border-current bg-transparent hover:bg-forest hover:text-ivory hover:border-forest",
        "outline-light": "border border-ivory/60 bg-transparent text-ivory hover:bg-ivory hover:text-forest",
        ghost: "bg-transparent hover:bg-forest/5",
        link: "h-auto px-0 text-forest underline-offset-4 hover:underline",
        danger: "bg-danger text-white hover:bg-[#7f2f25]",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6",
        lg: "h-13 px-8 text-[0.9rem]",
        icon: "size-10",
        "icon-sm": "size-8",
      },
      shape: {
        pill: "rounded-full",
        square: "rounded-none",
        soft: "rounded-md",
      },
    },
    defaultVariants: { variant: "primary", size: "md", shape: "pill" },
  },
);

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, shape, asChild = false, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...(asChild ? {} : { type: type ?? "button" })}
      {...props}
    />
  );
}
