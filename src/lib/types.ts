/**
 * Domain types shared by the UI, demo data and (in Stage 2) Firestore
 * repositories. Keep these framework-agnostic and serialisable.
 */

export type CategorySlug =
  | "planters-and-pottery"
  | "aria-collection"
  | "belleza-collection"
  | "cubo-collection"
  | "elegante-collection"
  | "jumbo-planters"
  | "sekkei-collection"
  | "garden-ponds"
  | "garden-decor"
  | "garden-furniture"
  | "bamboo-products"
  | "buddha-statues"
  | "waterfalls-and-fountains"
  | "artificial-rocks"
  | "rock-work"
  | "theming"
  | "climbing-walls";

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Short line used on cards and menus. */
  tagline: string;
  /** Description adapted from the existing KNT website copy. */
  description: string;
  /** Genuine feature bullets from the existing website. */
  highlights: string[];
  image: string;
  parent?: CategorySlug;
  /** "quote" categories are made-to-order and cannot be added to cart. */
  purchaseMode: "buy" | "quote";
  /** Optional external destination (e.g. KNT Climbing). */
  externalUrl?: string;
}

export type Material =
  | "frp"
  | "cast-stone-finish"
  | "polyresin"
  | "wood-finish"
  | "bamboo"
  | "metallic-finish";

export type SizeBand = "small" | "medium" | "large" | "extra-large";

export type Availability = "in-stock" | "low-stock" | "made-to-order" | "out-of-stock";

export interface ColourOption {
  id: string;
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  size: SizeBand;
  /** Sample dimensions (cm). */
  dimensions: { width: number; depth: number; height: number };
  /** Sample weight (kg). */
  weightKg: number;
  price: number;
  compareAtPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  images: string[];
  description: string;
  material: Material;
  colours: ColourOption[];
  variants: ProductVariant[];
  availability: Availability;
  purchaseMode: "buy" | "quote";
  isNew: boolean;
  isBestSeller: boolean;
  /** Litre capacity when stated on the existing site (garden ponds). */
  capacityLitres?: number;
  /**
   * True whenever price, SKU, dimensions, weight and stock are demonstration
   * values rather than verified catalogue data. Always true in Stage 1.
   */
  isSampleData: boolean;
}

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  images: string[];
  summary: string;
}

export type ProjectType =
  | "rock-work"
  | "waterfalls"
  | "theming"
  | "garden-transformations"
  | "outdoor-installations"
  | "custom-sculptures"
  | "climbing-walls"
  | "planters-and-decor";

export interface CartLine {
  productId: string;
  variantId: string;
  colourId: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "in-production"
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "return-requested";

export interface OrderLine {
  productId: string;
  name: string;
  variantLabel: string;
  colour: string;
  image: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  placedAt: string;
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: string;
  shippingAddress: Address;
  timeline: { status: OrderStatus; at: string; note: string }[];
  customerName: string;
  customerEmail: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}
