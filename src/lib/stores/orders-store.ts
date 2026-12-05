"use client";

import { useMemo } from "react";
import { demoCustomerOrders } from "@/lib/data/demo-orders";
import type { Order, OrderStatus } from "@/lib/types";
import { createPersistentStore, isArrayOf, isRecord } from "./create-persistent-store";

function isOrder(value: unknown): value is Order {
  return isRecord(value) && typeof value.id === "string" && Array.isArray(value.lines) && typeof value.total === "number";
}

/**
 * Orders "placed" through the demo checkout. Stored in this browser only —
 * nothing is charged or sent to KNT Creations. Stage 2 moves orders to
 * Firestore, created server-side after payment verification.
 */
export const placedOrdersStore = createPersistentStore<Order[]>("knt-demo-orders", [], isArrayOf(isOrder));

export function usePlacedOrders(): Order[] {
  return placedOrdersStore.useStore((orders) => orders);
}

export const placedOrderActions = {
  add(order: Order) {
    placedOrdersStore.set((orders) => [order, ...orders].slice(0, 25));
  },
  update(id: string, updater: (order: Order) => Order) {
    placedOrdersStore.set((orders) => orders.map((order) => (order.id === id ? updater(order) : order)));
  },
};

/* Customer view (demo) -------------------------------------------------- */


interface StatusOverride {
  status: OrderStatus;
  at: string;
}

function isStatusMap(value: unknown): value is Record<string, StatusOverride> {
  return isRecord(value) && Object.values(value).every((v) => isRecord(v) && typeof v.status === "string" && typeof v.at === "string");
}

/** Status changes requested by the customer (cancel / return) in this browser. */
export const statusOverridesStore = createPersistentStore<Record<string, StatusOverride>>("knt-demo-order-status", {}, isStatusMap);

export function requestStatusChange(order: Order, status: OrderStatus, note: string) {
  const at = new Date().toISOString();
  statusOverridesStore.set((map) => ({ ...map, [order.id]: { status, at } }));
  placedOrderActions.update(order.id, (o) => ({ ...o, status, timeline: [...o.timeline, { status, at, note }] }));
}

/** Orders shown in the account: demo orders placed here plus sample history. */
export function useCustomerOrders(): Order[] {
  const placed = usePlacedOrders();
  const overrides = statusOverridesStore.useStore((map) => map);
  return useMemo(
    () =>
      [...placed, ...demoCustomerOrders].map((order) => {
        const override = overrides[order.id];
        if (!override || override.status === order.status) return order;
        const { status, at } = override;
        return { ...order, status, timeline: [...order.timeline, { status, at, note: "Requested in this browser (demo)" }] };
      }),
    [placed, overrides],
  );
}

/* Return / refund requests (demo) -------------------------------------- */

export interface ReturnRequest {
  id: string;
  orderId: string;
  type: "cancellation" | "return" | "refund";
  reason: string;
  details: string;
  createdAt: string;
}

function isReturnRequest(value: unknown): value is ReturnRequest {
  return isRecord(value) && typeof value.id === "string" && typeof value.orderId === "string";
}

export const returnRequestsStore = createPersistentStore<ReturnRequest[]>("knt-demo-returns", [], isArrayOf(isReturnRequest));

export function useReturnRequests(): ReturnRequest[] {
  return returnRequestsStore.useStore((list) => list);
}
