"use client";

import type { Review } from "@/lib/types";
import { createPersistentStore, isArrayOf, isRecord } from "./create-persistent-store";

function isReview(value: unknown): value is Review {
  return isRecord(value) && typeof value.id === "string" && typeof value.productId === "string" && typeof value.rating === "number";
}

/** Reviews written during the demo are stored in this browser only. */
export const reviewsStore = createPersistentStore<Review[]>("knt-demo-reviews", [], isArrayOf(isReview));

export function useAllReviews(): Review[] {
  return reviewsStore.useStore((list) => list);
}

export function addReview(review: Review) {
  reviewsStore.set((list) => [review, ...list]);
}
