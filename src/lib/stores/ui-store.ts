"use client";

import { useSyncExternalStore } from "react";

/** Transient UI state shared across the layout (drawers, overlays). Not persisted. */
interface UiState {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileNavOpen: boolean;
  quickViewSlug: string | null;
}

let state: UiState = { cartOpen: false, searchOpen: false, mobileNavOpen: false, quickViewSlug: null };
const listeners = new Set<() => void>();
const initial = state;

function setUi(patch: Partial<UiState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useUi<S>(selector: (s: UiState) => S): S {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(initial),
  );
}

export const uiActions = {
  openCart: () => setUi({ cartOpen: true, searchOpen: false, mobileNavOpen: false }),
  setCartOpen: (open: boolean) => setUi({ cartOpen: open }),
  setSearchOpen: (open: boolean) => setUi({ searchOpen: open, mobileNavOpen: false }),
  setMobileNavOpen: (open: boolean) => setUi({ mobileNavOpen: open }),
  openQuickView: (slug: string) => setUi({ quickViewSlug: slug }),
  closeQuickView: () => setUi({ quickViewSlug: null }),
  closeAll: () => setUi({ cartOpen: false, searchOpen: false, mobileNavOpen: false, quickViewSlug: null }),
};
