"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";

export type Currency = "inr" | "usd";

const CurrencyContext = createContext<{
  currency: Currency;
  setCurrency: (c: Currency) => void;
}>({ currency: "inr", setCurrency: () => {} });

/* A tiny store backed by localStorage, so every price on the page stays in sync. */
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = (): Currency => {
  const saved = localStorage.getItem("currency");
  if (saved === "inr" || saved === "usd") return saved;
  // First visit: visitors outside India see USD
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return tz === "Asia/Kolkata" || tz === "Asia/Calcutta" ? "inr" : "usd";
};
const getServerSnapshot = (): Currency => "inr";

/** Shares the selected currency (INR or USD) between pricing and the contact form. */
export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const currency = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setCurrency = useCallback((c: Currency) => {
    localStorage.setItem("currency", c);
    listeners.forEach((l) => l());
  }, []);

  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export const useCurrency = () => useContext(CurrencyContext);

/** Formats a price for display, e.g. ₹7,000 or $149 */
export function formatPrice(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "inr" ? "en-IN" : "en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: 0,
  }).format(amount);
}
