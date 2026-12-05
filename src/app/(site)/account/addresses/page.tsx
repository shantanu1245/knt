import { AddressBook } from "@/components/account/address-book";

/** Gated on the client-side demo session, so navigation intentionally waits for it. */
export const instant = false;

export default function AddressesPage() {
  return <AddressBook />;
}
