"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { nav } from "@/content/site";

/**
 * Desktop navigation with a "pill glide": a soft pill slides behind
 * whichever link you hover, stretching to its width.
 */
export function GlideNav() {
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const moveTo = (el: HTMLElement) => {
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  };

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul
        ref={listRef}
        className="relative flex items-center gap-1"
        onPointerLeave={() => setPill((p) => ({ ...p, visible: false }))}
      >
        <span
          aria-hidden
          className="absolute inset-y-0 rounded-full bg-surface-2 transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ left: pill.left, width: pill.width, opacity: pill.visible ? 1 : 0 }}
        />
        {nav.map((item, i) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onPointerEnter={(e) => moveTo(e.currentTarget)}
              onFocus={(e) => moveTo(e.currentTarget)}
              onBlur={() => setPill((p) => ({ ...p, visible: false }))}
              className="label tap relative block rounded-full px-4 py-2.5 text-ink"
            >
              <span className="mr-1 text-muted">0{i + 1}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
