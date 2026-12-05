"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { products } from "@/lib/data/products";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { useWishlist, wishlistActions } from "@/lib/stores/wishlist-store";
import { Skeleton } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";
import { ProductCard } from "./product-card";

export function WishlistGrid() {
  const hydrated = useHydrated();
  const ids = useWishlist();
  const items = useMemo(() => ids.flatMap((id) => products.filter((p) => p.id === id)), [ids]);

  if (!hydrated) {
    return (
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-4" aria-busy="true" aria-label="Loading wishlist">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="aspect-[4/5] rounded-lg" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-white px-6 py-20 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-sand/50 text-forest">
          <Heart className="size-8" />
        </span>
        <h2 className="font-serif text-4xl text-forest">Your wishlist is empty</h2>
        <p className="max-w-md text-sm text-muted-foreground">Tap the heart on any piece to save it here for later.</p>
        <Button asChild size="lg">
          <Link href="/shop">Discover the collection</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {items.length} saved piece{items.length === 1 ? "" : "s"} · stored in this browser
        </p>
        <button
          type="button"
          className="text-xs text-muted-foreground link-underline hover:text-danger"
          onClick={() => {
            wishlistActions.clear();
            toast("Wishlist cleared");
          }}
        >
          Clear wishlist
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
