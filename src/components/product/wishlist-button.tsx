"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { wishlistActions, useIsWishlisted } from "@/lib/stores/wishlist-store";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/toaster";

interface WishlistButtonProps {
  productId: string;
  productName: string;
  className?: string;
  variant?: "floating" | "inline";
}

export function WishlistButton({ productId, productName, className, variant = "floating" }: WishlistButtonProps) {
  const active = useIsWishlisted(productId);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        wishlistActions.toggle(productId);
        toast(active ? "Removed from wishlist" : "Saved to wishlist", { tone: "info", description: productName });
      }}
      className={cn(
        "grid place-items-center rounded-full transition-colors",
        variant === "floating"
          ? "size-9 bg-ivory/90 text-forest shadow-sm backdrop-blur hover:bg-white"
          : "size-12 border border-forest/20 text-forest hover:border-forest",
        className,
      )}
    >
      <motion.span
        key={String(active)}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 14 }}
        className="grid place-items-center"
      >
        <Heart className={cn("size-[18px]", active && "fill-bronze text-bronze")} />
      </motion.span>
    </button>
  );
}
