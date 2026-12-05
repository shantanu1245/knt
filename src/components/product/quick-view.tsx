"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { getCategory } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import { productHref } from "@/lib/navigation";
import { uiActions, useUi } from "@/lib/stores/ui-store";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PurchasePanel } from "./purchase-panel";
import { SampleDataNote } from "./price-tag";

export function QuickView() {
  const slug = useUi((s) => s.quickViewSlug);
  const product = useMemo(() => products.find((p) => p.slug === slug), [slug]);

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && uiActions.closeQuickView()}>
      <DialogContent className="max-w-4xl overflow-hidden p-0 sm:p-0">
        {product ? (
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-square bg-white md:aspect-auto md:min-h-[520px]">
              <Image src={product.images[0]} alt={product.name} fill sizes="(min-width:768px) 448px, 100vw" className="object-contain p-8" />
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-8" data-lenis-prevent>
              <div>
                <p className="eyebrow text-bronze">{getCategory(product.category)?.name}</p>
                <DialogTitle className="mt-2 font-serif text-4xl leading-tight text-forest">{product.name}</DialogTitle>
                <DialogDescription className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </DialogDescription>
              </div>
              {/* key resets selections when a different product opens */}
              <PurchasePanel key={product.id} product={product} compact onAdded={uiActions.closeQuickView} />
              <SampleDataNote />
              <Link
                href={productHref(product.slug)}
                onNavigate={uiActions.closeQuickView}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest"
              >
                View full details <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
