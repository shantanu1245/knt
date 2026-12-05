import Image from "next/image";
import Link from "next/link";
import { BrandStory } from "@/components/home/brand-story";
import { TrustedBy } from "@/components/home/home-sections";
import { PageHero } from "@/components/layout/page-hero";
import { Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/data/company";
import { editorialImages, mediaUrl } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: `${company.legalName} — designing planters, garden art and rock work in Pune since ${company.foundedYear}.`,
  path: "/about",
  image: editorialImages.heroPatio,
});

const craft = [
  { title: "Real-rock moulds", body: "We mould from real rock specimens, duplicating every nick, crack and crevice for a three-dimensional finish." },
  { title: "Fibre reinforced plastic", body: "High-quality FRP balances flexibility and rigidity to handle every climate — light enough to move, strong enough to walk on." },
  { title: "Stained, not painted", body: "Colour is absorbed into the skin of each piece with UV-resistant stain; paint is reserved for touch-ups." },
  { title: "Mineral rock process", body: "Our newly developed mineral rock process makes rock work look even more natural." },
];

const disciplines = ["Design", "Sculpture", "Mould making", "Rock making", "Painting", "Installation"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`Since ${company.foundedYear}`}
        title="We produce art that breathes life into a space."
        image={editorialImages.heroPatio}
        imageAlt="Garden patio featuring KNT Creations planters"
        description={<p>{company.positioning}</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:py-32">
        <Reveal>
          <p className="eyebrow text-bronze">Our story</p>
          <p className="mt-5 font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.15] text-forest">{company.intro}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{company.story}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            What began as {company.formerName}, a maker of designer planters and pottery, is today {company.legalName} — a design
            studio and manufacturing facility in Pune serving clients across India and abroad.
          </p>
        </Reveal>
        <Parallax className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <Image src={editorialImages.heroBuddha} alt="Buddha statue by KNT Creations in a garden setting" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </Parallax>
      </section>

      <BrandStory />

      <section id="craft" className="scroll-mt-24 bg-forest py-24 text-ivory lg:py-32">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow text-sand">Our craft</p>
            <h2 className="mt-4 max-w-3xl font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.03]">
              Traditional Indian design, international sensibility, world-class quality.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-xl bg-ivory/15 sm:grid-cols-2">
            {craft.map((item) => (
              <StaggerItem key={item.title} className="bg-forest p-8">
                <h3 className="font-serif text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/70">{item.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <ul className="mt-12 flex flex-wrap gap-3" aria-label="Studio disciplines">
            {disciplines.map((d) => (
              <li key={d} className="rounded-full border border-ivory/25 px-4 py-2 text-sm text-ivory/85">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-4 py-20 sm:grid-cols-3 lg:py-28">
        {[mediaUrl("rockwork-img/02.jpg"), mediaUrl("rockwork-img/06.jpg"), mediaUrl("rockwork-img/13.jpg")].map((src, i) => (
          <Reveal key={src} delay={i * 0.08} className="relative aspect-[3/4] overflow-hidden rounded-xl">
            <Image src={src} alt="KNT Creations studio work" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
          </Reveal>
        ))}
      </section>

      <TrustedBy />

      <section className="container-page flex flex-col items-start gap-6 py-24 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl font-serif text-4xl leading-tight text-forest">Visit the studio or start a project with our team.</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/custom-projects">Start a project</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-forest">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
