"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCustomerOrders } from "@/lib/stores/orders-store";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { AccountHeading } from "./account-shell";
import { OrderAmounts, OrderLines, OrderStatusBadge, OrderTracker } from "./order-views";
import { ReturnRequestForm } from "./return-request-form";

export function OrderDetail({ orderId }: { orderId: string }) {
  const orders = useCustomerOrders();
  const order = orders.find((o) => o.id === orderId);
  const [request, setRequest] = useState<"cancellation" | "return" | null>(null);

  if (!order) {
    return (
      <div className="flex flex-col items-start gap-4">
        <AccountHeading title="Order not found" description={`We couldn't find order ${orderId} in this browser.`} />
        <Button asChild variant="outline" className="text-forest">
          <Link href="/account/orders">Back to orders</Link>
        </Button>
      </div>
    );
  }

  const canCancel = order.status === "placed" || order.status === "confirmed";
  const canReturn = order.status === "delivered";

  return (
    <>
      <Link href="/account/orders" className="mb-6 inline-flex items-center gap-2 text-sm text-forest link-underline">
        <ArrowLeft className="size-4" /> All orders
      </Link>
      <AccountHeading
        title={order.id}
        description={`Placed ${formatDate(order.placedAt)} · ${order.paymentMethod}`}
        action={<OrderStatusBadge status={order.status} />}
      />
      <section className="rounded-xl bg-white p-6">
        <h2 className="mb-5 font-serif text-2xl text-forest">Tracking</h2>
        <OrderTracker order={order} />
        <ol className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
          {[...order.timeline].reverse().map((event) => (
            <li key={`${event.status}-${event.at}`} className="flex flex-wrap gap-x-4">
              <span className="w-28 shrink-0 text-xs text-muted-foreground">{formatDate(event.at)}</span>
              <span className="text-charcoal">{event.note}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-6 grid gap-6 rounded-xl bg-white p-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h2 className="font-serif text-2xl text-forest">Items</h2>
          <OrderLines order={order} />
        </div>
        <div className="flex flex-col gap-6">
          <OrderAmounts order={order} />
          <div className="text-sm">
            <p className="eyebrow text-bronze">Delivery address</p>
            <address className="mt-2 text-muted-foreground not-italic">
              {order.shippingAddress.fullName}
              <br />
              {order.shippingAddress.line1}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
            </address>
          </div>
          <div className="flex flex-wrap gap-2">
            {canCancel ? (
              <Button variant="danger" onClick={() => setRequest("cancellation")}>
                Cancel order
              </Button>
            ) : null}
            {canReturn ? (
              <Button variant="outline" className="text-forest" onClick={() => setRequest("return")}>
                Request return / refund
              </Button>
            ) : null}
            <Button asChild variant="ghost">
              <Link href={`/contact?form=product&product=${encodeURIComponent(`Order ${order.id}`)}`}>Need help?</Link>
            </Button>
          </div>
        </div>
      </section>

      <Dialog open={request !== null} onOpenChange={(open) => !open && setRequest(null)}>
        <DialogContent className="max-w-xl">
          <DialogTitle className="font-serif text-3xl text-forest">{request === "cancellation" ? "Cancel this order" : "Request a return"}</DialogTitle>
          <DialogDescription className="mt-1 mb-6 text-sm text-muted-foreground">Order {order.id}</DialogDescription>
          {request ? <ReturnRequestForm orders={[order]} defaultOrderId={order.id} defaultType={request} onDone={() => setRequest(null)} /> : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
