"use client";

import { Expand } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { Lightbox } from "@/components/media/lightbox";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

/** Product images with hover-lens zoom (fine pointers), thumbnails and lightbox. */
export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !frame.current) return;
    const rect = frame.current.getBoundingClientRect();
    setZoom({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row">
      {images.length > 1 ? (
        <div className="no-scrollbar flex gap-3 overflow-x-auto lg:max-h-[640px] lg:w-20 lg:flex-col lg:overflow-y-auto">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === active}
              className={cn(
                "relative aspect-square w-18 shrink-0 overflow-hidden rounded-md bg-white ring-1 transition lg:w-full",
                index === active ? "ring-2 ring-forest" : "ring-border hover:ring-forest/40",
              )}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      ) : null}

      <div
        ref={frame}
        className="group relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-xl bg-white lg:aspect-[5/5.4]"
        onPointerMove={onMove}
        onPointerLeave={() => setZoom(null)}
        onClick={() => setLightbox(active)}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={images[active]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={images[active]}
              alt={`${name} — image ${active + 1}`}
              fill
              priority={active === 0}
              sizes="(min-width:1024px) 50vw, 100vw"
              quality={90}
              className="object-contain p-6 transition-transform duration-200 ease-out"
              style={
                zoom
                  ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` }
                  : { transform: "scale(1)" }
              }
            />
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setLightbox(active);
          }}
          className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-ivory/90 text-forest shadow-sm transition hover:bg-forest hover:text-ivory"
          aria-label="Open full-screen view"
        >
          <Expand className="size-4" />
        </button>
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-ivory/90 px-3 py-1 text-[0.68rem] font-semibold text-forest opacity-0 transition-opacity group-hover:opacity-100 max-lg:hidden">
          Hover to zoom · click to expand
        </span>
      </div>

      <Lightbox
        images={images.map((src, i) => ({ src, alt: `${name} — image ${i + 1}`, caption: name }))}
        index={lightbox}
        onIndexChange={setLightbox}
      />
    </div>
  );
}
