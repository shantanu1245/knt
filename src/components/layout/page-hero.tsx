import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, TextReveal } from "@/components/motion/reveal";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-2 text-xs", tone === "light" ? "text-ivory/70" : "text-muted-foreground")}>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className={cn("link-underline", tone === "light" ? "hover:text-ivory" : "hover:text-forest")}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "light" ? "text-ivory" : "text-charcoal"}>
                {item.label}
              </span>
            )}
            {index < items.length - 1 ? <span aria-hidden>/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}

/** Editorial page header; with an image it becomes a full-bleed dark banner. */
export function PageHero({ eyebrow, title, description, image, imageAlt = "", crumbs, children }: PageHeroProps) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-forest text-ivory">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/70 to-forest/10" />
        <div className="container-page flex min-h-[min(68svh,640px)] flex-col justify-end gap-6 py-16 lg:py-20">
          {crumbs ? <Breadcrumbs items={crumbs} tone="light" /> : null}
          <Reveal>
            <p className="eyebrow text-sand">{eyebrow}</p>
          </Reveal>
          <TextReveal as="h1" immediate text={title} className="max-w-4xl font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.98]" />
          {description ? (
            <Reveal delay={0.2}>
              <div className="max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">{description}</div>
            </Reveal>
          ) : null}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="container-page flex flex-col gap-6 pt-12 pb-10 lg:pt-16">
      {crumbs ? <Breadcrumbs items={crumbs} /> : null}
      <Reveal>
        <p className="eyebrow text-bronze">{eyebrow}</p>
      </Reveal>
      <TextReveal as="h1" immediate text={title} className="max-w-4xl font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] text-forest" />
      {description ? (
        <Reveal delay={0.2}>
          <div className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</div>
        </Reveal>
      ) : null}
      {children}
    </section>
  );
}
