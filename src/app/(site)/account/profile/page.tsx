import { ProfileForm } from "@/components/account/profile-form";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export default function ProfilePage() {
  return <ProfileForm />;
}
