"use client";

import type { CartLine } from "@/lib/types";
import { createPersistentStore, isArrayOf, isRecord } from "./create-persistent-store";

const MAX_QUANTITY = 20;

function isCartLine(value: unknown): value is CartLine {
  return (
    isRecord(value) &&
    typeof value.productId === "string" &&
    typeof value.variantId === "string" &&
    typeof value.colourId === "string" &&
    typeof value.quantity === "number"
  );
}

export const cartStore = createPersistentStore<CartLine[]>("knt-demo-cart", [], isArrayOf(isCartLine));

const sameLine = (a: CartLine, b: Omit<CartLine, "quantity">) =>
  a.productId === b.productId && a.variantId === b.variantId && a.colourId === b.colourId;

export const cartActions = {
  add(line: CartLine) {
    cartStore.set((lines) => {
      const existing = lines.find((l) => sameLine(l, line));
      if (existing) {
        return lines.map((l) =>
          l === existing ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + line.quantity) } : l,
        );
      }
      return [...lines, { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity) }];
    });
  },
  setQuantity(line: Omit<CartLine, "quantity">, quantity: number) {
    cartStore.set((lines) =>
      quantity <= 0
        ? lines.filter((l) => !sameLine(l, line))
        : lines.map((l) => (sameLine(l, line) ? { ...l, quantity: Math.min(MAX_QUANTITY, quantity) } : l)),
    );
  },
  remove(line: Omit<CartLine, "quantity">) {
    cartStore.set((lines) => lines.filter((l) => !sameLine(l, line)));
  },
  clear() {
    cartStore.set([]);
  },
};

export const CART_MAX_QUANTITY = MAX_QUANTITY;

export function useCartLines(): CartLine[] {
  return cartStore.useStore((lines) => lines);
}

export function useCartCount(): number {
  return cartStore.useStore((lines) => lines.reduce((sum, line) => sum + line.quantity, 0));
}

/* Applied coupon (demo) ------------------------------------------------- */

function isCouponCode(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

/** Code of the coupon applied in the cart, carried through to checkout. */
export const couponStore = createPersistentStore<string | null>("knt-demo-coupon", null, isCouponCode);

export function useAppliedCouponCode(): string | null {
  return couponStore.useStore((code) => code);
}
