import { CheckoutFlow } from "@/components/checkout/checkout-flow";
import { Breadcrumbs } from "@/components/layout/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Checkout", description: "Complete your KNT Creations order.", path: "/checkout", noIndex: true });

export default function CheckoutPage() {
  return (
    <div className="container-page pt-10 pb-24">
      <Breadcrumbs items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className="mt-6 mb-10 font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-none text-forest">Checkout</h1>
      <CheckoutFlow />
    </div>
  );
}
