"use client";

import Link from "next/link";
import { useState } from "react";
import { demoAdminOrders, orderStatusLabels } from "@/lib/data/demo-orders";
import type { Order, OrderStatus } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/utils";
import { OrderAmounts, OrderLines, OrderStatusBadge, OrderTracker } from "@/components/account/order-views";
import { Button } from "@/components/ui/button";
import { AdminPageHeader, DataTable, FilterSelect, Panel, type Column } from "../admin-ui";
import { notSaved } from "../demo-save";

const statuses = Object.keys(orderStatusLabels) as OrderStatus[];

export function AdminOrders() {
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const rows = status === "all" ? demoAdminOrders : demoAdminOrders.filter((o) => o.status === status);
  const columns: Column<Order>[] = [
    { key: "id", header: "Order", cell: (o) => <Link href={`/admin/orders/${o.id}`} className="font-mono text-forest link-underline">{o.id}</Link>, sortValue: (o) => o.id },
    { key: "date", header: "Placed", cell: (o) => formatDate(o.placedAt), sortValue: (o) => o.placedAt },
    { key: "customer", header: "Customer", cell: (o) => o.customerName, sortValue: (o) => o.customerName },
    { key: "items", header: "Items", cell: (o) => o.lines.reduce((s, l) => s + l.quantity, 0) },
    { key: "status", header: "Status", cell: (o) => <OrderStatusBadge status={o.status} />, sortValue: (o) => o.status },
    { key: "total", header: "Total", cell: (o) => <span className="tabular-nums">{formatPrice(o.total)}</span>, sortValue: (o) => o.total, className: "text-right" },
  ];
  return (
    <>
      <AdminPageHeader title="Orders" description="Sample orders. Status changes here are not saved." />
      <DataTable
        caption="Orders"
        rows={rows}
        columns={columns}
        rowKey={(o) => o.id}
        searchText={(o) => `${o.id} ${o.customerName} ${o.customerEmail}`}
        searchLabel="Search orders or customers"
        toolbar={
          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[{ value: "all", label: "All statuses" }, ...statuses.map((s) => ({ value: s, label: orderStatusLabels[s] }))]}
          />
        }
      />
    </>
  );
}

export function AdminOrderDetail({ orderId }: { orderId: string }) {
  const order = demoAdminOrders.find((o) => o.id === orderId);
  const [status, setStatus] = useState<OrderStatus>(order?.status ?? "placed");
  if (!order) {
    return (
      <>
        <AdminPageHeader title="Order not found" description={orderId} />
        <Button asChild variant="outline" className="text-forest">
          <Link href="/admin/orders">Back to orders</Link>
        </Button>
      </>
    );
  }
  return (
    <>
      <Link href="/admin/orders" className="mb-4 inline-block text-sm text-forest link-underline">
        ← Orders
      </Link>
      <AdminPageHeader title={order.id} description={`Placed ${formatDate(order.placedAt)} by ${order.customerName} · ${order.paymentMethod}`} action={<OrderStatusBadge status={order.status} />} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="grid gap-6">
          <Panel title="Fulfilment">
            <OrderTracker order={order} />
          </Panel>
          <Panel title="Items">
            <OrderLines order={order} />
            <div className="mt-4 border-t border-border pt-4">
              <OrderAmounts order={order} />
            </div>
          </Panel>
        </div>
        <div className="grid content-start gap-6">
          <Panel title="Update status">
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                notSaved(`Status set to “${orderStatusLabels[status]}”`);
              }}
            >
              <FilterSelect label="Order status" value={status} onChange={setStatus} options={statuses.map((s) => ({ value: s, label: orderStatusLabels[s] }))} />
              <Button type="submit">Update status</Button>
            </form>
          </Panel>
          <Panel title="Customer">
            <p className="text-sm">{order.customerName}</p>
            <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
            <address className="mt-3 text-sm text-muted-foreground not-italic">
              {order.shippingAddress.line1}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
            </address>
          </Panel>
        </div>
      </div>
    </>
  );
}
