"use client";

import { simulateLatency, type DemoResult } from "@/lib/services/demo-api";
import type { Address } from "@/lib/types";
import { createPersistentStore, isArrayOf, isRecord } from "./create-persistent-store";

/**
 * DEMO SESSION — not authentication.
 *
 * Stage 1 only simulates sign-in so the account screens can be reviewed.
 * No password is stored or checked. Stage 2 replaces this module with
 * Firebase Authentication + server-verified session cookies.
 */
export interface DemoUser {
  name: string;
  email: string;
  phone: string;
}

function isDemoUser(value: unknown): value is DemoUser | null {
  return value === null || (isRecord(value) && typeof value.name === "string" && typeof value.email === "string");
}

export const sessionStore = createPersistentStore<DemoUser | null>("knt-demo-session", null, isDemoUser);

export function useDemoUser(): DemoUser | null {
  return sessionStore.useStore((user) => user);
}

function nameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "Guest";
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

export const demoAuth = {
  async signIn(email: string): Promise<DemoResult<DemoUser>> {
    await simulateLatency();
    if (email.startsWith("fail@")) return { ok: false, error: "Those details don't match our records. (Demo error state)" };
    const user: DemoUser = { name: nameFromEmail(email) || "Guest", email, phone: "" };
    sessionStore.set(user);
    return { ok: true, data: user };
  },
  async register(user: DemoUser): Promise<DemoResult<DemoUser>> {
    await simulateLatency();
    if (user.email.startsWith("fail@")) return { ok: false, error: "An account with this email already exists. (Demo error state)" };
    sessionStore.set(user);
    return { ok: true, data: user };
  },
  async requestPasswordReset(email: string): Promise<DemoResult<null>> {
    await simulateLatency();
    if (email.startsWith("fail@")) return { ok: false, error: "We couldn't send the email right now. (Demo error state)" };
    return { ok: true, data: null };
  },
  async resetPassword(): Promise<DemoResult<null>> {
    await simulateLatency();
    return { ok: true, data: null };
  },
  updateProfile(user: DemoUser) {
    sessionStore.set(user);
  },
  signOut() {
    sessionStore.set(null);
  },
};

/* Address book (demo) -------------------------------------------------- */

function isAddress(value: unknown): value is Address {
  return isRecord(value) && typeof value.id === "string" && typeof value.line1 === "string";
}

const seedAddresses: Address[] = [
  {
    id: "addr-demo-1",
    label: "Home",
    fullName: "Demo Customer",
    phone: "+91 90000 00000",
    line1: "Sample Residency, Flat 12",
    line2: "Example Road",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
    isDefault: true,
  },
];

export const addressStore = createPersistentStore<Address[]>("knt-demo-addresses", seedAddresses, isArrayOf(isAddress));

export function useAddresses(): Address[] {
  return addressStore.useStore((list) => list);
}

export const addressActions = {
  upsert(address: Address) {
    addressStore.set((list) => {
      const others = list.filter((a) => a.id !== address.id);
      const normalised = address.isDefault ? others.map((a) => ({ ...a, isDefault: false })) : others;
      const next = [...normalised, address];
      return next.some((a) => a.isDefault) ? next : next.map((a, i) => ({ ...a, isDefault: i === 0 }));
    });
  },
  remove(id: string) {
    addressStore.set((list) => {
      const next = list.filter((a) => a.id !== id);
      return next.length && !next.some((a) => a.isDefault) ? next.map((a, i) => ({ ...a, isDefault: i === 0 })) : next;
    });
  },
  makeDefault(id: string) {
    addressStore.set((list) => list.map((a) => ({ ...a, isDefault: a.id === id })));
  },
};
