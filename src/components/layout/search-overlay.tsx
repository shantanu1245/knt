"use client";

import { ArrowRight, Search, X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { getCategory, topLevelCategories } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import { categoryHref, productHref } from "@/lib/navigation";
import { matchesSearch } from "@/lib/services/catalogue";
import { uiActions, useUi } from "@/lib/stores/ui-store";
import { PriceTag } from "@/components/product/price-tag";

const suggestions = ["Buddha", "Pond", "Jumbo", "Bamboo", "Granite", "Waterfall"];

export function SearchOverlay() {
  const open = useUi((s) => s.searchOpen);
  const router = useRouter();
  const [term, setTerm] = useState("");
  const deferred = useDeferredValue(term);

  const results = useMemo(
    () => (deferred.trim().length < 2 ? [] : products.filter((p) => matchesSearch(p, deferred)).slice(0, 8)),
    [deferred],
  );

  const close = () => uiActions.setSearchOpen(false);

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        uiActions.setSearchOpen(next);
        if (!next) setTerm("");
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm data-[state=open]:animate-[overlay-in_0.3s_ease-out]" />
        <DialogPrimitive.Content className="fixed inset-x-0 top-0 z-50 max-h-dvh overflow-y-auto bg-ivory shadow-2xl data-[state=open]:animate-[sheet-in-top_0.55s_var(--ease-out-expo)]">
          <DialogPrimitive.Title className="sr-only">Search products</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Type to search the KNT Creations catalogue</DialogPrimitive.Description>
          <div className="container-page py-6 sm:py-10">
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                if (!term.trim()) return;
                close();
                router.push(`/shop?q=${encodeURIComponent(term.trim())}`);
              }}
              className="flex items-center gap-3 border-b-2 border-forest pb-3"
            >
              <Search className="size-6 shrink-0 text-forest" />
              <label htmlFor="site-search" className="sr-only">
                Search products
              </label>
              <input
                id="site-search"
                autoFocus
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search planters, ponds, Buddha statues…"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent font-serif text-2xl text-forest outline-none placeholder:text-forest/35 sm:text-4xl"
              />
              <DialogPrimitive.Close className="grid size-10 place-items-center rounded-full hover:bg-forest/5" aria-label="Close search">
                <X className="size-5" />
              </DialogPrimitive.Close>
            </form>

            {deferred.trim().length < 2 ? (
              <div className="grid gap-8 py-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-bronze">Popular searches</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTerm(s)}
                        className="rounded-full border border-forest/20 px-4 py-2 text-sm text-forest transition hover:bg-forest hover:text-ivory"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="eyebrow text-bronze">Browse categories</p>
                  <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                    {topLevelCategories.map((c) => (
                      <li key={c.slug}>
                        <Link href={categoryHref(c.slug)} onNavigate={close} className="link-underline text-sm text-charcoal">
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : results.length === 0 ? (
              <p className="py-10 text-center text-muted-foreground" role="status">
                No products match “{deferred}”. Try a broader term, or{" "}
                <Link href="/contact" onNavigate={close} className="text-forest underline">
                  ask our studio
                </Link>
                .
              </p>
            ) : (
              <div className="py-6" role="status" aria-live="polite">
                <p className="text-xs text-muted-foreground">{results.length === 8 ? "Top 8 matches" : `${results.length} matches`}</p>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={productHref(product.slug)}
                        onNavigate={close}
                        className="flex items-center gap-4 rounded-lg p-2 transition hover:bg-white"
                      >
                        <span className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
                          <Image src={product.images[0]} alt="" fill sizes="64px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-serif text-lg text-forest">{product.name}</span>
                          <span className="block text-xs text-muted-foreground">{getCategory(product.category)?.name}</span>
                        </span>
                        <PriceTag product={product} compact />
                      </Link>
                    </li>
                  ))}
                </ul>
                <button
                  type="submit"
                  onClick={() => {
                    close();
                    router.push(`/shop?q=${encodeURIComponent(term.trim())}`);
                  }}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest"
                >
                  See all results in the shop <ArrowRight className="size-4" />
                </button>
              </div>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
