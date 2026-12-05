"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny external store persisted to localStorage.
 *
 * Used for Stage 1 demo state only (cart, wishlist, demo session).
 * Stage 2 replaces persistence with Firestore while keeping the same hooks.
 * Reads/writes are wrapped in try/catch because storage can be unavailable
 * (private mode, blocked site data).
 */
export interface PersistentStore<T> {
  get: () => T;
  set: (updater: T | ((previous: T) => T)) => void;
  subscribe: (listener: () => void) => () => void;
  useStore: <S>(selector: (state: T) => S) => S;
}

export function createPersistentStore<T>(
  key: string,
  initial: T,
  validate: (value: unknown) => value is T,
): PersistentStore<T> {
  let state: T = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();

  function hydrate() {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (validate(parsed)) state = parsed;
      }
    } catch {
      // Storage unavailable or corrupt — fall back to initial state.
    }
  }

  function emit() {
    listeners.forEach((listener) => listener());
  }

  function get(): T {
    hydrate();
    return state;
  }

  function set(updater: T | ((previous: T) => T)) {
    hydrate();
    state = typeof updater === "function" ? (updater as (previous: T) => T)(state) : updater;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore persistence failures; in-memory state still updates.
    }
    emit();
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      hydrated = false;
      hydrate();
      emit();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function useStore<S>(selector: (state: T) => S): S {
    return useSyncExternalStore(
      subscribe,
      () => selector(get()),
      () => selector(initial),
    );
  }

  return { get, set, subscribe, useStore };
}

export function isArrayOf<T>(guard: (item: unknown) => item is T) {
  return (value: unknown): value is T[] => Array.isArray(value) && value.every(guard);
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
