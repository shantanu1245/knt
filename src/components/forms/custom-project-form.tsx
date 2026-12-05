"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { submitDemoForm } from "@/lib/services/demo-api";
import {
  budgetRanges,
  customProjectSchema,
  projectTypes,
  timelines,
  type CustomProjectInput,
} from "@/lib/validation/schemas";
import { Button } from "@/components/ui/button";
import { ConsentField, InputField, SelectField, TextareaField } from "./fields";
import { DemoFormHint, FormError, FormSuccess } from "./form-status";

/** Map a loose `?type=` value (e.g. a category name) to a known project type. */
function matchProjectType(value: string | null): CustomProjectInput["projectType"] | undefined {
  if (!value) return undefined;
  const needle = value.toLowerCase();
  return projectTypes.find((type) => {
    const key = type.toLowerCase().split(" ")[0];
    return needle.includes(key) || type.toLowerCase().includes(needle);
  });
}

export function CustomProjectForm() {
  const id = useId();
  const searchParams = useSearchParams();
  const [result, setResult] = useState<{ reference: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CustomProjectInput>({
    resolver: zodResolver(customProjectSchema),
    defaultValues: { projectType: matchProjectType(searchParams.get("type")) },
  });

  if (result) {
    return (
      <FormSuccess
        title="Brief received"
        reference={result.reference}
        action={
          <Button
            variant="outline"
            className="text-forest"
            onClick={() => {
              reset();
              setResult(null);
            }}
          >
            Submit another brief
          </Button>
        }
      >
        Thank you for sharing your project. In the live site, the KNT design studio would review your brief and get in touch to
        discuss the site, design and quotation.
      </FormSuccess>
    );
  }

  return (
    <form
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        const response = await submitDemoForm("custom-projects", values);
        if (response.ok) setResult(response.data);
        else setError(response.error);
      })}
      className="flex flex-col gap-8 rounded-2xl bg-white p-6 sm:p-10"
    >
      <div>
        <p className="eyebrow text-bronze">Project brief</p>
        <h2 id={`${id}-title`} className="mt-2 font-serif text-4xl text-forest">
          Tell us about your space
        </h2>
      </div>
      {error ? <FormError message={error} /> : null}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="eyebrow mb-4 text-charcoal">1 · About you</legend>
        <InputField id={`${id}-name`} label="Full name" required autoComplete="name" registration={register("name")} error={errors.name?.message} />
        <InputField id={`${id}-company`} label="Company / organisation" autoComplete="organization" registration={register("company")} error={errors.company?.message} hint="Optional" />
        <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
        <InputField id={`${id}-phone`} label="Mobile" type="tel" inputMode="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="eyebrow mb-4 text-charcoal">2 · The project</legend>
        <SelectField id={`${id}-type`} label="Project type" required placeholder="Select a type" options={projectTypes} registration={register("projectType")} error={errors.projectType?.message} />
        <InputField id={`${id}-location`} label="Site location" required placeholder="City, state" registration={register("location")} error={errors.location?.message} />
        <InputField id={`${id}-area`} label="Approximate site area" placeholder="e.g. 1,200 sq ft" registration={register("siteArea")} error={errors.siteArea?.message} hint="Optional" />
        <SelectField id={`${id}-budget`} label="Budget range" required placeholder="Select a range" options={budgetRanges} registration={register("budget")} error={errors.budget?.message} />
        <SelectField id={`${id}-timeline`} label="Timeline" required placeholder="Select a timeline" options={timelines} registration={register("timeline")} error={errors.timeline?.message} className="sm:col-span-2" />
        <TextareaField
          id={`${id}-description`}
          label="Describe your vision"
          required
          rows={5}
          placeholder="What would you like to create? Mention themes, materials, dimensions or references."
          registration={register("description")}
          error={errors.description?.message}
          className="sm:col-span-2"
        />
      </fieldset>

      <div className="rounded-lg border border-dashed border-forest/25 px-4 py-3 text-xs text-muted-foreground">
        Reference images and drawings can be shared over email after our team responds. File uploads will be enabled once
        secure storage is connected (Stage 2).
      </div>

      <ConsentField id={`${id}-consent`} registration={register("consent")} error={errors.consent?.message}>
        I agree that KNT Creations may contact me about this enquiry.
      </ConsentField>
      <DemoFormHint />
      <Button type="submit" size="lg" disabled={isSubmitting} className="self-start">
        {isSubmitting ? <LoaderCircle className="animate-spin" /> : <Send />}
        {isSubmitting ? "Sending brief…" : "Send project brief"}
      </Button>
    </form>
  );
}
