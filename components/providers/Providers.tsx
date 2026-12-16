"use client";

import { CurrencyProvider } from "./CurrencyProvider";

/** App-wide client providers. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <CurrencyProvider>{children}</CurrencyProvider>;
}
