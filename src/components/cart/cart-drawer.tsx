"use client";

import { ShoppingBag, Truck } from "lucide-react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { useMemo } from "react";
import { products } from "@/lib/data/products";
import { computeTotals, FREE_SHIPPING_THRESHOLD, resolveCartLines } from "@/lib/services/pricing";
import { useCartLines } from "@/lib/stores/cart-store";
import { uiActions, useUi } from "@/lib/stores/ui-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, SheetContent } from "@/components/ui/dialog";
import { CartLineItem } from "./cart-line-item";

export function CartDrawer() {
  const open = useUi((s) => s.cartOpen);
  const lines = useCartLines();
  const resolved = useMemo(() => resolveCartLines(lines, products), [lines]);
  const totals = computeTotals(resolved);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const close = () => uiActions.setCartOpen(false);

  return (
    <Dialog open={open} onOpenChange={uiActions.setCartOpen}>
      <SheetContent
        title={`Your cart${totals.itemCount ? ` (${totals.itemCount})` : ""}`}
        description="Frontend demonstration cart — stored in this browser only"
      >
        {resolved.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-sand/50 text-forest">
              <ShoppingBag className="size-8" />
            </span>
            <p className="font-serif text-3xl text-forest">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">Explore planters, ponds and garden décor crafted in our Pune studio.</p>
            <Button asChild onClick={close}>
              <Link href="/shop">Continue shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-6 py-4">
              <p className="flex items-center gap-2 text-xs text-charcoal">
                <Truck className="size-4 text-botanical" />
                {remaining > 0 ? (
                  <span>
                    Add <strong>{formatPrice(remaining)}</strong> for free standard delivery <span className="text-muted-foreground">(demo rule)</span>
                  </span>
                ) : (
                  <span>Free standard delivery unlocked (demo rule)</span>
                )}
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-charcoal/10">
                <div className="h-full rounded-full bg-botanical transition-[width] duration-700" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6" data-lenis-prevent>
              <AnimatePresence initial={false}>
                {resolved.map((line) => (
                  <CartLineItem key={`${line.productId}-${line.variantId}-${line.colourId}`} line={line} onNavigate={close} />
                ))}
              </AnimatePresence>
            </ul>
            <div className="border-t border-border bg-white/60 px-6 py-5">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="font-semibold tabular-nums">{formatPrice(totals.subtotal)}</dd>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <dt>GST (18%) & delivery</dt>
                  <dd>Calculated at checkout</dd>
                </div>
              </dl>
              <div className="mt-4 grid gap-2">
                <Button asChild size="lg" onClick={close}>
                  <Link href="/checkout">Checkout</Link>
                </Button>
                <Button asChild variant="secondary" size="lg" onClick={close}>
                  <Link href="/cart">View cart</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Dialog>
  );
}
