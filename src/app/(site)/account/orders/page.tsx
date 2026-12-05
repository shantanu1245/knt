import { OrdersList } from "@/components/account/orders-list";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export default function OrdersPage() {
  return <OrdersList />;
}
