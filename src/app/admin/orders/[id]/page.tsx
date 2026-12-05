import { Suspense } from "react";
import { AdminOrderDetail } from "@/components/admin/views/orders";
import { Skeleton } from "@/components/ui/badge";
import { demoAdminOrders } from "@/lib/data/demo-orders";

export function generateStaticParams() {
  return demoAdminOrders.map((order) => ({ id: order.id }));
}

export default function Page({ params }: PageProps<"/admin/orders/[id]">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
      <Loader params={params} />
    </Suspense>
  );
}

async function Loader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AdminOrderDetail orderId={decodeURIComponent(id)} />;
}
