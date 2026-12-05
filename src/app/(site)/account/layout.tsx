import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export const metadata: Metadata = { title: "My account", robots: { index: false, follow: false } };

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}
