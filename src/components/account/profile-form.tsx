"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { simulateLatency } from "@/lib/services/demo-api";
import { demoAuth, useDemoUser } from "@/lib/stores/session-store";
import { profileSchema, type ProfileInput } from "@/lib/validation/schemas";
import { InputField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";
import { AccountHeading } from "./account-shell";

export function ProfileForm() {
  const id = useId();
  const user = useDemoUser();
  const { register, handleSubmit, formState, reset } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    values: user ? { name: user.name, email: user.email, phone: user.phone } : undefined,
  });
  const { errors, isSubmitting, isDirty } = formState;

  return (
    <>
      <AccountHeading title="Profile" description="Your details are kept in this browser for the demo." />
      <form
        noValidate
        className="grid max-w-2xl gap-5 rounded-xl bg-white p-6 sm:grid-cols-2 sm:p-8"
        onSubmit={handleSubmit(async (values) => {
          await simulateLatency(600);
          demoAuth.updateProfile(values);
          reset(values);
          toast("Profile updated", { description: "Saved in this browser (demo)." });
        })}
      >
        <InputField id={`${id}-name`} label="Full name" required autoComplete="name" className="sm:col-span-2" registration={register("name")} error={errors.name?.message} />
        <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
        <InputField id={`${id}-phone`} label="Mobile" type="tel" inputMode="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            {isSubmitting ? <LoaderCircle className="animate-spin" /> : null} Save changes
          </Button>
          <Link href="/reset-password" className="text-sm text-forest link-underline">
            Change password
          </Link>
        </div>
      </form>
    </>
  );
}
