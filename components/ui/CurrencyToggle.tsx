"use client";

import { useCurrency, type Currency } from "@/components/providers/CurrencyProvider";

/** INR / USD switch for prices and budget ranges */
export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();
  const options: { value: Currency; label: string }[] = [
    { value: "inr", label: "₹ INR" },
    { value: "usd", label: "$ USD" },
  ];
  return (
    <div role="group" aria-label="Currency" className="label inline-flex rounded-full border border-line p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={currency === o.value}
          onClick={() => setCurrency(o.value)}
          className={`rounded-full px-4 py-2 transition-colors duration-300 ${
            currency === o.value ? "bg-ink text-bg" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
