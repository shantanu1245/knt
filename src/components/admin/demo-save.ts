import { toast } from "@/components/ui/toaster";

/** Feedback for admin actions in the Stage 1 preview: validated, never persisted. */
export function notSaved(action: string) {
  toast(action, { description: "Preview only — not saved. Firestore persistence arrives in Stage 2." });
}
