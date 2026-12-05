import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/auth-forms";
import { Skeleton } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Create an account", description: "Create a KNT Creations account.", path: "/register", noIndex: true });

export default function RegisterPage() {
  return (
    <AuthShell eyebrow="Join KNT" title="Create account" description="Save addresses, follow orders and request quotes faster.">
      <Suspense fallback={<Skeleton className="h-[520px] rounded-xl" />}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
