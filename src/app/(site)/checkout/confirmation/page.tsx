import { Suspense } from "react";
import { OrderConfirmation } from "@/components/checkout/order-confirmation";
import { Skeleton } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Order confirmed", description: "Your demonstration order.", path: "/checkout/confirmation", noIndex: true });

export default function ConfirmationPage() {
  return (
    <div className="container-page py-16 lg:py-24">
      <Suspense fallback={<Skeleton className="mx-auto h-[520px] max-w-3xl rounded-2xl" />}>
        <OrderConfirmation />
      </Suspense>
    </div>
  );
}
