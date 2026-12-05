import { PackageCheck, Ruler, ShieldCheck, Truck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/layout/page-hero";
import { ProductShowcase } from "@/components/home/product-showcase";
import { Reveal } from "@/components/motion/reveal";
import { SampleDataNote } from "@/components/product/price-tag";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductReviews } from "@/components/product/reviews";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/primitives";
import { getCategory } from "@/lib/data/categories";
import { commercialTerms } from "@/lib/data/company";
import { materialLabels, products } from "@/lib/data/products";
import { categoryHref, productHref } from "@/lib/navigation";
import { catalogue, getRelatedProducts } from "@/lib/services/catalogue";
import { jsonLdString, pageMetadata, productJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await catalogue.getProductBySlug(slug);
  if (!product) return {};
  const category = getCategory(product.category);
  return pageMetadata({
    title: `${product.name} — ${category?.name ?? "KNT Creations"}`,
    description: product.description.slice(0, 158),
    path: productHref(product.slug),
    image: product.images[0],
  });
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-page grid gap-10 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16" aria-busy="true" aria-label="Loading product">
      <Skeleton className="aspect-square rounded-xl" />
      <div className="space-y-5">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-14 w-3/4" />
        <Skeleton className="h-20" />
        <Skeleton className="h-11 w-48 rounded-full" />
        <Skeleton className="h-13 rounded-full" />
      </div>
    </div>
  );
}

async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await catalogue.getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const parent = category?.parent ? getCategory(category.parent) : undefined;
  const related = getRelatedProducts(product, 4);
  const isQuote = product.purchaseMode === "quote";

  const specs: [string, string][] = [
    ["SKU", `${product.sku} (sample)`],
    ["Collection", category?.name ?? ""],
    ["Material", materialLabels[product.material]],
    ...(product.capacityLitres ? [["Capacity", `${product.capacityLitres} litres`] as [string, string]] : []),
    ...product.variants.map(
      (v) =>
        [
          `${v.label} — dimensions`,
          `${v.dimensions.width} W × ${v.dimensions.depth} D × ${v.dimensions.height} H cm · approx. ${v.weightKg} kg (sample)`,
        ] as [string, string],
    ),
    ...(product.colours.length ? [["Standard finishes", product.colours.map((c) => c.name).join(", ")] as [string, string]] : []),
    ["Warranty", "10 years on FRP products (per KNT Creations FAQ)"],
    ["Use", "Indoor and outdoor; UV-resistant finish"],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(productJsonLd(product, category?.name ?? "")) }} />
      <div className="container-page pt-8 pb-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(parent ? [{ label: parent.name, href: categoryHref(parent.slug) }] : []),
            ...(category ? [{ label: category.name, href: categoryHref(category.slug) }] : []),
            { label: product.name },
          ]}
        />
      </div>

      <section className="container-page grid gap-10 pb-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-7 lg:sticky lg:top-28 lg:self-start">
          <div>
            <p className="eyebrow text-bronze">{category?.name}</p>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1] text-forest">{product.name}</h1>
            <p className="mt-3 text-xs tracking-wide text-muted-foreground">
              SKU {product.sku} · {materialLabels[product.material]}
            </p>
            <p className="mt-5 leading-relaxed text-charcoal/80">{product.description}</p>
          </div>

          <PurchasePanel product={product} />

          <ul className="grid gap-3 rounded-xl bg-white p-5 text-sm sm:grid-cols-2">
            <li className="flex gap-3">
              <Truck className="size-5 shrink-0 text-botanical" />
              <span>
                <strong className="block font-semibold">Pan-India delivery</strong>
                <span className="text-muted-foreground">Transport charged at actuals</span>
              </span>
            </li>
            <li className="flex gap-3">
              <PackageCheck className="size-5 shrink-0 text-botanical" />
              <span>
                <strong className="block font-semibold">Protective packing</strong>
                <span className="text-muted-foreground">Corrugated sheet & stretch wrap</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Ruler className="size-5 shrink-0 text-botanical" />
              <span>
                <strong className="block font-semibold">Custom sizes</strong>
                <span className="text-muted-foreground">Any size & shape on request</span>
              </span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck className="size-5 shrink-0 text-botanical" />
              <span>
                <strong className="block font-semibold">10-year warranty</strong>
                <span className="text-muted-foreground">On FRP products</span>
              </span>
            </li>
          </ul>

          {isQuote ? (
            <SampleDataNote>Made-to-order piece; pricing is prepared per project.</SampleDataNote>
          ) : (
            <SampleDataNote />
          )}

          <Accordion type="single" collapsible defaultValue="specs" className="border-t border-border">
            <AccordionItem value="specs">
              <AccordionTrigger className="font-serif text-2xl text-forest">Specifications</AccordionTrigger>
              <AccordionContent>
                <dl className="divide-y divide-border text-sm">
                  {specs.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[minmax(0,40%)_1fr] gap-4 py-2.5">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-charcoal">{value}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="delivery">
              <AccordionTrigger className="font-serif text-2xl text-forest">Delivery & ordering</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2">
                  {commercialTerms.map((term) => (
                    <li key={term}>· {term}</li>
                  ))}
                  <li>· Delivery timelines are confirmed by the KNT studio after order review.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="care">
              <AccordionTrigger className="font-serif text-2xl text-forest">Care</AccordionTrigger>
              <AccordionContent>
                KNT products are stained rather than painted and finished with a UV-resistant stain, so they need minimal
                upkeep — wipe down with water and a soft cloth. Minor punctures can be repaired with the KNT Creations patch
                kit.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <div className="border-t border-border bg-white/50 py-20">
        <div className="container-page">
          <Reveal>
            <ProductReviews productId={product.id} productName={product.name} />
          </Reveal>
        </div>
      </div>

      {related.length ? (
        <ProductShowcase
          className="py-24"
          eyebrow="You may also like"
          title="Related pieces."
          description={`More from ${parent?.name ?? category?.name ?? "the collection"}.`}
          products={related}
          href={categoryHref(product.category)}
          cta={`View ${category?.name ?? "collection"}`}
        />
      ) : null}
    </>
  );
}
