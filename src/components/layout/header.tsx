"use client";

import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { categories } from "@/lib/data/categories";
import { megaMenu, primaryNav } from "@/lib/navigation";
import { useCartCount } from "@/lib/stores/cart-store";
import { uiActions } from "@/lib/stores/ui-store";
import { useWishlist } from "@/lib/stores/wishlist-store";
import { cn } from "@/lib/utils";
import { Logo } from "./brand";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { scrollY } = useScroll();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > 320 && latest > previous && !megaOpen);
  });

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  const solid = !overHero || scrolled || megaOpen;
  const featured = categories.find((c) => c.slug === "planters-and-pottery");

  return (
    <motion.header
      className="sticky top-0 z-40"
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE }}
      onMouseLeave={scheduleClose}
    >
      <div
        className={cn(
          "transition-[background-color,color,box-shadow] duration-500",
          solid
            ? "bg-ivory/95 text-charcoal shadow-[0_1px_0_var(--border)] backdrop-blur-md"
            : "bg-transparent text-ivory",
        )}
      >
        <div className="container-page flex h-[var(--header-h)] items-center gap-4">
          <button
            type="button"
            className="-ml-2 grid size-10 place-items-center rounded-full lg:hidden"
            aria-label="Open menu"
            onClick={() => uiActions.setMobileNavOpen(true)}
          >
            <Menu className="size-5" />
          </button>

          <Logo tone={solid ? "dark" : "light"} className="max-lg:mx-auto lg:mr-6" />

          <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 lg:flex">
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls={menuId}
              onMouseEnter={openMega}
              onFocus={openMega}
              onClick={() => setMegaOpen((open) => !open)}
              className="link-underline px-3 py-2 text-[0.82rem] font-semibold tracking-[0.12em] uppercase"
            >
              Shop
            </button>
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={scheduleClose}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className={cn(
                  "link-underline px-3 py-2 text-[0.82rem] font-semibold tracking-[0.12em] uppercase",
                  pathname.startsWith(item.href) && "bg-[length:100%_1px]",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <HeaderActions />
        </div>
      </div>

      <AnimatePresence>
        {megaOpen ? (
          <motion.div
            id={menuId}
            key="mega"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease: EASE }}
            onMouseEnter={openMega}
            className="absolute inset-x-0 top-full hidden border-t border-border bg-ivory text-charcoal shadow-[0_30px_60px_-30px_rgba(38,60,48,0.35)] lg:block"
          >
            <div className="container-page grid grid-cols-[1fr_1fr_1fr_1.2fr] gap-10 py-10">
              {megaMenu.map((group, groupIndex) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + groupIndex * 0.06, duration: 0.5, ease: EASE }}
                >
                  <Link
                    href={group.href}
                    onNavigate={() => setMegaOpen(false)}
                    className="eyebrow text-bronze hover:text-forest"
                  >
                    {group.title}
                  </Link>
                  <ul className="mt-5 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onNavigate={() => setMegaOpen(false)}
                          className="group block"
                        >
                          <span className="font-serif text-xl text-forest transition-colors group-hover:text-bronze">
                            {link.label}
                          </span>
                          <span className="block text-xs text-muted-foreground">{link.tagline}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              {featured ? (
                <Link
                  href="/shop"
                  onNavigate={() => setMegaOpen(false)}
                  className="group relative block min-h-72 overflow-hidden rounded-lg"
                >
                  <Image
                    src={featured.image}
                    alt="A KNT planter styled in a bright interior"
                    fill
                    sizes="30vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
                  <span className="absolute inset-x-6 bottom-6 text-ivory">
                    <span className="eyebrow text-sand">The full catalogue</span>
                    <span className="mt-2 block font-serif text-3xl">Shop all products</span>
                  </span>
                </Link>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

function CountBadge({ count }: { count: number }) {
  return (
    <AnimatePresence>
      {count > 0 ? (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="absolute -top-0.5 -right-0.5 grid min-w-[18px] place-items-center rounded-full bg-bronze px-1 text-[0.62rem] leading-[18px] font-bold text-white"
        >
          {count > 99 ? "99+" : count}
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

function HeaderActions() {
  const cartCount = useCartCount();
  const wishlistCount = useWishlist().length;
  const iconButton = "relative grid size-10 place-items-center rounded-full transition-colors hover:bg-current/10";
  return (
    <div className="flex items-center gap-0.5 lg:ml-auto">
      <button type="button" className={iconButton} aria-label="Search products" onClick={() => uiActions.setSearchOpen(true)}>
        <Search className="size-[19px]" />
      </button>
      <Link href="/account" className={cn(iconButton, "max-sm:hidden")} aria-label="My account">
        <User className="size-[19px]" />
      </Link>
      <Link href="/wishlist" className={cn(iconButton, "max-sm:hidden")} aria-label={`Wishlist, ${wishlistCount} items`}>
        <Heart className="size-[19px]" />
        <CountBadge count={wishlistCount} />
      </Link>
      <button type="button" className={iconButton} aria-label={`Open cart, ${cartCount} items`} onClick={uiActions.openCart}>
        <ShoppingBag className="size-[19px]" />
        <CountBadge count={cartCount} />
      </button>
    </div>
  );
}
