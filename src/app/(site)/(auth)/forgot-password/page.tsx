import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/auth-forms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Forgot password", description: "Reset your KNT Creations password.", path: "/forgot-password", noIndex: true });

export default function ForgotPasswordPage() {
  return (
    <AuthShell eyebrow="Account help" title="Forgot password?" description="Enter the email you registered with and we'll send a reset link.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
