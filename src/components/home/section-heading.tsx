import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, TextReveal } from "@/components/motion/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, description, action, tone = "dark", align = "left", className, as = "h2" }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <Reveal>
          <p className={cn("eyebrow", tone === "light" ? "text-sand" : "text-bronze")}>{eyebrow}</p>
        </Reveal>
        <TextReveal
          as={as}
          text={title}
          className={cn(
            "mt-4 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]",
            tone === "light" ? "text-ivory" : "text-forest",
          )}
        />
        {description ? (
          <Reveal delay={0.15}>
            <p className={cn("mt-5 text-base leading-relaxed", tone === "light" ? "text-ivory/75" : "text-muted-foreground")}>
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
      {action ? <Reveal delay={0.2}>{action}</Reveal> : null}
    </div>
  );
}
