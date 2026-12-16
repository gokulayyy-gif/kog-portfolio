"use client";

import { useRef } from "react";
import { useCurrency, type Currency } from "@/components/providers/CurrencyProvider";
import { squash } from "./squash";

const options: { value: Currency; label: string }[] = [
  { value: "inr", label: "₹ INR" },
  { value: "usd", label: "$ USD" },
];

/**
 * INR / USD switch. A black pill glides between the options, and the switch
 * gives a small squash when pressed.
 */
export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();
  const ref = useRef<HTMLDivElement>(null);
  const index = options.findIndex((o) => o.value === currency);

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Currency"
      className="label relative inline-grid grid-cols-2 rounded-full border border-line p-1"
    >
      {/* Gliding pill */}
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={currency === o.value}
          onClick={() => {
            if (o.value !== currency) squash(ref.current);
            setCurrency(o.value);
          }}
          className={`tap relative z-10 rounded-full px-4 py-2 transition-colors duration-500 ${
            currency === o.value ? "text-bg" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
