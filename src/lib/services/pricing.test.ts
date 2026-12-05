import { describe, expect, it } from "vitest";
import { products } from "@/lib/data/products";
import { computeTotals, findCoupon, FREE_SHIPPING_THRESHOLD, GST_RATE, resolveCartLines } from "./pricing";

const buyable = products.find((p) => p.purchaseMode === "buy" && p.variants.length > 0)!;
const variant = buyable.variants[0];
const line = (quantity: number) => ({ productId: buyable.id, variantId: variant.id, colourId: buyable.colours[0]?.id ?? "standard", quantity });

describe("pricing", () => {
  it("resolves cart lines against the catalogue and drops unknown items", () => {
    const resolved = resolveCartLines([line(2), { productId: "missing", variantId: "x", colourId: "y", quantity: 1 }], products);
    expect(resolved).toHaveLength(1);
    expect(resolved[0].lineTotal).toBe(variant.price * 2);
  });

  it("computes GST on the discounted subtotal", () => {
    const resolved = resolveCartLines([line(1)], products);
    const coupon = findCoupon("demo10");
    const totals = computeTotals(resolved, { coupon, delivery: "pickup" });
    const discount = Math.round(variant.price * 0.1);
    expect(totals.discount).toBe(discount);
    expect(totals.tax).toBe(Math.round((variant.price - discount) * GST_RATE));
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(variant.price - discount + totals.tax);
  });

  it("waives standard delivery above the free-shipping threshold", () => {
    const qty = Math.ceil(FREE_SHIPPING_THRESHOLD / variant.price) + 1;
    const totals = computeTotals(resolveCartLines([line(qty)], products), { delivery: "standard" });
    expect(totals.shipping).toBe(0);
  });

  it("charges express delivery regardless of subtotal", () => {
    const qty = Math.ceil(FREE_SHIPPING_THRESHOLD / variant.price) + 1;
    const totals = computeTotals(resolveCartLines([line(qty)], products), { delivery: "express" });
    expect(totals.shipping).toBeGreaterThan(0);
  });

  it("returns zero totals for an empty cart", () => {
    expect(computeTotals([])).toMatchObject({ subtotal: 0, shipping: 0, tax: 0, total: 0, itemCount: 0 });
  });

  it("rejects unknown coupons", () => {
    expect(findCoupon("NOPE")).toBeUndefined();
  });
});
