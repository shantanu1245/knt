"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPersistentStore } from "@/lib/stores/create-persistent-store";

const messages = [
  "Crafted in Pune since 1998 · Planters, garden décor & rock work",
  "Custom sizes and colours made to order",
  "Weather-resistant FRP · backed by a 10-year warranty",
];

const isBool = (v: unknown): v is boolean => typeof v === "boolean";
const demoNoticeStore = createPersistentStore<boolean>("knt-demo-notice-dismissed", false, isBool);

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative z-50 bg-charcoal text-ivory">
      <div className="container-page flex h-9 items-center justify-center overflow-hidden text-center text-[0.72rem] tracking-[0.08em]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="truncate"
          >
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Persistent disclosure that the site is a Stage 1 frontend demonstration. */
export function DemoNotice() {
  const dismissed = demoNoticeStore.useStore((v) => v);
  if (dismissed) return null;
  return (
    <div className="relative z-50 bg-sand text-charcoal">
      <div className="container-page flex min-h-9 items-center justify-center gap-3 py-1.5 pr-10 text-center text-[0.72rem]">
        <p>
          <strong className="font-semibold">Frontend demonstration.</strong> Cart, checkout, accounts and forms are simulated
          in your browser. Prices, stock and SKUs are sample data — no orders or payments are processed.
        </p>
        <button
          type="button"
          onClick={() => demoNoticeStore.set(true)}
          className="absolute right-3 grid size-7 place-items-center rounded-full hover:bg-charcoal/10"
          aria-label="Dismiss demonstration notice"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
