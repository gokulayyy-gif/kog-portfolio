"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { Arrow } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-6 text-lg text-ink placeholder-transparent transition-colors focus:border-ink focus:outline-none focus:ring-0 focus-visible:outline-none";
const floatLabel =
  "label pointer-events-none absolute left-0 top-0 text-muted transition-colors peer-focus:text-accent";

/**
 * Contact form that posts to Web3Forms (no backend needed).
 * Set the access key in content/site.ts → contactForm.web3formsAccessKey.
 */
export function ContactForm() {
  const { currency } = useCurrency();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const { web3formsAccessKey, endpoint, budgets } = site.contactForm;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!web3formsAccessKey) {
      setStatus("error");
      setError(`The contact form isn't connected yet. Please email ${site.contact.email} instead.`);
      return;
    }

    data.append("access_key", web3formsAccessKey);
    data.append("subject", `New project enquiry from ${data.get("name")}`);
    data.append("from_name", `${site.brand} website`);

    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError(`Something went wrong. Please try again, or email ${site.contact.email}.`);
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex h-full flex-col justify-center rounded-3xl bg-surface p-10">
        <p className="font-display text-4xl font-bold tracking-[-0.04em]">
          Message sent<span className="text-accent">.</span>
        </p>
        <p className="mt-4 text-muted">Thanks for reaching out. I&apos;ll reply within a few hours.</p>
        <button type="button" onClick={() => setStatus("idle")} className="label mt-8 self-start underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8" noValidate={false}>
      {/* Spam trap: hidden from people, bots fill it in */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
          <label htmlFor="name" className={floatLabel}>
            Your name *
          </label>
        </div>
        <div className="relative">
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
          <label htmlFor="email" className={floatLabel}>
            Email *
          </label>
        </div>
      </div>

      <fieldset>
        <legend className="label mb-4 text-muted">Budget range *</legend>
        <div className="flex flex-wrap gap-2">
          {budgets[currency].map((b, i) => (
            <label key={b} className="cursor-pointer">
              <input type="radio" name="budget" value={b} required defaultChecked={i === budgets[currency].length - 1} className="peer sr-only" />
              <span className="tap inline-block rounded-full border border-line px-4 py-2 text-sm peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink">
                {b}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative">
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          placeholder="Tell me about your project"
          className={`${field} resize-none`}
        />
        <label htmlFor="details" className={floatLabel}>
          Project details *
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <Magnetic>
          <button
            type="submit"
            disabled={status === "sending"}
            className="tap group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 font-medium text-bg hover:bg-accent hover:text-accent-ink disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
            <Arrow />
          </button>
        </Magnetic>
        <p className="text-sm text-muted">I usually reply within a few hours.</p>
      </div>

      <p role="alert" aria-live="polite" className="text-sm text-accent">
        {status === "error" ? error : ""}
      </p>
    </form>
  );
}
