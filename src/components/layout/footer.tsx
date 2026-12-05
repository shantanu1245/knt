import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { company } from "@/lib/data/company";
import { footerNav } from "@/lib/navigation";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo, socialIcons } from "./brand";

export function Footer() {
  const { address } = company;
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory">
      <div className="container-page grid gap-12 border-b border-ivory/10 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-20">
        <div>
          <p className="eyebrow text-sand">Journal & studio news</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
            Ideas for gardens, terraces & outdoor living.
          </h2>
        </div>
        <div className="lg:pt-10">
          <NewsletterForm tone="dark" />
        </div>
      </div>

      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-6">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-ivory/70">
            {company.legalName}. Planters, garden décor, rock work and themed environments, crafted in Pune since{" "}
            {company.foundedYear}.
          </p>
          <address className="flex flex-col gap-3 text-sm text-ivory/80 not-italic">
            <span className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sand" />
              <span>
                {address.line1}, {address.line2}, {address.city} {address.pincode}, {address.state}
              </span>
            </span>
            <a href={company.phones[0].href} className="flex gap-3 hover:text-ivory">
              <Phone className="mt-0.5 size-4 shrink-0 text-sand" /> {company.phones[0].display}
            </a>
            <a href={`mailto:${company.emails[1].address}`} className="flex gap-3 hover:text-ivory">
              <Mail className="mt-0.5 size-4 shrink-0 text-sand" /> {company.emails[1].address}
            </a>
          </address>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="eyebrow text-sand">{group.title}</p>
            <ul className="mt-5 space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline text-sm text-ivory/80 hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-page flex flex-col gap-6 border-t border-ivory/10 py-8 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
        <p>
          © {company.foundedYear}–2026 {company.legalName}. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          {company.social.map((social) => {
            const Icon = socialIcons[social.name];
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`KNT Creations on ${social.name}`}
                className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition hover:border-sand hover:text-sand"
              >
                <Icon className="size-4" />
              </a>
            );
          })}
        </div>
        <p className="md:text-right">Stage 1 frontend preview · prices and stock shown are sample data</p>
      </div>

      <p aria-hidden className="pointer-events-none -mb-[0.22em] select-none text-center font-serif text-[22vw] leading-none text-ivory/[0.04]">
        KNT
      </p>
    </footer>
  );
}
