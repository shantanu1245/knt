"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { topLevelCategories } from "@/lib/data/categories";
import { categoryHref } from "@/lib/navigation";
import { staggerItem, Stagger } from "@/components/motion/reveal";
import { SectionHeading } from "./section-heading";

export function CategoryRail() {
  const rail = useRef<HTMLDivElement>(null);
  const scrollBy = (direction: 1 | -1) => {
    const node = rail.current;
    if (!node) return;
    node.scrollBy({ left: direction * node.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Shop by category"
          title="Everything for the garden, terrace & beyond."
          action={
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll categories left" className="grid size-12 place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-ivory">
                <ArrowLeft className="size-5" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll categories right" className="grid size-12 place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-ivory">
                <ArrowRight className="size-5" />
              </button>
            </div>
          }
        />
      </div>
      <Stagger>
        <div
          ref={rail}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 sm:px-6 lg:px-12"
          data-lenis-prevent-wheel
        >
          {topLevelCategories.map((category) => (
            <motion.div key={category.slug} variants={staggerItem} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[22vw]">
              <Link href={categoryHref(category.slug)} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-xl bg-ivory">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(min-width:1024px) 22vw, (min-width:640px) 42vw, 72vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/15" />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-forest transition-colors group-hover:text-bronze">{category.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{category.tagline}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </Stagger>
    </section>
  );
}
