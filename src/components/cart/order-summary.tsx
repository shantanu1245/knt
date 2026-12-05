"use client";

import { Tag, X } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { findCoupon, GST_RATE, type CartTotals } from "@/lib/services/pricing";
import { couponStore, useAppliedCouponCode } from "@/lib/stores/cart-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form-controls";

/** Coupon entry bound to the persisted demo coupon. */
export function CouponForm() {
  const id = useId();
  const applied = useAppliedCouponCode();
  const coupon = applied ? findCoupon(applied) : undefined;
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const apply = (event: FormEvent) => {
    event.preventDefault();
    if (!code.trim()) {
      setError("Enter a coupon code");
      return;
    }
    const match = findCoupon(code);
    if (!match) {
      setError("This code isn't valid. Try DEMO10 or GARDEN5 (demo codes).");
      return;
    }
    couponStore.set(match.code);
    setCode("");
    setError(null);
  };

  if (coupon) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg bg-success/10 px-4 py-3 text-sm text-success">
        <span className="flex items-center gap-2">
          <Tag className="size-4" /> <strong>{coupon.code}</strong> · {coupon.label}
        </span>
        <button type="button" onClick={() => couponStore.set(null)} aria-label={`Remove coupon ${coupon.code}`} className="rounded-full p-1 hover:bg-success/15">
          <X className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={apply} noValidate>
      <label htmlFor={`${id}-coupon`} className="text-[0.8rem] font-semibold tracking-wide text-charcoal">
        Coupon code
      </label>
      <div className="mt-1.5 flex gap-2">
        <Input
          id={`${id}-coupon`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="e.g. DEMO10"
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-coupon-error` : undefined}
          className="uppercase placeholder:normal-case"
        />
        <Button type="submit" variant="secondary">
          Apply
        </Button>
      </div>
      {error ? (
        <p id={`${id}-coupon-error`} role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </form>
  );
}

/** Totals breakdown used by the cart page and checkout. */
export function OrderTotals({ totals, shippingLabel, children }: { totals: CartTotals; shippingLabel?: string; children?: ReactNode }) {
  return (
    <dl className="space-y-2.5 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Subtotal ({totals.itemCount} item{totals.itemCount === 1 ? "" : "s"})</dt>
        <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
      </div>
      {totals.discount ? (
        <div className="flex justify-between text-success">
          <dt>Discount</dt>
          <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
        </div>
      ) : null}
      <div className="flex justify-between">
        <dt className="text-muted-foreground">{shippingLabel ?? "Delivery (estimate)"}</dt>
        <dd className="tabular-nums">{totals.shipping ? formatPrice(totals.shipping) : "Free"}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">GST ({Math.round(GST_RATE * 100)}%)</dt>
        <dd className="tabular-nums">{formatPrice(totals.tax)}</dd>
      </div>
      {children}
      <div className="flex justify-between border-t border-border pt-3 text-base">
        <dt className="font-semibold">Total</dt>
        <dd className="font-serif text-2xl text-forest tabular-nums">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
