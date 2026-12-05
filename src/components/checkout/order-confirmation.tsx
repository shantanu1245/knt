"use client";

import { CircleCheck } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { usePlacedOrders } from "@/lib/stores/orders-store";
import { formatDate } from "@/lib/utils";
import { OrderAmounts, OrderLines } from "@/components/account/order-views";
import { Skeleton } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function OrderConfirmation() {
  const hydrated = useHydrated();
  const id = useSearchParams().get("order");
  const orders = usePlacedOrders();
  const order = orders.find((o) => o.id === id);

  if (!hydrated) return <Skeleton className="mx-auto h-[520px] max-w-3xl rounded-2xl" />;

  if (!order) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl bg-white px-6 py-16 text-center">
        <h1 className="font-serif text-4xl text-forest">Order not found</h1>
        <p className="text-sm text-muted-foreground">We couldn&apos;t find this demonstration order in your browser.</p>
        <Button asChild>
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.15 }}
          className="grid size-20 place-items-center rounded-full bg-success/10 text-success"
        >
          <CircleCheck className="size-10" />
        </motion.span>
        <p className="eyebrow text-bronze">Demonstration order</p>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-none text-forest">Thank you, {order.customerName.split(" ")[0]}.</h1>
        <p className="max-w-lg text-sm text-muted-foreground">
          Your demo order <strong className="font-mono text-charcoal">{order.id}</strong> was saved in this browser on{" "}
          {formatDate(order.placedAt)}. <strong>No payment was taken</strong> and nothing was sent to KNT Creations.
        </p>
      </motion.div>

      <section className="rounded-2xl bg-white p-6 sm:p-8">
        <OrderLines order={order} />
        <div className="mt-4 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
          <div className="text-sm">
            <p className="eyebrow text-bronze">Delivering to</p>
            <p className="mt-2 text-charcoal">
              {order.shippingAddress.fullName}
              <br />
              {order.shippingAddress.line1}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">Payment method selected: {order.paymentMethod} (not charged)</p>
          </div>
          <OrderAmounts order={order} />
        </div>
      </section>

      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href={`/account/orders/${encodeURIComponent(order.id)}`}>Track this order</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="text-forest">
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    </div>
  );
}
