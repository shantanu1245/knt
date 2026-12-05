import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { BrowserSkeleton } from "@/components/shop/browser-skeleton";
import { ProductBrowser } from "@/components/shop/product-browser";
import { Button } from "@/components/ui/button";
import { categories, getCategory, getChildCategories } from "@/lib/data/categories";
import { commercialTerms } from "@/lib/data/company";
import { categoryHref } from "@/lib/navigation";
import { catalogue } from "@/lib/services/catalogue";
import { pageMetadata } from "@/lib/seo";
import type { CategorySlug } from "@/lib/types";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: category.name,
    description: category.description.slice(0, 158),
    path: categoryHref(category.slug),
    image: category.image,
  });
}

export default function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="space-y-10 pb-24" aria-busy="true" aria-label="Loading collection">
          <div className="h-[min(68svh,640px)] animate-pulse bg-forest/90" />
          <div className="container-page">
            <BrowserSkeleton />
          </div>
        </div>
      }
    >
      <CollectionContent params={params} />
    </Suspense>
  );
}

async function CollectionContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await catalogue.getCategoryBySlug(slug);
  if (!category) notFound();

  const parent = category.parent ? getCategory(category.parent) : undefined;
  const children = getChildCategories(category.slug as CategorySlug);
  const siblings = parent ? getChildCategories(parent.slug) : [];
  const products = await catalogue.listProductsInCategory(category.slug);
  const chips = children.length ? children : siblings;

  return (
    <>
      <PageHero
        eyebrow={parent ? parent.name : "Collection"}
        title={category.name}
        image={category.image}
        imageAlt={category.name}
        description={<p>{category.description}</p>}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          ...(parent ? [{ label: parent.name, href: categoryHref(parent.slug) }] : []),
          { label: category.name },
        ]}
      />

      {chips.length ? (
        <nav aria-label="Related collections" className="border-b border-border">
          <div className="container-page no-scrollbar flex gap-2 overflow-x-auto py-4">
            {parent ? (
              <Link href={categoryHref(parent.slug)} className="shrink-0 rounded-full border border-forest/20 px-4 py-2 text-sm text-forest hover:bg-forest hover:text-ivory">
                All {parent.name}
              </Link>
            ) : null}
            {chips.map((chip) => (
              <Link
                key={chip.slug}
                href={categoryHref(chip.slug)}
                aria-current={chip.slug === category.slug ? "page" : undefined}
                className="shrink-0 rounded-full border border-forest/20 px-4 py-2 text-sm text-forest transition hover:bg-forest hover:text-ivory aria-[current=page]:bg-forest aria-[current=page]:text-ivory"
              >
                {chip.name}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-20">
        <Reveal>
          <p className="eyebrow text-bronze">Why it lasts</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {category.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[0.95rem] text-charcoal">
                <Check className="mt-0.5 size-4 shrink-0 text-botanical" /> {highlight}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-xl bg-white p-6 lg:p-8">
          {category.purchaseMode === "quote" ? (
            <>
              <p className="font-serif text-3xl text-forest">Made to order</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Every {category.name.toLowerCase()} project is designed around your site. Share your brief and our studio will
                prepare a proposal and quotation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={`/custom-projects?type=${encodeURIComponent(category.name)}`}>Request a quote</Link>
                </Button>
                {category.externalUrl ? (
                  <Button asChild variant="outline" className="text-forest">
                    <a href={category.externalUrl} target="_blank" rel="noopener noreferrer">
                      Visit KNT Climbing <ArrowUpRight />
                    </a>
                  </Button>
                ) : null}
              </div>
            </>
          ) : (
            <>
              <p className="font-serif text-3xl text-forest">Ordering notes</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {commercialTerms.map((term) => (
                  <li key={term}>· {term}</li>
                ))}
              </ul>
            </>
          )}
        </Reveal>
      </section>

      <div className="container-page pb-24">
        {products.length ? (
          <Suspense fallback={<BrowserSkeleton />}>
            <ProductBrowser products={products} scope={category.slug} />
          </Suspense>
        ) : (
          <div className="rounded-xl bg-white px-6 py-16 text-center">
            <p className="font-serif text-3xl text-forest">Explore this range with our team</p>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
              {category.name} are designed and installed per project, so there is no fixed catalogue online. See completed work
              or start a brief with us.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline" className="text-forest">
                <Link href="/projects?type=climbing-walls">View projects</Link>
              </Button>
              <Button asChild>
                <Link href="/custom-projects?type=Climbing%20wall">Start a project</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
