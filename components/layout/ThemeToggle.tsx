"use client";

import { useRef, useSyncExternalStore } from "react";
import { squash } from "@/components/ui/squash";

/* Tiny store that tracks the `dark` class on <html>. */
const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
};
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

/** Light / dark mode switch. Light is the default; the choice is remembered. */
export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const ref = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    squash(ref.current);
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="tap group relative grid size-10 place-items-center rounded-full border border-line hover:border-ink"
    >
      {/* Half-filled circle that rotates between modes */}
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className={`size-[18px] transition-transform duration-500 ${isDark ? "rotate-180" : ""}`}
      >
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" />
      </svg>
    </button>
  );
}
