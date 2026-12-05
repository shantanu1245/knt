"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote, Building, Check, CreditCard, LoaderCircle, Lock, ShoppingBag, Smartphone } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { orderStatusLabels } from "@/lib/data/demo-orders";
import { products } from "@/lib/data/products";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { demoOrderReference, simulateLatency } from "@/lib/services/demo-api";
import { computeTotals, deliveryOptions, findCoupon, resolveCartLines, type DeliveryOption } from "@/lib/services/pricing";
import { cartActions, couponStore, useAppliedCouponCode, useCartLines } from "@/lib/stores/cart-store";
import { placedOrderActions } from "@/lib/stores/orders-store";
import { useAddresses, useDemoUser } from "@/lib/stores/session-store";
import type { Order } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { checkoutSchema, type CheckoutInput } from "@/lib/validation/schemas";
import { CouponForm, OrderTotals } from "@/components/cart/order-summary";
import { FormError } from "@/components/forms/form-status";
import { InputField, TextareaField } from "@/components/forms/fields";
import { Skeleton } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckoutAddressFields } from "./address-fields";

const steps = ["Details", "Delivery & payment", "Review"] as const;

const stepFields: FieldPath<CheckoutInput>[][] = [
  ["email", "phone", "shipping", "billingSameAsShipping", "billing", "gstin"],
  ["delivery", "paymentMethod", "notes"],
];

const paymentMethods: { id: CheckoutInput["paymentMethod"]; label: string; description: string; icon: typeof CreditCard }[] = [
  { id: "upi", label: "UPI", description: "Google Pay, PhonePe, Paytm and other UPI apps", icon: Smartphone },
  { id: "card", label: "Credit / debit card", description: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net banking", description: "All major Indian banks", icon: Building },
  { id: "cod", label: "Pay on delivery", description: "Subject to confirmation by KNT", icon: Banknote },
];

export function CheckoutFlow() {
  const hydrated = useHydrated();
  const lines = useCartLines();
  const [placedId, setPlacedId] = useState<string | null>(null);
  if (placedId) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-2xl bg-white px-6 py-20 text-center">
        <LoaderCircle className="size-8 animate-spin text-forest" />
        <p className="font-serif text-3xl text-forest">Opening your confirmation…</p>
        <p className="font-mono text-xs text-muted-foreground">{placedId}</p>
      </div>
    );
  }
  if (!hydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" aria-busy="true" aria-label="Loading checkout">
        <Skeleton className="h-[560px] rounded-2xl" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    );
  }
  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl bg-white px-6 py-20 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-sand/50 text-forest">
          <ShoppingBag className="size-8" />
        </span>
        <h2 className="font-serif text-4xl text-forest">Nothing to check out yet</h2>
        <p className="max-w-md text-sm text-muted-foreground">Add a few pieces to your cart and return here to complete the demo checkout.</p>
        <Button asChild size="lg">
          <Link href="/shop">Browse the shop</Link>
        </Button>
      </div>
    );
  }
  return <CheckoutForm onPlaced={setPlacedId} />;
}

