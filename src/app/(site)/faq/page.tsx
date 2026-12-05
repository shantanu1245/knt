import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/primitives";
import { commercialTerms, faqs } from "@/lib/data/company";
import { jsonLdString, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ",
  description: "Answers about KNT Creations' FRP products — materials, strength, warranty, colours, finishes and where they can be used.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <PageHero
        eyebrow="Help"
        title="Frequently asked questions."
        description={<p>Everything about our FRP planters, rocks and garden art — from strength and lifespan to colours and care.</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      <section className="container-page grid gap-12 pb-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Accordion type="single" collapsible className="border-t border-border">
          {faqs.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`}>
              <AccordionTrigger className="font-serif text-2xl text-forest">{item.q}</AccordionTrigger>
              <AccordionContent className="max-w-2xl leading-relaxed">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-xl bg-white p-6">
            <p className="eyebrow text-bronze">Ordering terms</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {commercialTerms.map((term) => (
                <li key={term}>· {term}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-forest p-6 text-ivory">
            <p className="font-serif text-2xl">Still have a question?</p>
            <p className="mt-2 text-sm text-ivory/75">Our team will be glad to help.</p>
            <Button asChild variant="bronze" className="mt-5">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </aside>
      </section>
    </>
  );
}
