"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { submitDemoForm } from "@/lib/services/demo-api";
import { cn } from "@/lib/utils";
import { newsletterSchema, type NewsletterInput } from "@/lib/validation/schemas";

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  const [status, setStatus] = useState<{ kind: "idle" } | { kind: "done" } | { kind: "error"; message: string }>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  const dark = tone === "dark";

  if (status.kind === "done") {
    return (
      <p role="status" className={cn("flex items-center gap-3 text-sm", dark ? "text-ivory" : "text-forest")}>
        <CircleCheck className="size-5 text-sand" />
        You&apos;re on the list (demo — no email was sent).
        <button type="button" className="underline underline-offset-4" onClick={() => setStatus({ kind: "idle" })}>
          Add another
        </button>
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) => {
        const result = await submitDemoForm("newsletter", values);
        if (result.ok) {
          reset();
          setStatus({ kind: "done" });
        } else setStatus({ kind: "error", message: result.error });
      })}
    >
      <label htmlFor={`${id}-email`} className={cn("text-sm", dark ? "text-ivory/80" : "text-muted-foreground")}>
        Subscribe for new collections and project stories.
      </label>
      <div
        className={cn(
          "mt-3 flex items-center gap-2 border-b pb-2 transition-colors focus-within:border-sand",
          dark ? "border-ivory/30" : "border-forest/30",
          errors.email && "border-danger",
        )}
      >
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={!!errors.email}
          aria-describedby={`${id}-error`}
          className={cn(
            "min-w-0 flex-1 bg-transparent py-2 text-lg outline-none",
            dark ? "text-ivory placeholder:text-ivory/40" : "text-forest placeholder:text-forest/40",
          )}
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Subscribe"
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-full transition",
            dark ? "bg-ivory text-forest hover:bg-sand" : "bg-forest text-ivory hover:bg-charcoal",
          )}
        >
          {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
        </button>
      </div>
      <p id={`${id}-error`} role={errors.email || status.kind === "error" ? "alert" : undefined} className="mt-2 min-h-5 text-xs text-[#e6a093]">
        {errors.email?.message ?? (status.kind === "error" ? status.message : "")}
      </p>
    </form>
  );
}
