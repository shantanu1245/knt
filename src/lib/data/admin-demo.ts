import { demoAdminOrders } from "./demo-orders";
import { products } from "./products";

/**
 * SAMPLE DATA for the admin dashboard preview. None of these figures are
 * KNT Creations business results; they exist only to demonstrate layouts.
 */

export const sampleMonthlyRevenue = [
  { month: "Jun", value: 412000 },
  { month: "Jul", value: 388000 },
  { month: "Aug", value: 455000 },
  { month: "Sep", value: 503000 },
  { month: "Oct", value: 611000 },
  { month: "Nov", value: 574000 },
] as const;

export type EnquiryStatus = "new" | "in-progress" | "responded" | "closed";

export interface SampleEnquiry {
  id: string;
  name: string;
  email: string;
  type: "Business" | "Product" | "Custom project";
  subject: string;
  receivedAt: string;
  status: EnquiryStatus;
}

const day = (n: number) => new Date(Date.UTC(2026, 10, 28) - n * 86_400_000).toISOString();

export const sampleEnquiries: SampleEnquiry[] = [
  { id: "EN-1001", name: "Sample Visitor 1", email: "visitor1@example.com", type: "Custom project", subject: "Rock waterfall for resort lobby", receivedAt: day(0), status: "new" },
  { id: "EN-1002", name: "Sample Visitor 2", email: "visitor2@example.com", type: "Product", subject: "Bulk Belleza planters for office", receivedAt: day(1), status: "new" },
  { id: "EN-1003", name: "Sample Visitor 3", email: "visitor3@example.com", type: "Business", subject: "Dealership enquiry — Bengaluru", receivedAt: day(2), status: "in-progress" },
  { id: "EN-1004", name: "Sample Visitor 4", email: "visitor4@example.com", type: "Product", subject: "Garden pond capacity question", receivedAt: day(4), status: "responded" },
  { id: "EN-1005", name: "Sample Visitor 5", email: "visitor5@example.com", type: "Custom project", subject: "Climbing wall for school", receivedAt: day(6), status: "in-progress" },
  { id: "EN-1006", name: "Sample Visitor 6", email: "visitor6@example.com", type: "Business", subject: "Exhibition theming partnership", receivedAt: day(9), status: "closed" },
  { id: "EN-1007", name: "Sample Visitor 7", email: "visitor7@example.com", type: "Product", subject: "Buddha statue — custom size", receivedAt: day(11), status: "responded" },
];

export type QuoteStatus = "requested" | "drafted" | "sent" | "accepted" | "declined";

export interface SampleQuotation {
  id: string;
  customer: string;
  item: string;
  quantity: number;
  amount: number | null;
  requestedAt: string;
  status: QuoteStatus;
}

export const sampleQuotations: SampleQuotation[] = [
  { id: "QT-2001", customer: "Sample Client A", item: "Jumbo planters (custom colour)", quantity: 24, amount: null, requestedAt: day(1), status: "requested" },
  { id: "QT-2002", customer: "Sample Client B", item: "Artificial rock panels", quantity: 60, amount: 384000, requestedAt: day(3), status: "drafted" },
  { id: "QT-2003", customer: "Sample Client C", item: "Fountain with rock surround", quantity: 1, amount: 265000, requestedAt: day(5), status: "sent" },
  { id: "QT-2004", customer: "Sample Client D", item: "Cubo planters", quantity: 40, amount: 212000, requestedAt: day(12), status: "accepted" },
  { id: "QT-2005", customer: "Sample Client E", item: "Theming — kids zone", quantity: 1, amount: 940000, requestedAt: day(20), status: "declined" },
];

export interface SampleCustomer {
  name: string;
  email: string;
  orders: number;
  spent: number;
  lastOrder: string;
}

export const sampleCustomers: SampleCustomer[] = Object.values(
  demoAdminOrders.reduce<Record<string, SampleCustomer>>((acc, order) => {
    const existing = acc[order.customerEmail];
    acc[order.customerEmail] = existing
      ? { ...existing, orders: existing.orders + 1, spent: existing.spent + order.total, lastOrder: existing.lastOrder > order.placedAt ? existing.lastOrder : order.placedAt }
      : { name: order.customerName, email: order.customerEmail, orders: 1, spent: order.total, lastOrder: order.placedAt };
    return acc;
  }, {}),
);

export interface SampleBanner {
  id: string;
  title: string;
  placement: "Hero slider" | "Announcement bar" | "Collection banner";
  image: string;
  active: boolean;
}

export const sampleBanners: SampleBanner[] = [
  { id: "b1", title: "Crafting Spaces. Inspiring Nature.", placement: "Hero slider", image: products[0]?.images[0] ?? "", active: true },
  { id: "b2", title: "Crafted in Pune since 1998", placement: "Announcement bar", image: "", active: true },
  { id: "b3", title: "Garden ponds in every size", placement: "Collection banner", image: products.find((p) => p.category === "garden-ponds")?.images[0] ?? "", active: false },
];

export const lowStockThreshold = 5;
