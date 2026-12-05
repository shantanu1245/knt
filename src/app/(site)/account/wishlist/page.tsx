import { AccountHeading } from "@/components/account/account-shell";
import { WishlistGrid } from "@/components/product/wishlist-page";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export default function AccountWishlistPage() {
  return (
    <>
      <AccountHeading title="Wishlist" />
      <WishlistGrid />
    </>
  );
}
