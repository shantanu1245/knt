"use client";

import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

function Overlay({ className }: { className?: string }) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        "fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-[2px] data-[state=open]:animate-[overlay-in_0.35s_ease-out]",
        className,
      )}
    />
  );
}

function CloseButton({ className }: { className?: string }) {
  return (
    <DialogPrimitive.Close
      className={cn(
        "absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-charcoal shadow-sm transition hover:bg-forest hover:text-ivory",
        className,
      )}
    >
      <X className="size-4" />
      <span className="sr-only">Close</span>
    </DialogPrimitive.Close>
  );
}

interface DialogContentProps extends ComponentProps<typeof DialogPrimitive.Content> {
  hideClose?: boolean;
}

export function DialogContent({ className, children, hideClose, ...props }: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <Overlay />
      <DialogPrimitive.Content
        className={cn(
          "fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-ivory p-6 shadow-2xl data-[state=open]:animate-[dialog-in_0.45s_var(--ease-out-expo)] sm:p-8",
          className,
        )}
        {...props}
      >
        {children}
        {hideClose ? null : <CloseButton />}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

type SheetSide = "right" | "left" | "top";

const sheetSide: Record<SheetSide, string> = {
  right:
    "inset-y-0 right-0 h-dvh w-full max-w-md data-[state=open]:animate-[sheet-in-right_0.55s_var(--ease-out-expo)]",
  left: "inset-y-0 left-0 h-dvh w-full max-w-sm data-[state=open]:animate-[sheet-in-left_0.55s_var(--ease-out-expo)]",
  top: "inset-x-0 top-0 max-h-dvh w-full data-[state=open]:animate-[sheet-in-top_0.55s_var(--ease-out-expo)]",
};

interface SheetContentProps extends Omit<ComponentProps<typeof DialogPrimitive.Content>, "title"> {
  side?: SheetSide;
  title: ReactNode;
  description?: ReactNode;
  hideHeader?: boolean;
}

/** Drawer built on Radix Dialog: focus trap, Esc to close, scroll lock. */
export function SheetContent({
  side = "right",
  className,
  children,
  title,
  description,
  hideHeader,
  ...props
}: SheetContentProps) {
  return (
    <DialogPrimitive.Portal>
      <Overlay />
      <DialogPrimitive.Content
        className={cn("fixed z-50 flex flex-col bg-ivory shadow-2xl outline-none", sheetSide[side], className)}
        {...props}
      >
        {hideHeader ? (
          <>
            <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
            {description ? <DialogPrimitive.Description className="sr-only">{description}</DialogPrimitive.Description> : null}
          </>
        ) : (
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
            <div>
              <DialogPrimitive.Title className="font-serif text-2xl text-forest">{title}</DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description className="mt-1 text-xs text-muted-foreground">
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close className="grid size-10 place-items-center rounded-full transition hover:bg-forest hover:text-ivory">
              <X className="size-5" />
              <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
          </div>
        )}
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
