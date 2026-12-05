"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { orderStatusFlow, orderStatusLabels } from "@/lib/data/demo-orders";
import type { Order, OrderStatus } from "@/lib/types";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const statusTone: Record<OrderStatus, "forest" | "bronze" | "sand" | "danger" | "muted"> = {
  placed: "sand",
  confirmed: "sand",
  "in-production": "bronze",
  dispatched: "bronze",
  delivered: "forest",
  cancelled: "danger",
  "return-requested": "muted",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={statusTone[status]}>{orderStatusLabels[status]}</Badge>;
}

/** Visual tracker across the standard fulfilment flow. */
export function OrderTracker({ order }: { order: Order }) {
  if (order.status === "cancelled" || order.status === "return-requested") {
    return (
      <p className="rounded-lg bg-muted px-4 py-3 text-sm text-charcoal">
        This order is <strong>{orderStatusLabels[order.status].toLowerCase()}</strong>.
      </p>
    );
  }
  const current = orderStatusFlow.indexOf(order.status);
  return (
    <ol className="grid gap-4 sm:grid-cols-5" aria-label="Order progress">
      {orderStatusFlow.map((status, i) => {
        const done = i <= current;
        const event = order.timeline.find((t) => t.status === status);
        return (
          <li key={status} className="flex gap-3 sm:flex-col sm:gap-2" aria-current={i === current ? "step" : undefined}>
            <span className="flex items-center gap-2 sm:w-full">
              <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-2", done ? "border-forest bg-forest text-ivory" : "border-charcoal/20 text-transparent")}>
                <Check className="size-3.5" />
              </span>
              <span className={cn("hidden h-0.5 flex-1 rounded-full sm:block", i < current ? "bg-forest" : "bg-charcoal/10", i === orderStatusFlow.length - 1 && "invisible")} />
            </span>
            <span>
              <span className={cn("block text-sm font-semibold", done ? "text-forest" : "text-muted-foreground")}>{orderStatusLabels[status]}</span>
              {event ? <span className="text-xs text-muted-foreground">{formatDate(event.at)}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function OrderLines({ order }: { order: Order }) {
  return (
    <ul className="divide-y divide-border">
      {order.lines.map((line) => (
        <li key={`${line.productId}-${line.variantLabel}-${line.colour}`} className="flex gap-4 py-4">
          <span className="relative size-20 shrink-0 overflow-hidden rounded-md bg-ivory">
            <Image src={line.image} alt="" fill sizes="80px" className="object-contain p-1.5" />
          </span>
          <span className="min-w-0 flex-1 text-sm">
            <span className="block font-serif text-lg text-forest">{line.name}</span>
            <span className="text-xs text-muted-foreground">
              {line.variantLabel} · {line.colour} · Qty {line.quantity}
            </span>
          </span>
          <span className="text-sm tabular-nums">{formatPrice(line.unitPrice * line.quantity)}</span>
        </li>
      ))}
    </ul>
  );
}

export function OrderAmounts({ order }: { order: Order }) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(order.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Delivery</dt>
        <dd className="tabular-nums">{order.shipping ? formatPrice(order.shipping) : "Free"}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">GST</dt>
        <dd className="tabular-nums">{formatPrice(order.tax)}</dd>
      </div>
      <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
        <dt>Total</dt>
        <dd className="tabular-nums">{formatPrice(order.total)}</dd>
      </div>
    </dl>
  );
}
