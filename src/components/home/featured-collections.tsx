import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getChildCategories } from "@/lib/data/categories";
import { products } from "@/lib/data/products";
import { categoryHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

const layout = [
  "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "md:col-span-5 aspect-[5/4]",
  "md:col-span-5 aspect-[5/4]",
  "md:col-span-4 aspect-square",
  "md:col-span-4 aspect-square",
  "md:col-span-4 aspect-square",
];

const tints = ["bg-[#e9e3d4]", "bg-[#dfe3d8]", "bg-[#efe8dc]", "bg-[#e4e6de]", "bg-[#ebe4d6]", "bg-[#e0e4da]"];

export function FeaturedCollections() {
  const collections = getChildCategories("planters-and-pottery");
  return (
    <section id="collections" className="container-page scroll-mt-24 py-24 lg:py-36">
      <SectionHeading
        eyebrow="Featured collections"
        title="Planters that look like art."
        description="Six signature planter collections — modern, ethnic and contemporary forms, weather resistant, UV stable and made to order in custom sizes and colours."
        action={
          <Button asChild variant="outline" className="text-forest">
            <Link href={categoryHref("planters-and-pottery")}>All planters & pottery</Link>
          </Button>
        }
      />
      <div className="mt-14 grid gap-4 md:auto-rows-[minmax(0,1fr)] md:grid-cols-12 lg:gap-6">
        {collections.map((collection, index) => {
          const count = products.filter((p) => p.category === collection.slug).length;
          return (
            <Reveal key={collection.slug} delay={(index % 3) * 0.08} className={cn("relative", layout[index])}>
              <Link
                href={categoryHref(collection.slug)}
                className={cn("group relative flex h-full min-h-64 flex-col overflow-hidden rounded-xl", tints[index])}
              >
                <Image
                  src={collection.image}
                  alt={`${collection.name} planter`}
                  fill
                  sizes={index === 0 ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 40vw, 100vw"}
                  className="object-contain p-10 mix-blend-multiply transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
                />
                <div className="relative mt-auto flex items-end justify-between gap-4 p-6 lg:p-8">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase">{count} designs</p>
                    <h3 className={cn("mt-1 font-serif leading-none text-forest", index === 0 ? "text-5xl lg:text-6xl" : "text-3xl lg:text-4xl")}>
                      {collection.name.replace(" Collection", "")}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/70">{collection.tagline}</p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-ivory transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
