import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CART_MAX_QUANTITY, cartActions, useCartCount, useCartLines } from "./cart-store";

const key = { productId: "p1", variantId: "v1", colourId: "c1" };

describe("cart store", () => {
  beforeEach(() => act(() => cartActions.clear()));

  it("merges identical lines and caps quantity", () => {
    const { result } = renderHook(() => ({ lines: useCartLines(), count: useCartCount() }));
    act(() => {
      cartActions.add({ ...key, quantity: 2 });
      cartActions.add({ ...key, quantity: 3 });
    });
    expect(result.current.lines).toHaveLength(1);
    expect(result.current.count).toBe(5);
    act(() => cartActions.add({ ...key, quantity: 100 }));
    expect(result.current.count).toBe(CART_MAX_QUANTITY);
  });

  it("removes a line when quantity is set to zero and persists to storage", () => {
    act(() => cartActions.add({ ...key, quantity: 1 }));
    expect(JSON.parse(window.localStorage.getItem("knt-demo-cart") ?? "[]")).toHaveLength(1);
    act(() => cartActions.setQuantity(key, 0));
    expect(JSON.parse(window.localStorage.getItem("knt-demo-cart") ?? "[]")).toHaveLength(0);
  });
});
