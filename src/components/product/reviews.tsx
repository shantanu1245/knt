"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Star } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { simulateLatency } from "@/lib/services/demo-api";
import { addReview, useAllReviews } from "@/lib/stores/reviews-store";
import { cn, createId, formatDate } from "@/lib/utils";
import { reviewSchema, type ReviewInput } from "@/lib/validation/schemas";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/form-controls";
import { toast } from "@/components/ui/toaster";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-bronze", className)} aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={cn("size-4", i < Math.round(value) ? "fill-current" : "opacity-30")} aria-hidden />
      ))}
    </span>
  );
}

export function ProductReviews({ productId, productName }: { productId: string; productName: string }) {
  const all = useAllReviews();
  const reviews = useMemo(() => all.filter((r) => r.productId === productId), [all, productId]);
  const [writing, setWriting] = useState(false);
  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  return (
    <section aria-labelledby="reviews-heading" className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
      <div>
        <h2 id="reviews-heading" className="font-serif text-4xl text-forest">
          Reviews
        </h2>
        {reviews.length ? (
          <div className="mt-4 flex items-center gap-3">
            <span className="font-serif text-5xl text-forest">{average.toFixed(1)}</span>
            <div>
              <Stars value={average} />
              <p className="text-xs text-muted-foreground">
                {reviews.length} review{reviews.length > 1 ? "s" : ""} (this browser)
              </p>
            </div>
          </div>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Verified customer reviews will be connected with real orders in Stage 2. Reviews written here are stored in your
          browser only.
        </p>
        {!writing ? (
          <Button variant="outline" className="mt-6 text-forest" onClick={() => setWriting(true)}>
            Write a review
          </Button>
        ) : null}
      </div>

      <div>
        {writing ? <ReviewForm productId={productId} productName={productName} onDone={() => setWriting(false)} /> : null}
        {reviews.length === 0 && !writing ? (
          <div className="rounded-xl border border-dashed border-forest/20 px-6 py-12 text-center">
            <p className="font-serif text-2xl text-forest">No reviews yet</p>
            <p className="mt-2 text-sm text-muted-foreground">Be the first to share your thoughts on {productName}.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {reviews.map((review) => (
              <li key={review.id} className="py-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Stars value={review.rating} />
                  <p className="font-semibold text-charcoal">{review.title}</p>
                </div>
                <p className="mt-2 leading-relaxed text-charcoal/80">{review.body}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {review.author} · {formatDate(review.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function ReviewForm({ productId, productName, onDone }: { productId: string; productName: string; onDone: () => void }) {
  const id = useId();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReviewInput>({ resolver: zodResolver(reviewSchema), defaultValues: { rating: 0 } });

  return (
    <form
      noValidate
      className="mb-8 grid gap-4 rounded-xl bg-white p-6"
      onSubmit={handleSubmit(async (values) => {
        await simulateLatency(500);
        addReview({ ...values, id: createId("rev"), productId, createdAt: new Date().toISOString() });
        toast("Review added", { description: `Thanks for reviewing ${productName} (saved in this browser).` });
        onDone();
      })}
    >
      <fieldset>
        <legend className="text-[0.8rem] font-semibold tracking-wide">
          Your rating <span className="text-bronze">*</span>
        </legend>
        <Controller
          control={control}
          name="rating"
          render={({ field }) => (
            <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={field.value === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => field.onChange(n)}
                  className="rounded p-0.5 text-bronze transition hover:scale-110"
                >
                  <Star className={cn("size-7", n <= field.value ? "fill-current" : "opacity-30")} />
                </button>
              ))}
            </div>
          )}
        />
        {errors.rating ? (
          <p role="alert" className="mt-1 text-xs text-danger">
            {errors.rating.message}
          </p>
        ) : null}
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${id}-author`} label="Name" required error={errors.author?.message}>
          <Input id={`${id}-author`} aria-invalid={!!errors.author} aria-describedby={`${id}-author-desc`} {...register("author")} />
        </Field>
        <Field id={`${id}-title`} label="Title" required error={errors.title?.message}>
          <Input id={`${id}-title`} aria-invalid={!!errors.title} aria-describedby={`${id}-title-desc`} {...register("title")} />
        </Field>
      </div>
      <Field id={`${id}-body`} label="Review" required error={errors.body?.message}>
        <Textarea id={`${id}-body`} aria-invalid={!!errors.body} aria-describedby={`${id}-body-desc`} {...register("body")} />
      </Field>
      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="animate-spin" /> : null} Submit review
        </Button>
        <Button variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
