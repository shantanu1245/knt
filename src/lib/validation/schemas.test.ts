import { describe, expect, it } from "vitest";
import { checkoutSchema, contactSchema, registerSchema } from "./schemas";
import { safeRedirect } from "@/lib/safe-redirect";

const address = { fullName: "Test Person", phone: "9876543210", line1: "12 Garden Lane", city: "Pune", state: "Maharashtra", pincode: "411023" };

describe("validation schemas", () => {
  it("accepts a valid contact enquiry and rejects missing consent", () => {
    const base = { name: "Asha", email: "asha@example.com", phone: "+91 98765 43210", type: "general", subject: "Planters", message: "Looking for large planters." };
    expect(contactSchema.safeParse({ ...base, consent: true }).success).toBe(true);
    expect(contactSchema.safeParse({ ...base, consent: false }).success).toBe(false);
  });

  it("rejects invalid Indian mobile numbers", () => {
    const result = contactSchema.safeParse({ name: "Asha", email: "a@b.co", phone: "12345", type: "general", subject: "Hi there", message: "Long enough message", consent: true });
    expect(result.success).toBe(false);
  });

  it("requires matching passwords on registration", () => {
    const result = registerSchema.safeParse({ name: "Asha", email: "a@b.co", phone: "9876543210", password: "garden123", confirmPassword: "garden124", terms: true });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues[0].path).toEqual(["confirmPassword"]);
  });

  it("requires a billing address only when it differs from shipping", () => {
    const base = { email: "a@b.co", phone: "9876543210", shipping: address, delivery: "standard", paymentMethod: "upi" } as const;
    expect(checkoutSchema.safeParse({ ...base, billingSameAsShipping: true }).success).toBe(true);
    expect(checkoutSchema.safeParse({ ...base, billingSameAsShipping: false }).success).toBe(false);
  });

  it("validates GSTIN format when provided", () => {
    const base = { email: "a@b.co", phone: "9876543210", shipping: address, billingSameAsShipping: true, delivery: "standard", paymentMethod: "upi" } as const;
    expect(checkoutSchema.safeParse({ ...base, gstin: "27AAAAA0000A1Z5" }).success).toBe(true);
    expect(checkoutSchema.safeParse({ ...base, gstin: "BAD" }).success).toBe(false);
  });
});

describe("safeRedirect", () => {
  it("allows same-site paths and blocks external or protocol-relative targets", () => {
    expect(safeRedirect("/account/orders")).toBe("/account/orders");
    expect(safeRedirect("//evil.example")).toBe("/account");
    expect(safeRedirect("https://evil.example")).toBe("/account");
    expect(safeRedirect(null)).toBe("/account");
  });
});
