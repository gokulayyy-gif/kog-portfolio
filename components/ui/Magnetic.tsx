"use client";

import { useRef } from "react";

/**
 * Magnetic: the wrapped element is gently pulled toward the cursor while
 * hovered, and springs back on leave. Desktop pointers only; disabled for
 * reduced-motion users.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const enabled = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || !enabled()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transition = "transform 0.15s ease-out";
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)";
    el.style.transform = "translate(0, 0)";
  };

  return (
    <span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={className}>
      {children}
    </span>
  );
}
