"use client";

import { Expand } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { projectTypeLabels } from "@/lib/data/projects";
import { projectHref } from "@/lib/navigation";
import type { Project, ProjectType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Lightbox, type LightboxImage } from "@/components/media/lightbox";

function isProjectType(value: string | null): value is ProjectType {
  return value !== null && value in projectTypeLabels;
}

/** Filterable masonry portfolio with animated re-layout and a lightbox. */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const rawType = searchParams.get("type");
  const active: ProjectType | "all" = isProjectType(rawType) ? rawType : "all";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const types = useMemo(
    () => (Object.keys(projectTypeLabels) as ProjectType[]).filter((type) => projects.some((p) => p.type === type)),
    [projects],
  );
  const visible = useMemo(() => (active === "all" ? projects : projects.filter((p) => p.type === active)), [projects, active]);
  const lightboxImages: LightboxImage[] = visible.map((p) => ({ src: p.images[0], alt: p.title, caption: p.title }));

  const select = (type: ProjectType | "all") => {
    const params = new URLSearchParams(searchParams.toString());
    if (type === "all") params.delete("type");
    else params.set("type", type);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div>
      <div role="toolbar" aria-label="Filter projects" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["all", ...types] as const).map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={active === type}
            onClick={() => select(type)}
            className="relative shrink-0 rounded-full border border-forest/20 px-4 py-2 text-sm text-forest transition hover:border-forest aria-pressed:text-ivory"
          >
            {active === type ? (
              <motion.span layoutId="project-filter" className="absolute inset-0 -z-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            ) : null}
            <span className="relative">{type === "all" ? "All work" : projectTypeLabels[type]}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {visible.length} project{visible.length === 1 ? "" : "s"}
      </p>

      <motion.ul layout className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="break-inside-avoid"
            >
              <article className="group relative overflow-hidden rounded-xl bg-forest">
                <div className={cn("relative", index % 3 === 0 ? "aspect-[4/5]" : index % 3 === 1 ? "aspect-[4/3]" : "aspect-square")}>
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                </div>
                <div className="absolute inset-x-5 bottom-5 text-ivory">
                  <p className="eyebrow text-[0.62rem] text-sand">{projectTypeLabels[project.type]}</p>
                  <h2 className="mt-1 font-serif text-2xl leading-tight">
                    <Link href={projectHref(project.slug)} className="after:absolute after:inset-0">
                      {project.title}
                    </Link>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View ${project.title} full screen`}
                  className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-ivory/90 text-forest opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100 max-lg:opacity-100"
                >
                  <Expand className="size-4" />
                </button>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox images={lightboxImages} index={lightboxIndex} onIndexChange={setLightboxIndex} />
    </div>
  );
}
