"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { submitDemoForm } from "@/lib/services/demo-api";
import {
  contactSchema,
  enquiryTypes,
  productEnquirySchema,
  type ContactInput,
  type ProductEnquiryInput,
} from "@/lib/validation/schemas";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/primitives";
import { ConsentField, InputField, SelectField, TextareaField } from "./fields";
import { DemoFormHint, FormError, FormSuccess } from "./form-status";

const enquiryLabels: Record<(typeof enquiryTypes)[number], string> = {
  general: "General enquiry",
  product: "Product information",
  bulk: "Bulk / project order",
  dealer: "Dealership & distribution",
  careers: "Careers",
};

function SubmitButton({ pending, label }: { pending: boolean; label: string }) {
  return (
    <Button type="submit" size="lg" disabled={pending} className="self-start">
      {pending ? <LoaderCircle className="animate-spin" /> : <Send />}
      {pending ? "Sending…" : label}
    </Button>
  );
}

function BusinessEnquiryForm() {
  const id = useId();
  const [result, setResult] = useState<{ reference: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { type: "general" },
  });
  const { errors, isSubmitting } = formState;

  if (result) {
    return (
      <FormSuccess
        title="Message received"
        reference={result.reference}
        action={
          <Button variant="outline" className="text-forest" onClick={() => { reset(); setResult(null); }}>
            Send another message
          </Button>
        }
      >
        Thank you for writing to KNT Creations. In the live site our team would reply to your email shortly.
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        const response = await submitDemoForm("enquiries", { ...values, form: "business" });
        if (response.ok) setResult(response.data);
        else setError(response.error);
      })}
    >
      {error ? <div className="sm:col-span-2"><FormError message={error} /></div> : null}
      <InputField id={`${id}-name`} label="Full name" required autoComplete="name" registration={register("name")} error={errors.name?.message} />
      <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
      <InputField id={`${id}-phone`} label="Mobile" type="tel" inputMode="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
      <SelectField
        id={`${id}-type`}
        label="Enquiry type"
        required
        options={enquiryTypes.map((value) => ({ value, label: enquiryLabels[value] }))}
        registration={register("type")}
        error={errors.type?.message}
      />
      <InputField id={`${id}-subject`} label="Subject" required className="sm:col-span-2" registration={register("subject")} error={errors.subject?.message} />
      <TextareaField id={`${id}-message`} label="Message" required rows={5} className="sm:col-span-2" registration={register("message")} error={errors.message?.message} />
      <div className="flex flex-col gap-4 sm:col-span-2">
        <ConsentField id={`${id}-consent`} registration={register("consent")} error={errors.consent?.message}>
          I agree that KNT Creations may contact me about this enquiry.
        </ConsentField>
        <DemoFormHint />
        <SubmitButton pending={isSubmitting} label="Send message" />
      </div>
    </form>
  );
}

function ProductEnquiryForm({ defaultProduct }: { defaultProduct?: string }) {
  const id = useId();
  const [result, setResult] = useState<{ reference: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState } = useForm<ProductEnquiryInput>({
    resolver: zodResolver(productEnquirySchema),
    defaultValues: { quantity: 1, product: defaultProduct ?? "" },
  });
  const { errors, isSubmitting } = formState;

  if (result) {
    return (
      <FormSuccess
        title="Product enquiry received"
        reference={result.reference}
        action={
          <Button variant="outline" className="text-forest" onClick={() => { reset(); setResult(null); }}>
            Enquire about another product
          </Button>
        }
      >
        In the live site our sales team would respond with availability, pricing and delivery details.
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        const response = await submitDemoForm("enquiries", { ...values, form: "product" });
        if (response.ok) setResult(response.data);
        else setError(response.error);
      })}
    >
      {error ? <div className="sm:col-span-2"><FormError message={error} /></div> : null}
      <InputField id={`${id}-product`} label="Product or collection" required placeholder="e.g. Belleza planter, Buddha statue" className="sm:col-span-2" registration={register("product")} error={errors.product?.message} />
      <InputField id={`${id}-qty`} label="Quantity" type="number" min={1} inputMode="numeric" required registration={register("quantity", { valueAsNumber: true })} error={errors.quantity?.message} />
      <InputField id={`${id}-city`} label="Delivery city" required autoComplete="address-level2" registration={register("city")} error={errors.city?.message} />
      <InputField id={`${id}-name`} label="Full name" required autoComplete="name" registration={register("name")} error={errors.name?.message} />
      <InputField id={`${id}-phone`} label="Mobile" type="tel" inputMode="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
      <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" className="sm:col-span-2" registration={register("email")} error={errors.email?.message} />
      <TextareaField id={`${id}-message`} label="Notes" rows={4} hint="Optional — size, colour, finish or site details" className="sm:col-span-2" registration={register("message")} error={errors.message?.message} />
      <div className="flex flex-col gap-4 sm:col-span-2">
        <DemoFormHint />
        <SubmitButton pending={isSubmitting} label="Send product enquiry" />
      </div>
    </form>
  );
}

/** Tabbed business / product enquiry forms. `?form=product&product=` preselects. */
export function ContactForms() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("form") === "product" ? "product" : "business";
  const product = searchParams.get("product") ?? undefined;

  return (
    <Tabs defaultValue={initialTab} className="rounded-2xl bg-white p-6 sm:p-10">
      <TabsList aria-label="Enquiry form">
        <TabsTrigger value="business">Business enquiry</TabsTrigger>
        <TabsTrigger value="product">Product enquiry</TabsTrigger>
      </TabsList>
      <TabsContent value="business" className="mt-8">
        <BusinessEnquiryForm />
      </TabsContent>
      <TabsContent value="product" className="mt-8">
        <ProductEnquiryForm defaultProduct={product} />
      </TabsContent>
    </Tabs>
  );
}
