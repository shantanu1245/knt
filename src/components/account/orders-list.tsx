"use client";

import { Package } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { orderStatusLabels } from "@/lib/data/demo-orders";
import { useCustomerOrders } from "@/lib/stores/orders-store";
import type { OrderStatus } from "@/lib/types";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AccountHeading } from "./account-shell";
import { OrderStatusBadge } from "./order-views";

type Filter = "all" | "active" | "delivered" | "closed";
const filters: { id: Filter; label: string; match: (s: OrderStatus) => boolean }[] = [
  { id: "all", label: "All", match: () => true },
  { id: "active", label: "In progress", match: (s) => ["placed", "confirmed", "in-production", "dispatched"].includes(s) },
  { id: "delivered", label: "Delivered", match: (s) => s === "delivered" },
  { id: "closed", label: "Cancelled & returns", match: (s) => s === "cancelled" || s === "return-requested" },
];

export function OrdersList() {
  const orders = useCustomerOrders();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = useMemo(() => orders.filter((o) => filters.find((f) => f.id === filter)?.match(o.status)), [orders, filter]);

  return (
    <>
      <AccountHeading title="Orders" description="Orders placed through the demo checkout plus sample history." />
      <div role="toolbar" aria-label="Filter orders" className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn("shrink-0 rounded-full border px-4 py-1.5 text-sm transition", filter === f.id ? "border-forest bg-forest text-ivory" : "border-forest/20 text-forest hover:border-forest")}
          >
            {f.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-forest/25 px-6 py-14 text-center">
          <Package className="size-7 text-botanical" />
          <p className="font-serif text-2xl text-forest">No orders here</p>
          <Button asChild variant="outline" className="text-forest">
            <Link href="/shop">Start shopping</Link>
          </Button>
        </div>
      ) : (
        <ul className="grid gap-4">
          {visible.map((order) => (
            <li key={order.id} className="rounded-xl bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-charcoal">{order.id}</p>
                  <p className="text-xs text-muted-foreground">Placed {formatDate(order.placedAt)}</p>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex -space-x-3">
                  {order.lines.slice(0, 4).map((line) => (
                    <span key={`${line.productId}-${line.variantLabel}`} className="relative size-14 overflow-hidden rounded-full border-2 border-white bg-ivory">
                      <Image src={line.image} alt={line.name} fill sizes="56px" className="object-contain p-1" />
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm tabular-nums">{formatPrice(order.total)}</span>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/account/orders/${encodeURIComponent(order.id)}`} aria-label={`View order ${order.id} (${orderStatusLabels[order.status]})`}>
                      View & track
                    </Link>
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
