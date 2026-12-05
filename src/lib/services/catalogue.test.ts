import { describe, expect, it } from "vitest";
import { products } from "@/lib/data/products";
import { queryProducts, startingPrice } from "./catalogue";

describe("catalogue queries", () => {
  it("has unique product slugs and ids", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  });

  it("generates positive sample dimensions and non-negative stock", () => {
    for (const product of products) {
      for (const v of product.variants) {
        expect(v.dimensions.width).toBeGreaterThan(0);
        expect(v.dimensions.depth).toBeGreaterThan(0);
        expect(v.dimensions.height).toBeGreaterThan(0);
        expect(v.stock).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it("marks every product as sample data in Stage 1", () => {
    expect(products.every((p) => p.isSampleData)).toBe(true);
  });

  it("filters a parent category to include its child collections", () => {
    const result = queryProducts(products, { categories: ["planters-and-pottery"] });
    expect(result.some((p) => p.category === "aria-collection")).toBe(true);
  });

  it("matches every search word", () => {
    const target = products[0];
    const result = queryProducts(products, { search: target.name });
    expect(result.map((p) => p.id)).toContain(target.id);
  });

  it("sorts by price ascending with quote-only items last", () => {
    const result = queryProducts(products, { sort: "price-asc" });
    const priced = result.filter((p) => p.purchaseMode === "buy");
    for (let i = 1; i < priced.length; i++) expect(startingPrice(priced[i])).toBeGreaterThanOrEqual(startingPrice(priced[i - 1]));
    const firstQuote = result.findIndex((p) => p.purchaseMode === "quote");
    if (firstQuote >= 0) expect(result.slice(firstQuote).every((p) => p.purchaseMode === "quote")).toBe(true);
  });

  it("excludes quote-only items when a price range is set", () => {
    const result = queryProducts(products, { minPrice: 0, maxPrice: 10_000_000 });
    expect(result.every((p) => p.purchaseMode === "buy")).toBe(true);
  });
});
