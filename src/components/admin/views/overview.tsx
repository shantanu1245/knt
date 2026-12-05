"use client";

import { IndianRupee, Mail, Package, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { lowStockThreshold, sampleEnquiries, sampleMonthlyRevenue } from "@/lib/data/admin-demo";
import { demoAdminOrders } from "@/lib/data/demo-orders";
import { products } from "@/lib/data/products";
import { formatDate, formatPrice } from "@/lib/utils";
import { OrderStatusBadge } from "@/components/account/order-views";
import { AdminPageHeader, Panel, StatCard } from "../admin-ui";
import { RevenueChart } from "../revenue-chart";

export function AdminOverview() {
  const revenue = sampleMonthlyRevenue.reduce((s, m) => s + m.value, 0);
  const aov = Math.round(demoAdminOrders.reduce((s, o) => s + o.total, 0) / demoAdminOrders.length);
  const open = sampleEnquiries.filter((e) => e.status === "new" || e.status === "in-progress").length;
  const lowStock = products
    .flatMap((p) => p.variants.map((v) => ({ product: p, variant: v })))
    .filter(({ product, variant }) => product.purchaseMode === "buy" && variant.stock <= lowStockThreshold)
    .slice(0, 6);

  return (
    <>
      <AdminPageHeader title="Dashboard" description="An overview of the store. All figures are sample data for layout review — not KNT Creations results." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (6 mo)" value={formatPrice(revenue)} note="Sample figure" icon={<IndianRupee className="size-4" />} />
        <StatCard label="Orders" value={String(demoAdminOrders.length)} note="Sample orders" icon={<ShoppingCart className="size-4" />} />
        <StatCard label="Avg. order value" value={formatPrice(aov)} note="Sample figure" icon={<Package className="size-4" />} />
        <StatCard label="Open enquiries" value={String(open)} note="Sample enquiries" icon={<Mail className="size-4" />} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel title="Revenue">
          <RevenueChart data={sampleMonthlyRevenue} title="Monthly revenue, Jun–Nov (sample)" />
        </Panel>
        <Panel title="Low stock" action={<Link href="/admin/inventory" className="text-xs text-forest link-underline">Inventory</Link>}>
          <ul className="divide-y divide-border text-sm">
            {lowStock.map(({ product, variant }) => (
              <li key={variant.id} className="flex items-center justify-between gap-3 py-2.5">
                <span className="min-w-0 truncate">
                  {product.name} <span className="text-muted-foreground">· {variant.label}</span>
                </span>
                <span className={variant.stock === 0 ? "font-semibold text-danger" : "text-warning"}>{variant.stock} left</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Recent orders" action={<Link href="/admin/orders" className="text-xs text-forest link-underline">All orders</Link>}>
          <ul className="divide-y divide-border text-sm">
            {demoAdminOrders.slice(0, 6).map((o) => (
              <li key={o.id}>
                <Link href={`/admin/orders/${o.id}`} className="flex flex-wrap items-center justify-between gap-3 py-2.5 hover:text-forest">
                  <span>
                    <span className="font-mono">{o.id}</span> <span className="text-muted-foreground">· {o.customerName}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <OrderStatusBadge status={o.status} />
                    <span className="tabular-nums">{formatPrice(o.total)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Latest enquiries" action={<Link href="/admin/enquiries" className="text-xs text-forest link-underline">All enquiries</Link>}>
          <ul className="divide-y divide-border text-sm">
            {sampleEnquiries.slice(0, 6).map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <span className="min-w-0">
                  <span className="block truncate">{e.subject}</span>
                  <span className="text-xs text-muted-foreground">
                    {e.type} · {formatDate(e.receivedAt)}
                  </span>
                </span>
                <span className="text-xs capitalize text-muted-foreground">{e.status.replace("-", " ")}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
