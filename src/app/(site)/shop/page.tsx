import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { BrowserSkeleton } from "@/components/shop/browser-skeleton";
import { ProductBrowser } from "@/components/shop/product-browser";
import { catalogue } from "@/lib/services/catalogue";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shop All Products",
  description:
    "Browse the KNT Creations catalogue: FRP planters, garden ponds, Buddha statues, garden décor, waterfalls, artificial rocks and theming pieces.",
  path: "/shop",
});

export default async function ShopPage() {
  const products = await catalogue.listProducts();
  return (
    <>
      <PageHero
        eyebrow="The catalogue"
        title="Shop all products"
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        description={`${products.length} designs across planters, ponds, statues, décor and rock work — filter by collection, material, size and price.`}
      />
      <div className="container-page pb-24">
        <Suspense fallback={<BrowserSkeleton />}>
          <ProductBrowser products={products} />
        </Suspense>
      </div>
    </>
  );
}
