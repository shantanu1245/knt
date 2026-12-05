"use client";

import { ArrowLeft, ShieldCheck, ShoppingBag } from "lucide-react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { useMemo } from "react";
import { products } from "@/lib/data/products";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { computeTotals, findCoupon, FREE_SHIPPING_THRESHOLD, resolveCartLines } from "@/lib/services/pricing";
import { cartActions, useAppliedCouponCode, useCartLines } from "@/lib/stores/cart-store";
import { formatPrice } from "@/lib/utils";
import { Skeleton } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";
import { CartLineItem } from "./cart-line-item";
import { CouponForm, OrderTotals } from "./order-summary";

export function CartPage() {
  const hydrated = useHydrated();
  const lines = useCartLines();
  const couponCode = useAppliedCouponCode();
  const resolved = useMemo(() => resolveCartLines(lines, products), [lines]);
  const totals = computeTotals(resolved, { coupon: couponCode ? findCoupon(couponCode) : undefined });

  if (!hydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" aria-busy="true" aria-label="Loading cart">
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  }

  if (resolved.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl bg-white px-6 py-20 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-sand/50 text-forest">
          <ShoppingBag className="size-8" />
        </span>
        <h2 className="font-serif text-4xl text-forest">Your cart is empty</h2>
        <p className="max-w-md text-sm text-muted-foreground">Discover planters, garden ponds, statues and décor handcrafted in our Pune studio.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/shop">Explore the collection</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-forest">
            <Link href="/wishlist">View wishlist</Link>
          </Button>
        </div>
      </div>
    );
  }

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (totals.subtotal - totals.discount));

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-14">
      <section aria-labelledby="cart-items-heading">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 id="cart-items-heading" className="font-serif text-2xl text-forest">
            {totals.itemCount} item{totals.itemCount === 1 ? "" : "s"}
          </h2>
          <button
            type="button"
            onClick={() => {
              cartActions.clear();
              toast("Cart cleared");
            }}
            className="text-xs text-muted-foreground link-underline hover:text-danger"
          >
            Clear cart
          </button>
        </div>
        <ul className="divide-y divide-border">
          <AnimatePresence initial={false}>
            {resolved.map((line) => (
              <CartLineItem key={`${line.productId}-${line.variantId}-${line.colourId}`} line={line} />
            ))}
          </AnimatePresence>
        </ul>
        <Button asChild variant="link" className="mt-4 px-0 text-forest">
          <Link href="/shop">
            <ArrowLeft /> Continue shopping
          </Link>
        </Button>
      </section>

      <aside aria-labelledby="summary-heading" className="flex flex-col gap-5 self-start rounded-2xl bg-white p-6 lg:sticky lg:top-28 lg:p-8">
        <h2 id="summary-heading" className="font-serif text-3xl text-forest">
          Order summary
        </h2>
        <CouponForm />
        <OrderTotals totals={totals} shippingLabel="Standard delivery (estimate)" />
        <p className="text-xs text-muted-foreground">
          {remaining > 0 ? `Add ${formatPrice(remaining)} more for free standard delivery (demo rule). ` : "Free standard delivery applied (demo rule). "}
          Actual transport is charged at actuals and confirmed by KNT.
        </p>
        <Button asChild size="lg">
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-botanical" /> Demonstration only — no payment is taken.
        </p>
      </aside>
    </div>
  );
}
