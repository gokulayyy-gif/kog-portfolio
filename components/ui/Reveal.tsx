"use client";

import { useEffect, useRef } from "react";

type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Delay in seconds, useful for staggering items in a grid */
  delay?: number;
  /** How far (px) the element travels up while fading in */
  y?: number;
};

/**
 * Fades and slides content in the first time it scrolls into view.
 * Uses IntersectionObserver + CSS transitions (very light on JavaScript).
 * Styles live in globals.css under [data-reveal]. Content stays visible if
 * JavaScript is off, and motion is removed for prefers-reduced-motion users.
 */
export function Reveal({ delay = 0, y = 28, style, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      style={{ ...style, ["--reveal-y" as string]: `${y}px`, transitionDelay: `${delay}s` }}
      {...rest}
    >
      {children}
    </div>
  );
}
