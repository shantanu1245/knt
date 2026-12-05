"use client";

import { MessageSquareQuote, ShoppingBag, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { sizeLabels } from "@/lib/data/products";
import { CART_MAX_QUANTITY, cartActions } from "@/lib/stores/cart-store";
import { uiActions } from "@/lib/stores/ui-store";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";
import { AvailabilityBadge, PriceTag } from "./price-tag";
import { QuantityStepper } from "./quantity-stepper";
import { QuoteRequestDialog } from "./quote-request-dialog";
import { WishlistButton } from "./wishlist-button";

interface PurchasePanelProps {
  product: Product;
  onAdded?: () => void;
  compact?: boolean;
}

export function PurchasePanel({ product, onAdded, compact }: PurchasePanelProps) {
  const router = useRouter();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [colourId, setColourId] = useState(product.colours[0]?.id ?? "standard");
  const [quantity, setQuantity] = useState(1);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId);
  const colour = product.colours.find((c) => c.id === colourId);
  const isQuote = product.purchaseMode === "quote" || !variant;
  const unavailable = product.availability === "out-of-stock";
  const maxQuantity = Math.min(CART_MAX_QUANTITY, variant && variant.stock > 0 ? variant.stock : CART_MAX_QUANTITY);

  const addToCart = () => {
    if (!variant) return;
    cartActions.add({ productId: product.id, variantId: variant.id, colourId, quantity });
    onAdded?.();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <PriceTag product={product} variant={variant} className="[&>span:first-child]:text-2xl" />
        {variant?.compareAtPrice ? (
          <span className="rounded-full bg-bronze/12 px-2.5 py-1 text-xs font-semibold text-bronze">
            Save {Math.round((1 - variant.price / variant.compareAtPrice) * 100)}%
          </span>
        ) : null}
        <AvailabilityBadge availability={product.availability} className="ml-auto" />
      </div>
      {!isQuote ? <p className="-mt-4 text-xs text-muted-foreground">Prices exclude GST @ 18%. Transport charged at actuals.</p> : null}

      {product.variants.length > 1 ? (
        <fieldset>
          <legend className="eyebrow mb-3 text-charcoal">
            Size <span className="text-muted-foreground normal-case tracking-normal">— {variant ? sizeLabels[variant.size] : ""}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label
                key={v.id}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bronze",
                  v.id === variantId ? "border-forest bg-forest text-ivory" : "border-forest/20 hover:border-forest",
                )}
              >
                <input
                  type="radio"
                  name={`size-${product.id}`}
                  value={v.id}
                  checked={v.id === variantId}
                  onChange={() => {
                    setVariantId(v.id);
                    setQuantity(1);
                  }}
                  className="sr-only"
                />
                {v.label}
                <span className="ml-1.5 text-xs opacity-70">
                  {v.dimensions.width}×{v.dimensions.height} cm
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      {product.colours.length > 0 ? (
        <fieldset>
          <legend className="eyebrow mb-3 text-charcoal">
            Finish <span className="text-muted-foreground normal-case tracking-normal">— {colour?.name}</span>
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {product.colours.map((c) => (
              <label key={c.id} title={c.name} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={`colour-${product.id}`}
                  value={c.id}
                  checked={c.id === colourId}
                  onChange={() => setColourId(c.id)}
                  className="peer sr-only"
                />
                <span className="sr-only">{c.name}</span>
                <span
                  aria-hidden
                  className="block size-9 rounded-full border-2 border-ivory shadow-[0_0_0_1px_var(--border)] transition peer-checked:shadow-[0_0_0_2px_var(--forest)] peer-focus-visible:shadow-[0_0_0_2px_var(--bronze)]"
                  style={{ backgroundColor: c.hex }}
                />
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Custom colours available — non-standard colours incur an extra 10%.</p>
        </fieldset>
      ) : null}

      {isQuote ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="flex-1" onClick={() => setQuoteOpen(true)}>
            <MessageSquareQuote /> Request a quote
          </Button>
          <WishlistButton productId={product.id} productName={product.name} variant="inline" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} max={maxQuantity} />
            <Button
              size="lg"
              className="min-w-48 flex-1"
              disabled={unavailable}
              onClick={() => {
                addToCart();
                toast("Added to cart", { description: `${product.name} · ${variant?.label} · ${colour?.name ?? "Standard"}` });
                uiActions.openCart();
              }}
            >
              <ShoppingBag /> {unavailable ? "Out of stock" : "Add to cart"}
            </Button>
            <WishlistButton productId={product.id} productName={product.name} variant="inline" />
          </div>
          {!compact ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                variant="outline"
                size="lg"
                className="text-forest"
                disabled={unavailable}
                onClick={() => {
                  addToCart();
                  router.push("/checkout");
                }}
              >
                <Zap /> Buy now
              </Button>
              <Button variant="ghost" size="lg" className="text-forest ring-1 ring-forest/10" onClick={() => setQuoteOpen(true)}>
                <MessageSquareQuote /> Bulk / custom quote
              </Button>
            </div>
          ) : null}
        </div>
      )}

      <QuoteRequestDialog
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        productName={product.name}
        detail={variant ? `${variant.label} · ${colour?.name ?? ""}` : undefined}
      />
    </div>
  );
}
