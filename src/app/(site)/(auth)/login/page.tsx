import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-forms";
import { Skeleton } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Sign in", description: "Sign in to your KNT Creations account.", path: "/login", noIndex: true });

export default function LoginPage() {
  return (
    <AuthShell eyebrow="Welcome back" title="Sign in" description="Track orders, manage addresses and keep your wishlist in one place.">
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
