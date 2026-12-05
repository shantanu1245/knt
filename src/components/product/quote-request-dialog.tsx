"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { submitDemoForm } from "@/lib/services/demo-api";
import { quoteRequestSchema, type QuoteRequestInput } from "@/lib/validation/schemas";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Field, Input, Textarea } from "@/components/ui/form-controls";
import { DemoFormHint, FormError, FormSuccess } from "@/components/forms/form-status";

interface QuoteRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productName: string;
  detail?: string;
}

export function QuoteRequestDialog({ open, onOpenChange, productName, detail }: QuoteRequestDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        {open ? <QuoteForm productName={productName} detail={detail} onDone={() => onOpenChange(false)} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function QuoteForm({ productName, detail, onDone }: { productName: string; detail?: string; onDone: () => void }) {
  const id = useId();
  const [result, setResult] = useState<{ reference: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteRequestInput>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: { quantity: 1 },
  });

  if (result) {
    return (
      <FormSuccess
        title="Quote requested"
        reference={result.reference}
        className="bg-transparent px-0"
        action={
          <Button variant="secondary" onClick={onDone}>
            Close
          </Button>
        }
      >
        Thank you. In the live site, our design studio would respond with pricing for <strong>{productName}</strong>.
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        const response = await submitDemoForm("quotes", { ...values, product: productName, detail });
        if (response.ok) setResult(response.data);
        else setError(response.error);
      })}
      className="flex flex-col gap-5"
    >
      <div>
        <p className="eyebrow text-bronze">Request a quote</p>
        <DialogTitle className="mt-2 font-serif text-3xl text-forest">{productName}</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          {detail ? `${detail}. ` : ""}Tell us quantities and any customisation (size, colour, finish).
        </DialogDescription>
      </div>
      {error ? <FormError message={error} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Full name" required error={errors.name?.message}>
          <Input id={`${id}-name`} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={`${id}-name-desc`} {...register("name")} />
        </Field>
        <Field id={`${id}-phone`} label="Mobile" required error={errors.phone?.message}>
          <Input id={`${id}-phone`} type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} aria-describedby={`${id}-phone-desc`} {...register("phone")} />
        </Field>
        <Field id={`${id}-email`} label="Email" required error={errors.email?.message}>
          <Input id={`${id}-email`} type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={`${id}-email-desc`} {...register("email")} />
        </Field>
        <Field id={`${id}-qty`} label="Quantity" required error={errors.quantity?.message}>
          <Input id={`${id}-qty`} type="number" min={1} inputMode="numeric" aria-invalid={!!errors.quantity} aria-describedby={`${id}-qty-desc`} {...register("quantity", { valueAsNumber: true })} />
        </Field>
      </div>
      <Field id={`${id}-custom`} label="Customisation notes" error={errors.customisation?.message} hint="Optional — dimensions, colour, site details">
        <Textarea id={`${id}-custom`} rows={3} aria-describedby={`${id}-custom-desc`} {...register("customisation")} />
      </Field>
      <DemoFormHint />
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <LoaderCircle className="animate-spin" /> : null}
        {isSubmitting ? "Sending…" : "Send quote request"}
      </Button>
    </form>
  );
}
