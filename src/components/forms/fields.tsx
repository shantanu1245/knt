import type { ComponentProps, ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Field, Input, NativeSelect, Textarea } from "@/components/ui/form-controls";

interface BaseFieldProps {
  id: string;
  label: ReactNode;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  className?: string;
}

type ControlProps<T extends "input" | "textarea" | "select"> = Omit<
  ComponentProps<T>,
  "id" | "name" | "onChange" | "onBlur" | "ref" | "className"
>;

/** Field + Input wired to react-hook-form with accessible error messaging. */
export function InputField({ id, label, registration, error, hint, required, className, ...props }: BaseFieldProps & ControlProps<"input">) {
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <Input id={id} aria-invalid={!!error} aria-describedby={error || hint ? `${id}-desc` : undefined} aria-required={required} {...props} {...registration} />
    </Field>
  );
}

export function TextareaField({ id, label, registration, error, hint, required, className, ...props }: BaseFieldProps & ControlProps<"textarea">) {
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <Textarea id={id} aria-invalid={!!error} aria-describedby={error || hint ? `${id}-desc` : undefined} aria-required={required} {...props} {...registration} />
    </Field>
  );
}

export function SelectField({
  id,
  label,
  registration,
  error,
  hint,
  required,
  className,
  options,
  placeholder,
  ...props
}: BaseFieldProps & ControlProps<"select"> & { options: readonly (string | { value: string; label: string })[]; placeholder?: string }) {
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required} className={className}>
      <NativeSelect id={id} aria-invalid={!!error} aria-describedby={error || hint ? `${id}-desc` : undefined} aria-required={required} {...props} {...registration}>
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const text = typeof option === "string" ? option : option.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </NativeSelect>
    </Field>
  );
}

/** Native checkbox styled to the brand, for consent/terms fields. */
export function ConsentField({ id, registration, error, children }: { id: string; registration: UseFormRegisterReturn; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-charcoal/80">
        <input
          id={id}
          type="checkbox"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-desc` : undefined}
          className="mt-0.5 size-4.5 shrink-0 cursor-pointer accent-forest"
          {...registration}
        />
        <span>{children}</span>
      </label>
      {error ? (
        <p id={`${id}-desc`} role="alert" className="mt-1 text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
