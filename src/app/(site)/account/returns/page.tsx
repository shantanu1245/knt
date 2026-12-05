import { ReturnsCenter } from "@/components/account/returns-center";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export default function ReturnsPage() {
  return <ReturnsCenter />;
}
