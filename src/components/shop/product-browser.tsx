"use client";

import { Funnel, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useState, useTransition } from "react";
import { categories, expandCategory } from "@/lib/data/categories";
import { availabilityLabels, materialLabels, sizeLabels } from "@/lib/data/products";
import { priceBounds, queryProducts, type ProductQuery, type SortOption } from "@/lib/services/catalogue";
import type { Availability, CategorySlug, Material, Product, SizeBand } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/product/product-card";
import { SampleDataNote } from "@/components/product/price-tag";
import { Button } from "@/components/ui/button";
import { Dialog, SheetContent } from "@/components/ui/dialog";
import { NativeSelect } from "@/components/ui/form-controls";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Checkbox, Slider } from "@/components/ui/primitives";

const PAGE_SIZE = 12;

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  newest: "Newest",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  "name-asc": "Name: A–Z",
};

function parseList<T extends string>(value: string | null, allowed: readonly T[]): T[] {
  if (!value) return [];
  return value.split(",").filter((v): v is T => (allowed as readonly string[]).includes(v));
}

interface ProductBrowserProps {
  products: Product[];
  /** When set, the browser is scoped to this category (category pages). */
  scope?: CategorySlug;
}

export function ProductBrowser({ products, scope }: ProductBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const scopedCategories = useMemo(() => {
    const slugs = scope ? expandCategory(scope).filter((s) => s !== scope) : categories.map((c) => c.slug);
    return categories.filter((c) => slugs.includes(c.slug) && products.some((p) => expandCategory(c.slug).includes(p.category)));
  }, [scope, products]);

  const allCategorySlugs = categories.map((c) => c.slug);
  const query: ProductQuery = {
    search: params.get("q") ?? undefined,
    categories: parseList(params.get("category"), allCategorySlugs),
    materials: parseList(params.get("material"), Object.keys(materialLabels) as Material[]),
    sizes: parseList(params.get("size"), Object.keys(sizeLabels) as SizeBand[]),
    availability: parseList(params.get("availability"), Object.keys(availabilityLabels) as Availability[]),
    minPrice: params.get("min") ? Number(params.get("min")) : undefined,
    maxPrice: params.get("max") ? Number(params.get("max")) : undefined,
    sort: (params.get("sort") as SortOption | null) ?? "featured",
  };

  const deferredParams = useDeferredValue(params.toString());
  const results = useMemo(
    () => queryProducts(products, query),
    // query is derived from the search params string
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [products, deferredParams],
  );

  // Reset pagination whenever the result set changes.
  const resultKey = deferredParams;
  const [lastKey, setLastKey] = useState(resultKey);
  if (lastKey !== resultKey) {
    setLastKey(resultKey);
    setVisible(PAGE_SIZE);
  }

  const update = (patch: Record<string, string | string[] | undefined>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(patch)) {
      const serialised = Array.isArray(value) ? value.join(",") : value;
      if (serialised) next.set(key, serialised);
      else next.delete(key);
    }
    const qs = next.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  const toggle = <T extends string>(key: string, list: T[], value: T) =>
    update({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });

  const activeChips = [
    ...(query.search ? [{ label: `“${query.search}”`, clear: () => update({ q: undefined }) }] : []),
    ...(query.categories ?? []).map((slug) => ({
      label: categories.find((c) => c.slug === slug)?.name ?? slug,
      clear: () => toggle("category", query.categories ?? [], slug),
    })),
    ...(query.materials ?? []).map((m) => ({ label: materialLabels[m], clear: () => toggle("material", query.materials ?? [], m) })),
    ...(query.sizes ?? []).map((s) => ({ label: sizeLabels[s], clear: () => toggle("size", query.sizes ?? [], s) })),
    ...(query.availability ?? []).map((a) => ({
      label: availabilityLabels[a],
      clear: () => toggle("availability", query.availability ?? [], a),
    })),
    ...(query.minPrice !== undefined || query.maxPrice !== undefined
      ? [
          {
            label: `${formatPrice(query.minPrice ?? priceBounds.min)} – ${formatPrice(query.maxPrice ?? priceBounds.max)}`,
            clear: () => update({ min: undefined, max: undefined }),
          },
        ]
      : []),
  ];

  const clearAll = () => startTransition(() => router.replace(pathname, { scroll: false }));

  const filters = (
    <FilterPanel
      query={query}
      categoryOptions={scopedCategories}
      onToggle={toggle}
      onPrice={(min, max) =>
        update({
          min: min > priceBounds.min ? String(min) : undefined,
          max: max < priceBounds.max ? String(max) : undefined,
        })
      }
    />
  );

  const shown = results.slice(0, visible);

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
      <aside aria-label="Filters" className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pr-2" data-lenis-prevent>
          {filters}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
          <SearchField value={query.search ?? ""} onCommit={(q) => update({ q: q || undefined })} />
          <div className="flex items-center gap-3">
            <Button variant="secondary" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
              <Funnel /> Filters{activeChips.length ? ` (${activeChips.length})` : ""}
            </Button>
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <NativeSelect
              id="sort"
              value={query.sort}
              onChange={(event) => update({ sort: event.target.value === "featured" ? undefined : event.target.value })}
              className="min-w-48 rounded-full"
            >
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </NativeSelect>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 py-4">
          <p className="mr-2 text-sm text-muted-foreground" role="status" aria-live="polite">
            {results.length} {results.length === 1 ? "product" : "products"}
          </p>
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-full bg-forest/8 px-3 py-1.5 text-xs font-medium text-forest transition hover:bg-forest hover:text-ivory"
            >
              {chip.label}
              <X className="size-3" aria-hidden />
              <span className="sr-only">Remove filter</span>
            </button>
          ))}
          {activeChips.length > 1 ? (
            <button type="button" onClick={clearAll} className="text-xs font-semibold text-bronze underline-offset-4 hover:underline">
              Clear all
            </button>
          ) : null}
        </div>

        <div className={cn("transition-opacity duration-300", isPending && "opacity-60")}>
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-xl bg-white px-6 py-20 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-sand/50 text-forest">
                <Search className="size-6" />
              </span>
              <p className="font-serif text-3xl text-forest">No products match these filters</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Try removing a filter or searching for something broader. Most designs can also be made to order.
              </p>
              <Button onClick={clearAll}>Reset filters</Button>
            </div>
          ) : (
            <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {shown.map((product, index) => (
                  <motion.li
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (index % PAGE_SIZE) * 0.03 } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  >
                    <ProductCard product={product} priority={index < 3} sizes="(min-width:1024px) 24vw, (min-width:768px) 31vw, 46vw" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}

          {results.length > visible ? (
            <div className="mt-14 flex flex-col items-center gap-3">
              <p className="text-xs text-muted-foreground">
                Showing {shown.length} of {results.length}
              </p>
              <div className="h-px w-48 overflow-hidden bg-border">
                <div className="h-full bg-forest" style={{ width: `${(shown.length / results.length) * 100}%` }} />
              </div>
              <Button variant="outline" className="mt-2 text-forest" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Load more
              </Button>
            </div>
          ) : null}
          <SampleDataNote className="mt-10" />
        </div>
      </div>

      <Dialog open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="left" title="Filters" description={`${results.length} products`}>
          <div className="flex-1 overflow-y-auto px-6 py-2" data-lenis-prevent>
            {filters}
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-border p-4">
            <Button variant="secondary" onClick={clearAll}>
              Clear
            </Button>
            <Button onClick={() => setFiltersOpen(false)}>Show {results.length}</Button>
          </div>
        </SheetContent>
      </Dialog>
    </div>
  );
}

