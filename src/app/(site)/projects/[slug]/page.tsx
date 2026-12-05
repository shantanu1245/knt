import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/page-hero";
import { Reveal, TextReveal } from "@/components/motion/reveal";
import { ProjectImages } from "@/components/projects/project-images";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/badge";
import { getProject, projects, projectTypeLabels } from "@/lib/data/projects";
import { projectHref } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.summary, path: projectHref(project.slug), image: project.images[0] });
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="container-page space-y-6 py-12" aria-busy="true" aria-label="Loading project">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-16 w-2/3" />
          <Skeleton className="aspect-[16/9] rounded-xl" />
        </div>
      }
    >
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.type === project.type && p.slug !== project.slug).slice(0, 3);

  return (
    <article>
      <header className="container-page flex flex-col gap-6 pt-10 pb-12 lg:pt-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]} />
        <Reveal>
          <Link href={`/projects?type=${project.type}`} className="eyebrow text-bronze link-underline">
            {projectTypeLabels[project.type]}
          </Link>
        </Reveal>
        <TextReveal as="h1" immediate text={project.title} className="max-w-4xl font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] text-forest" />
        <Reveal delay={0.15}>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        </Reveal>
      </header>

      <div className="container-page">
        <ProjectImages images={project.images} title={project.title} />
      </div>

      <section className="container-page grid gap-8 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-24">
        <Reveal>
          <p className="eyebrow text-bronze">How we build</p>
          <p className="mt-4 font-serif text-3xl leading-snug text-forest">
            Sculpture, mould-making, rock making and painting — handled end to end by the KNT studio.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="text-sm leading-relaxed text-muted-foreground">
          <p>
            Our rock work is moulded from real rock, duplicating every nick, crack and crevice for a three-dimensional,
            colour-variegated finish. FRP keeps installations lightweight and suitable for terraces, while UV-resistant stains
            keep the colour natural for years.
          </p>
          <p className="mt-4 text-xs">Client names and locations are not published for this project.</p>
          <Button asChild className="mt-6">
            <Link href={`/custom-projects?type=${encodeURIComponent("Rock work")}`}>Discuss a similar project</Link>
          </Button>
        </Reveal>
      </section>

      {related.length ? (
        <section className="border-t border-border py-16">
          <div className="container-page">
            <h2 className="font-serif text-3xl text-forest">More {projectTypeLabels[project.type].toLowerCase()}</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={projectHref(item.slug)} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-forest">
                      <Image src={item.images[0]} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </span>
                    <span className="mt-3 block font-serif text-xl text-forest">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav aria-label="Project navigation" className="border-t border-border">
        <div className="container-page grid grid-cols-2 gap-4 py-8 text-sm">
          <Link href={projectHref(previous.slug)} className="group flex items-center gap-3 text-forest">
            <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
            <span>
              <span className="block text-xs text-muted-foreground">Previous</span>
              {previous.title}
            </span>
          </Link>
          <Link href={projectHref(next.slug)} className="group flex items-center justify-end gap-3 text-right text-forest">
            <span>
              <span className="block text-xs text-muted-foreground">Next</span>
              {next.title}
            </span>
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </nav>
    </article>
  );
}
