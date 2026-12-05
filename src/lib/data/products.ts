import { mediaUrl } from "@/lib/media";
import type {
  Availability,
  CategorySlug,
  ColourOption,
  Material,
  Product,
  ProductVariant,
  SizeBand,
} from "@/lib/types";
import { hashString, slugify } from "@/lib/utils";
import { getCategory } from "./categories";
import { catalogueSource, gardenDecorSource } from "./catalogue-source";

/**
 * FRONTEND DEMONSTRATION DATA.
 *
 * Product names, categories and photographs are genuine (kntcreations.com).
 * Prices, discounts, SKUs, dimensions, weights, stock levels and the
 * new / best-seller flags are generated deterministically for the Stage 1
 * demo and are flagged with `isSampleData: true`. Replace with Firestore
 * data in Stage 2 via the catalogue repository.
 */

/** Standard finishes listed in the KNT FAQ. */
const standardColours: ColourOption[] = [
  { id: "granite", name: "Granite", hex: "#7d7b76" },
  { id: "sandstone", name: "Sandstone", hex: "#c9ad86" },
  { id: "beige", name: "Beige", hex: "#ddd0b8" },
  { id: "rust", name: "Rust", hex: "#9a5b3a" },
  { id: "yellow-sandstone", name: "Yellow Sandstone", hex: "#d6b56f" },
  { id: "moss", name: "Moss", hex: "#6b7550" },
];

const priceBands: Record<string, [number, number]> = {
  "aria-collection": [2400, 9500],
  "belleza-collection": [2800, 14000],
  "cubo-collection": [3200, 18000],
  "elegante-collection": [6500, 26000],
  "jumbo-planters": [18000, 72000],
  "sekkei-collection": [2200, 12500],
  "garden-ponds": [6500, 32000],
  "garden-decor": [3500, 38000],
  "garden-furniture": [6000, 36000],
  "bamboo-products": [9000, 65000],
  "buddha-statues": [3800, 42000],
  "waterfalls-and-fountains": [14000, 88000],
  "artificial-rocks": [2800, 26000],
  "rock-work": [0, 0],
  theming: [0, 0],
};

const variantCategories = new Set<string>([
  "aria-collection",
  "belleza-collection",
  "cubo-collection",
  "elegante-collection",
  "sekkei-collection",
  "buddha-statues",
  "artificial-rocks",
]);

function inferMaterial(name: string, category: string): Material {
  const n = name.toLowerCase();
  if (n.includes("bamboo")) return "bamboo";
  if (n.includes("wood") || n.includes("barrel") || n.includes("log")) return "wood-finish";
  if (n.includes("metallic")) return "metallic-finish";
  if (/stone|granite|slate|pebble|marble|rock/.test(n)) return "cast-stone-finish";
  if (category === "buddha-statues") return "polyresin";
  return "frp";
}

function roundPrice(value: number): number {
  return Math.round(value / 100) * 100;
}

function baseDimensions(seed: number, category: string) {
  const scale = category === "jumbo-planters" ? 2.2 : category === "garden-furniture" ? 1.6 : 1;
  return {
    width: Math.round((30 + (seed % 35)) * scale),
    depth: Math.round((30 + ((seed >>> 3) % 35)) * scale),
    height: Math.round((35 + ((seed >>> 6) % 50)) * scale),
  };
}

function buildVariants(slug: string, category: string, seed: number): ProductVariant[] {
  const [min, max] = priceBands[category] ?? [0, 0];
  const base = roundPrice(min + (seed % 1000) / 1000 * (max - min));
  const dims = baseDimensions(seed, category);
  const hasDiscount = seed % 4 === 0;
  const stockSeed = (seed >>> 4) % 40;

  const sizes: { size: SizeBand; label: string; factor: number }[] = variantCategories.has(category)
    ? [
        { size: "small", label: "Small", factor: 0.75 },
        { size: "medium", label: "Medium", factor: 1 },
        { size: "large", label: "Large", factor: 1.4 },
      ]
    : [
        {
          size: category === "jumbo-planters" || category === "bamboo-products" ? "extra-large" : "medium",
          label: "Standard",
          factor: 1,
        },
      ];

  return sizes.map(({ size, label, factor }, index) => {
    const price = roundPrice(base * factor);
    return {
      id: `${slug}-${size}`,
      label,
      size,
      dimensions: {
        width: Math.round(dims.width * factor),
        depth: Math.round(dims.depth * factor),
        height: Math.round(dims.height * factor),
      },
      weightKg: Math.max(3, Math.round(((dims.width * dims.height) / 220) * factor)),
      price,
      compareAtPrice: hasDiscount && price > 0 ? roundPrice(price * 1.15) : undefined,
      stock: Math.max(0, stockSeed - index * 6),
    };
  });
}

