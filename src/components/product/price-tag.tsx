import { availabilityLabels } from "@/lib/data/products";
import { startingPrice } from "@/lib/services/catalogue";
import type { Availability, Product, ProductVariant } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PriceTagProps {
  product: Product;
  variant?: ProductVariant;
  compact?: boolean;
  className?: string;
}

export function PriceTag({ product, variant, compact, className }: PriceTagProps) {
  if (product.purchaseMode === "quote") {
    return <span className={cn("text-sm font-semibold text-bronze", className)}>Price on request</span>;
  }
  const price = variant?.price ?? startingPrice(product);
  const compareAt = variant?.compareAtPrice ?? (variant ? undefined : product.variants.find((v) => v.price === price)?.compareAtPrice);
  const fromLabel = !variant && product.variants.length > 1;
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2", className)}>
      <span className={cn("font-semibold text-forest", compact ? "text-sm" : "text-base")}>
        {fromLabel ? <span className="mr-1 text-xs font-medium text-muted-foreground">from</span> : null}
        {formatPrice(price)}
      </span>
      {compareAt ? (
        <span className="text-xs text-muted-foreground line-through">
          <span className="sr-only">Was </span>
          {formatPrice(compareAt)}
        </span>
      ) : null}
    </span>
  );
}

const availabilityTone: Record<Availability, "success" | "warning" | "muted" | "danger"> = {
  "in-stock": "success",
  "low-stock": "warning",
  "made-to-order": "muted",
  "out-of-stock": "danger",
};

export function AvailabilityBadge({ availability, className }: { availability: Availability; className?: string }) {
  return (
    <Badge tone={availabilityTone[availability]} className={className}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {availabilityLabels[availability]}
    </Badge>
  );
}

/** Inline disclosure shown wherever demonstration values are displayed. */
export function SampleDataNote({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <p className={cn("text-[0.7rem] leading-snug text-muted-foreground", className)}>
      <span className="mr-1 inline-block rounded-sm bg-sand/70 px-1.5 py-px text-[0.6rem] font-bold tracking-wider text-charcoal uppercase">
        Sample data
      </span>
      {children ?? "Price, SKU, dimensions, weight and stock are demonstration values until the live catalogue is connected."}
    </p>
  );
}
