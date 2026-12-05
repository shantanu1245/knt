"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { indianStates } from "@/lib/data/india";
import type { CheckoutInput } from "@/lib/validation/schemas";
import { InputField, SelectField } from "@/components/forms/fields";

type Prefix = "shipping" | "billing";

/** Address inputs for the checkout form (shipping or billing group). */
export function CheckoutAddressFields({
  prefix,
  register,
  errors,
  idBase,
}: {
  prefix: Prefix;
  register: UseFormRegister<CheckoutInput>;
  errors: FieldErrors<CheckoutInput>;
  idBase: string;
}) {
  const e = errors[prefix];
  const id = (name: string) => `${idBase}-${prefix}-${name}`;
  const auto = prefix === "shipping" ? "shipping" : "billing";
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <InputField id={id("name")} label="Full name" required autoComplete={`${auto} name`} registration={register(`${prefix}.fullName`)} error={e?.fullName?.message} />
      <InputField id={id("phone")} label="Phone" type="tel" inputMode="tel" required autoComplete={`${auto} tel`} registration={register(`${prefix}.phone`)} error={e?.phone?.message} />
      <InputField id={id("line1")} label="Address line 1" required autoComplete={`${auto} address-line1`} className="sm:col-span-2" registration={register(`${prefix}.line1`)} error={e?.line1?.message} />
      <InputField id={id("line2")} label="Address line 2" autoComplete={`${auto} address-line2`} hint="Optional — landmark, area" className="sm:col-span-2" registration={register(`${prefix}.line2`)} error={e?.line2?.message} />
      <InputField id={id("city")} label="City" required autoComplete={`${auto} address-level2`} registration={register(`${prefix}.city`)} error={e?.city?.message} />
      <InputField id={id("pin")} label="PIN code" required inputMode="numeric" maxLength={6} autoComplete={`${auto} postal-code`} registration={register(`${prefix}.pincode`)} error={e?.pincode?.message} />
      <SelectField id={id("state")} label="State" required placeholder="Select state" options={indianStates} className="sm:col-span-2" registration={register(`${prefix}.state`)} error={e?.state?.message} />
    </div>
  );
}
