"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, MapPin, Pencil, Plus, Trash } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { indianStates } from "@/lib/data/india";
import { simulateLatency } from "@/lib/services/demo-api";
import { addressActions, useAddresses } from "@/lib/stores/session-store";
import type { Address } from "@/lib/types";
import { createId } from "@/lib/utils";
import { addressSchema, type AddressInput } from "@/lib/validation/schemas";
import { InputField, SelectField } from "@/components/forms/fields";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toaster";
import { AccountHeading } from "./account-shell";

export function AddressBook() {
  const addresses = useAddresses();
  const [editing, setEditing] = useState<Address | "new" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Address | null>(null);

  return (
    <>
      <AccountHeading
        title="Addresses"
        description="Saved delivery addresses (demo, stored in this browser)."
        action={
          <Button onClick={() => setEditing("new")}>
            <Plus /> Add address
          </Button>
        }
      />
      {addresses.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-forest/25 px-6 py-14 text-center">
          <MapPin className="size-7 text-botanical" />
          <p className="font-serif text-2xl text-forest">No saved addresses</p>
          <Button variant="outline" className="text-forest" onClick={() => setEditing("new")}>
            Add your first address
          </Button>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <li key={address.id} className="flex flex-col gap-3 rounded-xl bg-white p-6">
              <div className="flex items-center gap-2">
                <p className="font-serif text-xl text-forest">{address.label}</p>
                {address.isDefault ? <Badge tone="sand">Default</Badge> : null}
              </div>
              <address className="text-sm leading-relaxed text-muted-foreground not-italic">
                {address.fullName} · {address.phone}
                <br />
                {address.line1}
                {address.line2 ? `, ${address.line2}` : ""}
                <br />
                {address.city}, {address.state} {address.pincode}
              </address>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                <Button size="sm" variant="secondary" onClick={() => setEditing(address)}>
                  <Pencil /> Edit
                </Button>
                {!address.isDefault ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      addressActions.makeDefault(address.id);
                      toast("Default address updated");
                    }}
                  >
                    Set as default
                  </Button>
                ) : null}
                <Button size="sm" variant="ghost" className="text-danger" onClick={() => setConfirmDelete(address)}>
                  <Trash /> Remove
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-2xl">
          {editing ? <AddressForm address={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} /> : null}
        </DialogContent>
      </Dialog>

      <Dialog open={confirmDelete !== null} onOpenChange={(open) => !open && setConfirmDelete(null)}>
        <DialogContent className="max-w-md">
          <DialogTitle className="font-serif text-3xl text-forest">Remove address?</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted-foreground">
            “{confirmDelete?.label}” will be removed from your address book.
          </DialogDescription>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setConfirmDelete(null)}>
              Keep
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirmDelete) addressActions.remove(confirmDelete.id);
                setConfirmDelete(null);
                toast("Address removed");
              }}
            >
              Remove
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function AddressForm({ address, onDone }: { address?: Address; onDone: () => void }) {
  const id = useId();
  const { register, handleSubmit, formState } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: address ?? { isDefault: false },
  });
  const { errors, isSubmitting } = formState;

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit(async (values) => {
        await simulateLatency(500);
        addressActions.upsert({ ...values, id: address?.id ?? createId("addr"), isDefault: values.isDefault ?? false });
        toast(address ? "Address updated" : "Address added");
        onDone();
      })}
    >
      <div className="sm:col-span-2">
        <DialogTitle className="font-serif text-3xl text-forest">{address ? "Edit address" : "New address"}</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">Used to prefill checkout.</DialogDescription>
      </div>
      <InputField id={`${id}-label`} label="Label" required placeholder="Home, Office, Site…" registration={register("label")} error={errors.label?.message} />
      <InputField id={`${id}-name`} label="Full name" required autoComplete="name" registration={register("fullName")} error={errors.fullName?.message} />
      <InputField id={`${id}-phone`} label="Phone" type="tel" required autoComplete="tel" registration={register("phone")} error={errors.phone?.message} />
      <InputField id={`${id}-pin`} label="PIN code" required inputMode="numeric" maxLength={6} autoComplete="postal-code" registration={register("pincode")} error={errors.pincode?.message} />
      <InputField id={`${id}-line1`} label="Address line 1" required autoComplete="address-line1" className="sm:col-span-2" registration={register("line1")} error={errors.line1?.message} />
      <InputField id={`${id}-line2`} label="Address line 2" autoComplete="address-line2" className="sm:col-span-2" registration={register("line2")} error={errors.line2?.message} />
      <InputField id={`${id}-city`} label="City" required autoComplete="address-level2" registration={register("city")} error={errors.city?.message} />
      <SelectField id={`${id}-state`} label="State" required placeholder="Select state" options={indianStates} registration={register("state")} error={errors.state?.message} />
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" className="size-4 accent-forest" {...register("isDefault")} /> Set as default address
      </label>
      <div className="flex justify-end gap-3 sm:col-span-2">
        <Button variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="animate-spin" /> : null} Save address
        </Button>
      </div>
    </form>
  );
}
