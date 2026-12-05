"use client";

import { ChevronDown, Heart, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Dialog, SheetContent } from "@/components/ui/dialog";
import { company } from "@/lib/data/company";
import { megaMenu, primaryNav } from "@/lib/navigation";
import { uiActions, useUi } from "@/lib/stores/ui-store";
import { Logo, socialIcons } from "./brand";

export function MobileNav() {
  const open = useUi((s) => s.mobileNavOpen);
  const [expanded, setExpanded] = useState<string | null>(megaMenu[0]?.title ?? null);
  const close = () => uiActions.setMobileNavOpen(false);

  return (
    <Dialog open={open} onOpenChange={uiActions.setMobileNavOpen}>
      <SheetContent side="left" title="Menu" description="Site navigation" hideHeader className="max-w-[min(26rem,100vw)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Logo />
          <button type="button" onClick={close} className="eyebrow rounded-full px-3 py-2 hover:bg-forest/5">
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4" data-lenis-prevent>
          <Link href="/shop" onNavigate={close} className="block py-3 font-serif text-3xl text-forest">
            Shop all
          </Link>
          {megaMenu.map((group) => {
            const isOpen = expanded === group.title;
            return (
              <div key={group.title} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : group.title)}
                  className="flex w-full items-center justify-between py-4 font-serif text-2xl text-forest"
                >
                  {group.title}
                  <ChevronDown className={`size-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} onNavigate={close} className="block py-2.5 pl-1 text-[0.95rem] text-charcoal/85">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                      <li className="pb-4" />
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
          <ul className="mt-4 space-y-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onNavigate={close} className="block py-2.5 font-serif text-2xl text-forest">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link href="/account" onNavigate={close} className="flex items-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold">
              <User className="size-4" /> Account
            </Link>
            <Link href="/wishlist" onNavigate={close} className="flex items-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold">
              <Heart className="size-4" /> Wishlist
            </Link>
          </div>
        </nav>
        <div className="border-t border-border px-5 py-4">
          <a href={company.phones[1].href} className="text-sm font-semibold text-forest">
            {company.phones[1].display}
          </a>
          <div className="mt-3 flex gap-2">
            {company.social.map((social) => {
              const Icon = socialIcons[social.name];
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`KNT Creations on ${social.name}`}
                  className="grid size-9 place-items-center rounded-full border border-border text-forest"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </SheetContent>
    </Dialog>
  );
}
