"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useId } from "react";
import { useForm } from "react-hook-form";
import { simulateLatency } from "@/lib/services/demo-api";
import { requestStatusChange, returnRequestsStore } from "@/lib/stores/orders-store";
import type { Order } from "@/lib/types";
import { createId } from "@/lib/utils";
import { returnRequestSchema, type ReturnRequestInput } from "@/lib/validation/schemas";
import { SelectField, TextareaField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";

const reasons = ["Damaged in transit", "Wrong item received", "Changed my mind", "Ordered by mistake", "Other"] as const;
const typeLabels: Record<ReturnRequestInput["type"], string> = {
  cancellation: "Cancel order",
  return: "Return items",
  refund: "Refund request",
};

/** Cancellation / return / refund request for one or more eligible orders. */
export function ReturnRequestForm({
  orders,
  defaultOrderId,
  defaultType = "return",
  onDone,
}: {
  orders: Order[];
  defaultOrderId?: string;
  defaultType?: ReturnRequestInput["type"];
  onDone?: () => void;
}) {
  const id = useId();
  const { register, handleSubmit, reset, formState } = useForm<ReturnRequestInput>({
    resolver: zodResolver(returnRequestSchema),
    defaultValues: { orderId: defaultOrderId ?? "", type: defaultType },
  });
  const { errors, isSubmitting } = formState;

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={handleSubmit(async (values) => {
        await simulateLatency(800);
        const order = orders.find((o) => o.id === values.orderId);
        const requestId = createId("RR");
        returnRequestsStore.set((list) => [{ ...values, id: requestId, createdAt: new Date().toISOString() }, ...list]);
        if (order) {
          requestStatusChange(
            order,
            values.type === "cancellation" ? "cancelled" : "return-requested",
            values.type === "cancellation" ? "Cancelled at customer request (demo)" : "Return requested (demo)",
          );
        }
        toast("Request submitted", { description: `${requestId} · saved in this browser (demo).` });
        reset({ orderId: "", type: defaultType, details: "" });
        onDone?.();
      })}
    >
      <SelectField
        id={`${id}-order`}
        label="Order"
        required
        placeholder="Choose an order"
        options={orders.map((o) => ({ value: o.id, label: `${o.id} · ${o.lines[0]?.name ?? ""}` }))}
        registration={register("orderId")}
        error={errors.orderId?.message}
      />
      <SelectField
        id={`${id}-type`}
        label="Request type"
        required
        options={(Object.keys(typeLabels) as ReturnRequestInput["type"][]).map((value) => ({ value, label: typeLabels[value] }))}
        registration={register("type")}
        error={errors.type?.message}
      />
      <SelectField id={`${id}-reason`} label="Reason" required placeholder="Choose a reason" options={reasons} registration={register("reason")} error={errors.reason?.message} />
      <TextareaField id={`${id}-details`} label="Details" required rows={4} registration={register("details")} error={errors.details?.message} hint="Photos of any damage can be emailed once our team responds." />
      <p className="text-[0.7rem] text-muted-foreground">Demonstration only — requests are stored in this browser and not sent to KNT Creations.</p>
      <Button type="submit" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? <LoaderCircle className="animate-spin" /> : null} Submit request
      </Button>
    </form>
  );
}
