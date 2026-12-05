import { categories, expandCategory, getCategory } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import type { Availability, Category, CategorySlug, Material, Product, SizeBand } from "@/lib/types";

/**
 * Catalogue data access.
 *
 * Components depend on the `CatalogueRepository` interface, never on the
 * demo arrays directly. Stage 2 provides a Firestore implementation with
 * the same signatures.
 */
export interface CatalogueRepository {
  listProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  listCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  listProductsInCategory(slug: CategorySlug): Promise<Product[]>;
}

export const demoCatalogueRepository: CatalogueRepository = {
  async listProducts() {
    return products;
  },
  async getProductBySlug(slug) {
    return products.find((product) => product.slug === slug);
  },
  async listCategories() {
    return categories;
  },
  async getCategoryBySlug(slug) {
    return getCategory(slug);
  },
  async listProductsInCategory(slug) {
    const slugs = new Set(expandCategory(slug));
    return products.filter((product) => slugs.has(product.category));
  },
};

export const catalogue: CatalogueRepository = demoCatalogueRepository;

/* ------------------------------------------------------------------ */
/* Pure query helpers (shared by the shop UI and unit tests)            */
/* ------------------------------------------------------------------ */

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc" | "name-asc";

export interface ProductQuery {
  search?: string;
  categories?: CategorySlug[];
  materials?: Material[];
  sizes?: SizeBand[];
  availability?: Availability[];
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
}

export function startingPrice(product: Product): number {
  if (product.variants.length === 0) return 0;
  return Math.min(...product.variants.map((variant) => variant.price));
}

export function matchesSearch(product: Product, term: string): boolean {
  const needle = term.trim().toLowerCase();
  if (!needle) return true;
  const category = getCategory(product.category);
  const haystack = [product.name, product.sku, category?.name ?? "", product.material]
    .join(" ")
    .toLowerCase();
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

export function queryProducts(list: Product[], query: ProductQuery): Product[] {
  const categorySet = query.categories?.length
    ? new Set(query.categories.flatMap((slug) => expandCategory(slug)))
    : undefined;

  const filtered = list.filter((product) => {
    if (query.search && !matchesSearch(product, query.search)) return false;
    if (categorySet && !categorySet.has(product.category)) return false;
    if (query.materials?.length && !query.materials.includes(product.material)) return false;
    if (query.availability?.length && !query.availability.includes(product.availability)) return false;
    if (query.sizes?.length && !product.variants.some((variant) => query.sizes?.includes(variant.size))) {
      return false;
    }
    const price = startingPrice(product);
    const quoteOnly = product.purchaseMode === "quote";
    if (query.minPrice !== undefined && (quoteOnly || price < query.minPrice)) return false;
    if (query.maxPrice !== undefined && (quoteOnly || price > query.maxPrice)) return false;
    return true;
  });

  return sortProducts(filtered, query.sort ?? "featured");
}

export function sortProducts(list: Product[], sort: SortOption): Product[] {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => priceForSort(a, Infinity) - priceForSort(b, Infinity));
    case "price-desc":
      return copy.sort((a, b) => priceForSort(b, -Infinity) - priceForSort(a, -Infinity));
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      return copy.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    case "featured":
    default:
      return copy.sort(
        (a, b) =>
          Number(b.isBestSeller) - Number(a.isBestSeller) ||
          Number(a.purchaseMode === "quote") - Number(b.purchaseMode === "quote"),
      );
  }
}

/** Quote-only products sort after priced products in both directions. */
function priceForSort(product: Product, quoteValue: number): number {
  return product.purchaseMode === "quote" ? quoteValue : startingPrice(product);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const category = getCategory(product.category);
  const siblings = new Set(expandCategory(category?.parent ?? product.category));
  return products
    .filter((candidate) => candidate.id !== product.id && siblings.has(candidate.category))
    .slice(0, limit);
}

export const bestSellers = products.filter((p) => p.isBestSeller && p.purchaseMode === "buy").slice(0, 8);
export const newArrivals = products.filter((p) => p.isNew && p.purchaseMode === "buy").slice(0, 8);

export const priceBounds = (() => {
  const prices = products.filter((p) => p.purchaseMode === "buy").map(startingPrice);
  return { min: Math.min(...prices), max: Math.max(...prices) };
})();
