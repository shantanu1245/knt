import { PageHero } from "@/components/layout/page-hero";
import { WishlistGrid } from "@/components/product/wishlist-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Wishlist", description: "Pieces you have saved.", path: "/wishlist", noIndex: true });

export default function WishlistPage() {
  return (
    <>
      <PageHero eyebrow="Wishlist" title="Saved for later." crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <div className="container-page pb-24">
        <WishlistGrid />
      </div>
    </>
  );
}
