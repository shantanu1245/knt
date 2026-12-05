import { AccountDashboard } from "@/components/account/account-dashboard";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export default function AccountPage() {
  return <AccountDashboard />;
}
