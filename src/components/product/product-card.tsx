"use client";

import { Eye, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCategory } from "@/lib/data/categories";
import { productHref } from "@/lib/navigation";
import { cartActions } from "@/lib/stores/cart-store";
import { uiActions } from "@/lib/stores/ui-store";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toaster";
import { AvailabilityBadge, PriceTag } from "./price-tag";
import { WishlistButton } from "./wishlist-button";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
  sizes?: string;
}

export function ProductCard({ product, priority, className, sizes = "(min-width:1280px) 22vw, (min-width:768px) 30vw, 46vw" }: ProductCardProps) {
  const category = getCategory(product.category);
  const [primary, secondary] = product.images;
  const canQuickAdd =
    product.purchaseMode === "buy" &&
    product.variants.length === 1 &&
    product.availability !== "out-of-stock";

  const quickAdd = () => {
    const variant = product.variants[0];
    cartActions.add({ productId: product.id, variantId: variant.id, colourId: product.colours[0]?.id ?? "standard", quantity: 1 });
    toast("Added to cart", { description: product.name });
    uiActions.openCart();
  };

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-white">
        <Link href={productHref(product.slug)} tabIndex={-1} aria-hidden className="absolute inset-0">
          <Image
            src={primary}
            alt={product.name}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              "object-contain p-4 transition-[transform,opacity] duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]",
              secondary && "group-hover:opacity-0",
            )}
          />
          {secondary ? (
            <Image
              src={secondary}
              alt=""
              fill
              sizes={sizes}
              className="scale-[1.04] object-contain p-4 opacity-0 transition-[transform,opacity] duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100"
            />
          ) : null}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {product.isNew ? <Badge tone="forest">New</Badge> : null}
          {product.variants.some((v) => v.compareAtPrice) ? <Badge tone="bronze">Offer</Badge> : null}
          {product.purchaseMode === "quote" ? <Badge tone="sand">Made to order</Badge> : null}
        </div>
        <WishlistButton productId={product.id} productName={product.name} className="absolute top-3 right-3" />

        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
          <button
            type="button"
            onClick={() => uiActions.openQuickView(product.slug)}
            className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-ivory/95 text-xs font-semibold tracking-wide text-forest shadow-sm backdrop-blur transition hover:bg-white max-lg:hidden"
          >
            <Eye className="size-4" /> Quick view
          </button>
          {canQuickAdd ? (
            <button
              type="button"
              onClick={quickAdd}
              aria-label={`Add ${product.name} to cart`}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-ivory shadow-sm transition hover:bg-charcoal max-lg:ml-auto"
            >
              <ShoppingBag className="size-4" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-1">
        <p className="eyebrow text-[0.62rem] text-muted-foreground">{category?.name}</p>
        <h3 className="font-serif text-xl leading-tight text-forest">
          <Link href={productHref(product.slug)} className="link-underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <PriceTag product={product} compact />
          {product.purchaseMode === "buy" && product.availability !== "in-stock" ? (
            <AvailabilityBadge availability={product.availability} />
          ) : null}
        </div>
      </div>
    </article>
  );
}