function SearchField({ value, onCommit }: { value: string; onCommit: (value: string) => void }) {
  const [draft, setDraft] = useState(value);
  const [synced, setSynced] = useState(value);
  if (synced !== value) {
    setSynced(value);
    setDraft(value);
  }
  useEffect(() => {
    if (draft === value) return;
    const timer = setTimeout(() => onCommit(draft.trim()), 350);
    return () => clearTimeout(timer);
  }, [draft, value, onCommit]);

  return (
    <div className="relative flex-1">
      <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
      <label htmlFor="shop-search" className="sr-only">
        Search within products
      </label>
      <input
        id="shop-search"
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Search by name, collection or SKU"
        className="h-11 w-full rounded-full border border-border bg-white pr-4 pl-11 text-sm outline-none transition focus:border-forest focus:ring-3 focus:ring-forest/10"
      />
    </div>
  );
}

interface FilterPanelProps {
  query: ProductQuery;
  categoryOptions: { slug: CategorySlug; name: string }[];
  onToggle: <T extends string>(key: string, list: T[], value: T) => void;
  onPrice: (min: number, max: number) => void;
}

function FilterPanel({ query, categoryOptions, onToggle, onPrice }: FilterPanelProps) {
  const [range, setRange] = useState<[number, number]>([query.minPrice ?? priceBounds.min, query.maxPrice ?? priceBounds.max]);
  const externalRange = `${query.minPrice}-${query.maxPrice}`;
  const [syncedRange, setSyncedRange] = useState(externalRange);
  if (syncedRange !== externalRange) {
    setSyncedRange(externalRange);
    setRange([query.minPrice ?? priceBounds.min, query.maxPrice ?? priceBounds.max]);
  }

  const group = <T extends string>(key: string, options: [T, string][], selected: T[]) => (
    <ul className="space-y-3">
      {options.map(([value, label]) => {
        const id = `filter-${key}-${value}`;
        return (
          <li key={value} className="flex items-center gap-3">
            <Checkbox id={id} checked={selected.includes(value)} onCheckedChange={() => onToggle(key, selected, value)} />
            <label htmlFor={id} className="cursor-pointer text-sm text-charcoal">
              {label}
            </label>
          </li>
        );
      })}
    </ul>
  );

  return (
    <Accordion type="multiple" defaultValue={["category", "price", "material"]}>
      {categoryOptions.length > 0 ? (
        <AccordionItem value="category">
          <AccordionTrigger className="eyebrow py-4">Category</AccordionTrigger>
          <AccordionContent>
            {group(
              "category",
              categoryOptions.map((c) => [c.slug, c.name] as [CategorySlug, string]),
              query.categories ?? [],
            )}
          </AccordionContent>
        </AccordionItem>
      ) : null}
      <AccordionItem value="price">
        <AccordionTrigger className="eyebrow py-4">Price</AccordionTrigger>
        <AccordionContent className="pt-2">
          <Slider
            min={priceBounds.min}
            max={priceBounds.max}
            step={500}
            value={range}
            onValueChange={(value) => setRange([value[0], value[1]])}
            onValueCommit={(value) => onPrice(value[0], value[1])}
            aria-label="Price range"
          />
          <div className="mt-3 flex justify-between text-xs text-charcoal tabular-nums">
            <span>{formatPrice(range[0])}</span>
            <span>{formatPrice(range[1])}</span>
          </div>
          <p className="mt-2 text-[0.7rem]">Made-to-order items are hidden when a price range is set.</p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="material">
        <AccordionTrigger className="eyebrow py-4">Material & finish</AccordionTrigger>
        <AccordionContent>
          {group("material", Object.entries(materialLabels) as [Material, string][], query.materials ?? [])}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="size">
        <AccordionTrigger className="eyebrow py-4">Size</AccordionTrigger>
        <AccordionContent>{group("size", Object.entries(sizeLabels) as [SizeBand, string][], query.sizes ?? [])}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="availability">
        <AccordionTrigger className="eyebrow py-4">Availability</AccordionTrigger>
        <AccordionContent>
          {group("availability", Object.entries(availabilityLabels) as [Availability, string][], query.availability ?? [])}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
