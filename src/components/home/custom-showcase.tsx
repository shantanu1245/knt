"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { mediaUrl } from "@/lib/media";
import { categoryHref } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

const services = [
  { title: "Waterfalls & fountains", href: categoryHref("waterfalls-and-fountains"), image: mediaUrl("rockwork-img/15.jpg") },
  { title: "Rock work & cladding", href: categoryHref("rock-work"), image: mediaUrl("rockwork-img/07.jpg") },
  { title: "Theming", href: categoryHref("theming"), image: mediaUrl("rockwork-img/10.jpg") },
  { title: "Climbing walls", href: categoryHref("climbing-walls"), image: mediaUrl("gallery/06.jpg") },
  { title: "Custom sculptures", href: "/projects?type=custom-sculptures", image: mediaUrl("gallery/07.JPG") },
];

export function CustomShowcase() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-charcoal py-24 text-ivory lg:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col">
          <Reveal>
            <p className="eyebrow text-sand">Custom projects</p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">
              Designed for your site. Built to order.
            </h2>
            <p className="mt-6 max-w-lg text-ivory/70">
              From a single waterfall to turnkey themed environments for exhibitions, restaurants, theme parks and gardens —
              our designers bring original concepts and deliver them across India and abroad.
            </p>
          </Reveal>
          <ul className="mt-12 border-t border-ivory/15">
            {services.map((service, index) => (
              <li key={service.title} className="border-b border-ivory/15">
                <Link
                  href={service.href}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="text-xs text-ivory/40 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <span className={`font-serif text-3xl transition-all duration-500 sm:text-4xl ${active === index ? "translate-x-2 text-sand" : "text-ivory"}`}>
                      {service.title}
                    </span>
                  </span>
                  <ArrowUpRight className={`size-6 transition-all duration-500 ${active === index ? "rotate-45 text-sand" : "text-ivory/40"}`} />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="secondary" size="lg">
              <Link href="/custom-projects">Start a custom project</Link>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link href="/projects">View projects</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl lg:aspect-auto">
          <AnimatePresence initial={false}>
            <motion.div
              key={services[active].image}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06, clipPath: "inset(8% 8% 8% 8%)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src={services[active].image} alt={services[active].title} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <span className="absolute bottom-5 left-5 rounded-full bg-charcoal/70 px-4 py-2 text-xs tracking-[0.14em] uppercase backdrop-blur">
            {services[active].title}
          </span>
        </div>
      </div>
    </section>
  );
}
