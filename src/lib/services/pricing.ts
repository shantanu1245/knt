import type { CartLine, Product, ProductVariant } from "@/lib/types";

/**
 * Cart pricing rules for the Stage 1 demonstration.
 *
 * - GST at 18% is the rate published on kntcreations.com.
 * - Shipping on the source site is "at actuals"; the flat estimates below are
 *   demonstration values only and must be replaced by real logistics rates.
 * - Coupons are demo codes. Stage 2 must validate coupons server-side.
 */

export const GST_RATE = 0.18;

export type DeliveryOption = "standard" | "express" | "pickup";

export const deliveryOptions: { id: DeliveryOption; label: string; description: string; fee: number }[] = [
  { id: "standard", label: "Standard delivery", description: "Estimated 7–12 working days · demo estimate", fee: 1500 },
  { id: "express", label: "Priority dispatch", description: "Estimated 4–6 working days · demo estimate", fee: 3500 },
  { id: "pickup", label: "Collect from Pune studio", description: "Warje-NDA Road, Shivne, Pune", fee: 0 },
];

export const FREE_SHIPPING_THRESHOLD = 50000;

export interface Coupon {
  code: string;
  label: string;
  percentOff: number;
}

const demoCoupons: Coupon[] = [
  { code: "DEMO10", label: "10% demonstration discount", percentOff: 10 },
  { code: "GARDEN5", label: "5% demonstration discount", percentOff: 5 },
];

export function findCoupon(code: string): Coupon | undefined {
  return demoCoupons.find((coupon) => coupon.code === code.trim().toUpperCase());
}

export interface ResolvedCartLine extends CartLine {
  product: Product;
  variant: ProductVariant;
  colourName: string;
  lineTotal: number;
}

export function resolveCartLines(lines: CartLine[], catalogue: Product[]): ResolvedCartLine[] {
  const byId = new Map(catalogue.map((product) => [product.id, product]));
  return lines.flatMap((line) => {
    const product = byId.get(line.productId);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (!product || !variant) return [];
    const colourName = product.colours.find((c) => c.id === line.colourId)?.name ?? "Standard";
    return [{ ...line, product, variant, colourName, lineTotal: variant.price * line.quantity }];
  });
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  itemCount: number;
}

export function computeTotals(
  lines: ResolvedCartLine[],
  options: { coupon?: Coupon; delivery?: DeliveryOption } = {},
): CartTotals {
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const discount = options.coupon ? Math.round((subtotal * options.coupon.percentOff) / 100) : 0;
  const delivery = options.delivery ?? "standard";
  const deliveryFee = deliveryOptions.find((d) => d.id === delivery)?.fee ?? 0;
  const qualifiesForFreeStandard = delivery === "standard" && subtotal - discount >= FREE_SHIPPING_THRESHOLD;
  const shipping = subtotal === 0 || qualifiesForFreeStandard ? 0 : deliveryFee;
  const tax = Math.round((subtotal - discount) * GST_RATE);
  return { subtotal, discount, shipping, tax, total: subtotal - discount + shipping + tax, itemCount };
}
