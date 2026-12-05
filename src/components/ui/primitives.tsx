"use client";

import { Check } from "lucide-react";
import {
  Accordion as AccordionPrimitive,
  Checkbox as CheckboxPrimitive,
  RadioGroup as RadioPrimitive,
  Slider as SliderPrimitive,
  Switch as SwitchPrimitive,
  Tabs as TabsPrimitive,
} from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/* Checkbox ------------------------------------------------------------ */
export function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer grid size-[18px] shrink-0 place-items-center rounded-[4px] border border-charcoal/30 bg-white transition-colors data-[state=checked]:border-forest data-[state=checked]:bg-forest data-[state=checked]:text-ivory aria-[invalid=true]:border-danger",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <Check className="size-3.5" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

/* Radio --------------------------------------------------------------- */
export function RadioGroup({ className, ...props }: ComponentProps<typeof RadioPrimitive.Root>) {
  return <RadioPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}

export function RadioGroupItem({ className, ...props }: ComponentProps<typeof RadioPrimitive.Item>) {
  return (
    <RadioPrimitive.Item
      data-slot="radio"
      className={cn(
        "grid size-[18px] shrink-0 place-items-center rounded-full border border-charcoal/30 bg-white data-[state=checked]:border-forest",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator className="size-2.5 rounded-full bg-forest" />
    </RadioPrimitive.Item>
  );
}

/* Switch -------------------------------------------------------------- */
export function Switch({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-charcoal/20 p-0.5 transition-colors data-[state=checked]:bg-forest",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-5 rounded-full bg-white shadow transition-transform data-[state=checked]:translate-x-5" />
    </SwitchPrimitive.Root>
  );
}

/* Slider -------------------------------------------------------------- */
export function Slider({ className, ...props }: ComponentProps<typeof SliderPrimitive.Root>) {
  const thumbs = Array.isArray(props.value ?? props.defaultValue) ? (props.value ?? props.defaultValue ?? [0]).length : 1;
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("relative flex h-5 w-full touch-none items-center select-none", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-[3px] grow rounded-full bg-charcoal/15">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-forest" />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbs }, (_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={i === 0 ? "Minimum" : "Maximum"}
          className="block size-[18px] rounded-full border-2 border-forest bg-white shadow-sm transition-transform hover:scale-110"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

/* Accordion ----------------------------------------------------------- */
export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("border-b border-border", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group flex flex-1 items-center justify-between gap-6 py-5 text-left font-medium transition-colors hover:text-botanical",
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          className="relative grid size-6 shrink-0 place-items-center rounded-full border border-current/20"
        >
          <span className="absolute h-px w-2.5 bg-current" />
          <span className="absolute h-2.5 w-px bg-current transition-transform duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden data-[state=closed]:animate-[accordion-up_0.3s_ease-out] data-[state=open]:animate-[accordion-down_0.35s_var(--ease-out-expo)]"
      {...props}
    >
      <div className={cn("pb-6 text-[0.95rem] leading-relaxed text-muted-foreground", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

/* Tabs ---------------------------------------------------------------- */
export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn("no-scrollbar flex gap-6 overflow-x-auto border-b border-border", className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "-mb-px shrink-0 border-b-2 border-transparent pb-3 text-sm font-semibold tracking-wide text-muted-foreground transition-colors hover:text-charcoal data-[state=active]:border-forest data-[state=active]:text-forest",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content className={cn("pt-6 focus-visible:outline-none", className)} {...props} />;
}
