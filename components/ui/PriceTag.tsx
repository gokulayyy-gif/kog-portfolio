"use client";

import type { Price } from "@/content/site";
import { formatPrice, useCurrency } from "@/components/providers/CurrencyProvider";

/** Shows "From ₹5,000" or "From $149" depending on the selected currency */
export function PriceTag({ price }: { price: Price }) {
  const { currency } = useCurrency();
  return (
    <p className="flex items-baseline gap-2">
      <span className="label text-muted">From</span>
      <span className="font-display text-3xl font-bold tracking-[-0.04em]">{formatPrice(price[currency], currency)}</span>
      {price.per && <span className="text-sm text-muted">{price.per}</span>}
    </p>
  );
}
