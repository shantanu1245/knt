"use client";

import { Trash } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { productHref } from "@/lib/navigation";
import type { ResolvedCartLine } from "@/lib/services/pricing";
import { CART_MAX_QUANTITY, cartActions } from "@/lib/stores/cart-store";
import { formatPrice } from "@/lib/utils";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { toast } from "@/components/ui/toaster";

export function CartLineItem({ line, onNavigate }: { line: ResolvedCartLine; onNavigate?: () => void }) {
  const key = { productId: line.productId, variantId: line.variantId, colourId: line.colourId };
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4 py-5"
    >
      <Link href={productHref(line.product.slug)} onNavigate={onNavigate} className="relative size-24 shrink-0 overflow-hidden rounded-md bg-white">
        <Image src={line.product.images[0]} alt={line.product.name} fill sizes="96px" className="object-contain p-2" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-3">
          <Link href={productHref(line.product.slug)} onNavigate={onNavigate} className="font-serif text-lg leading-tight text-forest hover:text-bronze">
            {line.product.name}
          </Link>
          <p className="shrink-0 text-sm font-semibold tabular-nums">{formatPrice(line.lineTotal)}</p>
        </div>
        <p className="text-xs text-muted-foreground">
          {line.variant.label} · {line.colourName} · {formatPrice(line.variant.price)} each
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            max={CART_MAX_QUANTITY}
            label={`Quantity for ${line.product.name}`}
            onChange={(quantity) => cartActions.setQuantity(key, quantity)}
            min={1}
          />
          <button
            type="button"
            onClick={() => {
              cartActions.remove(key);
              toast("Removed from cart", { tone: "info", description: line.product.name });
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs text-muted-foreground transition hover:text-danger"
          >
            <Trash className="size-3.5" /> Remove
          </button>
        </div>
      </div>
    </motion.li>
  );
}
