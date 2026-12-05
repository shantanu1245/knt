"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { editorialImages, mediaUrl } from "@/lib/media";
import { Parallax, Reveal } from "@/components/motion/reveal";

const steps = [
  {
    title: "Moulded from real rock",
    body: "We use real rock to mould our models, duplicating every nick, crack and crevice for a three-dimensional, colour-variegated look.",
  },
  {
    title: "Stained, not painted",
    body: "Colour is absorbed into the skin of each piece. Paint is used only for touch-ups, and finishes are UV resistant.",
  },
  {
    title: "Fibre reinforced strength",
    body: "High-quality FRP is light enough to reposition yet tested for walkovers of up to 100 kg — and safe for fish and plants.",
  },
  {
    title: "Made to your brief",
    body: "Any product can be made to a custom size and shape, in standard granite, sandstone, beige, rust, yellow sandstone or moss — or a colour of your own.",
  },
];

/** Section whose background shifts from ivory to sand as it scrolls through. */
export function Craftsmanship() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const background = useTransform(scrollYProgress, [0, 0.35, 0.8], ["#f7f5ef", "#ece4d3", "#f7f5ef"]);

  return (
    <motion.section id="craft" ref={ref} style={{ backgroundColor: background }} className="scroll-mt-24 py-24 lg:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <Parallax className="aspect-[4/5] rounded-xl" offset={10}>
            <Image src={editorialImages.themeRockWork} alt="Close detail of KNT themed rock work" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </Parallax>
          <Reveal className="absolute -right-4 -bottom-10 w-44 overflow-hidden rounded-lg border-4 border-ivory shadow-xl sm:w-56 lg:-right-10" delay={0.2}>
            <div className="relative aspect-square bg-white">
              <Image src={mediaUrl("artificialrocks-img/07.jpg")} alt="King Peak artificial rock" fill sizes="224px" className="object-cover" />
            </div>
          </Reveal>
        </div>

        <div className="lg:pt-10">
          <Reveal>
            <p className="eyebrow text-bronze">Craftsmanship</p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-forest">
              Rock work is our forte.
            </h2>
            <p className="mt-6 max-w-lg text-muted-foreground">
              Every KNT piece is shaped in our Pune design studio and manufacturing facility — where sculpture, mould-making,
              rock making and painting come together under one roof.
            </p>
          </Reveal>
          <ol className="mt-14 space-y-10">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.05} className="grid grid-cols-[auto_1fr] gap-6 border-t border-forest/15 pt-8">
                <span className="font-serif text-4xl leading-none text-bronze">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-3xl text-forest">{step.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-charcoal/75">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </motion.section>
  );
}
