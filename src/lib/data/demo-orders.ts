import type { Order, OrderStatus } from "@/lib/types";
import { products } from "./products";

/**
 * DEMONSTRATION ORDERS for the customer account and admin screens.
 * These are not real orders or customers.
 */

const demoAddress = {
  id: "addr-demo-1",
  label: "Home",
  fullName: "Demo Customer",
  phone: "+91 90000 00000",
  line1: "Sample Residency, Flat 12",
  line2: "Example Road",
  city: "Pune",
  state: "Maharashtra",
  pincode: "411001",
  isDefault: true,
};

const buyable = products.filter((p) => p.purchaseMode === "buy" && p.variants.length > 0);

const statusFlow: OrderStatus[] = ["placed", "confirmed", "in-production", "dispatched", "delivered"];

const notes: Record<OrderStatus, string> = {
  placed: "Order received (demo)",
  confirmed: "Order confirmed by KNT studio (demo)",
  "in-production": "Finishing and quality check (demo)",
  dispatched: "Handed to transport partner (demo)",
  delivered: "Delivered (demo)",
  cancelled: "Cancelled at customer request (demo)",
  "return-requested": "Return requested (demo)",
};

function makeOrder(index: number, status: OrderStatus, daysAgo: number, picks: number[], customer = "Demo Customer"): Order {
  const placed = new Date(Date.UTC(2026, 10, 28) - daysAgo * 86_400_000);
  const lines = picks.map((pick, i) => {
    const product = buyable[pick % buyable.length];
    const variant = product.variants[0];
    return {
      productId: product.id,
      name: product.name,
      variantLabel: variant.label,
      colour: product.colours[0]?.name ?? "Standard",
      image: product.images[0],
      quantity: (i % 2) + 1,
      unitPrice: variant.price,
    };
  });
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const shipping = subtotal > 50000 ? 0 : 1500;
  const tax = Math.round(subtotal * 0.18);
  const reached =
    status === "cancelled" || status === "return-requested"
      ? statusFlow.slice(0, status === "cancelled" ? 2 : 5)
      : statusFlow.slice(0, statusFlow.indexOf(status) + 1);
  const timeline = [...reached, ...(status === "cancelled" || status === "return-requested" ? [status] : [])].map(
    (s, i) => ({
      status: s,
      at: new Date(placed.getTime() + i * 2 * 86_400_000).toISOString(),
      note: notes[s],
    }),
  );
  return {
    id: `KNT-DEMO-${String(1040 + index)}`,
    placedAt: placed.toISOString(),
    status,
    lines,
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
    paymentMethod: index % 2 === 0 ? "UPI (demo)" : "Card (demo)",
    shippingAddress: demoAddress,
    timeline,
    customerName: customer,
    customerEmail: `${customer.toLowerCase().replace(/\s+/g, ".")}@example.com`,
  };
}

export const demoCustomerOrders: Order[] = [
  makeOrder(1, "dispatched", 4, [3, 17]),
  makeOrder(2, "in-production", 9, [41]),
  makeOrder(3, "delivered", 32, [8, 55, 90]),
  makeOrder(4, "cancelled", 60, [120]),
];

const demoCustomers = ["Sample Client A", "Sample Client B", "Sample Client C", "Sample Client D", "Sample Client E"];

/** Larger set used by the admin dashboard. */
export const demoAdminOrders: Order[] = [
  ...demoCustomerOrders,
  ...Array.from({ length: 14 }, (_, i) =>
    makeOrder(
      10 + i,
      (["placed", "confirmed", "in-production", "dispatched", "delivered", "return-requested"] as const)[i % 6],
      i * 3 + 1,
      [i * 7, i * 13 + 5],
      demoCustomers[i % demoCustomers.length],
    ),
  ),
];

export function findDemoOrder(id: string): Order | undefined {
  return demoAdminOrders.find((order) => order.id === id);
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  placed: "Placed",
  confirmed: "Confirmed",
  "in-production": "In production",
  dispatched: "Dispatched",
  delivered: "Delivered",
  cancelled: "Cancelled",
  "return-requested": "Return requested",
};

export const orderStatusFlow = statusFlow;
