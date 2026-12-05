import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/auth-forms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Reset password", description: "Choose a new password.", path: "/reset-password", noIndex: true });

export default function ResetPasswordPage() {
  return (
    <AuthShell eyebrow="Account help" title="Set a new password" description="Choose a strong password you haven't used before.">
      <ResetPasswordForm />
    </AuthShell>
  );
}
