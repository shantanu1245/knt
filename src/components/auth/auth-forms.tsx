"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { safeRedirect } from "@/lib/safe-redirect";
import { demoAuth } from "@/lib/stores/session-store";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  type ForgotPasswordInput,
  type LoginInput,
  type RegisterInput,
  type ResetPasswordInput,
} from "@/lib/validation/schemas";
import { ConsentField, InputField } from "@/components/forms/fields";
import { FormError } from "@/components/forms/form-status";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form-controls";
import { toast } from "@/components/ui/toaster";

function PasswordField({
  id,
  label,
  registration,
  error,
  hint,
  autoComplete,
}: {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: string;
  autoComplete: "current-password" | "new-password";
}) {
  const [visible, setVisible] = useState(false);
  return (
    <Field id={id} label={label} error={error} hint={hint} required>
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error || hint ? `${id}-desc` : undefined}
          className="pr-11"
          {...registration}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:text-forest"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </Field>
  );
}

function Submit({ pending, children, pendingLabel }: { pending: boolean; children: string; pendingLabel: string }) {
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? <LoaderCircle className="animate-spin" /> : null}
      {pending ? pendingLabel : children}
    </Button>
  );
}

function DemoAuthNote() {
  return (
    <p className="rounded-lg bg-sand/40 px-4 py-3 text-[0.72rem] leading-relaxed text-charcoal/80">
      <strong>Demo sign-in.</strong> No account is created and passwords are not stored or checked. Use any email; an email
      starting with <code>fail@</code> shows the error state. Real authentication arrives with Firebase in Stage 2.
    </p>
  );
}

export function LoginForm() {
  const id = useId();
  const router = useRouter();
  const next = safeRedirect(useSearchParams().get("next"));
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });
  const { errors, isSubmitting } = formState;

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        const result = await demoAuth.signIn(values.email);
        if (!result.ok) return setError(result.error);
        toast("Signed in", { description: `Welcome back, ${result.data.name}.` });
        router.push(next);
      })}
    >
      {error ? <FormError message={error} /> : null}
      <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
      <PasswordField id={`${id}-password`} label="Password" autoComplete="current-password" registration={register("password")} error={errors.password?.message} />
      <div className="flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" className="size-4 accent-forest" {...register("remember")} /> Remember me
        </label>
        <Link href="/forgot-password" className="text-forest link-underline">
          Forgot password?
        </Link>
      </div>
      <Submit pending={isSubmitting} pendingLabel="Signing in…">
        Sign in
      </Submit>
      <DemoAuthNote />
      <p className="text-center text-sm text-muted-foreground">
        New to KNT?{" "}
        <Link href={`/register${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-forest link-underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const id = useId();
  const router = useRouter();
  const next = safeRedirect(useSearchParams().get("next"));
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });
  const { errors, isSubmitting } = formState;

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={handleSubmit(async ({ name, email, phone }) => {
        setError(null);
        const result = await demoAuth.register({ name, email, phone });
        if (!result.ok) return setError(result.error);
        toast("Account created", { description: "Demo account saved in this browser." });
        router.push(next);
      })}
    >
      {error ? <FormError message={error} /> : null}
      <InputField id={`${id}-name`} label="Full name" required autoComplete="name" registration={register("name")} error={errors.name?.message} />
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
        <InputField id={`${id}-phone`} label="Mobile" type="tel" inputMode="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
      </div>
      <PasswordField id={`${id}-password`} label="Password" autoComplete="new-password" hint="8+ characters with a letter and a number" registration={register("password")} error={errors.password?.message} />
      <PasswordField id={`${id}-confirm`} label="Confirm password" autoComplete="new-password" registration={register("confirmPassword")} error={errors.confirmPassword?.message} />
      <ConsentField id={`${id}-terms`} registration={register("terms")} error={errors.terms?.message}>
        I agree to the terms of use and privacy policy.
      </ConsentField>
      <Submit pending={isSubmitting} pendingLabel="Creating account…">
        Create account
      </Submit>
      <DemoAuthNote />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-forest link-underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const id = useId();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });
  const { errors, isSubmitting } = formState;

  if (sentTo) {
    return (
      <div role="status" className="flex flex-col gap-4">
        <p className="font-serif text-2xl text-forest">Check your inbox</p>
        <p className="text-sm text-muted-foreground">
          In the live site, a reset link would be emailed to <strong className="text-charcoal">{sentTo}</strong>. No email is
          sent in this demonstration — you can preview the next step below.
        </p>
        <Button asChild>
          <Link href="/reset-password">Preview reset password screen</Link>
        </Button>
        <Link href="/login" className="text-center text-sm text-forest link-underline">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={handleSubmit(async ({ email }) => {
        setError(null);
        const result = await demoAuth.requestPasswordReset(email);
        if (!result.ok) return setError(result.error);
        setSentTo(email);
      })}
    >
      {error ? <FormError message={error} /> : null}
      <InputField id={`${id}-email`} label="Email" type="email" required autoComplete="email" registration={register("email")} error={errors.email?.message} />
      <Submit pending={isSubmitting} pendingLabel="Sending…">
        Send reset link
      </Submit>
      <Link href="/login" className="text-center text-sm text-forest link-underline">
        Back to sign in
      </Link>
    </form>
  );
}

export function ResetPasswordForm() {
  const id = useId();
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState } = useForm<ResetPasswordInput>({ resolver: zodResolver(resetPasswordSchema) });
  const { errors, isSubmitting } = formState;

  if (done) {
    return (
      <div role="status" className="flex flex-col gap-4">
        <p className="font-serif text-2xl text-forest">Password updated</p>
        <p className="text-sm text-muted-foreground">Demonstration only — no password was changed or stored.</p>
        <Button asChild>
          <Link href="/login">Continue to sign in</Link>
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={handleSubmit(async () => {
        await demoAuth.resetPassword();
        setDone(true);
      })}
    >
      <PasswordField id={`${id}-password`} label="New password" autoComplete="new-password" hint="8+ characters with a letter and a number" registration={register("password")} error={errors.password?.message} />
      <PasswordField id={`${id}-confirm`} label="Confirm new password" autoComplete="new-password" registration={register("confirmPassword")} error={errors.confirmPassword?.message} />
      <Submit pending={isSubmitting} pendingLabel="Updating…">
        Update password
      </Submit>
    </form>
  );
}
