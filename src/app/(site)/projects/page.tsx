import Link from "next/link";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/badge";
import { projects } from "@/lib/data/projects";
import { editorialImages } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects & Gallery",
  description:
    "Rock work, waterfalls, theming, climbing walls and garden installations designed and built by KNT Creations from our Pune studio.",
  path: "/projects",
  image: editorialImages.themeRockWork,
});

function GallerySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading projects" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className="aspect-[4/5] rounded-xl" />
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & gallery"
        title="Spaces we have shaped."
        image={editorialImages.themeRockWork}
        imageAlt="Themed rock work by KNT Creations"
        description={<p>From terrace gardens and zoo enclosures to walk-through volcanoes — a selection of work from the KNT studio.</p>}
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <section className="container-page py-14 lg:py-20">
        <Suspense fallback={<GallerySkeleton />}>
          <ProjectGallery projects={projects} />
        </Suspense>
      </section>
      <section className="bg-forest py-20 text-ivory">
        <div className="container-page flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-sand">Have a site in mind?</p>
            <p className="mt-3 max-w-xl font-serif text-4xl leading-tight">Let&apos;s design your next landscape feature together.</p>
          </div>
          <Button asChild variant="bronze" size="lg">
            <Link href="/custom-projects">Start a custom project</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
