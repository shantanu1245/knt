"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { editorialImages } from "@/lib/media";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/reveal";

const slides = [
  { src: editorialImages.heroPatio, alt: "A pergola-covered patio garden at dusk", label: "Outdoor living" },
  { src: editorialImages.heroPlanter, alt: "A tall white KNT planter in a sunlit interior", label: "Planters & pottery" },
  { src: editorialImages.rockPlantersWaterfall, alt: "Artificial rock planters with a cascading waterfall", label: "Rock work & waterfalls" },
  { src: editorialImages.heroBuddha, alt: "A serene white Buddha statue", label: "Buddha statues" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(timer);
  }, [reduce]);

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative -mt-[var(--header-h)] flex min-h-[100svh] items-end overflow-hidden bg-forest text-ivory"
    >
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slides[index].src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.14 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: 8, ease: "linear" }}
            >
              <Image src={slides[index].src} alt={slides[index].alt} fill priority={index === 0} sizes="100vw" quality={90} className="object-cover" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#16211b]/90 via-[#16211b]/35 to-[#16211b]/45" />
      </motion.div>

      <motion.div className="container-page relative z-10 pt-40 pb-16 sm:pb-24" style={reduce ? undefined : { y: contentY, opacity: fade }}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="eyebrow text-sand"
        >
          KNT Creations · Nature meets design · Since 1998
        </motion.p>
        <TextReveal
          as="h1"
          immediate
          delay={0.35}
          text="Crafting Spaces. Inspiring Nature."
          className="mt-6 max-w-5xl font-serif text-[clamp(3rem,9vw,7.75rem)] leading-[0.95] font-medium tracking-[-0.02em]"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1 }}
            className="max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
          >
            Artistic planters, garden ponds, Buddha statues, waterfalls and rock work — designed and crafted in our Pune
            studio for homes, hotels and landscapes in India and around the world.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.15 }}
            className="flex flex-wrap gap-3"
          >
            <Button asChild size="lg" variant="secondary" className="group">
              <Link href="/shop">
                Explore Collection
                <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <Link href="/about#craft">Discover Our Craft</Link>
            </Button>
          </motion.div>
        </div>

        <div className="mt-14 flex items-end justify-between gap-6 border-t border-ivory/20 pt-6">
          <div className="flex gap-2" role="tablist" aria-label="Hero images">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${slide.label}`}
                onClick={() => setIndex(i)}
                className="group flex flex-col items-start gap-2 text-left"
              >
                <span className="relative block h-[2px] w-10 overflow-hidden bg-ivory/25 sm:w-20">
                  {i === index ? (
                    <motion.span
                      key={`bar-${index}`}
                      className="absolute inset-0 origin-left bg-ivory"
                      initial={{ scaleX: reduce ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: reduce ? 0 : 6.5, ease: "linear" }}
                    />
                  ) : null}
                </span>
                <span className={`hidden text-[0.68rem] tracking-[0.14em] uppercase transition-opacity sm:block ${i === index ? "opacity-100" : "opacity-50 group-hover:opacity-80"}`}>
                  {slide.label}
                </span>
              </button>
            ))}
          </div>
          <a href="#collections" className="hidden items-center gap-2 text-[0.68rem] tracking-[0.2em] uppercase opacity-80 hover:opacity-100 md:flex">
            Scroll
            <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <ArrowDown className="size-4" />
            </motion.span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
