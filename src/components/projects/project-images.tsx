"use client";

import { Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Lightbox } from "@/components/media/lightbox";
import { Reveal } from "@/components/motion/reveal";

/** Editorial image sequence for a project, each opening the lightbox. */
export function ProjectImages({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const items = images.map((src, i) => ({ src, alt: `${title} — photograph ${i + 1}`, caption: title }));

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.src} delay={(i % 2) * 0.08} className={cn(i === 0 && items.length > 1 && "md:col-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-xl bg-forest"
              aria-label={`Open ${item.alt} full screen`}
            >
              <span className={cn("relative block", i === 0 ? "aspect-[16/9]" : "aspect-[4/3]")}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={i === 0}
                  sizes={i === 0 ? "100vw" : "(min-width:768px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
              </span>
              <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ivory/90 text-forest opacity-0 transition group-hover:opacity-100 max-lg:opacity-100">
                <Expand className="size-4" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={items} index={index} onIndexChange={setIndex} />
    </>
  );
}
