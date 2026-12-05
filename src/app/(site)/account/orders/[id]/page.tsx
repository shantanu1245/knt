import { Suspense } from "react";
import { OrderDetail } from "@/components/account/order-detail";
import { Skeleton } from "@/components/ui/badge";
import { demoCustomerOrders } from "@/lib/data/demo-orders";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export function generateStaticParams() {
  return demoCustomerOrders.map((order) => ({ id: order.id }));
}

export default function OrderPage({ params }: PageProps<"/account/orders/[id]">) {
  return (
    <Suspense fallback={<Skeleton className="h-[480px] rounded-xl" />}>
      <OrderDetailLoader params={params} />
    </Suspense>
  );
}

async function OrderDetailLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderDetail orderId={decodeURIComponent(id)} />;
}
