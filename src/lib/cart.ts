"use client";

import {
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description?: string;
};

export type SavedOrder = {
  orderId: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  items: CartItem[];
  total: number;
  createdAt: string;
};

const CART_KEY = "cart";
const ORDER_KEY = "lastOrder";

function subscribeCart(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener("storage", callback);
  window.addEventListener("cart-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cart-change", callback);
  };
}

function getCartSnapshot() {
  if (typeof window === "undefined") return "[]";
  return window.localStorage.getItem(CART_KEY) ?? "[]";
}

function getCartServerSnapshot() {
  return "[]";
}

function parseCart(value: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.id === "string" &&
        typeof item?.name === "string" &&
        typeof item?.price === "number" &&
        typeof item?.quantity === "number"
    );
  } catch {
    return [];
  }
}

export function useCart() {
  const cartValue = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot
  );

  const cart = useMemo(() => parseCart(cartValue), [cartValue]);

  const setCart = useCallback(
    (next: CartItem[] | ((current: CartItem[]) => CartItem[])) => {
      if (typeof window === "undefined") return;

      const current = parseCart(getCartSnapshot());
      const updated =
        typeof next === "function" ? next(current) : next;

      window.localStorage.setItem(CART_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("cart-change"));
    },
    []
  );

  return [cart, setCart] as const;
}

function subscribeOrder(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener("storage", callback);
  window.addEventListener("order-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("order-change", callback);
  };
}

function getOrderSnapshot() {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(ORDER_KEY) ?? "";
}

function getOrderServerSnapshot() {
  return "";
}

export function saveLastOrder(order: SavedOrder) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  window.dispatchEvent(new Event("order-change"));
}

export function useLastOrder() {
  const orderValue = useSyncExternalStore(
    subscribeOrder,
    getOrderSnapshot,
    getOrderServerSnapshot
  );

  return useMemo(() => {
    try {
      return orderValue
        ? (JSON.parse(orderValue) as SavedOrder)
        : null;
    } catch {
      return null;
    }
  }, [orderValue]);
}