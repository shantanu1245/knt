"use client";

import { createPersistentStore, isArrayOf } from "./create-persistent-store";

const isString = (value: unknown): value is string => typeof value === "string";

export const wishlistStore = createPersistentStore<string[]>("knt-demo-wishlist", [], isArrayOf(isString));

export const wishlistActions = {
  toggle(productId: string) {
    wishlistStore.set((ids) => (ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId]));
  },
  remove(productId: string) {
    wishlistStore.set((ids) => ids.filter((id) => id !== productId));
  },
  clear() {
    wishlistStore.set([]);
  },
};

export function useWishlist(): string[] {
  return wishlistStore.useStore((ids) => ids);
}

export function useIsWishlisted(productId: string): boolean {
  return wishlistStore.useStore((ids) => ids.includes(productId));
}
