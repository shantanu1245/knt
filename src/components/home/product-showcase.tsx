"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { Stagger, staggerItem } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import { SampleDataNote } from "@/components/product/price-tag";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

interface ProductShowcaseProps {
  eyebrow: string;
  title: string;
  description: string;
  products: Product[];
  href: string;
  cta: string;
  layout?: "grid" | "rail";
  className?: string;
}

export function ProductShowcase({ eyebrow, title, description, products, href, cta, layout = "grid", className }: ProductShowcaseProps) {
  return (
    <section className={className}>
      <div className="container-page">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={
            <Button asChild variant="outline" className="text-forest">
              <Link href={href}>{cta}</Link>
            </Button>
          }
        />
      </div>
      <Stagger>
        <div
          className={
            layout === "grid"
              ? "container-page mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6"
              : "no-scrollbar mt-14 flex snap-x gap-5 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-12"
          }
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={staggerItem}
              className={layout === "rail" ? "w-[68vw] shrink-0 snap-start sm:w-[40vw] lg:w-[23vw]" : undefined}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </Stagger>
      <div className="container-page mt-8">
        <SampleDataNote>Selection and prices are demonstration data; live best-seller and new-arrival lists arrive with the Stage 2 catalogue.</SampleDataNote>
      </div>
    </section>
  );
}
