import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForms } from "@/components/forms/contact-forms";
import { WhatsappIcon } from "@/components/layout/brand";
import { MapEmbed } from "@/components/layout/map-embed";
import { PageHero } from "@/components/layout/page-hero";
import { whatsappHref } from "@/components/layout/whatsapp-button";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/badge";
import { company } from "@/lib/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Visit or contact KNT Creations' design studio and manufacturing facility in Pune: ${company.address.line1}, ${company.address.line2}, ${company.address.city} ${company.address.pincode}.`,
  path: "/contact",
});

export default function ContactPage() {
  const { address, germanyAssociate } = company;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's create something beautiful."
        description={<p>Questions about a product, a bulk order or a custom installation? Our Pune studio is here to help.</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="container-page grid gap-5 pb-14 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal className="rounded-xl bg-white p-6">
          <MapPin className="size-5 text-botanical" />
          <h2 className="mt-4 font-serif text-2xl text-forest">{address.label}</h2>
          <address className="mt-2 text-sm leading-relaxed text-muted-foreground not-italic">
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.city} {address.pincode}, {address.state}
          </address>
        </Reveal>
        <Reveal delay={0.06} className="rounded-xl bg-white p-6">
          <Phone className="size-5 text-botanical" />
          <h2 className="mt-4 font-serif text-2xl text-forest">Call us</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {company.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="link-underline text-charcoal">
                  {phone.display}
                </a>{" "}
                <span className="text-muted-foreground">· {phone.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.12} className="rounded-xl bg-white p-6">
          <Mail className="size-5 text-botanical" />
          <h2 className="mt-4 font-serif text-2xl text-forest">Write to us</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {company.emails.map((mail) => (
              <li key={mail.address} className="break-all">
                <a href={`mailto:${mail.address}`} className="link-underline text-charcoal">
                  {mail.address}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.18} className="flex flex-col rounded-xl bg-forest p-6 text-ivory">
          <WhatsappIcon className="size-5 text-sand" />
          <h2 className="mt-4 font-serif text-2xl">Quick question?</h2>
          <p className="mt-2 text-sm text-ivory/75">Message our team on WhatsApp.</p>
          <Button asChild variant="bronze" className="mt-auto self-start">
            <a href={whatsappHref("Hello KNT Creations, I have a question.")} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </Reveal>
      </section>

      <section className="container-page grid gap-10 pb-20 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:pb-28">
        <Suspense fallback={<Skeleton className="h-[640px] rounded-2xl" />}>
          <ContactForms />
        </Suspense>
        <div className="flex flex-col gap-6">
          <MapEmbed query={company.mapQuery} title="Map showing KNT Creations' Pune studio" />
          <div className="rounded-xl border border-border p-6">
            <p className="flex items-center gap-2 eyebrow text-bronze">
              <Clock className="size-3.5" /> Visiting the studio
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Please call ahead to arrange a visit to the design studio and manufacturing facility. Opening hours will be
              confirmed by KNT Creations before launch.
            </p>
          </div>
          <div className="rounded-xl border border-border p-6">
            <p className="flex items-center gap-2 eyebrow text-bronze">
              <Globe className="size-3.5" /> Associate in Germany
            </p>
            <p className="mt-3 font-serif text-2xl text-forest">{germanyAssociate.name}</p>
            <address className="mt-1 text-sm leading-relaxed text-muted-foreground not-italic">
              {germanyAssociate.address}
              <br />
              <a href={`tel:${germanyAssociate.phone.replace(/\s/g, "")}`} className="link-underline">
                {germanyAssociate.phone}
              </a>
              <br />
              <a href={`mailto:${germanyAssociate.email}`} className="link-underline">
                {germanyAssociate.email}
              </a>
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
