"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Dialog as DialogPrimitive } from "radix-ui";
import Image from "next/image";
import { useCallback, useEffect } from "react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

/** Full-screen, keyboard and swipe navigable image viewer. */
export function Lightbox({ images, index, onIndexChange }: LightboxProps) {
  const open = index !== null;
  const current = index !== null ? images[index] : undefined;

  const step = useCallback(
    (delta: number) => {
      if (index === null || images.length === 0) return;
      onIndexChange((index + delta + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onIndexChange(null)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#141714]/95 data-[state=open]:animate-[overlay-in_0.3s_ease-out]" />
        <DialogPrimitive.Content className="fixed inset-0 z-50 flex flex-col text-ivory outline-none">
          <DialogPrimitive.Title className="sr-only">Image viewer</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Use the arrow keys to move between images.</DialogPrimitive.Description>
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-xs tracking-[0.2em] text-ivory/70 uppercase tabular-nums">
              {index !== null ? index + 1 : 0} / {images.length}
            </p>
            <DialogPrimitive.Close className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close viewer">
              <X className="size-5" />
            </DialogPrimitive.Close>
          </div>
          <div className="relative flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              {current ? (
                <motion.div
                  key={current.src}
                  className="absolute inset-0 px-4 sm:px-20"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  drag={images.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) step(1);
                    if (info.offset.x > 80) step(-1);
                  }}
                >
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={90} className="pointer-events-none object-contain" />
                </motion.div>
              ) : null}
            </AnimatePresence>
            {images.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 max-sm:hidden">
                  <ChevronLeft className="size-6" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 max-sm:hidden">
                  <ChevronRight className="size-6" />
                </button>
              </>
            ) : null}
          </div>
          <p className="min-h-14 px-6 py-4 text-center font-serif text-xl text-ivory/90">{current?.caption ?? current?.alt}</p>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
