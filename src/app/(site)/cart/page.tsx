import { CartPage } from "@/components/cart/cart-page";
import { PageHero } from "@/components/layout/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Your Cart", description: "Review the items in your KNT Creations cart.", path: "/cart", noIndex: true });

export default function Cart() {
  return (
    <>
      <PageHero eyebrow="Cart" title="Your selection." crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <div className="container-page pb-24">
        <CartPage />
      </div>
    </>
  );
}
