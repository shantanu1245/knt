"use client";

import { CircleCheck, CircleExclamationPoint } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FormSuccess({
  title,
  children,
  reference,
  action,
  className,
}: {
  title: string;
  children?: ReactNode;
  reference?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn("flex flex-col items-center gap-4 rounded-xl bg-white px-6 py-10 text-center", className)}
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
        className="grid size-16 place-items-center rounded-full bg-success/10 text-success"
      >
        <CircleCheck className="size-8" />
      </motion.span>
      <h3 className="font-serif text-3xl text-forest">{title}</h3>
      {children ? <div className="max-w-md text-sm leading-relaxed text-muted-foreground">{children}</div> : null}
      {reference ? (
        <p className="rounded-full bg-muted px-4 py-1.5 font-mono text-xs text-charcoal">Demo reference: {reference}</p>
      ) : null}
      <p className="max-w-sm text-[0.7rem] text-muted-foreground">
        Frontend demonstration — this submission was kept in your browser only and has not been sent to KNT Creations.
      </p>
      {action}
    </motion.div>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-lg border border-danger/25 bg-danger/5 px-4 py-3 text-sm text-danger">
      <CircleExclamationPoint className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function DemoFormHint() {
  return (
    <p className="text-[0.7rem] text-muted-foreground">
      Demo tip: use an email starting with <code className="rounded bg-muted px-1">fail@</code> to preview the error state.
    </p>
  );
}
