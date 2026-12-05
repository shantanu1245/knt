import { AccountHeading } from "@/components/account/account-shell";
import { WishlistGrid } from "@/components/product/wishlist-page";

export default function AccountWishlistPage() {
  return (
    <>
      <AccountHeading title="Wishlist" />
      <WishlistGrid />
    </>
  );
}
