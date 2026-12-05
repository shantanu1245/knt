import { Award, Globe, Hammer, Palette, Ruler, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { clients, company } from "@/lib/data/company";
import { projects, projectTypeLabels } from "@/lib/data/projects";
import { mediaUrl } from "@/lib/media";
import { projectHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { InstagramIcon } from "@/components/layout/brand";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

export function ProjectsPreview() {
  const featured = projects.filter((p) => p.images.length > 1 || p.type !== "planters-and-decor").slice(0, 5);
  const spans = ["md:col-span-2 md:row-span-2", "", "", "", "md:col-span-2"];
  return (
    <section className="container-page py-24 lg:py-36">
      <SectionHeading
        eyebrow="Completed projects"
        title="Landscapes, themes & features we have built."
        action={
          <Button asChild variant="outline" className="text-forest">
            <Link href="/projects">Explore the portfolio</Link>
          </Button>
        }
      />
      <div className="mt-14 grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[260px] lg:gap-6">
        {featured.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 3) * 0.08} className={cn("relative", spans[index])}>
            <Link href={projectHref(project.slug)} className="group relative block h-full overflow-hidden rounded-xl">
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-x-5 bottom-5 text-ivory">
                <span className="eyebrow text-[0.62rem] text-sand">{projectTypeLabels[project.type]}</span>
                <span className="mt-1 block font-serif text-2xl leading-tight lg:text-3xl">{project.title}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const reasons = [
  { icon: Award, title: `Since ${company.foundedYear}`, body: "More than two decades of designing planters, garden art and rock work — first as Fiberol, now as KNT Creations." },
  { icon: Globe, title: "International reach", body: "Distribution and projects across Europe, the USA, Australia and South America, alongside clients throughout India." },
  { icon: Hammer, title: "In-house craft", body: "Design, sculpture, mould-making, rock making and painting handled by our own studio in Pune." },
  { icon: ShieldCheck, title: "10-year warranty", body: "FRP products engineered for all climates, UV resistant and backed by a 10-year warranty." },
  { icon: Ruler, title: "Any size, any shape", body: "Standard designs for most spaces — or custom sizes and shapes made to your brief." },
  { icon: Palette, title: "Finishes to match", body: "Granite, sandstone, beige, rust, yellow sandstone and moss as standard; custom colours available." },
];

export function WhyChooseKnt() {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="container-page">
        <SectionHeading eyebrow="Why KNT" title="Quality you can live with outdoors." align="center" />
        <div className="mt-16 grid gap-px overflow-hidden rounded-xl bg-border sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.08} className="group bg-white p-8 transition-colors duration-500 hover:bg-ivory lg:p-10">
              <span className="grid size-14 place-items-center rounded-full bg-forest/5 text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-ivory">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 font-serif text-3xl text-forest">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * KNT has not supplied customer testimonials, so instead of inventing quotes
 * this section lists clients named on the existing website.
 */
export function TrustedBy() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];
  return (
    <section aria-labelledby="clients-heading" className="overflow-hidden border-y border-border py-20 lg:py-28">
      <div className="container-page text-center">
        <p className="eyebrow text-bronze">Trusted by</p>
        <h2 id="clients-heading" className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] text-forest">
          Hotels, airports, developers & institutions.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          A selection of clients and associates listed by KNT Creations. Customer testimonials will appear here once
          provided by KNT.
        </p>
      </div>
      <div className="mt-12 flex flex-col gap-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]" style={rowIndex === 1 ? { animationDirection: "reverse" } : undefined}>
            {[...row, ...row].map((client, i) => (
              <span
                key={`${client}-${i}`}
                aria-hidden={i >= row.length}
                className="rounded-full border border-forest/15 px-6 py-3 font-serif text-xl whitespace-nowrap text-forest/80"
              >
                {client}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const socialImages = ["gallery/02.JPG", "gallery/07.JPG", "gallery/09.jpg", "gallery/14.JPG", "gallery/08.JPG", "gallery/19.JPG"];

export function SocialGallery() {
  const instagram = company.social.find((s) => s.name === "Instagram");
  return (
    <section className="container-page py-24 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <p className="eyebrow text-bronze">Follow the studio</p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] text-forest">@kntcreationsindiapvt</h2>
        </Reveal>
        <Button asChild variant="outline" className="text-forest">
          <a href={instagram?.href} target="_blank" rel="noopener noreferrer">
            <InstagramIcon className="size-4" /> Follow on Instagram
          </a>
        </Button>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {socialImages.map((path, index) => (
          <Reveal key={path} delay={index * 0.05}>
            <a
              href={instagram?.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open KNT Creations on Instagram"
              className="group relative block aspect-square overflow-hidden rounded-lg"
            >
              <Image src={mediaUrl(path)} alt="" fill sizes="(min-width:1024px) 16vw, (min-width:640px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-forest/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-forest/45 group-hover:opacity-100">
                <InstagramIcon className="size-7" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Images from the KNT Creations gallery. A live Instagram feed can be connected in Stage 2.</p>
    </section>
  );
}
