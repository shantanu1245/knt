import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CustomProjectForm } from "@/components/forms/custom-project-form";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Skeleton } from "@/components/ui/badge";
import { company } from "@/lib/data/company";
import { editorialImages } from "@/lib/media";
import { categoryHref } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Custom Projects",
  description:
    "Commission custom garden décor, artificial rock work, waterfalls, theming and climbing walls designed and built by KNT Creations.",
  path: "/custom-projects",
  image: editorialImages.volcano,
});

const process = [
  { title: "Brief", body: "Share your site, ideas and references. We ask the questions that shape the design." },
  { title: "Design", body: "Our studio develops concepts, sculpts and prepares moulds — often from real rock specimens." },
  { title: "Craft", body: "Pieces are fabricated in FRP at our Pune facility and finished with UV-resistant stains." },
  { title: "Install", body: "Our team installs on site, from terrace gardens to theme parks, across India and abroad." },
];

const capabilities = [
  { label: "Rock work", href: categoryHref("rock-work"), image: editorialImages.rockPlantersWaterfall },
  { label: "Waterfalls & fountains", href: categoryHref("waterfalls-and-fountains"), image: editorialImages.zooWaterfall },
  { label: "Theming", href: categoryHref("theming"), image: editorialImages.volcano },
  { label: "Climbing walls", href: categoryHref("climbing-walls"), image: editorialImages.heroRockWall },
];

export default function CustomProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom projects"
        title="If you can imagine it, we can sculpt it."
        image={editorialImages.volcano}
        imageAlt="Themed volcano with tunnels built by KNT Creations"
        description={<p>Custom garden art, rock work, waterfalls, theming and climbing walls — designed around your site.</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Custom projects" }]}
      />

      <section className="container-page py-20 lg:py-28">
        <Reveal>
          <p className="eyebrow text-bronze">Our process</p>
          <h2 className="mt-3 max-w-2xl font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] text-forest">From first sketch to final stain.</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-px overflow-hidden rounded-xl bg-border sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <StaggerItem key={step.title} className="bg-ivory p-7">
              <span className="font-serif text-5xl text-bronze/70">0{i + 1}</span>
              <h3 className="mt-6 font-serif text-2xl text-forest">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-forest py-20 text-ivory lg:py-24">
        <div className="container-page">
          <p className="eyebrow text-sand">What we build</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="group relative block aspect-[3/4] overflow-hidden rounded-xl">
                  <Image src={item.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover opacity-80 transition duration-1000 group-hover:scale-105 group-hover:opacity-100" />
                  <span className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                  <span className="absolute bottom-5 left-5 font-serif text-2xl">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="brief" className="container-page grid gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-28">
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <p className="font-serif text-3xl leading-snug text-forest">Prefer to talk it through?</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Call or email the studio directly — we are happy to discuss early ideas before you have a full brief.
          </p>
          <ul className="space-y-3 text-sm">
            {company.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="flex items-center gap-3 text-forest link-underline">
                  <Phone className="size-4 text-botanical" /> {phone.display}
                </a>
              </li>
            ))}
            {company.emails.map((mail) => (
              <li key={mail.address}>
                <a href={`mailto:${mail.address}`} className="flex items-center gap-3 break-all text-forest link-underline">
                  <Mail className="size-4 shrink-0 text-botanical" /> {mail.address}
                </a>
              </li>
            ))}
          </ul>
        </aside>
        <Suspense fallback={<Skeleton className="h-[720px] rounded-2xl" />}>
          <CustomProjectForm />
        </Suspense>
      </section>
    </>
  );
}
