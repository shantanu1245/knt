"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
}

export function QuantityStepper({ value, onChange, min = 1, max = 20, size = "md", label = "Quantity" }: QuantityStepperProps) {
  const button = cn(
    "grid place-items-center text-forest transition hover:bg-forest/5 disabled:opacity-30",
    size === "sm" ? "size-8" : "size-11",
  );
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-full border border-forest/20 bg-white">
      <button type="button" className={cn(button, "rounded-l-full")} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="size-3.5" />
      </button>
      <output aria-live="polite" className={cn("min-w-8 text-center font-semibold tabular-nums", size === "sm" ? "text-sm" : "text-base")}>
        {value}
      </output>
      <button type="button" className={cn(button, "rounded-r-full")} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
