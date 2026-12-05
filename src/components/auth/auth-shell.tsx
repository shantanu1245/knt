import Image from "next/image";
import type { ReactNode } from "react";
import { editorialImages } from "@/lib/media";

/** Split-screen frame shared by the sign-in, register and password screens. */
export function AuthShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <div className="grid min-h-[calc(100svh-8rem)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-forest lg:block">
        <Image src={editorialImages.heroPlanter} alt="" fill sizes="50vw" className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
        <p className="absolute right-12 bottom-12 left-12 font-serif text-5xl leading-tight text-ivory">Nature meets design.</p>
      </div>
      <div className="flex items-center justify-center px-5 py-14 sm:px-10">
        <div className="w-full max-w-md">
          <p className="eyebrow text-bronze">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-5xl leading-none text-forest">{title}</h1>
          <p className="mt-3 mb-8 text-sm text-muted-foreground">{description}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