function availabilityFor(category: string, seed: number, totalStock: number): Availability {
  if (category === "rock-work" || category === "theming") return "made-to-order";
  if (category === "jumbo-planters" && seed % 3 === 0) return "made-to-order";
  if (totalStock === 0) return seed % 2 === 0 ? "made-to-order" : "out-of-stock";
  if (totalStock < 8) return "low-stock";
  return "in-stock";
}

function describe(name: string, category: CategorySlug): string {
  const cat = getCategory(category);
  const parent = cat?.parent ? getCategory(cat.parent) : undefined;
  const range = parent ? `${parent.name} — ${cat?.name}` : cat?.name;
  if (cat?.purchaseMode === "quote") {
    return `${name} is part of KNT Creations' ${range} portfolio. Pieces like this are designed and fabricated to order to suit your site, scale and finish. Share your requirements and our design studio will prepare a quotation.`;
  }
  return `${name} from KNT Creations' ${range} range. ${cat?.tagline ?? ""}. Crafted in our Pune studio for indoor and outdoor spaces, with custom sizes and finishes available on request.`;
}

function capacityFromName(name: string): number | undefined {
  const match = /(\d+)\s*Litre/i.exec(name);
  return match ? Number(match[1]) : undefined;
}

function buildCategoryProducts(category: CategorySlug, entries: string[]): Product[] {
  const grouped = new Map<string, { name: string; images: string[] }>();
  for (const entry of entries) {
    const [path, name] = entry.split("|");
    const key = slugify(name);
    const existing = grouped.get(key);
    if (existing) existing.images.push(mediaUrl(path));
    else grouped.set(key, { name, images: [mediaUrl(path)] });
  }

  const cat = getCategory(category);
  const purchaseMode = cat?.purchaseMode ?? "buy";
  const prefix = category
    .split("-")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return [...grouped.entries()].map(([key, { name, images }], index) => {
    const slug = key;
    const seed = hashString(`${key}:${category}`);
    const variants = purchaseMode === "buy" ? buildVariants(slug, category, seed) : [];
    const totalStock = variants.reduce((sum, v) => sum + v.stock, 0);
    return {
      id: slug,
      slug,
      sku: `KNT-${prefix}-${String(index + 1).padStart(3, "0")}`,
      name,
      category,
      images,
      description: describe(name, category),
      material: inferMaterial(name, category),
      colours: purchaseMode === "buy" ? standardColours.filter((_, i) => (seed >>> i) % 3 !== 0).slice(0, 4) : [],
      variants,
      availability: availabilityFor(category, seed, totalStock),
      purchaseMode,
      isNew: seed % 9 === 0,
      isBestSeller: seed % 11 === 0,
      capacityLitres: capacityFromName(name),
      isSampleData: true,
    } satisfies Product;
  });
}

function ensureColour(product: Product): Product {
  if (product.purchaseMode === "buy" && product.colours.length === 0) {
    return { ...product, colours: [standardColours[0]] };
  }
  return product;
}

/** Product slugs must be unique across categories (e.g. "Bell" exists twice). */
function ensureUniqueSlugs(list: Product[]): Product[] {
  const seen = new Set<string>();
  return list.map((product) => {
    if (!seen.has(product.slug)) {
      seen.add(product.slug);
      return product;
    }
    const slug = `${product.slug}-${product.category}`;
    seen.add(slug);
    return { ...product, id: slug, slug };
  });
}

export const products: Product[] = ensureUniqueSlugs(
  [
    ...Object.entries(catalogueSource).flatMap(([category, entries]) =>
      buildCategoryProducts(category as CategorySlug, entries),
    ),
    ...buildCategoryProducts("garden-decor", gardenDecorSource),
  ].map(ensureColour),
);

export const materialLabels: Record<Material, string> = {
  frp: "Fibreglass (FRP)",
  "cast-stone-finish": "Stone finish FRP",
  polyresin: "Polyresin",
  "wood-finish": "Wood finish",
  bamboo: "Bamboo finish",
  "metallic-finish": "Metallic finish",
};

export const sizeLabels: Record<SizeBand, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
  "extra-large": "Extra large",
};

export const availabilityLabels: Record<Availability, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "made-to-order": "Made to order",
  "out-of-stock": "Out of stock",
};
