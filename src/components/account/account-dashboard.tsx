"use client";

import { ArrowRight, Heart, MapPin, Package } from "lucide-react";
import Link from "next/link";
import { useCustomerOrders } from "@/lib/stores/orders-store";
import { useAddresses, useDemoUser } from "@/lib/stores/session-store";
import { useWishlist } from "@/lib/stores/wishlist-store";
import { formatDate, formatPrice } from "@/lib/utils";
import { AccountHeading } from "./account-shell";
import { OrderStatusBadge } from "./order-views";

export function AccountDashboard() {
  const user = useDemoUser();
  const orders = useCustomerOrders();
  const wishlist = useWishlist();
  const addresses = useAddresses();
  const active = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));

  const stats = [
    { label: "Active orders", value: active.length, href: "/account/orders", icon: Package },
    { label: "Saved pieces", value: wishlist.length, href: "/account/wishlist", icon: Heart },
    { label: "Addresses", value: addresses.length, href: "/account/addresses", icon: MapPin },
  ];

  return (
    <>
      <AccountHeading title={`Hello, ${user?.name.split(" ")[0] ?? "there"}.`} description="Orders below include sample history for demonstration." />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="group rounded-xl bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
            <stat.icon className="size-5 text-botanical" />
            <p className="mt-4 font-serif text-5xl text-forest">{stat.value}</p>
            <p className="mt-1 flex items-center justify-between text-sm text-muted-foreground">
              {stat.label} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </p>
          </Link>
        ))}
      </div>

      <section className="mt-10 rounded-xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-forest">Recent orders</h2>
          <Link href="/account/orders" className="text-sm text-forest link-underline">
            View all
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-border">
          {orders.slice(0, 3).map((order) => (
            <li key={order.id}>
              <Link href={`/account/orders/${encodeURIComponent(order.id)}`} className="flex flex-wrap items-center justify-between gap-3 py-4 hover:text-forest">
                <span>
                  <span className="block font-mono text-sm">{order.id}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(order.placedAt)} · {order.lines.length} item{order.lines.length === 1 ? "" : "s"}
                  </span>
                </span>
                <span className="flex items-center gap-4">
                  <OrderStatusBadge status={order.status} />
                  <span className="text-sm tabular-nums">{formatPrice(order.total)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
