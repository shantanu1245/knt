"use client";

import { RotateCcw } from "lucide-react";
import { useCustomerOrders, useReturnRequests } from "@/lib/stores/orders-store";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { AccountHeading } from "./account-shell";
import { ReturnRequestForm } from "./return-request-form";

export function ReturnsCenter() {
  const orders = useCustomerOrders();
  const requests = useReturnRequests();
  const eligible = orders.filter((o) => ["placed", "confirmed", "delivered"].includes(o.status));

  return (
    <>
      <AccountHeading title="Returns & refunds" description="Cancel an order before dispatch or request a return after delivery." />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-xl bg-white p-6">
          <h2 className="mb-5 font-serif text-2xl text-forest">New request</h2>
          {eligible.length ? (
            <ReturnRequestForm orders={eligible} />
          ) : (
            <p className="text-sm text-muted-foreground">No orders are currently eligible for cancellation or return.</p>
          )}
        </section>
        <section className="rounded-xl bg-white p-6">
          <h2 className="mb-5 font-serif text-2xl text-forest">Your requests</h2>
          {requests.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-muted-foreground">
              <RotateCcw className="size-6 text-botanical" />
              No requests yet.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {requests.map((r) => (
                <li key={r.id} className="py-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono">{r.id}</span>
                    <Badge tone="sand">Submitted (demo)</Badge>
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {r.type} · {r.orderId} · {r.reason}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