function CheckoutForm({ onPlaced }: { onPlaced: (orderId: string) => void }) {
  const id = useId();
  const router = useRouter();
  const user = useDemoUser();
  const addresses = useAddresses();
  const lines = useCartLines();
  const couponCode = useAppliedCouponCode();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const defaultAddress = user ? addresses.find((a) => a.isDefault) : undefined;

  const {
    register,
    handleSubmit,
    trigger,
    control,
    unregister,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      billingSameAsShipping: true,
      delivery: "standard",
      paymentMethod: "upi",
      shipping: defaultAddress
        ? {
            fullName: defaultAddress.fullName,
            phone: defaultAddress.phone,
            line1: defaultAddress.line1,
            line2: defaultAddress.line2,
            city: defaultAddress.city,
            state: defaultAddress.state,
            pincode: defaultAddress.pincode,
          }
        : undefined,
    },
  });

  const values = useWatch({ control });
  const delivery: DeliveryOption = values.delivery ?? "standard";
  const billingSame = values.billingSameAsShipping ?? true;
  const paymentMethod = values.paymentMethod;

  const resolved = useMemo(() => resolveCartLines(lines, products), [lines]);
  const coupon = couponCode ? findCoupon(couponCode) : undefined;
  const totals = computeTotals(resolved, { coupon, delivery });

  const next = async () => {
    const valid = await trigger(stepFields[step], { shouldFocus: true });
    if (valid) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const placeOrder = handleSubmit(async (data) => {
    setError(null);
    await simulateLatency(1100);
    if (data.email.startsWith("fail@")) {
      setError("We couldn't place this demo order. Please try again. (Demo error state)");
      return;
    }
    const now = new Date().toISOString();
    const order: Order = {
      id: demoOrderReference(),
      placedAt: now,
      status: "placed",
      lines: resolved.map((line) => ({
        productId: line.productId,
        name: line.product.name,
        variantLabel: line.variant.label,
        colour: line.colourName,
        image: line.product.images[0],
        quantity: line.quantity,
        unitPrice: line.variant.price,
      })),
      subtotal: totals.subtotal - totals.discount,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      paymentMethod: paymentMethods.find((m) => m.id === data.paymentMethod)?.label ?? data.paymentMethod,
      shippingAddress: { id: "checkout", label: "Delivery", isDefault: false, ...data.shipping },
      timeline: [{ status: "placed", at: now, note: `${orderStatusLabels.placed} — demonstration order, no payment taken` }],
      customerName: data.shipping.fullName,
      customerEmail: data.email,
    };
    placedOrderActions.add(order);
    onPlaced(order.id);
    cartActions.clear();
    couponStore.set(null);
    router.push(`/checkout/confirmation?order=${encodeURIComponent(order.id)}`);
  });

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
      <form noValidate onSubmit={placeOrder} className="flex flex-col gap-8">
        <ol className="grid grid-cols-3 gap-2" aria-label="Checkout progress">
          {steps.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className="group flex w-full flex-col gap-2 text-left disabled:cursor-default"
              >
                <span className="relative h-1 overflow-hidden rounded-full bg-charcoal/10">
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-full bg-forest"
                    initial={false}
                    animate={{ width: i <= step ? "100%" : "0%" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
                <span className={cn("flex items-center gap-1.5 text-xs font-semibold", i <= step ? "text-forest" : "text-muted-foreground")}>
                  {i < step ? <Check className="size-3.5" /> : <span className="tabular-nums">{i + 1}.</span>} {label}
                </span>
              </button>
            </li>
          ))}
        </ol>

        {error ? <FormError message={error} /> : null}

        <div hidden={step !== 0} className="flex flex-col gap-8">
          <section className="rounded-2xl bg-white p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-forest">Contact</h2>
            {!user ? (
              <p className="mt-1 text-sm text-muted-foreground">
                Checking out as a guest.{" "}
                <Link href="/login?next=/checkout" className="text-forest link-underline">
                  Sign in
                </Link>{" "}
                to use saved addresses.
              </p>
            ) : null}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
              <InputField id={`${id}-phone`} label="Mobile" type="tel" inputMode="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-serif text-3xl text-forest">Shipping address</h2>
              {user && addresses.length > 1 ? (
                <label className="text-sm text-muted-foreground">
                  <span className="sr-only">Use a saved address</span>
                  <select
                    className="rounded-md border border-border bg-white px-3 py-2 text-sm"
                    defaultValue=""
                    onChange={(e) => {
                      const address = addresses.find((a) => a.id === e.target.value);
                      if (!address) return;
                      const { fullName, phone, line1, line2, city, state, pincode } = address;
                      setValue("shipping", { fullName, phone, line1, line2, city, state, pincode }, { shouldValidate: true });
                    }}
                  >
                    <option value="">Use a saved address…</option>
                    {addresses.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.label} — {a.city}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
            </div>
            <div className="mt-6">
              <CheckoutAddressFields prefix="shipping" register={register} errors={errors} idBase={id} />
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-forest">Billing</h2>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-4.5 accent-forest"
                {...register("billingSameAsShipping", {
                  onChange: (e: { target: { checked: boolean } }) => {
                    if (e.target.checked) unregister("billing");
                  },
                })}
              />
              Billing address is the same as shipping
            </label>
            {!billingSame ? (
              <div className="mt-6">
                <CheckoutAddressFields prefix="billing" register={register} errors={errors} idBase={id} />
              </div>
            ) : null}
            <div className="mt-6 max-w-sm">
              <InputField
                id={`${id}-gstin`}
                label="GSTIN"
                hint="Optional — for a GST invoice"
                autoComplete="off"
                className="uppercase"
                registration={register("gstin", { setValueAs: (v: string) => (v ? v.toUpperCase() : v) })}
                error={errors.gstin?.message}
              />
            </div>
          </section>
        </div>

        <div hidden={step !== 1} className="flex flex-col gap-8">
          <fieldset className="rounded-2xl bg-white p-6 sm:p-8">
            <legend className="sr-only">Delivery option</legend>
            <h2 className="font-serif text-3xl text-forest">Delivery</h2>
            <div className="mt-6 grid gap-3">
              {deliveryOptions.map((option) => (
                <label
                  key={option.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bronze",
                    delivery === option.id ? "border-forest bg-forest/5" : "border-border hover:border-forest/40",
                  )}
                >
                  <input type="radio" value={option.id} className="size-4.5 accent-forest" {...register("delivery")} />
                  <span className="flex-1">
                    <span className="block font-semibold text-charcoal">{option.label}</span>
                    <span className="text-xs text-muted-foreground">{option.description}</span>
                  </span>
                  <span className="text-sm tabular-nums">{option.fee ? formatPrice(option.fee) : "Free"}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Delivery fees are demonstration estimates. KNT charges transport at actuals.</p>
          </fieldset>

          <fieldset className="rounded-2xl bg-white p-6 sm:p-8">
            <legend className="sr-only">Payment method</legend>
            <h2 className="font-serif text-3xl text-forest">Payment method</h2>
            <div className="mt-4 flex items-start gap-3 rounded-lg bg-warning/10 px-4 py-3 text-xs text-charcoal">
              <Lock className="mt-0.5 size-4 shrink-0 text-warning" />
              <span>
                Payments are <strong>not processed</strong> in this demonstration. Secure payment via Razorpay will be connected in
                Stage 2 — you will never be asked for card details here.
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bronze",
                    paymentMethod === method.id ? "border-forest bg-forest/5" : "border-border hover:border-forest/40",
                  )}
                >
                  <input type="radio" value={method.id} className="sr-only" {...register("paymentMethod")} />
                  <method.icon className="mt-0.5 size-5 text-botanical" />
                  <span>
                    <span className="block font-semibold text-charcoal">{method.label}</span>
                    <span className="text-xs text-muted-foreground">{method.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <section className="rounded-2xl bg-white p-6 sm:p-8">
            <TextareaField id={`${id}-notes`} label="Order notes" rows={3} hint="Optional — delivery instructions or site access" registration={register("notes")} error={errors.notes?.message} />
          </section>
        </div>

        {step === 2 ? (
          <section className="flex flex-col gap-6 rounded-2xl bg-white p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-forest">Review your order</h2>
            <dl className="grid gap-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-bronze">Contact</dt>
                <dd className="mt-2 text-charcoal">
                  {values.email}
                  <br />
                  {values.phone}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-bronze">Ship to</dt>
                <dd className="mt-2 text-charcoal">
                  {values.shipping?.fullName}
                  <br />
                  {values.shipping?.line1}
                  {values.shipping?.line2 ? `, ${values.shipping.line2}` : ""}
                  <br />
                  {values.shipping?.city}, {values.shipping?.state} {values.shipping?.pincode}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-bronze">Delivery</dt>
                <dd className="mt-2 text-charcoal">{deliveryOptions.find((d) => d.id === delivery)?.label}</dd>
              </div>
              <div>
                <dt className="eyebrow text-bronze">Payment</dt>
                <dd className="mt-2 text-charcoal">{paymentMethods.find((m) => m.id === paymentMethod)?.label} · not charged (demo)</dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">
              Placing this order saves a demonstration order in your browser. Nothing is charged and no order is sent to KNT
              Creations.
            </p>
          </section>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          {step > 0 ? (
            <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          ) : (
            <Button asChild variant="ghost">
              <Link href="/cart">Back to cart</Link>
            </Button>
          )}
          {step < 2 ? (
            <Button type="button" size="lg" onClick={next}>
              Continue
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? <LoaderCircle className="animate-spin" /> : <Lock />}
              {isSubmitting ? "Placing demo order…" : `Place demo order · ${formatPrice(totals.total)}`}
            </Button>
          )}
        </div>
      </form>

      <aside aria-labelledby="checkout-summary" className="flex flex-col gap-5 self-start rounded-2xl bg-white p-6 lg:sticky lg:top-28 lg:p-8">
        <h2 id="checkout-summary" className="font-serif text-3xl text-forest">
          Summary
        </h2>
        <ul className="divide-y divide-border">
          {resolved.map((line) => (
            <li key={`${line.productId}-${line.variantId}-${line.colourId}`} className="flex gap-3 py-3">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-md bg-ivory">
                <Image src={line.product.images[0]} alt="" fill sizes="64px" className="object-contain p-1" />
                <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-forest text-[0.65rem] text-ivory">{line.quantity}</span>
              </span>
              <span className="min-w-0 flex-1 text-sm">
                <span className="block truncate font-semibold text-charcoal">{line.product.name}</span>
                <span className="text-xs text-muted-foreground">
                  {line.variant.label} · {line.colourName}
                </span>
              </span>
              <span className="text-sm tabular-nums">{formatPrice(line.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <CouponForm />
        <OrderTotals totals={totals} shippingLabel={deliveryOptions.find((d) => d.id === delivery)?.label} />
      </aside>
    </div>
  );
}
