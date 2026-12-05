import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

/** Shared layout for 404 and error screens. */
export function StatusPage({ code, title, description, actions }: { code: string; title: string; description: string; actions?: ReactNode }) {
  return (
    <section className="container-page flex min-h-[70svh] flex-col items-start justify-center gap-6 py-20">
      <p className="font-serif text-[clamp(5rem,16vw,12rem)] leading-none text-sand">{code}</p>
      <h1 className="max-w-2xl font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-forest">{title}</h1>
      <p className="max-w-lg text-muted-foreground">{description}</p>
      <div className="flex flex-wrap gap-3">
        {actions ?? (
          <>
            <Button asChild size="lg">
              <Link href="/">Back to home</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-forest">
              <Link href="/shop">Browse the shop</Link>
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
