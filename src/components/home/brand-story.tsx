"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { company, timeline } from "@/lib/data/company";
import { editorialImages } from "@/lib/media";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-based storytelling: on large screens the section pins and the
 * company timeline travels horizontally (GSAP ScrollTrigger). Small screens
 * and reduced-motion users get a normal vertical layout.
 */
export function BrandStory() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = section.current;
    const trackEl = track.current;
    if (!sectionEl || !trackEl) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => trackEl.scrollWidth - window.innerWidth;
      const tween = gsap.to(trackEl, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-year-card]", trackEl).forEach((card) => {
        gsap.from(card.querySelector("[data-year]"), {
          yPercent: 60,
          opacity: 0,
          ease: "power3.out",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%", end: "left 45%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} aria-labelledby="story-heading" className="relative overflow-hidden bg-forest text-ivory">
      <div className="lg:flex lg:h-svh lg:items-center">
        <div ref={track} className="flex flex-col gap-16 px-4 py-24 sm:px-6 lg:flex-row lg:items-center lg:gap-24 lg:px-12 lg:py-0">
          <div className="flex shrink-0 flex-col gap-8 lg:w-[38vw]">
            <p className="eyebrow text-sand">Our story</p>
            <h2 id="story-heading" className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02]">
              From Fiberol to a name in garden art.
            </h2>
            <p className="max-w-md text-ivory/75">{company.story}</p>
            <div>
              <Button asChild variant="outline-light">
                <Link href="/about">Read our story</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl lg:h-[70vh] lg:w-auto">
            <Image src={editorialImages.terraceGarden} alt="A terrace garden landscaped with KNT rock work" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>

          {timeline.map((entry) => (
            <article
              key={entry.year}
              data-year-card
              className="flex shrink-0 flex-col gap-4 border-t border-ivory/20 pt-6 lg:w-[22vw] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            >
              <p data-year className="font-serif text-7xl leading-none text-sand lg:text-8xl">
                {entry.year}
              </p>
              <p className="max-w-xs text-ivory/80">{entry.text}</p>
            </article>
          ))}

          <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-xl lg:h-[60vh] lg:w-auto">
            <Image src={editorialImages.volcano} alt="A themed volcano installation with tunnels" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div aria-hidden className="hidden w-[8vw] shrink-0 lg:block" />
        </div>
      </div>
      <div className="absolute inset-x-12 bottom-10 hidden h-px bg-ivory/15 lg:block">
        <div ref={progress} className="h-full origin-left scale-x-0 bg-sand" />
      </div>
    </section>
  );
}
